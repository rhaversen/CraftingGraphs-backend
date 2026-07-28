import { type Types } from 'mongoose'

import Bench from '../domain/models/Bench.js'
import Game from '../domain/models/Game.js'
import Item from '../domain/models/Item.js'
import Recipe from '../domain/models/Recipe.js'
import logger from '../utils/logger.js'

import { noMansSkySeed, type SeedData } from './noMansSky.js'

async function seedGame (data: SeedData) {
	const game = await Game.findOneAndUpdate(
		{ name: data.game.name },
		{ $set: { name: data.game.name, link: data.game.link, attributeKeys: data.game.attributeKeys ?? [] } },
		{ upsert: true, returnDocument: 'after' }
	)
	if (game === null) {
		throw new Error('Failed to upsert game')
	}
	return game
}

async function seedItems (data: SeedData, gameId: Types.ObjectId) {
	const gameIdStr = gameId.toString()
	for (const item of data.items) {
		await Item.findOneAndUpdate(
			{ name: item.name, gameId: gameIdStr },
			{ $set: { name: item.name, attributes: item.attributes ?? {}, gameId: gameIdStr } },
			{ upsert: true }
		)
	}
	const items = await Item.find({ gameId: gameIdStr })
	return new Map(items.map((item) => [item.name ?? '', item._id]))
}

async function seedBenches (data: SeedData, gameId: Types.ObjectId) {
	const gameIdStr = gameId.toString()
	for (const bench of data.benches) {
		await Bench.findOneAndUpdate(
			{ name: bench.name, gameId: gameIdStr },
			{ $set: { name: bench.name, inputCount: bench.inputCount ?? null, gameId: gameIdStr } },
			{ upsert: true }
		)
	}
	const benches = await Bench.find({ gameId: gameIdStr })
	return new Map(benches.map((bench) => [bench.name ?? '', bench._id]))
}

async function seedRecipes (
	data: SeedData,
	gameId: Types.ObjectId,
	itemMap: Map<string, Types.ObjectId>,
	benchMap: Map<string, Types.ObjectId>
) {
	await Recipe.deleteMany({ gameId: gameId.toString() })

	const recipes = data.recipes.map((recipe) => {
		const benchId = benchMap.get(recipe.bench)
		if (benchId === undefined) {
			throw new Error(`Bench "${recipe.bench}" not found in seed data`)
		}
		return {
			gameId,
			benchId,
			inputs: recipe.inputs.map((slot) => {
				const itemId = itemMap.get(slot.item)
				if (itemId === undefined) {
					throw new Error(`Item "${slot.item}" not found in seed data`)
				}
				return { item: itemId, count: slot.count }
			}),
			outputs: recipe.outputs.map((slot) => {
				const itemId = itemMap.get(slot.item)
				if (itemId === undefined) {
					throw new Error(`Item "${slot.item}" not found in seed data`)
				}
				return { item: itemId, count: slot.count }
			})
		}
	})

	await Recipe.insertMany(recipes)
}

export async function runSeed (): Promise<void> {
	const existingItems = await Item.countDocuments({ name: { $in: noMansSkySeed.items.map((i) => i.name) } })
	if (existingItems === noMansSkySeed.items.length) {
		logger.info('Seed: No Man\'s Sky data already present, skipping')
		return
	}

	logger.info('Seed: Populating No Man\'s Sky data...')
	const game = await seedGame(noMansSkySeed)
	const itemMap = await seedItems(noMansSkySeed, game._id)
	const benchMap = await seedBenches(noMansSkySeed, game._id)
	await seedRecipes(noMansSkySeed, game._id, itemMap, benchMap)
	logger.info(`Seed: Done — ${itemMap.size} items, ${benchMap.size} benches, ${noMansSkySeed.recipes.length} recipes`)
}

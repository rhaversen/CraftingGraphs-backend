import { Router } from 'express'

import Bench from '../domain/models/Bench.js'
import Item from '../domain/models/Item.js'
import Recipe from '../domain/models/Recipe.js'
import { createRecipeSchema, updateRecipeSchema } from '../domain/schemas/recipe.js'

const router = Router()

router.get('/', async (req, res) => {
	const filter: Record<string, unknown> = {}
	if (req.query.gameId !== undefined) { filter.gameId = req.query.gameId }
	if (req.query.benchId !== undefined) { filter.benchId = req.query.benchId }
	const recipes = await Recipe.find(filter).sort({ createdAt: 1 })
	res.json(recipes)
})

router.get('/:id', async (req, res) => {
	const recipe = await Recipe.findById(req.params.id)
	if (!recipe) { return res.status(404).json({ error: 'Recipe not found' }) }
	res.json(recipe)
})

async function validateIntegrity (
	gameId: string,
	benchId: string,
	slots: { item: string }[]
): Promise<string | null> {
	const bench = await Bench.findById(benchId)
	if (!bench) { return 'Bench not found' }
	if (bench.gameId.toString() !== gameId) { return 'Bench does not belong to the specified game' }

	const itemIds = slots.map((s) => s.item)
	const items = await Item.find({ _id: { $in: itemIds } })
	if (items.length !== itemIds.length) { return 'One or more items not found' }

	for (const item of items) {
		if (item.gameId.toString() !== gameId) { return `Item ${item.name} does not belong to the specified game` }
	}

	return null
}

router.post('/', async (req, res) => {
	const parsed = createRecipeSchema.safeParse(req.body)
	if (!parsed.success) { return res.status(400).json({ error: parsed.error.flatten() }) }

	const allSlots = [...parsed.data.inputs, ...parsed.data.outputs].map((s) => ({ item: s.item }))
	const error = await validateIntegrity(parsed.data.gameId, parsed.data.benchId, allSlots)
	if (error !== null) { return res.status(400).json({ error }) }

	const recipe = await Recipe.create(parsed.data)
	res.status(201).json(recipe)
})

router.put('/:id', async (req, res) => {
	const parsed = updateRecipeSchema.safeParse(req.body)
	if (!parsed.success) { return res.status(400).json({ error: parsed.error.flatten() }) }

	const existing = await Recipe.findById(req.params.id)
	if (!existing) { return res.status(404).json({ error: 'Recipe not found' }) }

	const gameId = parsed.data.gameId ?? existing.gameId.toString()
	const benchId = parsed.data.benchId ?? existing.benchId.toString()
	const inputs = parsed.data.inputs ?? existing.inputs
	const outputs = parsed.data.outputs ?? existing.outputs
	const allSlots = [...inputs, ...outputs].map((s) => ({ item: s.item.toString() }))
	const error = await validateIntegrity(gameId, benchId, allSlots)
	if (error !== null) { return res.status(400).json({ error }) }

	const recipe = await Recipe.findByIdAndUpdate(req.params.id, parsed.data, { returnDocument: 'after' })
	res.json(recipe)
})

router.delete('/:id', async (req, res) => {
	const recipe = await Recipe.findByIdAndDelete(req.params.id)
	if (!recipe) { return res.status(404).json({ error: 'Recipe not found' }) }
	res.status(204).send()
})

export default router

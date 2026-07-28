import { Router } from 'express'

import Game from '../domain/models/Game.js'
import { createGameSchema, updateGameSchema } from '../domain/schemas/game.js'

const router = Router()

router.get('/', async (_req, res) => {
	const games = await Game.find().sort({ name: 1 })
	res.json(games)
})

router.get('/:id', async (req, res) => {
	const game = await Game.findById(req.params.id)
	if (!game) { return res.status(404).json({ error: 'Game not found' }) }
	res.json(game)
})

router.post('/', async (req, res) => {
	const parsed = createGameSchema.safeParse(req.body)
	if (!parsed.success) { return res.status(400).json({ error: parsed.error.flatten() }) }
	const game = await Game.create(parsed.data)
	res.status(201).json(game)
})

router.put('/:id', async (req, res) => {
	const parsed = updateGameSchema.safeParse(req.body)
	if (!parsed.success) { return res.status(400).json({ error: parsed.error.flatten() }) }
	const game = await Game.findByIdAndUpdate(req.params.id, parsed.data, { returnDocument: 'after' })
	if (!game) { return res.status(404).json({ error: 'Game not found' }) }
	res.json(game)
})

router.delete('/:id', async (req, res) => {
	const game = await Game.findByIdAndDelete(req.params.id)
	if (!game) { return res.status(404).json({ error: 'Game not found' }) }
	res.status(204).send()
})

export default router

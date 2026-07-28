import { Router } from 'express'

import Bench from '../domain/models/Bench.js'
import { createBenchSchema, updateBenchSchema } from '../domain/schemas/bench.js'

const router = Router()

router.get('/', async (req, res) => {
	const filter: Record<string, unknown> = {}
	if (req.query.gameId !== undefined) { filter.gameId = req.query.gameId }
	const benches = await Bench.find(filter).sort({ name: 1 })
	res.json(benches)
})

router.get('/:id', async (req, res) => {
	const bench = await Bench.findById(req.params.id)
	if (!bench) { return res.status(404).json({ error: 'Bench not found' }) }
	res.json(bench)
})

router.post('/', async (req, res) => {
	const parsed = createBenchSchema.safeParse(req.body)
	if (!parsed.success) { return res.status(400).json({ error: parsed.error.flatten() }) }
	const bench = await Bench.create(parsed.data)
	res.status(201).json(bench)
})

router.put('/:id', async (req, res) => {
	const parsed = updateBenchSchema.safeParse(req.body)
	if (!parsed.success) { return res.status(400).json({ error: parsed.error.flatten() }) }
	const bench = await Bench.findByIdAndUpdate(req.params.id, parsed.data, { returnDocument: 'after' })
	if (!bench) { return res.status(404).json({ error: 'Bench not found' }) }
	res.json(bench)
})

router.delete('/:id', async (req, res) => {
	const bench = await Bench.findByIdAndDelete(req.params.id)
	if (!bench) { return res.status(404).json({ error: 'Bench not found' }) }
	res.status(204).send()
})

export default router

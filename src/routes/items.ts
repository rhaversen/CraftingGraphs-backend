import { Router } from 'express'

import Item from '../domain/models/Item.js'
import { createItemSchema, updateItemSchema } from '../domain/schemas/item.js'

const router = Router()

router.get('/', async (req, res) => {
	const filter: Record<string, unknown> = {}
	if (req.query.gameId !== undefined) { filter.gameId = req.query.gameId }
	const items = await Item.find(filter).sort({ name: 1 })
	res.json(items)
})

router.get('/:id', async (req, res) => {
	const item = await Item.findById(req.params.id)
	if (!item) { return res.status(404).json({ error: 'Item not found' }) }
	res.json(item)
})

router.post('/', async (req, res) => {
	const parsed = createItemSchema.safeParse(req.body)
	if (!parsed.success) { return res.status(400).json({ error: parsed.error.flatten() }) }
	const item = await Item.create(parsed.data)
	res.status(201).json(item)
})

router.put('/:id', async (req, res) => {
	const parsed = updateItemSchema.safeParse(req.body)
	if (!parsed.success) { return res.status(400).json({ error: parsed.error.flatten() }) }
	const item = await Item.findByIdAndUpdate(req.params.id, parsed.data, { returnDocument: 'after' })
	if (!item) { return res.status(404).json({ error: 'Item not found' }) }
	res.json(item)
})

router.delete('/:id', async (req, res) => {
	const item = await Item.findByIdAndDelete(req.params.id)
	if (!item) { return res.status(404).json({ error: 'Item not found' }) }
	res.status(204).send()
})

export default router

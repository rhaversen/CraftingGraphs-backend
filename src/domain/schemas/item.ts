import { z } from 'zod'

export const attributesSchema = z.record(
	z.string(),
	z.union([z.string(), z.array(z.string())])
)

export const createItemSchema = z.object({
	name: z.string().min(1).max(200).nullish(),
	attributes: attributesSchema.default({}),
	category: z.string().max(200).nullish(),
	gameId: z.string().min(1)
})

export const updateItemSchema = createItemSchema.partial()

export type CreateItemInput = z.infer<typeof createItemSchema>
export type UpdateItemInput = z.infer<typeof updateItemSchema>

import { z } from 'zod'

const recipeSlotSchema = z.object({
	item: z.string().min(1),
	count: z.number().int().min(1).default(1)
})

export const createRecipeSchema = z.object({
	gameId: z.string().min(1),
	benchId: z.string().min(1),
	inputs: z.array(recipeSlotSchema).default([]),
	outputs: z.array(recipeSlotSchema).default([])
})

export const updateRecipeSchema = createRecipeSchema.partial()

export type CreateRecipeInput = z.infer<typeof createRecipeSchema>
export type UpdateRecipeInput = z.infer<typeof updateRecipeSchema>

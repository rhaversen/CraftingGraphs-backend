import { z } from 'zod'

export const createGameSchema = z.object({
	name: z.string().min(1).max(200).nullish(),
	link: z.string().url().max(2000).nullish().or(z.literal(''))
})

export const updateGameSchema = createGameSchema.partial()

export type CreateGameInput = z.infer<typeof createGameSchema>
export type UpdateGameInput = z.infer<typeof updateGameSchema>

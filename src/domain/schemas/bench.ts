import { z } from 'zod'

export const benchInputSchema = z.object({
	category: z.string().max(200).nullish(),
	required: z.boolean().default(false)
})

export const createBenchSchema = z.object({
	name: z.string().min(1).max(200).nullish(),
	inputs: z.array(benchInputSchema).default([]),
	gameId: z.string().min(1)
})

export const updateBenchSchema = createBenchSchema.partial()

export type CreateBenchInput = z.infer<typeof createBenchSchema>
export type UpdateBenchInput = z.infer<typeof updateBenchSchema>

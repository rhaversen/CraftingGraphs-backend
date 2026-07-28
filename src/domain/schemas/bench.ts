import { z } from 'zod'

export const createBenchSchema = z.object({
	name: z.string().min(1).max(200).nullish(),
	inputCount: z.number().int().min(0).nullish(),
	gameId: z.string().min(1)
})

export const updateBenchSchema = createBenchSchema.partial()

export type CreateBenchInput = z.infer<typeof createBenchSchema>
export type UpdateBenchInput = z.infer<typeof updateBenchSchema>

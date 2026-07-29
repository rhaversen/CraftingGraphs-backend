import { type Document, model, Schema, type Types } from 'mongoose'

export interface IBenchInput {
	category: string | null
	required: boolean
}

export interface IBench extends Document {
	name: string | null
	inputs: IBenchInput[]
	gameId: Types.ObjectId
}

const benchInputSchema = new Schema<IBenchInput>(
	{
		category: { type: String, required: false, trim: true, default: null },
		required: { type: Boolean, required: false, default: false }
	},
	{ _id: false }
)

const benchSchema = new Schema<IBench>(
	{
		name: { type: String, required: false, trim: true, default: null },
		inputs: { type: [benchInputSchema], required: false, default: [] },
		gameId: { type: Schema.Types.ObjectId, ref: 'Game', required: true }
	},
	{ timestamps: true }
)

const Bench = model<IBench>('Bench', benchSchema)

export default Bench

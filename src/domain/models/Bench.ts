import { type Document, model, Schema, type Types } from 'mongoose'

export interface IBench extends Document {
	name: string | null
	inputCount: number | null
	gameId: Types.ObjectId
}

const benchSchema = new Schema<IBench>(
	{
		name: { type: String, required: false, trim: true, default: null },
		inputCount: { type: Number, required: false, default: null, min: 0 },
		gameId: { type: Schema.Types.ObjectId, ref: 'Game', required: true }
	},
	{ timestamps: true }
)

const Bench = model<IBench>('Bench', benchSchema)

export default Bench

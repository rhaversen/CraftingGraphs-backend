import { type Document, model, Schema, type Types } from 'mongoose'

export interface IItem extends Document {
	name: string | null
	attributes: Record<string, string | string[]>
	gameId: Types.ObjectId
}

const itemSchema = new Schema<IItem>(
	{
		name: { type: String, required: false, trim: true, default: null },
		attributes: { type: Schema.Types.Mixed, required: false, default: {} },
		gameId: { type: Schema.Types.ObjectId, ref: 'Game', required: true }
	},
	{ timestamps: true }
)

const Item = model<IItem>('Item', itemSchema)

export default Item

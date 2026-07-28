import { type Document, model, Schema } from 'mongoose'

export interface IGame extends Document {
	name: string | null
	link: string | null
	attributeKeys: string[]
}

const gameSchema = new Schema<IGame>(
	{
		name: { type: String, required: false, trim: true, default: null },
		link: { type: String, required: false, trim: true, default: null },
		attributeKeys: { type: [String], required: false, default: [] }
	},
	{ timestamps: true }
)

const Game = model<IGame>('Game', gameSchema)

export default Game

import { type Document, model, Schema } from 'mongoose'

export interface IGame extends Document {
	name: string | null
	link: string | null
}

const gameSchema = new Schema<IGame>(
	{
		name: { type: String, required: false, trim: true, default: null },
		link: { type: String, required: false, trim: true, default: null }
	},
	{ timestamps: true }
)

const Game = model<IGame>('Game', gameSchema)

export default Game

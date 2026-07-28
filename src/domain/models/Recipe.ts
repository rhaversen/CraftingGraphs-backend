import { type Document, model, Schema, type Types } from 'mongoose'

export interface IRecipeSlot {
	item: Types.ObjectId
	count: number
}

export interface IRecipe extends Document {
	gameId: Types.ObjectId
	benchId: Types.ObjectId
	inputs: IRecipeSlot[]
	outputs: IRecipeSlot[]
}

const recipeSlotSchema = new Schema<IRecipeSlot>(
	{
		item: { type: Schema.Types.ObjectId, ref: 'Item', required: true },
		count: { type: Number, required: true, min: 1, default: 1 }
	},
	{ _id: false }
)

const recipeSchema = new Schema<IRecipe>(
	{
		gameId: { type: Schema.Types.ObjectId, ref: 'Game', required: true },
		benchId: { type: Schema.Types.ObjectId, ref: 'Bench', required: true },
		inputs: { type: [recipeSlotSchema], default: [] },
		outputs: { type: [recipeSlotSchema], default: [] }
	},
	{ timestamps: true }
)

const Recipe = model<IRecipe>('Recipe', recipeSchema)

export default Recipe

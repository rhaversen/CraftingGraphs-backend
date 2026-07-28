import mongoose from 'mongoose'

function toJSONPlugin (schema: mongoose.Schema): void {
	schema.set('toJSON', {
		virtuals: true,
		versionKey: false,
		transform: (_doc, ret) => {
			const plain = ret as Record<string, unknown>
			plain.id = plain._id
			delete plain._id
			delete plain.__v
			return plain
		}
	})
}

mongoose.plugin(toJSONPlugin)

export {}

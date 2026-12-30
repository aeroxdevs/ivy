import mongoose from "mongoose";

const lastMessageSchema = new mongoose.Schema({
	guildId: { type: String, required: true },
	userId: { type: String, required: true },
	channelId: { type: String, required: true },
	messageId: { type: String, required: true },
});

lastMessageSchema.index({ guildId: 1, userId: 1 }, { unique: true });

export type LastMessageDocument = mongoose.InferSchemaType<
	typeof lastMessageSchema
>;

const LastMessage =
	(mongoose.models.LastMessage as mongoose.Model<LastMessageDocument>) ??
	mongoose.model<LastMessageDocument>("LastMessage", lastMessageSchema);

export default LastMessage;

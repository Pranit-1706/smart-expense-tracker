import { model, models, Schema } from "mongoose";

const groupSchema = new Schema({
    userId: { type: Schema.Types.ObjectId, required: true, ref: 'User' },
    name: { type: String, required: true, trim: true },
}, { timestamps: true });

// Ensure unique group names per user
groupSchema.index({ userId: 1, name: 1 }, { unique: true });

const Group = models.Group || model("Group", groupSchema);

export default Group;

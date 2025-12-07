import mongoose from "mongoose";

const projectSchema = new mongoose.Schema({
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    createdBy: { type: String, required: true, trim: true }
}, { timestamps: true });

export default mongoose.model('Project', projectSchema);
import mongoose, { Schema } from "mongoose";
import { auditSchema } from "./audit.model.js";
const roleSchema = new Schema({
    roleCode: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    name: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    priority: {
        type: Number,
        required: true,
        unique: true
    },
    isSystem: {
        type: Boolean,
        default: false
    },
    description: {
        required: true,
        type: String,
        trim: true
    },
    // Embedded Schema pass karein
    audit: {
        type: auditSchema,
        default: () => ({}),
    },
}, {
    timestamps: true
});
export default mongoose.model("Role", roleSchema);

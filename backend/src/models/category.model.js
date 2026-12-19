import mongoose, { Schema } from "mongoose";
import { auditSchema } from "./audit.model.js";
const categorySchema = new Schema({
    name: {
        type: String,
        required: true,
        unique: true,
        trim: true,
    },
    slug: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
    },
    description: {
        type: String,
        default: "",
        trim: true,
    },
    image: {
        type: String,
        default: "",
    },
    parentCategory: {
        type: Schema.Types.ObjectId,
        ref: "Category",
        default: null,
    },
    isActive: {
        type: Boolean,
        default: true,
    },
    // Embedded Schema pass karein
    audit: {
        type: auditSchema,
        default: () => ({}),
    },
}, {
    timestamps: true,
});
export default mongoose.model("Category", categorySchema);

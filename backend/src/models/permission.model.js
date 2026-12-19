import mongoose, { Schema } from "mongoose";
import { auditSchema } from "./audit.model.js";
const permissionSchema = new Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    code: {
        type: String,
        required: true,
        unique: true,
        uppercase: true,
        trim: true
    },
    module: {
        type: String,
        required: true,
        trim: true
    },
    description: {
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
export default mongoose.model("Permission", permissionSchema);

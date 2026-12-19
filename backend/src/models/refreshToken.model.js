import mongoose, { Schema } from "mongoose";
import { auditSchema } from "./audit.model.js";
const refreshTokenSchema = new Schema({
    // USER
    userId: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    // REFRESH TOKEN
    token: {
        type: String,
        required: true,
        unique: true
    },
    // EXPIRATION
    expiresAt: {
        type: Date,
        required: true
    },
    // AUDIT
    audit: {
        type: auditSchema,
        default: () => ({})
    }
}, {
    timestamps: true
});
export default mongoose.model("RefreshToken", refreshTokenSchema);

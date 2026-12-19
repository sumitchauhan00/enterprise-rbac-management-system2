import mongoose from "mongoose";
import { auditSchema } from "./audit.model.js";
const otpSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Types.ObjectId,
        ref: "User",
        required: true
    },
    otp: {
        type: String,
        required: true
    },
    expiresAt: {
        type: Date,
        required: true
    },
    verified: {
        type: Boolean,
        default: false
    },
    // Embedded Schema pass karein
    audit: {
        type: auditSchema,
        default: () => ({}),
    },
}, {
    timestamps: true
});
export default mongoose.model("OTP", otpSchema);

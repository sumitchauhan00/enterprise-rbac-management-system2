import mongoose from "mongoose";
import { auditSchema } from "./audit.model.js"; // Schema import karein
const userSchema = new mongoose.Schema({
    roleId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Role",
        default: null,
    },
    profilePicture: {
        type: String,
        default: "",
    },
    roleCode: {
        type: String,
        default: null
    },
    username: {
        type: String,
        unique: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
    },
    password: {
        type: String,
        required: true,
    },
    firstName: {
        type: String,
        trim: true,
    },
    lastName: {
        type: String,
        trim: true,
    },
    phoneNumber: {
        type: String,
        default: "",
    },
    oldToken: {
        type: String,
        default: "",
    },
    // Embedded Schema pass karein
    audit: {
        type: auditSchema,
        default: () => ({}),
    },
}, {
    timestamps: true,
});
const User = mongoose.model("User", userSchema);
// console.log(Object.keys(User.schema.paths));
export default User;

import mongoose, { Schema } from "mongoose";
import { auditSchema } from "./audit.model.js";
const rolePermissionSchema = new Schema({
    roleId: {
        type: Schema.Types.ObjectId,
        ref: "Role",
        required: true,
    },
    roleCode: {
        type: String,
        required: true,
    },
    permissionId: {
        type: Schema.Types.ObjectId,
        ref: "Permission",
        required: true,
    },
    permissionCode: {
        type: String,
        required: true,
    },
    // Embedded Schema pass karein
    audit: {
        type: auditSchema,
        default: () => ({}),
    },
}, {
    timestamps: true
});
// Prevent duplicate mappings
rolePermissionSchema.index({ roleId: 1, permissionId: 1 }, { unique: true });
export default mongoose.model("rolePermission", rolePermissionSchema);

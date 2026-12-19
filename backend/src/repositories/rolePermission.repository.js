import BaseRepository from "./BaseRepository.js";
import rolePermissionModel from "../models/rolePermission.model.js";
import Permission from "../models/permission.model.js";
class RolePermissionRepository extends BaseRepository {
    constructor() {
        super(rolePermissionModel);
    }
    // ==========================================
    // CHECK PERMISSION
    // ==========================================
    async hasPermission(roleId, permissionCode) {
        const permission = await Permission.findOne({
            code: permissionCode,
            "audit.isDeleted": false,
            "audit.isActive": true
        });
        if (!permission) {
            return null;
        }
        const mapping = await this.model.findOne({
            roleId,
            permissionId: permission._id,
            "audit.isDeleted": false,
            "audit.isActive": true
        });
        return mapping;
    }
    // ==========================================
    // FIND PERMISSIONS BY ROLE
    // ==========================================
    async findPermissionByRole(roleId) {
        return await this.model
            .find({
            roleId,
            "audit.isDeleted": false,
            "audit.isActive": true
        })
            .populate("permissionId");
    }
    // ==========================================
    // FIND ROLES BY PERMISSION
    // ==========================================
    async findRolesByPermission(permissionId) {
        return await this.model
            .find({
            permissionId,
            "audit.isDeleted": false,
            "audit.isActive": true
        })
            .populate("roleId");
    }
    // ==========================================
    // GET ALL ACTIVE ROLE-PERMISSIONS
    // FOR MATRIX
    // ==========================================
    async findAllActive() {
        return await this.model
            .find({
            "audit.isDeleted": false,
            "audit.isActive": true
        })
            .select("roleId permissionId");
    }
    // ==========================================
    // FIND ROLE-PERMISSION MAPPING
    // FIND ACTIVE + INACTIVE MAPPING
    // ==========================================
    async findMapping(roleId, permissionId) {
        return await this.model.findOne({
            roleId,
            permissionId,
            "audit.isDeleted": false
        });
    }
    // ==========================================
    // CREATE NEW ROLE-PERMISSION MAPPING
    // ==========================================
    async assignPermission(roleId, roleCode, permissionId, permissionCode, createdBy) {
        return await this.model.create({
            roleId,
            roleCode,
            permissionId,
            permissionCode,
            audit: {
                isDeleted: false,
                isActive: true,
                createdBy
            }
        });
    }
    // ==========================================
    // ACTIVATE / DEACTIVATE EXISTING MAPPING
    // ==========================================
    async updatePermissionStatus(roleId, permissionId, isActive, updatedBy) {
        return await this.model.findOneAndUpdate({
            roleId,
            permissionId,
            "audit.isDeleted": false
        }, {
            "audit.isActive": isActive,
            "audit.updatedBy": updatedBy
        }, {
            new: true
        });
    }
}
export default new RolePermissionRepository();

import BaseService from "./base.service.js";
import rolePermissionRepository from "../repositories/rolePermission.repository.js";
import roleRepository from "../repositories/role.repository.js";
import permissionRepository from "../repositories/permission.repository.js";
import { throwAppError } from "../utils/throwError.js";
class RolePermissionService extends BaseService {
    constructor() {
        super(rolePermissionRepository);
    }
    // ==========================================
    // CREATE ROLE-PERMISSION
    // POST /role-permissions
    //
    // Client sends:
    // {
    //     roleId,
    //     permissionId
    // }
    //
    // roleCode + permissionCode are fetched
    // automatically from DB.
    // ==========================================
    async create(data, files = [], userId) {
        const { roleId, permissionId } = data;
        // ==========================================
        // VALIDATE ROLE
        // ==========================================
        if (!roleId) {
            throwAppError("ROLE_NOT_FOUND");
        }
        const role = await roleRepository.findById(roleId);
        if (!role ||
            role.audit?.isDeleted === true) {
            throwAppError("ROLE_NOT_FOUND");
        }
        // ==========================================
        // VALIDATE PERMISSION
        // ==========================================
        if (!permissionId) {
            throwAppError("PERMISSION_NOT_FOUND");
        }
        const permission = await permissionRepository.findById(permissionId);
        if (!permission ||
            permission.audit?.isDeleted === true) {
            throwAppError("PERMISSION_NOT_FOUND");
        }
        // ==========================================
        // CHECK EXISTING MAPPING
        // ==========================================
        const existing = await rolePermissionRepository.findMapping(roleId, permissionId);
        // ==========================================
        // MAPPING ALREADY ACTIVE
        // ==========================================
        if (existing &&
            existing.audit?.isActive === true) {
            throwAppError("ROLE_PERMISSION_ALREADY_EXISTS");
        }
        // ==========================================
        // MAPPING EXISTS BUT INACTIVE
        // ==========================================
        if (existing &&
            existing.audit?.isActive === false) {
            return await rolePermissionRepository
                .updatePermissionStatus(roleId, permissionId, true, userId);
        }
        // ==========================================
        // CREATE NEW MAPPING
        // ==========================================
        return await rolePermissionRepository
            .assignPermission(roleId, role.roleCode, permissionId, permission.code, userId);
    }
    // ==========================================
    // GET ROLE-PERMISSION MATRIX
    // ==========================================
    async getPermissionMatrix() {
        // ==========================================
        // GET ACTIVE ROLES
        // ==========================================
        const roles = await roleRepository.findAllActive();
        // ==========================================
        // GET ACTIVE PERMISSIONS
        // ==========================================
        const permissions = await permissionRepository.findAllActive();
        // ==========================================
        // GET ACTIVE MAPPINGS
        // ==========================================
        const rolePermissions = await rolePermissionRepository
            .findAllActive();
        // ==========================================
        // ROLE INDEX MAP
        // ==========================================
        const roleIndex = new Map();
        roles.forEach((role, index) => {
            roleIndex.set(role._id.toString(), index);
        });
        // ==========================================
        // PERMISSION INDEX MAP
        // ==========================================
        const permissionIndex = new Map();
        permissions.forEach((permission, index) => {
            permissionIndex.set(permission._id.toString(), index);
        });
        // ==========================================
        // CREATE MATRIX
        //
        // matrix[permission][role]
        // ==========================================
        const matrix = permissions.map(() => {
            return roles.map(() => false);
        });
        // ==========================================
        // SET ASSIGNED = TRUE
        // ==========================================
        rolePermissions.forEach((item) => {
            const roleId = item.roleId.toString();
            const permissionId = item.permissionId.toString();
            const rIndex = roleIndex.get(roleId);
            const pIndex = permissionIndex.get(permissionId);
            if (rIndex !== undefined &&
                pIndex !== undefined) {
                matrix[pIndex][rIndex] = true;
            }
        });
        // ==========================================
        // RESPONSE
        // ==========================================
        return {
            roles,
            permissions,
            matrix
        };
    }
    // ==========================================
    // UPDATE ROLE-PERMISSION MATRIX
    // ==========================================
    async updatePermissionMatrix(roleId, permissionId, assigned, currentUserId, currentUserPriority) {
        // ==========================================
        // CHECK ROLE
        // ==========================================
        const role = await roleRepository.findById(roleId);
        if (!role ||
            role.audit?.isDeleted === true) {
            throwAppError("ROLE_NOT_FOUND");
        }
        const targetRolePriority = role.priority;
        if (currentUserPriority <= targetRolePriority) {
            throwAppError("INSUFFICIENT_ROLE_PRIORITY");
        }
        // ==========================================
        // CHECK PERMISSION
        // ==========================================
        const permission = await permissionRepository.findById(permissionId);
        if (!permission ||
            permission.audit?.isDeleted === true) {
            throwAppError("PERMISSION_NOT_FOUND");
        }
        // ==========================================
        // FIND EXISTING MAPPING
        // ==========================================
        const existing = await rolePermissionRepository.findMapping(roleId, permissionId);
        // ==========================================
        // ASSIGN
        // ==========================================
        if (assigned === true) {
            // --------------------------------------
            // MAPPING EXISTS
            // --------------------------------------
            if (existing) {
                // Already active
                if (existing.audit?.isActive === true) {
                    throwAppError("ROLE_PERMISSION_ALREADY_EXISTS");
                }
                // Existing but inactive
                // Just activate it
                return await rolePermissionRepository
                    .updatePermissionStatus(roleId, permissionId, true, currentUserId);
            }
            // --------------------------------------
            // MAPPING DOES NOT EXIST
            // --------------------------------------
            return await rolePermissionRepository
                .assignPermission(roleId, role.roleCode, permissionId, permission.code, currentUserId);
        }
        // ==========================================
        // DEASSIGN
        // ==========================================
        if (assigned === false) {
            // --------------------------------------
            // MAPPING DOES NOT EXIST
            // --------------------------------------
            if (!existing) {
                throwAppError("ROLE_PERMISSION_NOT_FOUND");
            }
            // --------------------------------------
            // ALREADY INACTIVE
            // --------------------------------------
            if (existing.audit?.isActive === false) {
                throwAppError("ROLE_PERMISSION_NOT_FOUND");
            }
            // --------------------------------------
            // DEACTIVATE MAPPING
            // --------------------------------------
            return await rolePermissionRepository
                .updatePermissionStatus(roleId, permissionId, false, currentUserId);
        }
        // ==========================================
        // INVALID ASSIGNED VALUE
        // ==========================================
        throwAppError("BAD_REQUEST");
    }
}
export default new RolePermissionService();

import BaseService from "./base.service.js";
import roleRepository from "../repositories/role.repository.js";
import { throwAppError } from "../utils/throwError.js";
class RoleService extends BaseService {
    constructor() {
        super(roleRepository);
    }
    // ==========================================
    // CREATE ROLE
    // ==========================================
    async create(data, files = [], userId) {
        // Normalize values
        const name = data.name?.trim();
        const roleCode = data.roleCode?.trim().toUpperCase();
        // ==========================================
        // CHECK ROLE NAME
        // ==========================================
        if (name) {
            const existingRole = await roleRepository.findByName(name);
            if (existingRole &&
                existingRole.audit?.isDeleted === false) {
                throwAppError("ROLE_ALREADY_EXISTS");
            }
        }
        // ==========================================
        // CHECK ROLE CODE
        // ==========================================
        if (roleCode) {
            const existingRoleCode = await roleRepository.findByRoleCode(roleCode);
            if (existingRoleCode &&
                existingRoleCode.audit?.isDeleted === false) {
                throwAppError("ROLE_ALREADY_EXISTS");
            }
        }
        // ==========================================
        // PRIORITY VALIDATION
        // ==========================================
        if (data.priority === undefined ||
            data.priority === null) {
            throwAppError("INVALID_PRIORITY");
        }
        if (typeof data.priority !== "number" ||
            data.priority < 1 ||
            data.priority > 100) {
            throwAppError("INVALID_PRIORITY");
        }
        // ==========================================
        // PREPARE DATA
        // ==========================================
        const roleData = {
            ...data,
            name,
            roleCode
        };
        // ==========================================
        // CALL BASE SERVICE
        // ==========================================
        return await super.create(roleData, files, userId || "");
    }
    // ==========================================
    // UPDATE ROLE
    // ==========================================
    async update(id, data, files = [], userId) {
        // ==========================================
        // FIND ROLE
        // ==========================================
        const role = await roleRepository.findById(id);
        if (!role) {
            throwAppError("ROLE_NOT_FOUND");
            return;
        }
        // ==========================================
        // SYSTEM ROLE PROTECTION
        // ==========================================
        const isSystemRole = role?.isSystem === true ||
            role?.audit?.isSystem === true;
        if (isSystemRole) {
            throwAppError("SYSTEM_ROLE_CANNOT_BE_UPDATED");
        }
        // ==========================================
        // CHECK NAME DUPLICATE
        // ==========================================
        if (data.name) {
            const name = data.name.trim();
            const existingRole = await roleRepository.findByName(name);
            if (existingRole &&
                existingRole._id.toString() !== id &&
                existingRole.audit?.isDeleted === false) {
                throwAppError("ROLE_ALREADY_EXISTS");
            }
            data.name = name;
        }
        // ==========================================
        // CHECK ROLE CODE DUPLICATE
        // ==========================================
        if (data.roleCode) {
            const roleCode = data.roleCode.trim().toUpperCase();
            const existingRoleCode = await roleRepository.findByRoleCode(roleCode);
            if (existingRoleCode &&
                existingRoleCode._id.toString() !== id &&
                existingRoleCode.audit?.isDeleted === false) {
                throwAppError("ROLE_ALREADY_EXISTS");
            }
            data.roleCode = roleCode;
        }
        // ==========================================
        // PRIORITY VALIDATION
        // ==========================================
        if (data.priority !== undefined) {
            if (typeof data.priority !== "number" ||
                data.priority < 1 ||
                data.priority > 100) {
                throwAppError("INVALID_PRIORITY");
            }
        }
        // ==========================================
        // CALL BASE SERVICE
        // ==========================================
        return await super.update(id, data, files, userId);
    }
    // ==========================================
    // DELETE ROLE
    // ==========================================
    async delete(id, userId) {
        // ==========================================
        // FIND ROLE
        // ==========================================
        const role = await roleRepository.findById(id);
        if (!role) {
            throwAppError("ROLE_NOT_FOUND");
        }
        // ==========================================
        // SYSTEM ROLE PROTECTION
        // ==========================================
        const isSystemRole = role.isSystem === true ||
            role.audit?.isSystem === true;
        if (isSystemRole) {
            throwAppError("SYSTEM_ROLE_CANNOT_BE_DELETED");
        }
        // ==========================================
        // ALREADY DELETED
        // ==========================================
        if (role?.audit?.isDeleted === true) {
            throwAppError("ROLE_ALREADY_DELETED");
        }
        // ==========================================
        // CALL BASE SERVICE
        // ==========================================
        return await super.delete(id, userId);
    }
}
export default new RoleService();

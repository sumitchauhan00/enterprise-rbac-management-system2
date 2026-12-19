import BaseService from "./base.service.js";
import permissionRepository from "../repositories/permission.repository.js";
import { throwAppError } from "../utils/throwError.js";
class PermissionService extends BaseService {
    constructor() {
        super(permissionRepository);
    }
    // ==========================================
    // CREATE PERMISSION
    // ==========================================
    async create(data, files = [], userId) {
        const name = data.name?.trim();
        const code = data.code?.trim().toUpperCase();
        // ==========================================
        // CHECK PERMISSION CODE
        // ==========================================
        if (code) {
            const existingPermission = await permissionRepository.findByCode(code);
            if (existingPermission &&
                existingPermission.audit?.isDeleted === false) {
                throwAppError("PERMISSION_ALREADY_EXISTS");
            }
        }
        // ==========================================
        // VALIDATE NAME
        // ==========================================
        if (!name) {
            throwAppError("INVALID_PERMISSION");
        }
        // ==========================================
        // VALIDATE CODE
        // ==========================================
        if (!code) {
            throwAppError("INVALID_PERMISSION");
        }
        // ==========================================
        // PREPARE DATA
        // ==========================================
        const permissionData = {
            ...data,
            name,
            code
        };
        // ==========================================
        // CREATE
        // ==========================================
        return await super.create(permissionData, files, userId || "");
    }
    // ==========================================
    // UPDATE PERMISSION
    // ==========================================
    async update(id, data, files = [], userId) {
        // ==========================================
        // FIND PERMISSION
        // ==========================================
        const permission = await permissionRepository.findById(id);
        if (!permission) {
            throwAppError("PERMISSION_NOT_FOUND");
        }
        // ==========================================
        // SYSTEM PERMISSION PROTECTION
        // ==========================================
        const isSystemPermission = permission.isSystem === true ||
            permission.audit?.isSystem === true;
        if (isSystemPermission) {
            throwAppError("SYSTEM_PERMISSION_CANNOT_BE_UPDATED");
        }
        // ==========================================
        // CHECK NAME
        // ==========================================
        if (data.name) {
            data.name =
                data.name.trim();
        }
        // ==========================================
        // CHECK CODE DUPLICATE
        // ==========================================
        if (data.code) {
            const code = data.code
                .trim()
                .toUpperCase();
            const existingPermission = await permissionRepository.findByCode(code);
            if (existingPermission &&
                existingPermission._id.toString() !== id &&
                existingPermission.audit?.isDeleted === false) {
                throwAppError("PERMISSION_ALREADY_EXISTS");
            }
            data.code = code;
        }
        // ==========================================
        // UPDATE
        // ==========================================
        return await super.update(id, data, files, userId);
    }
    // ==========================================
    // DELETE PERMISSION
    // ==========================================
    async delete(id, userId) {
        // ==========================================
        // FIND PERMISSION
        // ==========================================
        const permission = await permissionRepository.findById(id);
        if (!permission) {
            throwAppError("PERMISSION_NOT_FOUND");
        }
        // ==========================================
        // SYSTEM PERMISSION PROTECTION
        // ==========================================
        const isSystemPermission = permission.isSystem === true ||
            permission.audit?.isSystem === true;
        if (isSystemPermission) {
            throwAppError("SYSTEM_PERMISSION_CANNOT_BE_DELETED");
        }
        // ==========================================
        // ALREADY DELETED
        // ==========================================
        if (permission.audit?.isDeleted === true) {
            throwAppError("PERMISSION_ALREADY_DELETED");
        }
        // ==========================================
        // SOFT DELETE
        // ==========================================
        return await super.delete(id, userId);
    }
}
export default new PermissionService();

import * as userRepo from "../repositories/user.repository.js";
import roleRepository from "../repositories/role.repository.js";
import { hashPassword } from "../utils/bcrypt.js";
import { throwAppError } from "../utils/throwError.js";
import roleHierarchyService from "./roleHierarchy.service.js";
// ==========================================
// CREATE USER
// ==========================================
export const createUserService = async (data, currentUser) => {
    const { username, email, password, roleId } = data;
    if (!username ||
        !email ||
        !password ||
        !roleId) {
        throwAppError("BAD_REQUEST");
    }
    const role = await roleRepository.findById(roleId);
    if (!role) {
        throwAppError("ROLE_NOT_FOUND");
    }
    roleHierarchyService.canCreate(currentUser.priority, role.priority);
    const usernameExists = await userRepo.findUserByUsername(username);
    if (usernameExists) {
        throwAppError("USERNAME_ALREADY_EXISTS");
    }
    const emailExists = await userRepo.findUserByEmail(email);
    if (emailExists) {
        throwAppError("USER_ALREADY_EXISTS");
    }
    const hashedPassword = await hashPassword(password);
    return await userRepo.createUser({
        username,
        email,
        password: hashedPassword,
        firstName: "",
        lastName: "",
        phoneNumber: "",
        roleId: role._id,
        roleCode: role.roleCode,
        audit: {
            createdBy: currentUser.id
        }
    });
};
// ==========================================
// GET USER BY ID
// ==========================================
export const getUserByIdService = async (userId) => {
    const user = await userRepo.findUserById(userId);
    if (!user) {
        throwAppError("USER_NOT_FOUND");
    }
    return user;
};
// ==========================================
// GET USERS
// ==========================================
export const getUsersService = async (query) => {
    return await userRepo.getUsers(query);
};
// ==========================================
// UPDATE USER
// ==========================================
export const updateUserService = async (userId, data, currentUser) => {
    const targetUser = await userRepo.findActiveUserById(userId);
    if (!targetUser) {
        throwAppError("USER_NOT_FOUND");
    }
    roleHierarchyService.canManage(currentUser.priority, targetUser.roleId.priority);
    return await userRepo.updateUser(userId, {
        ...data,
        "audit.updatedBy": currentUser.id
    });
};
// ==========================================
// DELETE USER
// ==========================================
export const deleteUserService = async (targetUserId, currentUser) => {
    const targetUser = await userRepo.findActiveUserById(targetUserId);
    if (!targetUser) {
        throwAppError("USER_NOT_FOUND");
    }
    if (targetUser.id === currentUser.id) {
        throwAppError("CANNOT_DELETE_SELF");
    }
    roleHierarchyService.canManage(currentUser.priority, targetUser.roleId.priority);
    return await userRepo.softDeleteUser(targetUserId, currentUser.id);
};
// ==========================================
// RESTORE USER
// ==========================================
export const restoreUserService = async (userId, currentUser) => {
    const targetUser = await userRepo.findDeletedUserById(userId);
    if (!targetUser) {
        throwAppError("USER_NOT_FOUND");
    }
    roleHierarchyService.canManage(currentUser.priority, targetUser.roleId.priority);
    return await userRepo.restoreUser(userId, currentUser.id);
};
// ==========================================
// ACTIVATE USER
// ==========================================
export const activateUserService = async (userId, currentUser) => {
    const targetUser = await userRepo.findActiveUserById(userId);
    if (!targetUser) {
        throwAppError("USER_NOT_FOUND");
    }
    if (targetUser.audit.isActive) {
        throwAppError("USER_ALREADY_ACTIVE");
    }
    roleHierarchyService.canManage(currentUser.priority, targetUser.roleId.priority);
    return await userRepo.activateUser(userId, currentUser.id);
};
// ==========================================
// DEACTIVATE USER
// ==========================================
export const deactivateUserService = async (userId, currentUser) => {
    const targetUser = await userRepo.findActiveUserById(userId);
    if (!targetUser) {
        throwAppError("USER_NOT_FOUND");
    }
    if (!targetUser.audit.isActive) {
        throwAppError("USER_ALREADY_DEACTIVATED");
    }
    if (targetUser.id === currentUser.id) {
        throwAppError("CANNOT_DEACTIVATE_SELF");
    }
    roleHierarchyService.canManage(currentUser.priority, targetUser.roleId.priority);
    return await userRepo.deactivateUser(userId, currentUser.id);
};
// ==========================================
// ASSIGN ROLE
// ==========================================
export const assignRoleService = async (userId, roleCode, currentUser) => {
    const targetUser = await userRepo.findActiveUserById(userId);
    if (!targetUser) {
        throwAppError("USER_NOT_FOUND");
    }
    const newRole = await roleRepository.findByRoleCode(roleCode.toUpperCase());
    if (!newRole) {
        throwAppError("ROLE_NOT_FOUND");
    }
    roleHierarchyService.canAssignRole(currentUser.priority, targetUser.roleId.priority, newRole.priority);
    return await userRepo.updateUserRole(userId, newRole._id.toString(), newRole.roleCode, currentUser.id);
};

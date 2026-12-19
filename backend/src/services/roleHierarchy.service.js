import { throwAppError } from "../utils/throwError.js";
class RoleHierarchyService {
    /**
     * Check whether current user can manage target user.
     * Used for:
     * - Update User
     * - Delete User
     * - Restore User
     * - Activate/Deactivate User
     */
    canManage(currentPriority, targetPriority) {
        // Super Admin Bypass
        if (currentPriority === 100) {
            return;
        }
        // Cannot manage same or higher priority role
        if (currentPriority <= targetPriority) {
            throwAppError("INSUFFICIENT_ROLE_PRIORITY");
        }
    }
    /**
     * Check whether current user can create a user with given role.
     */
    canCreate(currentPriority, newRolePriority) {
        if (currentPriority === 100) {
            return;
        }
        if (currentPriority <= newRolePriority) {
            throwAppError("INSUFFICIENT_ROLE_PRIORITY");
        }
    }
    /**
     * Check whether current user can assign a role.
     */
    canAssignRole(currentPriority, targetPriority, newRolePriority) {
        if (currentPriority === 100) {
            return;
        }
        // Cannot change same or higher user
        if (currentPriority <= targetPriority) {
            throwAppError("INSUFFICIENT_ROLE_PRIORITY");
        }
        // Cannot assign same or higher role
        if (currentPriority <= newRolePriority) {
            throwAppError("INSUFFICIENT_ROLE_PRIORITY");
        }
    }
}
export default new RoleHierarchyService();

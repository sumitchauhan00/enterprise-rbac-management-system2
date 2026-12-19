import rolePermissionRepository from "../repositories/rolePermission.repository.js";
import { throwAppError } from "../utils/throwError.js";
class AuthorizationService {
    async hasPermission(roleId, permissionCode) {
        console.log("RoleId:", roleId);
        console.log("Permission:", permissionCode);
        const permission = await rolePermissionRepository.hasPermission(roleId, permissionCode);
        if (!permission || !permission.permissionId) {
            throwAppError("UNAUTHORIZED");
        }
        return true;
    }
}
export default new AuthorizationService();

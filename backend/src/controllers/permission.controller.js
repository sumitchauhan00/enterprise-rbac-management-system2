import BaseController from "./BaseController.js";
import permissionService from "../services/permission.service.js";
class PermissionController extends BaseController {
    constructor() {
        super(permissionService);
    }
}
export default new PermissionController();

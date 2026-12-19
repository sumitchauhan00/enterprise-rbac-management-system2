import BaseController from "./BaseController.js";
import roleService from "../services/role.service.js";
class RoleController extends BaseController {
    constructor() {
        super(roleService);
    }
}
export default new RoleController();

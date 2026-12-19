import BaseRepository from "./BaseRepository.js";
import Role from "../models/Role.model.js";
class RoleRepository extends BaseRepository {
    constructor() {
        super(Role);
    }
    async findByName(name) {
        return await this.model.findOne({
            name, "audit.isDeleted": false
        });
    }
    async findByRoleCode(roleCode) {
        return await this.model.findOne({
            roleCode, "audit.isDeleted": false
        });
    }
    async findById(id) {
        return await Role.findById(id);
    }
    // ==========================================
    // GET ALL ACTIVE ROLES
    // FOR PERMISSION MATRIX
    // ==========================================
    async findAllActive() {
        return await this.model.find({
            "audit.isDeleted": false
        }).select(" roleCode");
    }
}
export default new RoleRepository();

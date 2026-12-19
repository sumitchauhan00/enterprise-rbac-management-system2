import BaseRepository from "./BaseRepository.js";
import permission from "../models/permission.model.js";
class PermissionRepository extends BaseRepository {
    constructor() {
        super(permission);
    }
    async findByCode(code) {
        return await this.model.findOne({
            code, "audit.isDeleted": false
        });
    }
    async findById(id) {
        return await this.model.findOne({
            _id: id,
            "audit.isDeleted": false
        });
    }
    // ==========================================
    // GET ALL ACTIVE PERMISSIONS
    // FOR PERMISSION MATRIX
    // ==========================================
    async findAllActive() {
        return await this.model.find({
            "audit.isDeleted": false
        }).select("code");
    }
}
export default new PermissionRepository();

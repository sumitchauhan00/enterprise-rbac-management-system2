class BaseRepository {
    model;
    constructor(model) {
        this.model = model;
    }
    // ==========================================
    // CREATE
    // ==========================================
    async create(data) {
        return await this.model.create(data);
    }
    // ==========================================
    // FIND ALL
    // ==========================================
    async findAll(filter = {}, options = {}) {
        return await this.model.find(filter, null, options);
    }
    // ==========================================
    // FIND BY ID
    // ==========================================
    async findById(id) {
        return await this.model.findById(id);
    }
    // ==========================================
    // FIND ONE
    // ==========================================
    async findOne(filter) {
        return await this.model.findOne(filter);
    }
    // ==========================================
    // UPDATE
    // ==========================================
    async update(id, data) {
        return await this.model.findByIdAndUpdate(id, data, {
            new: true
        });
    }
    // ==========================================
    // SOFT DELETE
    // ==========================================
    async softDelete(id, deletedBy) {
        return await this.model.findByIdAndUpdate(id, {
            "audit.isDeleted": true,
            "audit.isActive": false,
            "audit.deletedBy": deletedBy,
            "audit.deletedAt": new Date()
        }, {
            new: true
        });
    }
    // ==========================================
    // HARD DELETE
    // ==========================================
    async hardDelete(id) {
        return await this.model.findByIdAndDelete(id);
    }
    // ==========================================
    // EXISTS
    // ==========================================
    async exists(filter) {
        return await this.model.exists(filter);
    }
    // ==========================================
    // COUNT
    // ==========================================
    async count(filter = {}) {
        return await this.model.countDocuments(filter);
    }
}
export default BaseRepository;

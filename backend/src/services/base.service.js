import { throwAppError } from "../utils/throwError.js";
class BaseService {
    repository;
    constructor(repository) {
        this.repository = repository;
    }
    // ==========================================
    // CREATE
    // ==========================================
    async create(data, files = [], userId) {
        console.log(userId, "hello");
        const createData = {
            ...data,
            audit: {
                ...(data.audit || {}),
                createdBy: userId,
                isDeleted: false,
                isActive: true
            }
        };
        return await this.repository.create(createData);
    }
    // ==========================================
    // GET ALL
    // ==========================================
    async getAll(query = {}) {
        return await this.repository.findAll(query);
    }
    // ==========================================
    // GET BY ID
    // ==========================================
    async getById(id) {
        const data = await this.repository.findById(id);
        if (!data) {
            throwAppError("NOT_FOUND");
        }
        return data;
    }
    // ==========================================
    // UPDATE
    // ==========================================
    async update(id, data, files = [], userId) {
        const updateData = {
            ...data,
            "audit.updatedBy": userId
        };
        const updatedData = await this.repository.update(id, updateData);
        if (!updatedData) {
            throwAppError("NOT_FOUND");
        }
        return updatedData;
    }
    // ==========================================
    // DELETE
    // ==========================================
    async delete(id, userId) {
        // console.log(userId)
        const deletedData = await this.repository.softDelete(id, userId);
        if (!deletedData) {
            throwAppError("NOT_FOUND");
        }
        return deletedData;
    }
}
export default BaseService;

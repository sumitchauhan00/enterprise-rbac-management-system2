import BaseService from "./base.service.js";
import categoryRepository from "../repositories/category.repository.js";
import { generateSlug } from "../utils/slug.js";
import { throwAppError } from "../utils/throwError.js";
class CategoryService extends BaseService {
    constructor() {
        super(categoryRepository);
    }
    // ==========================================
    // CREATE CATEGORY
    // ==========================================
    async create(data, files = [], userId) {
        const { name, parentCategory } = data;
        // ==========================================
        // CHECK CATEGORY NAME
        // ==========================================
        const exists = await this.repository.findByName(name);
        if (exists &&
            exists.audit?.isDeleted === false) {
            throwAppError("CATEGORY_ALREADY_EXISTS");
        }
        // ==========================================
        // CHECK PARENT CATEGORY
        // ==========================================
        if (parentCategory) {
            const parent = await this.repository.findById(parentCategory);
            if (!parent ||
                parent.audit?.isDeleted === true) {
                throwAppError("CATEGORY_NOT_FOUND");
            }
        }
        // ==========================================
        // GENERATE SLUG
        // ==========================================
        data.slug = generateSlug(name);
        // ==========================================
        // CREATE
        // ==========================================
        return await super.create(data, files, userId);
    }
    // ==========================================
    // UPDATE CATEGORY
    // ==========================================
    async update(id, data, files = [], userId) {
        // ==========================================
        // FIND CATEGORY
        // ==========================================
        const category = await this.repository.findById(id);
        if (!category ||
            category.audit?.isDeleted === true) {
            throwAppError("CATEGORY_NOT_FOUND");
        }
        // ==========================================
        // GENERATE SLUG + DUPLICATE CHECK
        // ==========================================
        if (data.name) {
            const name = data.name.trim();
            const duplicate = await this.repository.findByName(name);
            if (duplicate &&
                duplicate._id.toString() !== id &&
                duplicate.audit?.isDeleted === false) {
                throwAppError("CATEGORY_ALREADY_EXISTS");
            }
            data.name = name;
            data.slug =
                generateSlug(name);
        }
        // ==========================================
        // CHECK PARENT CATEGORY
        // ==========================================
        if (data.parentCategory) {
            // Prevent category becoming its own parent
            if (data.parentCategory === id) {
                throwAppError("INVALID_PARENT_CATEGORY");
            }
            const parent = await this.repository.findById(data.parentCategory);
            if (!parent ||
                parent.audit?.isDeleted === true) {
                throwAppError("CATEGORY_NOT_FOUND");
            }
        }
        // ==========================================
        // UPDATE
        // ==========================================
        return await super.update(id, data, files, userId);
    }
    // ==========================================
    // DELETE CATEGORY
    // ==========================================
    async delete(id, userId) {
        // ==========================================
        // FIND CATEGORY
        // ==========================================
        const category = await this.repository.findById(id);
        if (!category) {
            throwAppError("CATEGORY_NOT_FOUND");
        }
        // ==========================================
        // ALREADY DELETED
        // ==========================================
        if (category.audit?.isDeleted === true) {
            throwAppError("CATEGORY_ALREADY_DELETED");
        }
        // ==========================================
        // CHECK CHILD CATEGORIES
        // ==========================================
        const children = await this.repository.findChildren(id);
        if (children &&
            children.length > 0) {
            throwAppError("CATEGORY_HAS_CHILDREN");
        }
        // ==========================================
        // SOFT DELETE
        // ==========================================
        return await super.delete(id, userId);
    }
}
export default new CategoryService();

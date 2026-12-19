import BaseRepository from "./BaseRepository.js";
import CategoryModel from "../models/category.model.js";
class CategoryRepository extends BaseRepository {
    constructor() {
        super(CategoryModel);
    }
    async findByName(name) {
        return await this.model.findOne({
            name,
            "audit.isDeleted": false,
        });
    }
    async findBySlug(slug) {
        return await this.model.findOne({
            slug,
            "audit.isDeleted": false,
        });
    }
    async findAll(filter = {}, options = {}) {
        return await this.model.find({
            ...filter,
            "audit.isDeleted": false,
        }, null, options);
    }
    async findById(id) {
        return await this.model.findOne({
            _id: id,
            "audit.isDeleted": false,
        });
    }
    async update(id, data) {
        return await this.model.findOneAndUpdate({
            _id: id,
            "audit.isDeleted": false,
        }, data, {
            new: true,
        });
    }
    async exists(filter) {
        return await this.model.exists({
            ...filter,
            "audit.isDeleted": false,
        });
    }
    async count(filter = {}) {
        return await this.model.countDocuments({
            ...filter,
            "audit.isDeleted": false,
        });
    }
    async findChildren(parentCategory) {
        return await this.model.find({
            parentCategory,
            "audit.isDeleted": false
        });
    }
}
export default new CategoryRepository();

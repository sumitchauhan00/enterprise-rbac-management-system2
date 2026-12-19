import BaseRepository from "./BaseRepository.js";
import Product from "../models/Product.model.js";
class ProductRepository extends BaseRepository {
    constructor() {
        super(Product);
    }
    async findByCategory(categoryId) {
        return await this.model.find({
            category: categoryId,
            "audit.isDeleted": false,
        });
    }
    async search(keyword) {
        return await this.model.find({
            name: {
                $regex: keyword,
                $options: "i",
            },
            "audit.isDeleted": false,
        });
    }
}
export default new ProductRepository();

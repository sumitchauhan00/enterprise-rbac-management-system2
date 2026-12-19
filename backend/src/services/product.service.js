import BaseService from "./base.service.js";
import productRepository from "../repositories/product.repository.js";
import { throwAppError } from "../utils/throwError.js";
import { uploadOnCloudinary } from "../utils/cloudinary.js";
class ProductService extends BaseService {
    constructor() {
        super(productRepository);
    }
    async create(data, files = [], userId) {
        const exists = await this.repository.findOne({
            name: data.name,
            "audit.isDeleted": false,
        });
        if (exists) {
            throwAppError("PRODUCT_ALREADY_EXISTS");
        }
        if (files && files.length > 0) {
            const uploadedImages = await Promise.all(files.map((file) => uploadOnCloudinary(file.path)));
            // Filter out any failed uploads (where Cloudinary returned null)
            const successfulUploads = uploadedImages.filter(image => image !== null);
            // Throw error if files were provided but all failed to upload
            if (successfulUploads.length === 0) {
                throwAppError("FILE_UPLOAD_FAILED");
            }
            data.images = successfulUploads.map(image => ({
                publicId: image.public_id,
                url: image.secure_url,
            }));
        }
        return await super.create(data, files, userId);
    }
    async delete(id) {
        const product = await this.repository.findById(id);
        if (!product || product.audit?.isDeleted) {
            throwAppError("PRODUCT_NOT_FOUND");
        }
        return await this.repository.softDelete(id);
    }
    async getById(id) {
        const product = await this.repository.findById(id);
        if (!product || product.audit.isDeleted) {
            throwAppError("PRODUCT_NOT_FOUND");
        }
        return product;
    }
}
export default new ProductService();

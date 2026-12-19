import BaseController from "./BaseController.js";
import productService from "../services/product.service.js";
class ProductController extends BaseController {
    constructor() {
        super(productService);
    }
}
export default new ProductController();

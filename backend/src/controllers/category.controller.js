import BaseController from "./BaseController.js";
import categoryService from "../services/category.service.js";
class CategoryController extends BaseController {
    constructor() {
        super(categoryService);
    }
}
export default new CategoryController();

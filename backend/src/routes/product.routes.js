import express from "express";
import productController from "../controllers/product.controller.js";
import upload from "../middlewares/multer.middleware.js";
import validate from "../middlewares/validation.middleware.js";
import { createProductValidation, updateProductValidation, productIdValidation, } from "../validations/product.validation.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import authorize from "../middlewares/authorization.middleware.js";
const router = express.Router();
// Create Product
router.post("/", authMiddleware, authorize("CREATE_PRODUCT"), upload.array("images", 5), createProductValidation, validate, productController.create);
// Get All Products
router.get("/", authMiddleware, authorize("VIEW_PRODUCT"), productController.getAll);
// Get Product By Id
router.get("/:id", authMiddleware, authorize("VIEW_PRODUCT"), productIdValidation, validate, productController.getById);
// Update Product
router.put("/:id", authMiddleware, authorize("UPDATE_PRODUCT"), upload.array("images", 5), updateProductValidation, validate, productController.update);
// Delete Product
router.delete("/:id", authMiddleware, authorize("DELETE_PRODUCT"), productIdValidation, validate, productController.delete);
export default router;

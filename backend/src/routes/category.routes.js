import express from "express";
import categoryController from "../controllers/category.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import authorize from "../middlewares/authorization.middleware.js";
import { validationMiddleware } from "../middlewares/validation.middleware.js";
import { createCategoryValidation, updateCategoryValidation, categoryIdValidation } from "../validations/category.validation.js";
const router = express.Router();
// ==========================================
// GET ALL CATEGORIES
// GET /api/v1/categories
// Permission: READ_CATEGORY
// ==========================================
router.get("/", authMiddleware, authorize("VIEW_CATEGORY"), categoryController.getAll);
// ==========================================
// GET CATEGORY BY ID
// GET /api/v1/categories/:id
// Permission: READ_CATEGORY
// ==========================================
router.get("/:id", authMiddleware, authorize("VIEW_CATEGORY"), categoryIdValidation, validationMiddleware, categoryController.getById);
// ==========================================
// CREATE CATEGORY
// POST /api/v1/categories
// Permission: CREATE_CATEGORY
// ==========================================
router.post("/", authMiddleware, authorize("CREATE_CATEGORY"), createCategoryValidation, validationMiddleware, categoryController.create);
// ==========================================
// UPDATE CATEGORY
// PUT /api/v1/categories/:id
// Permission: UPDATE_CATEGORY
// ==========================================
router.put("/:id", authMiddleware, authorize("UPDATE_CATEGORY"), updateCategoryValidation, validationMiddleware, categoryController.update);
// ==========================================
// DELETE CATEGORY
// DELETE /api/v1/categories/:id
// Permission: DELETE_CATEGORY
// ==========================================
router.delete("/:id", authMiddleware, authorize("DELETE_CATEGORY"), categoryIdValidation, validationMiddleware, categoryController.delete);
export default router;

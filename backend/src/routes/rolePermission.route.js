import express from "express";
import rolePermissionController from "../controllers/rolePermission.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import authorize from "../middlewares/authorization.middleware.js";
import { validationMiddleware } from "../middlewares/validation.middleware.js";
import { assignPermissionValidation, getRolePermissionByIdValidation, updateRolePermissionValidation, removePermissionValidation } from "../validations/rolePermission.validation.js";
const router = express.Router();
// ==========================================
// GET ROLE-PERMISSION MATRIX
// GET /api/v1/role-permissions/matrix
// ==========================================
router.get("/matrix", authMiddleware, authorize("VIEW_ROLE_PERMISSION"), rolePermissionController.getPermissionMatrix);
// ==========================================
// UPDATE ROLE-PERMISSION MATRIX
// PATCH /api/v1/role-permissions/matrix
// ==========================================
router.patch("/matrix", authMiddleware, authorize("UPDATE_ROLE_PERMISSION"), validationMiddleware, rolePermissionController.updatePermissionMatrix);
// ==========================================
// CREATE ROLE PERMISSION
// POST /api/v1/role-permissions
// ==========================================
router.post("/", authMiddleware, authorize("CREATE_ROLE_PERMISSION"), assignPermissionValidation, validationMiddleware, rolePermissionController.create);
// ==========================================
// GET ALL ROLE PERMISSIONS
// GET /api/v1/role-permissions
// ==========================================
router.get("/", authMiddleware, authorize("VIEW_ROLE_PERMISSION"), rolePermissionController.getAll);
// ==========================================
// GET ROLE PERMISSION BY ID
// GET /api/v1/role-permissions/:id
// ==========================================
router.get("/:id", authMiddleware, authorize("VIEW_ROLE_PERMISSION"), getRolePermissionByIdValidation, validationMiddleware, rolePermissionController.getById);
// ==========================================
// UPDATE ROLE PERMISSION
// PUT /api/v1/role-permissions/:id
// ==========================================
router.put("/:id", authMiddleware, authorize("UPDATE_ROLE_PERMISSION"), updateRolePermissionValidation, validationMiddleware, rolePermissionController.update);
// ==========================================
// DELETE ROLE PERMISSION
// DELETE /api/v1/role-permissions/:id
// ==========================================
router.delete("/:id", authMiddleware, authorize("DELETE_ROLE_PERMISSION"), removePermissionValidation, validationMiddleware, rolePermissionController.delete);
export default router;

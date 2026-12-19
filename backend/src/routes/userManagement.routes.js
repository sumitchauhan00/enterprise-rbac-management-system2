import express from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import authorize from "../middlewares/authorization.middleware.js";
import validationMiddleware from "../middlewares/validation.middleware.js";
import * as userManagementController from "../controllers/userManagement.controller.js";
import { createUserValidation, getUsersValidation, getUserByIdValidation, updateUserValidation, deleteUserValidation, restoreUserValidation, activateUserValidation, deactivateUserValidation, assignRoleValidation } from "../validations/userManagement.validation.js";
const router = express.Router();
// ==========================================
// CREATE USER
// POST /api/users
// ==========================================
router.post("/", authMiddleware, authorize("CREATE_USER"), createUserValidation, validationMiddleware, userManagementController.createUserController);
// ==========================================
// GET ALL USERS
// GET /api/users
// ==========================================
router.get("/", authMiddleware, authorize("VIEW_USER"), getUsersValidation, validationMiddleware, userManagementController.getUsersController);
// ==========================================
// GET USER BY ID
// GET /api/users/:id
// ==========================================
router.get("/:id", authMiddleware, authorize("VIEW_USER"), getUserByIdValidation, validationMiddleware, userManagementController.getUserByIdController);
// ==========================================
// UPDATE USER
// PUT /api/users/:id
// ==========================================
router.put("/:id", authMiddleware, authorize("UPDATE_USER"), updateUserValidation, validationMiddleware, userManagementController.updateUserController);
// ==========================================
// DELETE USER
// DELETE /api/users/:id
// ==========================================
router.delete("/:id", authMiddleware, authorize("DELETE_USER"), deleteUserValidation, validationMiddleware, userManagementController.deleteUserController);
// ==========================================
// RESTORE USER
// PATCH /api/users/:id/restore
// ==========================================
router.patch("/:id/restore", authMiddleware, authorize("RESTORE_USER"), restoreUserValidation, validationMiddleware, userManagementController.restoreUserController);
// ==========================================
// ACTIVATE USER
// PATCH /api/users/:id/activate
// ==========================================
router.patch("/:id/activate", authMiddleware, authorize("ACTIVATE_USER"), activateUserValidation, validationMiddleware, userManagementController.activateUserController);
// ==========================================
// DEACTIVATE USER
// PATCH /api/users/:id/deactivate
// ==========================================
router.patch("/:id/deactivate", authMiddleware, authorize("DEACTIVATE_USER"), deactivateUserValidation, validationMiddleware, userManagementController.deactivateUserController);
// ==========================================
// ASSIGN ROLE
// PATCH /api/users/:id/assign-role
// ==========================================
router.patch("/:id/assign-role", authMiddleware, authorize("ASSIGN_ROLE"), assignRoleValidation, validationMiddleware, userManagementController.assignRoleController);
export default router;

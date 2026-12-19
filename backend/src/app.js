import express from "express";
import authRouter from "./routes/auth.routes.js";
import userRoute from "./routes/user.routes.js";
import errorHandler from "./middlewares/errorHandler.middleware.js";
import HTTP_STATUS from "./enums/httpStatus.enum.js";
import RESPONSE_MESSAGE from "./enums/responseMessage.js";
import productRoutes from "./routes/product.routes.js";
import fs from "fs";
import roleRoutes from "./routes/role.route.js";
import permissionRoutes from "./routes/permission.route.js";
import rolePermissionRoutes from "./routes/rolePermission.route.js";
import categoryRoutes from "./routes/category.routes.js";
import usermanagementRoute from "./routes/userManagement.routes.js";
import languageMiddleware from "./middlewares/language.middleware.js";
import cors from "cors";
const packageJson = JSON.parse(fs.readFileSync("./package.json", "utf-8"));
const app = express();
// CORS configuration
app.use(cors({
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
}));
// ==========================================
// BODY PARSERS
// ==========================================
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static("public/uploads"));
// ==========================================
// LANGUAGE MIDDLEWARE
// ==========================================
app.use(languageMiddleware);
// ==========================================
// HEALTH CHECK
// ==========================================
app.get("/health", (req, res) => {
    res.status(HTTP_STATUS.OK).json({
        message: RESPONSE_MESSAGE.COMMON.HEALTH_CHECK,
        version: packageJson.version
    });
});
// ==========================================
// ROUTES
// ==========================================
app.use("/api/auth", authRouter);
app.use("/api", userRoute);
app.use("/api/users", usermanagementRoute);
app.use("/api/products", productRoutes);
app.use("/api/v1/roles", roleRoutes);
app.use("/api/v1/permissions", permissionRoutes);
app.use("/api/v1/role-permissions", rolePermissionRoutes);
app.use("/api/v1/categories", categoryRoutes);
// ==========================================
// ERROR HANDLER
// ==========================================
app.use(errorHandler);
// ==========================================
// TEST LANGUAGE ROUTE
// ==========================================
// import {
//     getTranslations,
//     translate
// } from "./utils/translation.js";
// import {
//     LANGUAGE
// } from "./enums/language.enum.js";
// app.get("/test-language", (req, res) => {
//     console.log(
//         translate(
//             "ROLE.NOT_FOUND",
//             LANGUAGE.EN
//         )
//     );
//     console.log(
//         translate(
//             "ROLE.NOT_FOUND",
//             LANGUAGE.HI
//         )
//     );
//     console.log(
//         translate(
//             "ROLE.NOT_FOUND",
//             LANGUAGE.GU
//         )
//     );
//     res.json({
//         language:
//             req.language,
//         translations:
//             getTranslations(
//                 req.language
//             )
//     });
// });
export default app;

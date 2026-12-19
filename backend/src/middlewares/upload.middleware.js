import multer from "multer";
import path from "path";
import fs from "fs";
import { throwAppError } from "../utils/throwError.js";
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadDir = "public/uploads/profile/";
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
        const fileExtension = path.extname(file.originalname);
        const fileNameWithoutExt = path.basename(file.originalname, fileExtension).replace(/\s+/g, "_");
        cb(null, `${fileNameWithoutExt}-${uniqueSuffix}${fileExtension}`);
    }
});
const fileFilter = (req, file, cb) => {
    const allowedMimeTypes = ["image/jpeg", "image/png", "image/jpg"];
    if (allowedMimeTypes.includes(file.mimetype)) {
        cb(null, true);
    }
    else {
        try {
            throwAppError("INVALID_FILE_TYPE");
        }
        catch (err) {
            cb(err instanceof Error ? err : new Error("Invalid file type"));
        }
    }
};
const upload = multer({
    storage,
    fileFilter,
    limits: { fileSize: 2 * 1024 * 1024 }
}).single("profilePicture");
const uploadProfilePicture = (req, res, next) => {
    upload(req, res, function (err) {
        if (err) {
            if (err.code === "LIMIT_FILE_SIZE") {
                try {
                    throwAppError("FILE_TOO_LARGE");
                }
                catch (sizeErr) {
                    return next(sizeErr);
                }
            }
            return next(err);
        }
        next();
    });
};
export default uploadProfilePicture;

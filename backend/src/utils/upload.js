import path from "path";
export const getFileExtension = (filename) => {
    return path.extname(filename);
};
export const generateFileName = (file) => {
    return `${Date.now()}-${file.originalname}`;
};

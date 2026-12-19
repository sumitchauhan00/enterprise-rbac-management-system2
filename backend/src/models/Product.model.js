import mongoose from "mongoose";
import { auditSchema } from "./audit.model.js";
const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    description: {
        type: String,
        trim: true,
    },
    price: {
        type: Number,
        required: true,
        min: 0,
    },
    stock: {
        type: Number,
        default: 0,
        min: 0,
    },
    categoryId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
        required: true,
    },
    images: [
        {
            publicId: {
                type: String,
                required: true,
            },
            url: {
                type: String,
                required: true,
                trim: true,
            },
        },
    ],
    // Embedded Schema pass karein
    audit: {
        type: auditSchema,
        default: () => ({}),
    },
}, {
    timestamps: true,
});
const Product = mongoose.model("Product", productSchema);
export default Product;

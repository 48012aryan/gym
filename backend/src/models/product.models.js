import mongoose, { Schema } from "mongoose";

const productSchema = new Schema(
    {
        Name: {
            type: String,
            required: true,
            trim: true,
            index: true,
        },
        Price: {
            type: Number,
            required: true,
            trim: true,
            index: true,
        },
        ImageUrl: {
            type: String,
            required: true,
            trim: true,
            index: true,
        },
    },
    {
        timestamps: true,
    }
);


export const Products = mongoose.model("Product", productSchema);
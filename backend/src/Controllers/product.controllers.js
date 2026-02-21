import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { Products } from "../models/product.models.js";

const getProducts = asyncHandler(async (req, res) => {
    try {
        const allProducts = await Products.find();
        return res.status(200).json(new ApiResponse(200, allProducts));
    } catch (error) {
        throw new ApiError(500, "Something went wrong!! try after sometime.");
    }
});

const getProductById = asyncHandler(async (req, res) => {
    try {
        const productId = req.params.id;
        const product = await Products.findById(productId);
        return res.status(200).json(new ApiResponse(200, product));
    } catch (error) {
        throw new ApiError(500, "Something went wrong!! try after sometime.");
    }
});


const createProduct = asyncHandler(async (req, res) => {
    const { name, price, imageUrl } = req.body;

    if (
        [name, price, imageUrl].some(
            (field) => field?.toString()?.trim() === ""
        )
    ) {
        throw new ApiError(400, "All fields are required");
    }

    const product = await Products.create({
        Name: name,
        Price: price,
        ImageUrl: imageUrl
    });

    const createdUser = await Products.findById(product._id);
    if (!createdUser) {
        throw new ApiError(500, "Something went wrong while creating product");
    }

    return res
        .status(201)
        .json(new ApiResponse(200, createdUser, "Product created Successfully"));
});

const updateProduct = asyncHandler(async (req, res) => {
    const productId = req.params.id;
    const { name, price, imageUrl } = req.body;

    if (
        [name, price, imageUrl].some(
            (field) => field?.toString()?.trim() === ""
        )
    ) {
        throw new ApiError(400, "All fields are required");
    }

    const product = await Products.findById(productId);
    if (!product) {
        throw new ApiError(404, "Product not found!");
    }

    try {
        const result = await Products.updateOne({ _id: productId }, {
            $set: {
                Name: name,
                Price: price,
                ImageUrl: imageUrl,
            }
        });

        if (result.matchedCount > 0) {
            return res
                .status(204)
                .json(new ApiResponse(204, product, "Product updated Successfully"));
        }
        else {
            return res
                .status(404)
                .json(new ApiResponse(404, product, "Product not found"));
        }
    } catch (error) {
        throw new ApiError(500, "Somthing went wrong, try after sometime!");
    }
})

const deleteProduct = asyncHandler(async (req, res) => {
    const productId = req.params.id;

    try {
        const product = await Products.findById(productId);
        if (!product) {
            throw new ApiError(500, "Something went wrong while creating product");
        }

        await Products.deleteOne(product);
        return res.status(200).json(new ApiResponse(200, true));
    } catch (error) {
        throw new ApiError(500, "Something went wrong while deleting product");
    }
})

export {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
}
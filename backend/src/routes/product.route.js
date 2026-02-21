import { Router } from "express";
import { createProduct, getProducts, deleteProduct, updateProduct, getProductById } from "../Controllers/product.controllers.js";

const router = Router()

router.route("/").get(getProducts)
router.route("/:id").get(getProductById)
router.route("/").post(createProduct)
router.route("/:id").put(updateProduct)
router.route("/:id").delete(deleteProduct)

export default router

import express from "express"
import {
 getproduct,
 creatProduct,
 updateProduct,
 partialUpdate,
 deleteProduct
} from "../controllers/product_control.js"

const router = express.Router()

// also defining the product routes

router.get("/" , getproduct)
router.post("/" , creatProduct)
router.put("/:id" , updateProduct)
router.patch("/:id" , partialUpdate)
router.delete("/:id" , deleteProduct)

export default router
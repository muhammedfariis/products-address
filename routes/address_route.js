import express from "express"
import {
 readAddress,
 creatAddress,
 updateAddress,
 patchAddress,
 deleteAddress
} from "../controllers/address_control.js"

const router = express.Router()

// declaring or setuping  each routes

router.get("/" , readAddress)
router.post("/" , creatAddress)
router.put("/:id" , updateAddress)
router.patch("/:id" , patchAddress)
router.delete("/:id" , deleteAddress)


export default router 
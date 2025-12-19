import express from "express"
import { productController } from "./product.controller"
import { authMidleware } from "../../midlewares/auth.midleware"
import { authAdmin } from "../../midlewares/authAdmin.midleware"
import { logMidleware } from "../../midlewares/log.midleware"
import { adminRouter } from "../Admin/admin.route"
import { uploadMidleware } from "../../uploadFunctions/upload.midlewares"

export const productRouter = express.Router()

productRouter.get('/getAll', productController.getAll)
productRouter.get('/getById/:id', productController.getById)
productRouter.get('/search', productController.search)

// Admin Products control
adminRouter.post('/products/save',logMidleware("POST-byAdmin", 'Product'),authMidleware, authAdmin, uploadMidleware,productController.save)
adminRouter.delete('/products/delete/:id',logMidleware("DELETE-byAdmin", 'Product'),authMidleware, authAdmin, productController.delete)
adminRouter.put('/products/update/:id',logMidleware("PUT-byAdmin", 'Product'),authMidleware, authAdmin, uploadMidleware ,productController.update)
adminRouter.get('/products/getAll',authMidleware, authAdmin, productController.getAll)
adminRouter.put('/products/isAtive/:id',authMidleware, authAdmin, productController.isAtive)
// logMidleware("GET", 'Product')
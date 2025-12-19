import express from "express"
import { authMidleware } from "../../midlewares/auth.midleware"
import { authAdmin } from "../../midlewares/authAdmin.midleware"
import { productController } from "../Product/product.controller"
import { userController } from "../User/user.controller"
import { adminController } from "./admin.controller"
import { logMidleware } from "../../midlewares/log.midleware"
import { uploadMidleware } from "../../uploadFunctions/upload.midlewares"

export const adminRouter = express.Router()



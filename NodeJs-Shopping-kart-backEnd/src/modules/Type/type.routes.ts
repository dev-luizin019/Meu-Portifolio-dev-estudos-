import express from "express"
import { typeController } from "./type.controller"
import { authMidleware } from "../../midlewares/auth.midleware"
import { authAdmin } from "../../midlewares/authAdmin.midleware"

export const typeRouter = express.Router()

// Admin Types control
typeRouter.post('/save',authMidleware, authAdmin, typeController.save)
typeRouter.delete('/delete/:id',authMidleware, authAdmin, typeController.delete)
typeRouter.get('/getAll',authMidleware, authAdmin, typeController.getAll)
typeRouter.put('/update/:id',authMidleware, authAdmin, typeController.update)
import express from "express"
import { cartController } from "./cart.controller"
import { authMidleware } from "../../midlewares/auth.midleware"
import { logMidleware } from "../../midlewares/log.midleware"

export const cartRouter = express.Router()

cartRouter.post('/addCartItem',logMidleware("POST", 'Cart'),authMidleware, cartController.addCartItem)
cartRouter.delete('/removeCartItem', logMidleware("DELETE", 'Cart'),authMidleware,cartController.removeCartItem)
cartRouter.get('/viewCart',authMidleware,cartController.getCart)
cartRouter.delete('/cleanCart', logMidleware("DELETE", 'Cart'),authMidleware,cartController.cleanCart)
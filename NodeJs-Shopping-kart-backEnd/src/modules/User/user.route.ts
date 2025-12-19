import express from "express" 
import { userController } from "./user.controller"
import { logMidleware } from "../../midlewares/log.midleware"
import { authMidleware } from "../../midlewares/auth.midleware"
import { adminRouter } from "../Admin/admin.route"
import { authAdmin } from "../../midlewares/authAdmin.midleware"
import { adminController } from "../Admin/admin.controller"
export const userRouter = express.Router()

userRouter.get('/getById/:id', userController.getById)
userRouter.post('/save', logMidleware("CREATE", 'User'), userController.save )
userRouter.put('/update/:id',logMidleware("UPDATE", "User"), authMidleware ,userController.update)
userRouter.delete('/delete/:id',logMidleware("DELETE", "User") ,userController.delete)
userRouter.post('/login',logMidleware("LOGIN", "User") ,userController.login)
userRouter.get('/welcome',authMidleware ,userController.welcome)
userRouter.get('/logout',logMidleware("LOGOUT", "User") ,userController.logout)

// Admin  User control
adminRouter.get('/users/getAll',logMidleware("GET-byAdmin", 'User'),authMidleware, authAdmin, userController.getAll )
adminRouter.delete('/users/userBan/:id',logMidleware("DELETE-byAdmin", 'User'),authMidleware, authAdmin, adminController.userBan)


// busca por tags search (revisar)
//por fim criar front-end funcional 
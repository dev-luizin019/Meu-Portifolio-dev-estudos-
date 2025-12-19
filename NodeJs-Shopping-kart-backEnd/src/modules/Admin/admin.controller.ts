import { Response, Request } from "express"
import { adminService } from "./admin.service"
import { HttpError } from "../../errors/HttpError"

export const adminController = {
    userBan: async (req:Request,res:Response)=>{
        try {
            const id =Number(req.params.id)
            const user = await adminService.banUser(id)
            res.status(200).json(user)
        } catch (error) {
            throw new HttpError(500, `${error}`)
        }
    }
}
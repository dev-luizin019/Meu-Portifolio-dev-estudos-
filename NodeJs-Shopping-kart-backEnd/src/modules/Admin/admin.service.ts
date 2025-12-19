import { status } from "@prisma/client"
import { HttpError } from "../../errors/HttpError"
import { User } from "../User/user.model"
import { Admin } from "./admin.model"

export const adminService = {
    banUser: async (userId:number)=>{
        if(!userId){
            throw new HttpError(422, 'Informe o id do usuário')
        }
        const user = await User.getById(userId)
        if(!user){
            throw new HttpError(404, 'Usuário não encontrado')
        }
        if(user.role === "ADMIN"){
            throw new HttpError(404, 'Não é possível banir administradores')
        }
        let status:status = "ONLINE"

        if(user.status === "ONLINE"){
            status = "BANNED"
        }
        const userBan = await Admin.banUser(userId, status)

        if(!userBan){
            throw new HttpError(400, 'Erro ao banir usuáiro')
        }
        return userBan
    }
}
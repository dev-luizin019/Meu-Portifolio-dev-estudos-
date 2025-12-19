import { status } from "@prisma/client";
import { prisma } from "../../database";
import { iUserData } from "../User/user.dto";

export class Admin {
    static async banUser(userId:number, status: status){
        const ban = await prisma.user.update({
            where: {id: userId},
            data:{
                status
            }
        })
        return ban
    }
}
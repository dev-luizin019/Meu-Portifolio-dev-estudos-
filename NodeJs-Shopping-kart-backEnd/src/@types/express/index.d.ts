import { status, User } from "@prisma/client";

declare global{
    namespace Express {
        interface Request {
            user?: {
                id?: number,
            }, 
            email?: string,
            name?:string,
            title?:string,
            price?:number,
            userAuthenticate: {
                id: number,
                status: string,
                role: string
            }
        }
    }
}
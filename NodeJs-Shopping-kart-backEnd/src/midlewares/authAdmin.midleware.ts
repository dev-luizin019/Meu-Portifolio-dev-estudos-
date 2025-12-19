import { Request, Response, NextFunction } from "express";
import { HttpError } from "../errors/HttpError";

export async function authAdmin(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    if(!req.userAuthenticate){
        throw new HttpError(401, 'Usuario não autenticado')
    }
    const role = req.userAuthenticate.role;

    if (role != "ADMIN") {
      throw new HttpError(403, "Acesso restrito á administradores");
    }
    next();
  } catch (error) {
    throw new HttpError(403, `${error}`);
  }
}

import { Request, Response, NextFunction } from "express";
import { HttpError } from "../errors/HttpError";
import jwt from "jsonwebtoken";

export interface decodedToken {
  id: number;
  status: string;
  role: string
}
export async function authMidleware(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const autorization = req.headers.authorization;
  // console.log(autorization)
  if (!autorization) {
    throw new HttpError(400, "Erro de 'autorization'");
  }
  const token = autorization.split(" ")[1];
  if(!token){
     throw new HttpError(404, `Invalid "token"!`);
  }
  try {
    const secretKey = process.env.JWT_SECRET_KEY;
    if (!secretKey) {
      throw new HttpError(404, `Invalid "secretKey"`);
    }
    const decodedToken = jwt.verify(token, secretKey) as decodedToken;

    req.userAuthenticate = decodedToken;
    next();
  } catch (error) {
    throw new HttpError(400, "Erro de autenticação" + error);
  }
}

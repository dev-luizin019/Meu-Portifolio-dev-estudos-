import { Request, Response, NextFunction } from "express";
import { HttpError } from "../errors/HttpError";

export function errorMidleware(
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
) {
  if (error) {
    if (error instanceof HttpError) {
        console.log(error)
      return  res.status(error.status).json({mesage: error.message})
    } else {
        console.log(error)
      return  res.status(400).json({mesage: error.message})
    }
  } else {
    next()
  }
}

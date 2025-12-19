import path from "path";
import fs from "fs";
import multer from "multer";
import { v4 } from "uuid";
import { HttpError } from "../errors/HttpError";
import {Response, Request, NextFunction } from "express";

export const uploadDir = path.join(__dirname, "..", "..","uploads");
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const uploadName = `${v4()}${ext}`;
    cb(null, uploadName);
  },
});
export const upload = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = ["image/jpeg", "image/png", "image/jpg", "image/webp"];
    if (!allowed.includes(file.mimetype)) {
      return cb(
        new HttpError(422, "Imagem deve ser [.jpeg, .png, .jpg, .webp]")
      );
    }
    cb(null, true);
  },
});

export function uploadMidleware(req:Request, res:Response, next: NextFunction){
upload.single("image")(req, res, async (err) => {
        if (err) {
          throw new HttpError(500, `Erro no upload da imagem`);
        }
      next()
      });
}

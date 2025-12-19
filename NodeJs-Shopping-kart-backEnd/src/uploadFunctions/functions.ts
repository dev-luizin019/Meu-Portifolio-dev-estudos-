import path from "path";
import fs from "fs";
import { uploadDir } from "./upload.midlewares";

export function builImageUrl(fileName?: string | null){
     if(!fileName) return null
     const imageUrl = `/uploads/${fileName}`
     return imageUrl
}


export function deleteFileExists(fileName?: string | null){
    if(!fileName) return

    const filePath = path.join(uploadDir, fileName)
    if(fs.existsSync(filePath)){
         fs.unlinkSync(filePath)
         return
    }
}
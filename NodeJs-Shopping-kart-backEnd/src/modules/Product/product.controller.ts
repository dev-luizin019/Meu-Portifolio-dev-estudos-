import { Response, Request } from "express";
import { productService } from "./product.service";
import { HttpError } from "../../errors/HttpError";
import { Product } from "./product.model";
import { upload } from "../../uploadFunctions/upload.midlewares";
import { builImageUrl } from "../../uploadFunctions/functions";

export const productController = {
  getAll: async (req: Request, res: Response) => {
    try {
      const products = await productService.getAll();
      res.status(200).json({ mesage: products });
    } catch (error) {
      throw new HttpError(500, `${error}`);
    }
  },
  save: async (req: Request, res: Response) => {
    try {
      
      const fileName = `${req.file?.filename}`;
      console.log(req.body);
      const data = {
        title: req.body.title,
        content: req.body.content,
        price: Number(req.body.price),
        quantity: Number(req.body.quantity),
        type: req.body["type.id"]
          ? { id: Number(req.body["type.id"]) }
          : { name: req.body["type.name"] },
      };
      const newProduct = await productService.save(data, fileName);
      res.status(200).json({ mesage: newProduct });
    } catch (error) {
      throw new HttpError(500, `${error}`);
    }
  },
  getById: async (req: Request, res: Response) => {
    try {
      const id = Number(req.params.id);
      const product = await productService.getById(id);
      res.status(200).json({ mesage: product });
    } catch (error) {
      throw new HttpError(500, `${error}`);
    }
  },
  update: async (req: Request, res: Response) => {
    let fileName = undefined;
    if (req.file) {
      fileName = `${req.file?.filename}`;
    }
    try {
      const id = Number(req.params.id);
      const data = {
        title: req.body.title || undefined,
        content: req.body.content || undefined,
        price: Number(req.body.price) || undefined,
        quantity: Number(req.body.quantity) || undefined,
        type: req.body["type.id"]
          ? { id: Number(req.body["type.id"]) }
          : { name: req.body["type.name"] },
      };
      const update = await productService.update(id, data, fileName);
      res.status(200).json({ mesage: update });
    } catch (error) {
      throw new HttpError(500, `${error}`);
    }
  },
  delete: async (req: Request, res: Response) => {
    try {
      const id = Number(req.params.id);
      const del = await productService.delete(id);
      res.status(200).json({ mesage: del });
    } catch (error) {
      throw new HttpError(500, `${error}`);
    }
  },
  
  isAtive: async (req: Request, res: Response) => {
    try {
      const id = Number(req.params.id)
      const isAtive = await productService.isAtive(id)
      res.status(200).json({ mesage: isAtive });
    } catch (error) {
      throw new HttpError(500, `${error}`);
    }
  },

  search: async (req: Request, res: Response) => {},
};

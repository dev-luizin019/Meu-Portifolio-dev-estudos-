import { Response, Request, NextFunction } from "express";
import { typeService } from "./type.service";
export const typeController = {
  save: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const newType = await typeService.save(req.body);
      res.status(202).json({ mesage: newType });
    } catch (error) {
      next(error);
    }
  },
  getAll: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const types = await typeService.getAll();
      res.status(202).json({ mesage: types });
    } catch (error) {
      next(error);
    }
  },
  delete: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = Number(req.params.id);
      const del = await typeService.delete(id);
      res.status(202).json({ mesage: del });
    } catch (error) {
      next(error);
    }
  },
  update: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = req.body;
      const id = Number(req.params.id);
      const update = await typeService.update(id, data);
      res.status(202).json({ mesage: update });
    } catch (error) {
      next(error);
    }
  },
};

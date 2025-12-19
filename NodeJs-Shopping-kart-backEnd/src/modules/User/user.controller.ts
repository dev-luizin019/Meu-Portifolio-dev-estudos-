import { Request, Response } from "express";
import { HttpError } from "../../errors/HttpError";
import { userService } from "./user.service";
import { iUserData } from "./user.dto";
import { updateUserSchema, userSchema } from "./user.schema";

export const userController = {
  save: async (req: Request, res: Response) => {
    try {
      const schemaValidate = userSchema.safeParse(req.body);
      if (!schemaValidate.success) {
        throw new HttpError(422, `${schemaValidate.error.issues[0].message}`);
      }
      const user = new iUserData(req.body);
      const newUser = await userService.save(user);
      return res.status(201).json({ mesage: newUser });
    } catch (error) {
      console.log(error);
      throw new HttpError(500, `${error}`);
    }
  },
  getById: async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    try {
      const user = await userService.getById(id);
      return res.status(200).json({ mesage: user });
    } catch (error) {
      throw new HttpError(500, `${error}`);
    }
  },
  update: async (req: Request, res: Response) => {
    try {
      const id = Number(req.params.id);
      const schemaValidate = updateUserSchema.safeParse(req.body);
      if (!schemaValidate.success) {
        throw new HttpError(422, `${schemaValidate.error.issues[0].message}`);
      }
      const updateUser = await userService.update(id, req.body);
      return res.status(200).json({ mesage: updateUser });
    } catch (error) {
      throw new HttpError(500, `${error}`);
    }
  },
  delete: async (req: Request, res: Response) => {
    try {
      const id = Number(req.params.id);
      const del = await userService.delete(id);

      return res.status(200).json({ mesage: del });
    } catch (error) {
      throw new HttpError(500, `${error}`);
    }
  },
  login: async (req: Request, res: Response) => {
    const email = req.body.email;
    const password = req.body.password;

    if (!email) {
      throw new HttpError(422, "Email não informado");
    }
    if (!password) {
      throw new HttpError(422, "Senha não informado");
    }
    try {
      const login = await userService.login(email, password);
      return res.status(200).json({ mesage: login });
    } catch (error) {
      throw new HttpError(500, `${error}`);
    }
  },
  getAll: async (req: Request, res: Response) => {
    try {
      const users = await userService.getAll()
      return res.status(200).json({ mesage: users });
    } catch (error) {
      throw new HttpError(500, `${error}`);
    }
  },
  logout: async (req: Request, res: Response) => {},
  welcome: async (req: Request, res: Response) => {
    return res.status(200).json({ mesage: `Usuario logado, com sucesso ${req.userAuthenticate.role}`});
  },
};

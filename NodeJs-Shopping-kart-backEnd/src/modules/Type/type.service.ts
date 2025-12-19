import { HttpError } from "../../errors/HttpError";
import { typeData } from "../Product/product.model";
import { Type } from "./type.model";
import { typeSchema } from "./type.schema";

export const typeService = {
  save: async (data: typeData) => {
    try {
      const validateType = typeSchema.safeParse(data);
      if (!validateType) {
        throw new HttpError(422, "Campo name inválido");
      }
      const type = new Type(data);
      const newType = await type.save();
      return newType;
    } catch (error) {
      throw new HttpError(500, `${error}`);
    }
  },
  getAll: async () => {
    const types = await Type.getAll();
    if (!types) {
      throw new HttpError(404, "Nunhum tipo encontrado");
    }
    return types;
  },
  delete: async (idp: number) => {
    const id = Number(idp);
    if (!id) {
      throw new HttpError(404, "Id invalido");
    }
    const check = await Type.cehckDel(id);
    if (check.length === 0) {
      throw new HttpError(404, "Tipo não encontrado");
    }
    if (check[0].products.length > 0) {
      throw new HttpError(
        404,
        "Esse tipo não pode ser excluido pois esta sendo usado por muitos produtos"
      );
    }

    const del = await Type.delete(id);
    if (!del) {
      throw new HttpError(404, "Tipo não encontrado");
    }
    return del;
  },
  update: async (idp: number, data: any) => {
    const id = Number(idp);
    const validateType = typeSchema.safeParse(data);
    if (!validateType) {
      throw new HttpError(422, "Campo name inválido");
    }
    if (!id) {
      throw new HttpError(404, "Id invalido");
    }
    const update = await Type.update(id, validateType.data);
    return update;
  },
};

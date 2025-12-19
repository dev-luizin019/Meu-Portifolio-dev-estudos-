import { Request, Response } from "express";
import { HttpError } from "../../errors/HttpError";
import { cartService } from "./cart.service";

export const cartController = {
  getCart: async (req: Request, res: Response) => {
    try {
      const userid = req.userAuthenticate.id;
      if (!userid) {
        throw new HttpError(404, "Usuario não encontrado");
      }
      const cart = await cartService.getCartComplet(userid);

      if (!cart) {
        throw new HttpError(404, "Carrinho não encontrado");
      }
      res.status(200).json({ mesage: cart });
    } catch (error) {
      throw new HttpError(500, `${error}`);
    }
  },
  cleanCart: async (req: Request, res: Response) => {
    try {
      const userid = req.userAuthenticate.id;
      if (!userid) {
        throw new HttpError(404, "Usuario não encontrado");
      }
      const cleanCart = await cartService.cleanCart(userid);

      if (!cleanCart) {
        throw new HttpError(404, "Erro ao limpar carrinho");
      }
      res.status(200).json({ mesage: cleanCart });
    } catch (error) {
      throw new HttpError(500, `${error}`);
    }
  },
  addCartItem: async (req: Request, res: Response) => {
    try {
      const userid = req.userAuthenticate.id;
      const { productId } = req.body;
      if (!userid) {
        throw new HttpError(404, "Usuario não encontrado");
      }
      if (!productId) {
        throw new HttpError(422, "Informe um produto");
      }
      const addProductCart = await cartService.addCartProduct(
        productId,
        userid
      );
      res.status(200).json({ mesage: addProductCart });
    } catch (error) {
      throw new HttpError(500, `${error}`);
    }
  },
  removeCartItem: async (req: Request, res: Response) => {
    try {
      const userid = req.userAuthenticate.id;
      const { productId } = req.body;
      if (!userid) {
        throw new HttpError(404, "Usuario não encontrado");
      }
      if (!productId) {
        throw new HttpError(422, "Informe um produto");
      }
      const remoceCartProduct = await cartService.removeCartProduct(
        productId,
        userid
      );
      res.status(200).json({ mesage: remoceCartProduct });
    } catch (error) {
      throw new HttpError(500, `${error}`);
    }
  },
};

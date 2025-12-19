import { prisma } from "../../database";
import { HttpError } from "../../errors/HttpError";
import { Product } from "../Product/product.model";
import { Cart } from "./cart.model";

export const cartService = {
  addCartProduct: async (productId: number, userId: number) => {
    if (!productId || !userId) {
      throw new HttpError(422, "Erro de validação em carrinho de comprar");
    }

    const addCartProduct = await addProductCart( productId, userId);
    return addCartProduct;
  },
  removeCartProduct: async (productId: number, userId: number) => {
    if (!productId || !userId) {
      throw new HttpError(422, "Erro de validação em carrinho de comprar");
    }
    const cart = await getCart(userId);
    const removeCartProduct = await removeProductCart(cart!.id, productId);
    return removeCartProduct;
  },
  cleanCart: async (userId: number) => {
    if (!userId) {
      throw new HttpError(422, "Usuario não encontrado");
    }
    const cart = await getCart(userId);

    const cleanCart = await Cart.cleanCart(cart.id);

    if (!cleanCart) {
      throw new HttpError(422, "Erro ao limpar carrinho");
    }
    return cleanCart
  },
  getCartComplet: async (userId: number) => {
    if (!userId) {
      throw new HttpError(422, "Erro de validação em carrinho de comprar");
    }

    const selectCart = await getCart(userId);

    const cart = await Cart.getCartComplet(selectCart.id);
    return cart;
  },
};
async function getCart(userId: number) {
  const cart = await Cart.getCartByUser(userId);
  if (!cart) {
    throw new HttpError(404, "Carrinho de compras não encontrado");
  }
  return cart;
}
async function addProductCart(productId: number, userId: number) {
  // verifica se produto existe no sistema #
  const product = await Product.getById(productId);
  if (!product) {
    throw new HttpError(404, "Produto não encontrado");
  }
  const price = Number(product.price);
  if (product.stockQuantity! < 1) {
    throw new HttpError(404, "Quantidade de produto insuficiente");
  }
  try {
   const trasition = await prisma.$transaction(async (tx) => {
      //  verificar product exist no CartProduct #
      // se não add product no Cart_Product #
      // se existir edit Cart_Product.quantity +1 #
      const cardProduct = await Cart.checkAddProduct(
        tx,
        Number(userId),
        Number(productId),
        price
      );
      if (!cardProduct) {
        throw new HttpError(500, "Erro ao adicionar produto no carrinho");
      }
      return cardProduct;
    });
    return trasition
  } catch (error) {
    throw new HttpError(500, `${error}`);
  }
}
async function removeProductCart(cartId: number, productId: number) {
  // verifica se produto existe no sistema #
  const product = await Product.getById(productId);
  if (!product) {
    throw new HttpError(404, "Produto não encontrado");
  }
  try {
    //  verificar CartProduct.quantity = 1 #
    // se > 1 edit Cart_Product.quantity - 1 #
    // se = 1 delete Cart_Product.product #
    const trasition = await prisma.$transaction(async (tx) => {
      const removeCartProduct = await Cart.checkRemoveProduct(
        tx,
        cartId,
        productId
      );
      if (!removeCartProduct) {
        throw new HttpError(404, "Produto não encontrado no carrinho");
      }
      return removeCartProduct;
    });
    return trasition
  } catch (error) {
    throw new HttpError(500, `${error}`);
  }
}

// sempre recalcular totalValue quando add e remover produto do carrinho

// await prisma.$transaction(async (tx) => {
//   await tx.user.create({ data: { ... } });
//   await tx.cart.create({ data: { ... } });
//   await tx.cartProduct.create({ data: { ... } });
// });
// try {
//   await prisma.$transaction(...)
// } catch (err) {
//   throw new Error("Erro ao salvar dados");
// }

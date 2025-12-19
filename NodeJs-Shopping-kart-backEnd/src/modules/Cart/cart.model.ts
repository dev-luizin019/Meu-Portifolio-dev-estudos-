import { Prisma } from "@prisma/client";
import { prisma } from "../../database";

interface cartData {
  id?: number;
  userId?: number;
  createdAt?: string;
  updatedAt?: string;
  price?: number;
}
export class Cart {
  // mostra/get o carrinho
  static async getCartById(cartId: number) {
    const cart = await prisma.cart.findUnique({
      where: { id: cartId },
      include: {
        user: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });
    return cart;
  }
  static async getCartByUser(userId: number) {
    const cart = await prisma.cart.findFirst({
      where: { userId },
      include: {
        user: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });
    return cart;
  }
  
  // get / check se produto ja esta no carrinho
  static async checkAddProduct(
    tx: Prisma.TransactionClient,
    userId: number,
    productId: number,
    priceProduct: number
  ) {
    let cartId = 0 
    const cartExists = await tx.cart.findFirst({
      where: {
        userId
      }
    })
    // verifica se carrinho existe
    if(cartExists){
      // se existe cartId
      cartId = cartExists.id
    } else{
      // se nao existe criar um cart e pega o id
      const newCart = await tx.cart.create({
        data:{
          userId
        }
      })
      cartId = newCart.id
    }
    // verifica se cartProduct existe
    const productExists = await tx.cartProduct.findUnique({
      where: {
        cartId_productId: {
          cartId,
          productId,
        },
      },
    });
    // se nao existe cria um novo
    if (!productExists) {
      const newCartProduct = await tx.cartProduct.create({
        data: {
          productId,
          cartId,
          quantity: 1,
          price: priceProduct,
        },
      });
      return newCartProduct;
    } else {
    // se existe adiciona
      const addCartProduct = await tx.cartProduct.update({
        where: {
          cartId_productId: {
            cartId,
            productId,
          },
        },
        data: {
          quantity: {increment: 1},
        },
      });
      return addCartProduct;
    }
  }
  // remove o produto do carrinho
  static async checkRemoveProduct(
    tx: Prisma.TransactionClient,
    cartId: number,
    productId: number
  ) {
    const productExists = await tx.cartProduct.findUnique({
      where: {
        cartId_productId: {
          cartId,
          productId,
        },
      },
    });
    if (!productExists) {
      return false;
    }
    if (productExists.quantity! > 1) {
      const removeProduct = await tx.cartProduct.update({
        where: {
          cartId_productId: {
            productId,
            cartId,
          },
        },
        data: {
          quantity: {decrement: 1 },
        },
      });
      return removeProduct;
    } else {
      const removeProduct = await tx.cartProduct.delete({
        where: {
          cartId_productId: {
            cartId,
            productId,
          },
        },
      });
      return removeProduct;
    }
  }
  // limpa todos os produtos do carrinho
  static async cleanCart(cartId: number) {
    const delCart = await prisma.cartProduct.deleteMany({
      where: {
        cartId,
      },
    });
    return delCart;
  }
  static async getCartComplet(cartId:number){
    const cart = await prisma.cart.findUnique({
      where:{
        id: cartId
      },
      select:{
        user: true,
        cartProducts: {
          include: {
            product: true
          }
        }
      }
    })
    return cart
  } 
}
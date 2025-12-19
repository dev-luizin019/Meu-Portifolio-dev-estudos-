import { prisma } from "../../database";
export interface typeData {
  id?: number;
  name?: string;
  createdAt?: string;
  updatedAt?: string;
  products?: productData[];
}

export interface productData {
  id?: number;
  title?: string;
  content?: string;
  price?: number;
  quantity?: number
  createdAt?: string;
  updatedAt?: string;
  type?: typeData;
  isActive?: boolean
  image?: string
}

export class Product implements productData {
  id?: number;
  title!: string;
  content!: string;
  price!: number;
  quantity!: number 
  createdAt?: string;
  updatedAt?: string;
  isActive!: boolean
  image!: string
  type?: typeData;
  constructor(data: productData) {
    Object.assign(this, data);
  }
  async save() {
    const newProduct = await prisma.product.create({
      data: {
        title: this.title,
        content: this.content,
        price: this.price,
        stockQuantity: this.quantity,
        isActive: true,
        image: this.image,
        type: this.type?.id
          ? { connect: { id: this.type.id } }
          : { create: { name: this.type?.name } },
      }
    });
    return newProduct;
  }
  static async getAll() {
    const products = await prisma.product.findMany();
    return products;
  }
  static async getById(id: number) {
    const product = await prisma.product.findUnique({
      where: { id },
    });
    return product;
  }
  static async update(id: number, data: any) {
        const update = await prisma.product.update({
        where: { id },
        data
      });
    return update;
  }
  static async delete(id: number) {
    const del = await prisma.product.delete({
      where: { id },
    });
    return del;
  }
  static async isInative(id: number, value: boolean){
    const inative  = await prisma.product.update({
      where: {id},
      data:{isActive: value}
    })
    return inative
  }
  static async search() {}

}

  // static async addQuantity(productId:number){
  //   const addQuantity = await prisma.product.update({where: {id: productId}, data: {
  //     stockQuantity: + 1
  //   }
  //   })
  //   return addQuantity
  // } static async removeQuantity(productId:number){
  //   const removeQuantity = await prisma.product.update({where: {id: productId}, data: {
  //     stockQuantity: - 1
  //   }
  //   })
  //   return removeQuantity
  // }
import { prisma } from "../../database";
import { typeData } from "../Product/product.model";

export class Type implements typeData {
  id?: number;
  name!: string;
  createdAt?: string;
  updatedAt?: string;

  constructor(data: typeData) {
    Object.assign(this, data);
  }

  async save() {
    const newType = await prisma.type.create({
      data: {
        name: this.name,
      },
    });
    return newType;
  }
  static async getAll() {
    const types = await prisma.type.findMany();
    return types;
  }
  static async delete(id: number) {
    const del = await prisma.type.delete({
      where: { id },
    });
    return del;
  }
  static async cehckDel(id: number) {
    const cehck = await prisma.type.findMany({
      where: { id },
      include: {
        products: true,
      },
    });
    return cehck;
  }
  static async update(id: number, data: any) {
    const update = await prisma.type.update({
        data,
        where: {id}
    })
    return update
  }
  static async checkType(id:number){
    const type = await prisma.type.findUnique({where: {id}})
    return type
  }
}

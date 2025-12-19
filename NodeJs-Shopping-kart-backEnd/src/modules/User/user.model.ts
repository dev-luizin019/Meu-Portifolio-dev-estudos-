import { prisma } from "../../database";
import { status } from "@prisma/client";

export interface UserData {
  id?: number;
  name?: string;
  email: string;
  password: string;
  age?: number | 0;
  status?: string;
  street?: string;
  neighbor?: string;
  number?: string;
  phone?: string;
  createdAt?: string;
  updatedAt?: string;
}
export class User implements UserData {
  id?: number;
  name!: string;
  age!: number;
  email!: string;
  password!: string;
  status!: status;
  addressId!: number;
  address!: any;
  street!: string;
  neighbor!: string;
  number!: string;
  phone!: string;
  createdAt?: string;
  updatedAt?: string;
  constructor(data: UserData) {
    Object.assign(this, data);
  }
  async save() {
    const newUser = await prisma.user.create({
      data: {
        name: this.name,
        age: this.age,
        email: this.email,
        password: this.password,
        status: this.status,
        role: "USER",
        address: {
          create: {
            street: this.street,
            neighbor: this.neighbor,
            number: this.number,
            phone: this.phone,
          },
        },
      },
      select: {
        id: true,
        name: true,
        email: true,
        createdAt: true,
      },
    });
    return newUser;
  }
  static async checkEmail(email: string) {
    const emailExistes = await prisma.user.findUnique({
      where: { email: email },
    });
    return emailExistes;
  }
  static async getById(id: number) {
    const user = await prisma.user.findUnique({
      where: { id: id },
      select: {
        id: true,
        name: true,
        email: true,
        status: true,
        role: true,
        createdAt: true,
        updatedAt: true,
        address: true,
      },
    });
    return user;
  }
  static async update(id: number, data: any) {
    const userUpdate = await prisma.user.update({
      where: { id: id },
      data: {
        ...data,
        address: {
          update: data.address,
        },
      },
      select: {
        id: true,
        name: true,
        email: true,
        status: true,
        createdAt: true,
        updatedAt: true,
        address: true,
      },
    });
    return userUpdate;
  }
  static async softDelelte(id: number) {
    const dateNow = new Date();

    const userDeleteAt = await prisma.user.update({
      where: { id: id },
      data: { status: "DELETED", deletedAt: dateNow },
    });
    return true;
  }
  static async loginEmail(email: string) {
    const user = await prisma.user.findUnique({
      where: { email: email },
    });
    return user;
  }
  static async getAll() {
    const users = await prisma.user.findMany({
      where: { role: "USER" },
      select: {
        name: true,
        age: true,
        email: true,
        status: true,
        createdAt: true,
        updatedAt: true,
        deletedAt: true,
        address: true,
      },
    });
    return users;
  }
}

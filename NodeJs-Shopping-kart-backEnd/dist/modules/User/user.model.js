"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = void 0;
const database_1 = require("../../database");
class User {
    id;
    name;
    age;
    email;
    password;
    status;
    addressId;
    address;
    street;
    neighbor;
    number;
    phone;
    createdAt;
    updatedAt;
    constructor(data) {
        Object.assign(this, data);
    }
    async save() {
        const newUser = await database_1.prisma.user.create({
            data: {
                name: this.name,
                age: this.age,
                email: this.email,
                password: this.password,
                status: this.status,
                address: {
                    create: {
                        street: this.street,
                        neighbor: this.neighbor,
                        number: this.number,
                        phone: this.phone,
                    },
                },
            }, select: {
                id: true,
                name: true,
                email: true,
                // createdAt: true
            }
        });
        return newUser;
    }
    static async checkEmail(email) {
        const emailExistes = database_1.prisma.user.findUnique({
            where: { email: email }
        });
        return emailExistes;
    }
}
exports.User = User;
// model User {
//   id        Int     @id @default(autoincrement())
//   name      String  @default("")
//   age       Int?
//   email     String  @unique
//   password  String
//   status    status
//   addressId Int
//   address   Address @relation(fields: [addressId], references: [id])
// }
// model Address {
//   id       Int     @id @default(autoincrement())
//   street   String
//   neighbor String
//   number   String
//   phone    String?
//   users    User[]
// }

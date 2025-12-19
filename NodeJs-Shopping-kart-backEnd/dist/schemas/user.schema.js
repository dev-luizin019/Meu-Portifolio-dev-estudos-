"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userSchema = void 0;
const zod_1 = require("zod");
exports.userSchema = zod_1.z.object({
    name: zod_1.z.string().trim().min(1).max(255),
    email: zod_1.z.string().email({ message: "Email inválido!" }).max(255),
    password: zod_1.z
        .string()
        .min(8)
        .max(255)
        .regex(/[!"#$%&'()*+,-./:;<=>?@[\]^_`{|}~]/, "Senha precisa de pelo menos um caractere especial!")
        .regex(/[A-Z]/, "Senha precisa de pelo menos uma letra maúscula!")
        .regex(/[a-z]/, "Senha precisa de pelo menos uma letra minúscula!")
        .regex(/[0-9]/, "Senha precisa de um caracter numérico!"),
    age: zod_1.z.number().or(zod_1.z.string().regex(/^\d+$/, "Idade deve ser um número!")),
    status: zod_1.z.enum([
        "ONLINE",
        "OFFLINE",
        "BLOKED",
        "BANNED",
    ]),
    street: zod_1.z.string().trim().min(1).max(255),
    neighbor: zod_1.z.string().trim().min(1).max(255),
    number: zod_1.z.string().trim().min(1).max(255),
    phone: zod_1.z
        .string()
        .trim()
        .min(1)
        .max(255)
        .regex(/\+\d{2}\s\d{2}\s\d{5}\s\d{4}/, "Campo phone deve estar no formato +xx xx xxxxx xxxx!"),
});
//   name?: string;
//   email: string;
//   password: string;
//   age?: number | 0;
//   status?: string;
//   street?: string;
//   neighbor?: string;
//   number?: string;
//   phone?: string;
// const userSchema = z.object({
//   name: z.string().trim().min(1).optional(),
//   email: z.string().trim().email(),
//   password: z.string().min(8),
//   age: z.coerce.number().default(0), // converte string para number
//   status: z.string().trim().optional(),
//   street: z.string().trim().optional(),
//   neighbor: z.string().trim().optional(),
//   number: z.string().trim().optional(),
//   phone: z.string().regex(/\+\d{2}\s\d{2}\s\d{5}\s\d{4}/),
// });

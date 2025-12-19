import { z } from "zod";

export const userSchema = z.object({
  name: z.string().trim().min(1).max(255),
 email: z.string().email({ message: "Email inválido!" }).max(255),
  password: z
    .string()
    .min(8)
    .max(255)
    .regex(
      /[!"#$%&'()*+,-./:;<=>?@[\]^_`{|}~]/,
      "Senha precisa de pelo menos um caractere especial!"
    )
    .regex(
      /[A-Z]/,
      "Senha precisa de pelo menos uma letra maúscula!"
    )
    .regex(
      /[a-z]/,
      "Senha precisa de pelo menos uma letra minúscula!"
    )
    .regex(/[0-9]/, "Senha precisa de um caracter numérico!"),
  age: z.number().or(z.string().regex(/^\d+$/, "Idade deve ser um número!")),
  status: z.enum([
    "ONLINE",
    "OFFLINE",
    "BLOKED",
    "BANNED",
  ]).default("ONLINE"),
  street: z.string().trim().min(1).max(255),
  neighbor: z.string().trim().min(1).max(255),
  number: z.string().trim().min(1).max(255),
  phone: z
    .string()
    .trim()
    .min(1)
    .max(255)
    .regex(
      /\+\d{2}\s\d{2}\s\d{5}\s\d{4}/,
      "Campo phone deve estar no formato +xx xx xxxxx xxxx!"
    ),
});

export const updateUserSchema = userSchema.partial()


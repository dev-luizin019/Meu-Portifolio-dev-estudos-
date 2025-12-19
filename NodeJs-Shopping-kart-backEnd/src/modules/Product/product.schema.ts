import { z } from "zod";

export const typeSchema = z.object({
  id: z.number().positive().optional(),
  name: z.string().optional(),
});
export const productSchema = z.object({
  title: z.string().min(1).max(255),
  content: z.string().min(1).max(255),
  price: z.number().positive(),
  quantity: z.number().positive(),
  type: typeSchema,
  isActive: z.boolean().default(true),
  image: z.string().optional().default('')
});

export type ProductDto = z.infer<typeof productSchema>;

export const updateProduct = productSchema.partial()
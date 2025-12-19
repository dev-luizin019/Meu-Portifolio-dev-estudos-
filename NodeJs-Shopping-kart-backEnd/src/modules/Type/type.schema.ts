import {z} from "zod"

export const typeSchema = z.object({
    id: z.number().optional(),
    name: z.string().min(1).max(255)
})

export type typeDto = z.infer<typeof typeSchema>
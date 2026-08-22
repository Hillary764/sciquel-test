import { z } from "zod";

export const commentGetSchema = z.object({
    index: z.number()
})

export const commentPostSchema = z.object({
    name: z.string().max(50, "Name cannot be longer than 50 characters"),
    email: z.string().email(),
    comment: z.string().max(200, "Comment cannot be longer than 200 characters")
})
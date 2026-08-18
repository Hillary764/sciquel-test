import { z } from "zod";

export const commentGetSchema = z.object({

})

export const commentPostSchema = z.object({
  name: z.string().trim().min(1),
  email: z.string().trim().email(),
  comment: z.string().trim().min(1),
})
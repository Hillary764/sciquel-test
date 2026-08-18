import { z } from "zod";

export const commentPostSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  comment: z.string(),
});

export const commentGetSchema = z.object({
  comments: z.array(commentPostSchema),
});

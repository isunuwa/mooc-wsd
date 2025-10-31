import { z } from "zod";

export const courseValidator = z.object({
  name: z.string().min(3),
});

export const questionValidator = z.object({
  course_id: z.number().min(1).optional(),
  title: z.string().min(3),
  text: z.string().min(3),
  upvotes: z.number().min(0).default(0),
});

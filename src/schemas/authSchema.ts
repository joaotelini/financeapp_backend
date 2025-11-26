import z from "zod";

export const userSchema = z.object({
  id: z.uuid(),
  name: z.string().min(2).max(100),
  email: z.email(),
  password: z.string().min(8),
  createdAt: z.date(),
});
export type UserType = z.infer<typeof userSchema>;

export const signupSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.email(),
  password: z.string().min(8),
});
export type SignupType = z.infer<typeof signupSchema>;

export const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(8),
});
export type LoginType = z.infer<typeof loginSchema>;

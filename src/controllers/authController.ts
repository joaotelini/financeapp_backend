import { type Request, type Response } from "express";
import { loginSchema, signupSchema } from "../schemas/authSchema";
import { createUser, loginUser } from "../services/authServices";
import { generateJWT } from "../utils/generateJWT";

const COOKIE_OPTIONS = {
  httpOnly: true,
  maxAge: 1000 * 60 * 60 * 24,
  secure: false,
  sameSite: "lax" as const,
};

export const signupController = async (req: Request, res: Response) => {
  try {
    const parsed = signupSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        error: "Invalid input",
        details: parsed.error,
      });
    }

    const user = await createUser(parsed.data);

    if (!user) {
      throw new Error("Failed to create user");
    }

    const token = generateJWT(user.id);

    return res.cookie("token", token, COOKIE_OPTIONS).status(201).json({
      message: "User created successfully",
      user,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Internal server error" });
  }
};

export const loginController = async (req: Request, res: Response) => {
  try {
    const parsed = loginSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        error: "Invalid input",
        details: parsed.error,
      });
    }

    const user = await loginUser(parsed.data);

    if (!user) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const token = generateJWT(user.id);

    return res.cookie("token", token, COOKIE_OPTIONS).status(200).json({
      message: "User logged in successfully",
      user,
      token,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Internal server error" });
  }
};

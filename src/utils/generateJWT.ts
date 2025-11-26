import jwt from "jsonwebtoken";
import "dotenv/config";
import type { UserType } from "../schemas/authSchema";

export const generateJWT = (userId: UserType["id"]) => {
  const key = process.env.JWT_SECRET!;

  if (!key) {
    throw new Error("JWT_SECRET is not defined");
  }

  return jwt.sign({ id: userId }, key, { expiresIn: "1h" });
};


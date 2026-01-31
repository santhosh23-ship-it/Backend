import { FastifyInstance } from "fastify";
import { signup, login } from "../controllers/auth.controllers";
import { signupSchema, loginSchema } from "../schemas/auth.schema";

export default async function authRoutes(app: FastifyInstance) {
  app.post("/signup", { schema: signupSchema }, signup);
  app.post("/login", { schema: loginSchema }, login);
}

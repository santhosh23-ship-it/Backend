import { FastifyReply, FastifyRequest } from "fastify";
import { signupService, loginService } from "../services/auth.service";


export const signup = async (req: FastifyRequest, reply: FastifyReply) => {
  const { first_name, last_name, email, password } = req.body as any;

  const user = await signupService(first_name, last_name, email, password);

  reply.code(201).send({
    success: true,
    message: "Signup successful",
    user,
  });
};

export const login = async (req: FastifyRequest, reply: FastifyReply) => {
  const { email, password } = req.body as {
    email: string;
    password: string;
  };

  const user = await loginService(email, password);

  const token = await reply.jwtSign(
    { id: user.id, email: user.email },
    { expiresIn: "1h" }
  );

  reply.send({
    success: true,
    message: "Login successful",
    token,
    user: {
      id: user.id,
      first_name: user.first_name,
      last_name: user.last_name,
      email: user.email,
    },
  });
};

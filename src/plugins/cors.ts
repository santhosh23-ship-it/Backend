import { FastifyPluginAsync } from "fastify";
import fastifyCors from "@fastify/cors";

const cors: FastifyPluginAsync = async (app) => {
  app.register(fastifyCors, {
    origin: true,
  });
};

export default cors;

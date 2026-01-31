import Fastify from "fastify";
import cors from "./plugins/cors";
import jwt from "./plugins/jwt";
import authRoutes from "./routes/auth.routes";

const app = Fastify({ logger: true });

app.register(cors);
app.register(jwt); // ✅ now global
app.register(authRoutes, { prefix: "/api" });

export default app;

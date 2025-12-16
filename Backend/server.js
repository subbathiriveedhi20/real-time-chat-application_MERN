import fastify from "fastify";
import swagger from "@fastify/swagger";
import swaggerUI from "@fastify/swagger-ui";
import dotenv from "dotenv";
import registerRoutes  from "./route/index.js";
import { connectDB } from "./connection/connection.js";

dotenv.config();

await connectDB();

const app = fastify({
  logger: true,
});

await app.register(swagger, {
  openapi: {
    info: {
      title: "Swagger",
      version: "1.0.0",
    },
  },
});

await app.register(swaggerUI, {
  routePrefix: "/docs",
});

registerRoutes(app);

const port = process.env.port;

app.listen({ port }, (err, address) => {
  if (err) {
    console.error(err);
    process.exit(1);
  }
  console.log(`Server running at ${address}`);
  console.log(`Swagger Docs -> ${address}/docs`);
});

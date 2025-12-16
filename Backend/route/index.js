import userRoutes from "./userRoutes.js";

export default function registerRoutes(app) {
  app.register(userRoutes, { prefix: "/api/users" });
}

import { createUser } from "../controller/userController.js";

const addUser = {
  schema: {
    tags: ["User"],
    summary: "Add User",
    body: {
      type: "object",
      required: ["name", "email", "password"],
      properties: {
        name: { type: "string" },
        email: { type: "string" },
        password: { type: "string" },
      },
    },
    response: {
      201: {
        type: "object",
        properties: {
          message: { type: "string" },
        },
      },
    },
  },
  handler: createUser,
};

function userRoutes(fastify, options, done) {
  fastify.post("/add-user", addUser);

  done();
}

export default userRoutes;

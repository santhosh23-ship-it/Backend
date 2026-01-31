export const signupSchema = {
  body: {
    type: "object",
    required: ["first_name", "email", "password"],
    properties: {
      first_name: { type: "string", minLength: 2 },
      last_name: { type: "string" },
      email: { type: "string", format: "email" },
      password: { type: "string", minLength: 5 },
    },
  },
};

export const loginSchema = {
  body: {
    type: "object",
    required: ["email", "password"],
    properties: {
      email: { type: "string", format: "email" },
      password: { type: "string", minLength: 5 },
    },
  },
};

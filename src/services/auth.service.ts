import { createUser, findUserByEmail } from "../modules/user.model";
import { hashPassword, comparePassword } from "../utils/password";

export const signupService = async (
  first_name: string,
  last_name: string,
  email: string,
  password: string
) => {
  const exists = await findUserByEmail(email);
  if (exists) throw new Error("User already exists");

  const hashed = await hashPassword(password);

  return createUser({
    first_name,
    last_name,
    email,
    password: hashed,
  });
};

export const loginService = async (email: string, password: string) => {
  const user = await findUserByEmail(email);
  if (!user) throw new Error("Invalid email or password");

  const match = await comparePassword(password, user.password);
  if (!match) throw new Error("Invalid email or password");

  return user;
};

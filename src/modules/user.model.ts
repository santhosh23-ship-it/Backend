import pool from "../config/db";
import { User } from "../types/user.type";

export const createUser = async (user: User) => {
  const query = `
    INSERT INTO users (first_name, last_name, email, password)
    VALUES ($1, $2, $3, $4)
    RETURNING id, first_name, last_name, email
  `;

  const values = [
    user.first_name,
    user.last_name || null,
    user.email,
    user.password,
  ];

  const result = await pool.query(query, values);
  return result.rows[0];
};

export const findUserByEmail = async (email: string) => {
  const query = `SELECT * FROM users WHERE LOWER(email) = LOWER($1)`;
  const result = await pool.query(query, [email]);
  return result.rows[0];
};

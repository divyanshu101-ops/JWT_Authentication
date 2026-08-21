import pool from "../config/db.js";
import config from "../config/config.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export async function register(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    // 1. Check if user already exists
    const isAlreadyRegistered = await pool.query(
      "SELECT 1 FROM users WHERE LOWER(email) = LOWER($1)",
      [email]
    );

    if (isAlreadyRegistered.rows.length > 0) {
      return res.status(409).json({
        message: "User already exists",
      });
    }

    // 2. Hash the password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // 3. Insert new user and return user record
    const newUser = await pool.query(
      `INSERT INTO users (email, password_hash) 
       VALUES (LOWER($1), $2) 
       RETURNING id, email, created_at`,
      [email, hashedPassword]
    );

    const user = newUser.rows[0];

    // 4. Generate JWT Token using user.id
    const token = jwt.sign(
      { id: user.id },
      config.JWT_SECRET,
      { expiresIn: "1d" }
    );

    // 5. Send response
    return res.status(201).json({
      message: "User Registered Successfully",
      user,
      token,
    });
  } catch (error) {
    console.error("Register Error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}
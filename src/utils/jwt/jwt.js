import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../../../config/config.service.js";
export const signToken = (payload) =>
jwt.sign(payload, JWT_SECRET, { expiresIn: "1h" });
export const verifyToken = (token) => jwt.verify(token, JWT_SECRET);

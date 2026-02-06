import { verifyToken } from "../utils/jwt/jwt.js";
export const auth = (req, res, next) => {
  try {
    const token = req.headers.authorization;
    if (!token) {
      throw { cause: { status: 401 }, message: "Token required" };
    }
    const decoded = verifyToken(token);
    req.userId = decoded.userId;
    next();
  } catch (error) {
    next({
      cause: { status: 401 },
      message: "Invalid token",
    });
  }
};

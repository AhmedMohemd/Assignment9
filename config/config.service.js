import { resolve } from "node:path";
import dotenv from "dotenv";
export const NODE_ENV = process.env.NODE_ENV || "development";
const envPath = {
  development: ".env.development",
  production: ".env.production",
};
dotenv.config({
  path: resolve(`./config/${envPath[NODE_ENV]}`),
});
export const PORT = process.env.PORT;
export const MONGO_URI = process.env.MONGO_URI;
export const JWT_SECRET = process.env.JWT_SECRET;
export const CRYPTO_SECRET = process.env.CRYPTO_SECRET;

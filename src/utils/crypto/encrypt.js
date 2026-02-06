import CryptoJS from "crypto-js";
import { CRYPTO_SECRET } from "../../../config/config.service.js";
export const encrypt = (value) =>
CryptoJS.AES.encrypt(value, CRYPTO_SECRET).toString();

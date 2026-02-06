import { User } from "../../DB/models/user.model.js";
import { encrypt } from "../../utils/crypto/encrypt.js";
import { hash, compare } from "../../utils/hash/hash.js";
import { signToken } from "../../utils/jwt/jwt.js";
export const signup = async (data) => {
  const exists = await User.findOne({ email: data.email });
  if (exists) {
    throw { cause: { status: 409 }, message: "Email already exists" };
  }
  data.password = await hash(data.password);
  data.phone = encrypt(data.phone);
  await User.create(data);
  return { message: "User added successfully" };
};
export const login = async ({ email, password }) => {
  const user = await User.findOne({ email });
  if (!user || !(await compare(password, user.password))) {
    throw {
      cause: { status: 401 },
      message: "Invalid email or password",
    };
  }
  const token = signToken({ userId: user._id });
  return {
    message: "Login successful",
    token,
  };
};
export const updateUser = async (userId, data) => {
  delete data.password;
  if (data.email) {
    const exists = await User.findOne({
      email: data.email,
      _id: { $ne: userId }, 
    });
    if (exists) {
      throw { cause: { status: 409 }, message: "Email already exists" };
    }
  }
  const user = await User.findByIdAndUpdate(userId, data, { new: true });
  if (!user) {
    throw { cause: { status: 404 }, message: "User not found" };
  }
  return { message: "User updated successfully" , user };
};
export const deleteUser = async (userId) => {
  const user = await User.findByIdAndDelete(userId);
  if (!user) {
    throw { cause: { status: 404 }, message: "User not found" };
  }
  return { message: "User deleted" };
};
export const getUser = async (userId) => {
  const user = await User.findById(userId);
  if (!user) {
    throw { cause: { status: 404 }, message: "User not found" };
  }
  return user;
};

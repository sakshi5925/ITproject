import { User } from "../modules/User.js";
import bcrypt from 'bcryptjs';
import { generateToken } from "../utils/generateToken.js";

export const registerUser = async ({
    username,
    email,
    password,

}) => {
    
    const existingUser = await User.findOne({ email });
    if (existingUser) {
        const error = new Error("You already have an account");
        error.status = 400;
        throw error;
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
        username,
        email,
        password: hashedPassword,
    });

    const token = generateToken(user);

    return {
        user,
        token,
    };

};


export const loginUser = async ({ email, password }) => {

  const user = await User.findOne({ email });

  if (!user) {
    const error = new Error("Invalid email or password");
    error.status = 400;
    throw error;
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    const error = new Error("Invalid email or password");
    error.status = 400;
    throw error;
  }

  const token = generateToken(user);

  return {
    user,
    token,
  };
};


export const getUserDetails = async (userId) => {

  const user = await User.findById(userId);

  if (!user) {
    const error = new Error("User not found");
    error.status = 404;
    throw error;
  }

  return {
    id: user._id,
    username: user.username,
    email: user.email,
  };
};
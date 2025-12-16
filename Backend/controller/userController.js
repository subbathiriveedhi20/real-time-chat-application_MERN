import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import User from "../models/user.js";

export const createUser = async (req, reply) => {
  try {
    const { name, email, password, profileImage } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return reply.code(400).send({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      email,
      password: hashedPassword,
      profileImage,
    });

    await user.save();

    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    reply.code(201).send({
      message: "User created successfully",
      token,
    });
  } catch (error) {
    console.error(error);
    reply.code(500).send({ message: "Internal Server Error" });
  }
};

import bcrypt from "bcrypt";
import User from "../models/user.js";

export const editUser = async (req, reply) => {
  try {
    const { id, name, email, profileImage } = req.body;

    const user = await User.findById(id);
    if (!user) {
      return reply.code(404).send({ message: "User does not exist" });
    }

    const updateData = {
      name,
      email,
      profileImage,
    };

    const updatedUser = await User.findByIdAndUpdate(id, updateData, {
      new: true,
    });

    reply.code(200).send({
      message: "User updated successfully",
      user: updatedUser,
    });
  } catch (error) {
    console.error(error);
    reply.code(500).send({ message: "Internal Server Error" });
  }
};

import { model, Schema } from "mongoose";

const userSchema = new Schema(
  {
    name: {
      type: String,
      default: null,
    },
    password: {
      type: String,
      default: null,
    },
    email: {
      type: String,
      default: null,
    },
    profileImage: {
      type: String,
    },
    token: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

export default model("User", userSchema);

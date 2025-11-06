import mongoose from "mongoose";
import User from "./UserSchema.js";

const TodoSchema = new mongoose.Schema(
  {
    text: {
      type: String,
      required: true,
      maxlength: 50,
    },
    isCompleted: {
      type: Boolean,
      default: false,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Todo = mongoose.model("Todo", TodoSchema);
export default Todo;

import { Schema, model } from "mongoose";

const commentSchema = new Schema(
  {
    post: { type: Schema.Types.ObjectId, ref: "Post" },
    user: { type: Schema.Types.ObjectId, ref: "User" },
    text: String,
    parentComment: {
      type: Schema.Types.ObjectId,
      ref: "Comment",
      default: null,
    },

    likes: [
      {
        user: { type: Schema.Types.ObjectId, ref: "User" },
        type: { type: Number, default: 1 },
      },
    ],
  },
  { timestamps: true },
);

export const Comment = model("Comment", commentSchema);

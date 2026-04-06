import { Schema, model } from "mongoose";
import { IPost } from "./post.interface";

const postSchema = new Schema<IPost>(
  {
    author: { type: Schema.Types.ObjectId, ref: "User" },
    content: { type: String, required: true },
    image: String,
    visibility: {
      type: String,
      enum: ["public", "private"],
      default: "public",
    },

    likes: [
      {
        user: { type: Schema.Types.ObjectId, ref: "User" },
        type: { type: Number, enum: [1, 2, 3, 4], default: 1 },
      },
    ],
  },
  { timestamps: true, versionKey: false },
);

postSchema.index({ createdAt: -1 });

export const Post = model<IPost>("Post", postSchema);

import { Types } from "mongoose";

export interface IPost {
  author: Types.ObjectId;
  content: string;
  image?: string;
  visibility: "public" | "private";
  likes: Types.ObjectId[];
}

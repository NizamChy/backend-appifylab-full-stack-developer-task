/* eslint-disable @typescript-eslint/no-explicit-any */
import { Post } from "./post.model";

const createPost = async (payload: any, userId: string) => {
  return await Post.create({ ...payload, author: userId });
};

const getFeed = async (userId: string) => {
  const posts = await Post.find({
    $or: [{ visibility: "public" }, { author: userId }],
  })
    .populate("author", "firstName lastName")
    .populate("likes", "firstName lastName")
    .sort({ createdAt: -1 });

  const updatedPosts = posts.map((post: any) => {
    const isLiked = post.likes.some((l: any) => l.user.toString() === userId);

    return {
      ...post.toObject(),
      isLiked,
      totalLikes: post.likes.length,
      totalComments: 0,
    };
  });

  return updatedPosts;
};

const toggleLike = async (postId: string, userId: string, type = 1) => {
  const post: any = await Post.findById(postId);

  const existing = post.likes.find((l: any) => l.user.toString() === userId);

  if (existing) {
    if (existing.type === type) {
      post.likes = post.likes.filter((l: any) => l.user.toString() !== userId);
    } else {
      existing.type = type;
    }
  } else {
    post.likes.push({ user: userId, type });
  }

  await post.save();

  return post;
};

const getPostLikes = async (postId: string) => {
  const post = await Post.findById(postId).populate({
    path: "likes.user",
    select: "firstName lastName email picture",
  });

  if (!post) {
    throw new Error("Post not found");
  }

  return post.likes;
};

export const PostServices = {
  createPost,
  getFeed,
  toggleLike,
  getPostLikes,
};

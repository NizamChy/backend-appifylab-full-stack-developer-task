/* eslint-disable @typescript-eslint/no-explicit-any */
import { Comment } from "./comment.model";

const createComment = async (payload: any, userId: string) => {
  return await Comment.create({ ...payload, user: userId });
};

const getComments = async (postId: string, userId?: string) => {
  const comments = await Comment.find({ post: postId })
    .populate("user", "firstName lastName")
    .lean()
    .sort({ createdAt: -1 });

  const map: any = {};
  const roots: any[] = [];

  comments.forEach((c: any) => {
    map[c._id] = {
      ...c,
      replies: [],

      isLiked: userId
        ? c.likes?.some((l: any) => l.user.toString() === userId)
        : false,

      myReaction: userId
        ? c.likes?.find((l: any) => l.user.toString() === userId)?.type || null
        : null,
    };
  });

  comments.forEach((c: any) => {
    if (c.parentComment) {
      map[c.parentComment]?.replies.push(map[c._id]);
    } else {
      roots.push(map[c._id]);
    }
  });

  return roots;
};

const toggleLike = async (commentId: string, userId: string, type = 1) => {
  const comment: any = await Comment.findById(commentId);

  if (!comment) {
    throw new Error("Comment not found");
  }

  const existing = comment.likes.find((l: any) => l.user.toString() === userId);

  if (existing) {
    if (existing.type === type) {
      comment.likes = comment.likes.filter(
        (l: any) => l.user.toString() !== userId,
      );
    } else {
      existing.type = type;
    }
  } else {
    comment.likes.push({ user: userId, type });
  }

  await comment.save();

  return comment;
};

const getCommentLikes = async (commentId: string, userId: string) => {
  const comment: any = await Comment.findById(commentId).populate({
    path: "likes.user",
    select: "firstName lastName email picture",
  });

  if (!comment) {
    throw new Error("Comment not found");
  }

  const isLiked = comment.likes.some(
    (l: any) => l.user._id.toString() === userId,
  );

  return {
    totalLikes: comment.likes.length,
    isLiked,
    likes: comment.likes,
  };
};

export const CommentServices = {
  getCommentLikes,
  createComment,
  getComments,
  toggleLike,
};

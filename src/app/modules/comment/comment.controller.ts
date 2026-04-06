/* eslint-disable @typescript-eslint/no-explicit-any */
import { Response } from "express";
import { CommentServices } from "./comment.service";
import { catchAsync } from "../../utils/catchAsync";

const createComment = catchAsync(async (req: any, res: Response) => {
  const data = await CommentServices.createComment(req.body, req.user.userId);
  res.json(data);
});

const getComments = catchAsync(async (req: any, res: Response) => {
  const data = await CommentServices.getComments(
    req.params.postId,
    req.user?.userId,
  );

  res.json({
    success: true,
    data,
  });
});

const likeComment = catchAsync(async (req: any, res: Response) => {
  const userId = req.user.userId;
  const type = req.body?.type || 1;

  const updated = await CommentServices.toggleLike(req.params.id, userId, type);

  const formatted = {
    ...updated.toObject(),

    isLiked: updated.likes.some((l: any) => l.user.toString() === userId),

    myReaction:
      updated.likes.find((l: any) => l.user.toString() === userId)?.type ||
      null,
  };

  res.json({
    success: true,
    data: formatted,
  });
});

const getCommentLikes = catchAsync(async (req: any, res: Response) => {
  const userId = req.user.userId;

  const data = await CommentServices.getCommentLikes(req.params.id, userId);

  res.status(200).json({
    success: true,
    data,
  });
});

export const CommentControllers = {
  getCommentLikes,
  createComment,
  getComments,
  likeComment,
};

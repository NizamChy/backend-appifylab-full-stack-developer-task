/* eslint-disable @typescript-eslint/no-explicit-any */
import { Response } from "express";
import { PostServices } from "./post.service";
import { catchAsync } from "../../utils/catchAsync";

const createPost = catchAsync(async (req: any, res: Response) => {
  const data = await PostServices.createPost(req.body, req.user.userId);
  res.json(data);
});

const getFeed = catchAsync(async (req: any, res: Response) => {
  const data = await PostServices.getFeed(req.user.userId);
  res.json(data);
});

const likePost = catchAsync(async (req: any, res: Response) => {
  const data = await PostServices.toggleLike(req.params.id, req.user.userId);
  res.json(data);
});

const getPostLikes = catchAsync(async (req, res) => {
  const data = await PostServices.getPostLikes(req.params.id);

  res.status(200).json({
    success: true,
    data,
  });
});

export const PostControllers = {
  createPost,
  getFeed,
  likePost,
  getPostLikes,
};

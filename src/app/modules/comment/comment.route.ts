import { Router } from "express";
import { CommentControllers } from "./comment.controller";
import { checkAuth } from "../../middlewares/checkAuth";

const router = Router();

router.post("/", checkAuth(), CommentControllers.createComment);
router.get("/:postId", checkAuth(), CommentControllers.getComments);
router.patch("/:id/like", checkAuth(), CommentControllers.likeComment);
router.get("/:id/likes", checkAuth(), CommentControllers.getCommentLikes);

export const commentRoutes = router;

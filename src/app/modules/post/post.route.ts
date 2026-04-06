import { Router } from "express";
import { PostControllers } from "./post.controller";
import { checkAuth } from "../../middlewares/checkAuth";

const router = Router();

router.post("/", checkAuth(), PostControllers.createPost);
router.get("/", checkAuth(), PostControllers.getFeed);
router.patch("/:id/like", checkAuth(), PostControllers.likePost);
router.get("/:id/likes", checkAuth(), PostControllers.getPostLikes);

export const postRoutes = router;

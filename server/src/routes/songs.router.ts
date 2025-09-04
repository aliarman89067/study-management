import express from "express";
// import { authMiddleware } from "../middleware/auth.middleware";
import {
  login,
  refresh,
  checkRefreshToken,
} from "../controller/songs.controller";

const router = express.Router();

router.post("/login", login);
router.post("/refresh", refresh);
router.get("/refresh-token", checkRefreshToken);

export default router;

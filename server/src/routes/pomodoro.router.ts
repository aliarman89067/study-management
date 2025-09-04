import express from "express";
import {
  createPomodoro,
  endPomodoro,
  previousPomodoros,
  checkPomodoro,
  breakStatus,
  updateTimeStamp,
} from "../controller/pomodoro.controller";
import { authMiddleware } from "../middleware/auth.middleware";

const router = express.Router();

router.post("/create", authMiddleware, createPomodoro);
router.post("/end", authMiddleware, endPomodoro);
router.get("/previous", authMiddleware, previousPomodoros);
router.get("/check", authMiddleware, checkPomodoro);
router.post("/break-status", authMiddleware, breakStatus);
router.post("/update-timestamp", authMiddleware, updateTimeStamp);

export default router;

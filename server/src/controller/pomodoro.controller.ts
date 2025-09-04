import { CreatePomodoroRequest, EndPomodoroRequest } from "../index.types";
import { Request, Response } from "express";
import PomodoroModel from "../models/Pomodoro.model";

export const createPomodoro = async (
  req: CreatePomodoroRequest,
  res: Response
) => {
  try {
    const {
      break: breakTime,
      isLoop,
      musicName,
      timeStamp,
      hours,
      minutes,
    } = req.body;
    const userId = req.user.id;
    const newPomodoro = await PomodoroModel.create({
      userId,
      timeStamp,
      musicName,
      isLoop,
      breakTime,
      isCompleted: false,
      isEnded: false,
      hours,
      minutes,
      isBreak: false,
    });
    res.status(201).json(newPomodoro.toObject());
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Something went wrong" });
  }
};

export const endPomodoro = async (req: EndPomodoroRequest, res: Response) => {
  try {
    const { pomodoroId } = req.body;
    if (!pomodoroId) {
      res.status(400).json({ message: "Pomodoro not found" });
      return;
    }
    await PomodoroModel.findByIdAndUpdate(pomodoroId, {
      isEnded: true,
      isCompleted: true,
    });
    res.status(200).json({ message: "Pomodoro updated succesfully" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Something went wrong" });
  }
};

export const previousPomodoros = async (req: Request, res: Response) => {
  try {
    const userId = await req.user.id;
    const pomodoros = await PomodoroModel.find({ userId, isEnded: true });
    res.status(200).json(pomodoros);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Something went wrong" });
  }
};

export const checkPomodoro = async (req: Request, res: Response) => {
  try {
    const userId = req.user.id;
    const currentPomodoro = await PomodoroModel.findOne({
      userId,
      isEnded: false,
    });
    if (!currentPomodoro) {
      res.status(404).json({ message: "Pomodoro not found" });
      return;
    }
    const formattedData = {
      timeStamp: currentPomodoro.timeStamp,
      remainingTimeStamp: currentPomodoro.timeStamp,
      musicName: currentPomodoro.musicName,
      breakTime: currentPomodoro.breakTime,
      isLoop: currentPomodoro.isLoop,
      pomodoroId: currentPomodoro.id,
      isCompleted: currentPomodoro.isCompleted,
      hours: currentPomodoro.hours,
      minutes: currentPomodoro.minutes,
      isBreak: currentPomodoro.isBreak,
      createdAt: currentPomodoro.createdAt,
      breakTimeStamp: currentPomodoro.breakTimeStamp,
    };
    res.status(200).json(formattedData);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Something went wrong" });
  }
};

export const breakStatus = async (req: Request, res: Response) => {
  try {
    const { status, pomodoroId, breakTimeStamp } = req.body;
    const userId = await req.user.id;
    if (status === undefined || !pomodoroId || !userId) {
      res.status(400).json({ message: "Payload is not correct" });
      return;
    }
    await PomodoroModel.findOneAndUpdate(
      { _id: pomodoroId, userId },
      {
        isBreak: status,
        breakTimeStamp,
      }
    );
    res
      .status(200)
      .json({ message: `Update pomodoro break status to ${status}` });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Something went wrong" });
  }
};

export const updateTimeStamp = async (req: Request, res: Response) => {
  try {
    const { timeStamp, pomodoroId } = req.body;
    const userId = req.user.id;
    if (!timeStamp || !pomodoroId || !userId) {
      res.status(400).json({ message: "Payload is not correct" });
      return;
    }
    await PomodoroModel.findOneAndUpdate(
      { _id: pomodoroId, userId },
      {
        timeStamp,
      }
    );
    res.status(200).json({ message: "Pomodoro timestamp updated" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Something went wrong" });
  }
};

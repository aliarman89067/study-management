import { Schema, model } from "mongoose";

const PomodoroSchema = new Schema(
  {
    userId: {
      type: String,
      required: true,
    },
    timeStamp: {
      type: Number,
      required: true,
    },
    musicName: {
      type: String,
      required: true,
    },
    breakTime: {
      type: Number,
      required: true,
    },
    isLoop: {
      type: Boolean,
      required: true,
    },
    isCompleted: {
      type: Boolean,
      required: true,
    },
    isEnded: {
      type: Boolean,
      required: true,
    },
    hours: {
      type: Number,
      required: true,
    },
    minutes: {
      type: Number,
      required: true,
    },
    isBreak: {
      type: Boolean,
      required: true,
    },
    breakTimeStamp: {
      type: Number,
    },
  },
  {
    timestamps: true,
  }
);

const PomodoroModel = model("pomodoro", PomodoroSchema);
export default PomodoroModel;

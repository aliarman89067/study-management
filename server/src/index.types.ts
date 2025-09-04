import { Request } from "express";

export interface CreatePomodoroRequest extends Request {
  body: {
    timeStamp: number;
    musicName: string;
    break: number;
    isLoop: boolean;
    hours: number;
    minutes: number;
  };
}

export interface EndPomodoroRequest extends Request {
  body: {
    pomodoroId: string;
  };
}

"use client";
import { useContext, useEffect, useState } from "react";
import Context from "@/context";
import LottiFiles from "react-lottie-player";
import meditationAnimation from "../../../../public/animations/woman meditation.json";
import celebrationAnimation from "../../../../public/animations/Celebration.json";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { healthTips } from "@/constants";
import { BreakTime } from "./break-time";
import axios from "axios";
import { getJwt } from "@/lib/utils";

const getRandomTip = () => {
  const randomIndex = Math.floor(Math.random() * healthTips.length);
  return healthTips[randomIndex];
};

export const PomodoroTimerDialog = () => {
  const { isPomodoroOpen, setIsPomodoroOpen, pomodoro, setPomodoro } =
    useContext(Context);
  const [isBreakNotification, setIsBreakNotification] = useState(false);
  const [tip] = useState(() => getRandomTip());

  useEffect(() => {
    if (pomodoro?.isBreak && !isBreakNotification) {
      setIsBreakNotification(true);
    }
  }, [pomodoro]);

  if (!pomodoro) return;

  const getTime = () => {
    const { hours, minutes } = pomodoro;

    if (hours > 0 && minutes > 0) {
      return (
        <span className="text-dark-text font-medium text-xl">{`${hours} Hour${
          hours > 1 ? "s" : ""
        } and ${minutes} Minute${minutes > 1 ? "s" : ""}`}</span>
      );
    } else if (hours > 0) {
      return (
        <span className="text-dark-text font-medium text-xl">
          {`${hours} Hour${hours > 1 ? "s" : ""}`}
        </span>
      );
    } else if (minutes > 0) {
      return (
        <span className="text-dark-text font-medium text-xl">
          {`${minutes} Minute${minutes > 1 ? "s" : ""}`}
        </span>
      );
    }
  };

  const handleCloseDialog = async () => {
    try {
      const time = new Date();
      time.setMinutes(time.getMinutes() + pomodoro.breakTime);
      const token = await getJwt();
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL!}/pomodoro/break-status`,
        {
          status: true,
          pomodoroId: pomodoro.pomodoroId,
          breakTimeStamp: time.getTime(),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setPomodoro?.((prev) => {
        if (!prev) return prev;
        return { ...prev, breakTimeStamp: time.getTime() };
      });
    } catch (error) {
      console.log(error);
    } finally {
      setIsPomodoroOpen?.(false);
      setIsBreakNotification(true);
    }
  };

  return (
    <div className="absolute top-0 left-0 w-full min-h-screen pointer-events-none select-none">
      <BreakTime
        isBreakNotification={isBreakNotification}
        setIsBreakNotification={setIsBreakNotification}
        tip={tip}
      />

      <Dialog
        open={isPomodoroOpen}
        onOpenChange={(value) => {
          if (!value) {
            handleCloseDialog();
          }
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Pomodoro Completed</DialogTitle>
            <DialogDescription>
              Congratulations! You completed your Pomodoro. Take a break.
            </DialogDescription>
          </DialogHeader>
          <div className="flex w-full flex-col items-center justify-center">
            <audio
              src="/musics/alone-music.mp3"
              autoPlay={pomodoro.isCompleted}
              onEnded={() => {
                setIsPomodoroOpen?.(false);
                setIsBreakNotification(true);
              }}
            ></audio>
            <div>
              <h1>{getTime()}</h1>
            </div>
            <LottiFiles
              animationData={meditationAnimation}
              loop
              play
              className="w-64 object-contain -translate-y-6 pointer-events-none select-none"
            />
            <span className="text-light-text text-base">{tip}</span>
          </div>
        </DialogContent>
      </Dialog>
      {pomodoro.isCompleted && (
        <LottiFiles
          animationData={celebrationAnimation}
          play
          loop={false}
          className="w-full object-contain absolute bottom-0 left-1/2 -translate-x-1/2 z-[100] pointer-events-none select-none"
        />
      )}
    </div>
  );
};

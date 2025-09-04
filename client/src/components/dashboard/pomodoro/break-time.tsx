import Context from "@/context";
import { cn, getFormattedDate, getJwt } from "@/lib/utils";
import axios from "axios";
import {
  Dispatch,
  SetStateAction,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

interface Props {
  isBreakNotification: boolean;
  setIsBreakNotification: Dispatch<SetStateAction<boolean>>;
  tip: string;
}

export const BreakTime = ({
  isBreakNotification,
  setIsBreakNotification,
  tip,
}: Props) => {
  const { pomodoro, setPomodoro } = useContext(Context);

  const [breakTime, setBreakTime] = useState("");
  const [isNewPomodoroTimer, setIsNewPomodoroTimer] = useState(false);
  const [breakTimeInSec, setBreakTimeInSec] = useState(5);

  const timeStampSubRef = useRef(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const intervalRef2 = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isNewPomodoroTimer && pomodoro) {
      if (intervalRef2.current) {
        clearInterval(intervalRef2.current);
      }
      const audio = new Audio();
      audio.src = "/musics/clock-ticking.mp3";
      audio.play();
      let seconds = 5;
      intervalRef2.current = setInterval(() => {
        seconds--;
        setBreakTimeInSec(seconds);
        if (seconds < 0) {
          const updateAndResetData = async () => {
            const next = new Date();
            next.setHours(next.getHours() + pomodoro.hours);
            next.setMinutes(next.getMinutes() + pomodoro.minutes);

            setPomodoro?.((prev) => {
              if (!prev) return prev;
              return {
                ...prev,
                isCompleted: false,
                timeStamp: next.getTime(),
              };
            });
            setIsNewPomodoroTimer(false);
            setBreakTimeInSec(5);
            audio.pause();
            const token = await getJwt();
            await axios.post(
              `${process.env
                .NEXT_PUBLIC_API_BASE_URL!}/pomodoro/update-timestamp`,
              {
                timeStamp: next.getTime(),
                pomodoroId: pomodoro?.pomodoroId,
              },
              {
                headers: {
                  Authorization: `Bearer ${token}`,
                },
              }
            );
          };
          updateAndResetData();
        }
      }, 1000);
    }
    return () => {
      if (intervalRef2.current) {
        clearInterval(intervalRef2.current);
      }
    };
  }, [isNewPomodoroTimer, pomodoro]);

  useEffect(() => {
    if (isBreakNotification && pomodoro) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }

      intervalRef.current = setInterval(async () => {
        const breakTime = pomodoro.breakTimeStamp;
        const distance = breakTime - Date.now();

        if (distance <= 0) {
          const token = await getJwt();
          await axios.post(
            `${process.env.NEXT_PUBLIC_API_BASE_URL!}/pomodoro/break-status`,
            {
              status: false,
              pomodoroId: pomodoro.pomodoroId,
            },
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );

          clearInterval(intervalRef.current!);
          setPomodoro?.((prev) => {
            if (!prev) return prev;
            return { ...prev, isBreak: false };
          });
          setIsBreakNotification(false);
          timeStampSubRef.current = 0;
          if (pomodoro.isLoop) {
            setIsNewPomodoroTimer(true);
          } else {
            setPomodoro?.(null);
          }
        } else {
          const { formattedHours, formattedMinutes, formattedSeconds } =
            getFormattedDate(distance);

          setBreakTime(
            `${formattedHours}:${formattedMinutes}:${formattedSeconds}`
          );
          timeStampSubRef.current = timeStampSubRef.current + 1000;
        }
      }, 1000);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isBreakNotification, pomodoro]);

  if (!pomodoro) return;

  return (
    <>
      <div
        className={cn(
          "z-[100] absolute top-3 left-1/2 -translate-x-1/2 px-14 py-2 text-center bg-foreground shadow-xl rounded-full flex flex-col items-center justify-center transition-all duration-300 ease-in-out",
          isBreakNotification
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-60"
        )}
      >
        <span className="text-white text-sm">
          {pomodoro.breakTime} {pomodoro.breakTime > 1 ? "Minutes" : "Minute"}{" "}
          Break
        </span>
        <span className="text-white text-base font-medium">{breakTime}</span>
        <span className="text-gray-200 text-sm">{tip}</span>
      </div>
      <div
        className={cn(
          "z-[100] absolute top-3 left-1/2 -translate-x-1/2 px-14 py-2 text-center bg-foreground shadow-xl rounded-full flex flex-col items-center justify-center transition-all duration-300 ease-in-out",
          isNewPomodoroTimer
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-60"
        )}
      >
        <span className="text-white text-sm">
          New Pomodoro is starting, get ready!
        </span>
        <span className="text-white text-base font-medium">
          {breakTimeInSec}
        </span>
      </div>
    </>
  );
};

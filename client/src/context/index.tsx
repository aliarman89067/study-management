"use client";
import { getJwt } from "@/lib/utils";
import axios from "axios";
import {
  createContext,
  Dispatch,
  ReactNode,
  SetStateAction,
  useEffect,
  useRef,
  useState,
} from "react";

type PomodoroType = {
  timeStamp: number;
  remainingTimeStamp: number;
  breakTimeStamp: number;
  isBreak: boolean;
  musicName: string;
  breakTime: number;
  isLoop: boolean;
  pomodoroId: string;
  isCompleted: boolean;
  hours: number;
  minutes: number;
  createdAt: string;
};

interface ContextProps {
  pomodoro: PomodoroType | null;
  setPomodoro?: Dispatch<SetStateAction<PomodoroType | null>>;
  isPomodoroOpen?: boolean;
  setIsPomodoroOpen?: Dispatch<SetStateAction<boolean>>;
  prevPomodoros: PomodoroType[];
  setPrevPomodoros: Dispatch<SetStateAction<PomodoroType[]>>;
}

const Context = createContext<ContextProps>({
  pomodoro: null,
  setPomodoro: undefined,
  isPomodoroOpen: undefined,
  setIsPomodoroOpen: undefined,
  prevPomodoros: [],
  setPrevPomodoros: () => {},
});

export const ContextProvider = ({ children }: { children: ReactNode }) => {
  const [pomodoro, setPomodoro] = useState<PomodoroType | null>(null);
  const [isPomodoroOpen, setIsPomodoroOpen] = useState(false);
  const [prevPomodoros, setPrevPomodoros] = useState<PomodoroType[]>([]);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const loadCurrentPomodoro = async () => {
      try {
        const token = await getJwt();
        if (token.trim() === "" || !token.trim()) return;
        const { data } = await axios.get(
          `${process.env.NEXT_PUBLIC_API_BASE_URL!}/pomodoro/check`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        if (data) {
          setPomodoro(data);
        }
      } catch (error) {
        console.log(error);
      }
    };
    loadCurrentPomodoro();
  }, []);

  useEffect(() => {
    if (pomodoro && !pomodoro.isCompleted) {
      intervalRef.current = setInterval(() => {
        if (pomodoro.timeStamp <= 0) {
          clearInterval(intervalRef.current!);
          intervalRef.current = null;
          return pomodoro;
        }

        const updatedTimeStamp = pomodoro.timeStamp - 1000 - Date.now();

        if (updatedTimeStamp <= 0) {
          clearInterval(intervalRef.current!);
          if (pomodoro.isBreak) {
            setPomodoro((prev) => {
              if (!prev) return prev;
              return { ...prev, isCompleted: true };
            });
            return;
          }
          setIsPomodoroOpen(true);
          if (!pomodoro.isLoop) {
            const endPomodoro = async () => {
              const token = await getJwt();
              await axios.post(
                `${process.env.NEXT_PUBLIC_API_BASE_URL!}/pomodoro/end`,
                {
                  pomodoroId: pomodoro.pomodoroId,
                },
                {
                  headers: {
                    Authorization: `Bearer ${token}`,
                  },
                }
              );
              setPrevPomodoros((prevList) => [pomodoro, ...prevList]);
            };
            endPomodoro();
          }
          setPomodoro((prev) => {
            if (!prev) return prev;
            return { ...prev, remainingTimeStamp: 0, isCompleted: true };
          });
        }

        setPomodoro((prev) => {
          if (!prev) return prev;
          return { ...prev, remainingTimeStamp: updatedTimeStamp };
        });
      }, 1000);
    }
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [pomodoro]);

  return (
    <Context.Provider
      value={{
        pomodoro,
        setPomodoro,
        isPomodoroOpen,
        setIsPomodoroOpen,
        prevPomodoros,
        setPrevPomodoros,
      }}
    >
      {children}
    </Context.Provider>
  );
};

export default Context;

"use client";
import React, {
  Dispatch,
  SetStateAction,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import Context from "@/context";
import axios from "axios";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import { getAuth, getFormattedDate, getJwt } from "@/lib/utils";
import { TopicHeading } from "@/components/dashboard/topic-heading";
import { MUSIC_PRESETS, TIMES_PRESETS } from "@/constants";
import { ClockIcon, PlusIcon } from "lucide-react";
import { motion } from "framer-motion";
import { PreviousPomodoros } from "@/components/dashboard/pomodoro/previous-pomodoros";

const PomodoroPage = () => {
  const auth = getAuth();
  const { pomodoro, setPomodoro, prevPomodoros, setPrevPomodoros } =
    useContext(Context);

  const [isOpen, setIsOpen] = useState(false);
  const [pomodoroData, setPomodoroData] = useState<null | {
    timeStamp: number;
    musicName: string;
    break: number;
    isLoop: boolean;
    hours: number;
    minutes: number;
  }>(null);

  useEffect(() => {
    if (pomodoroData && auth.isAuthorized) {
      const createPomodoro = async () => {
        try {
          const token = await getJwt();
          const { data } = await axios.post(
            `${process.env.NEXT_PUBLIC_API_BASE_URL!}/pomodoro/create`,
            pomodoroData,
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );
          setPomodoro?.({
            timeStamp: data.timeStamp,
            remainingTimeStamp: data.timeStamp,
            musicName: data.musicName,
            breakTime: data.breakTime,
            isLoop: data.isLoop,
            pomodoroId: data._id,
            isCompleted: false,
            hours: pomodoroData.hours,
            minutes: pomodoroData.minutes,
            createdAt: data.createdAt,
            isBreak: false,
            breakTimeStamp: 0,
          });
        } catch (error) {
          console.log(error);
          toast.error("Failed to create pomodoro timer.");
        } finally {
          setIsOpen(false);
          setPomodoroData(null);
        }
      };
      createPomodoro();
    }
  }, [pomodoroData]);

  const getRemainingTime = useCallback((timeStamp: number) => {
    const now = Date.now();
    const distance = timeStamp - now;

    if (distance <= 0) return "00:00:00";

    const { formattedHours, formattedMinutes, formattedSeconds } =
      getFormattedDate(distance);

    return `${formattedHours}:${formattedMinutes}:${formattedSeconds}`;
  }, []);

  const handleEnd = async (pomodoroId: string) => {
    try {
      if (!pomodoro) return;
      const token = await getJwt();
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL!}/pomodoro/end`,
        {
          pomodoroId,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setPrevPomodoros((prev) => [pomodoro, ...prev]);
      setPomodoro?.(null);
      setPomodoroData(null);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <section className="flex flex-col w-full pr-10">
      <TopicHeading
        title="Pomodoro Timer"
        Icon={ClockIcon}
        desc="Set your Pomodoro timer and focus on studying without alarms or distractions. Enjoy uninterrupted sessions to maximize your productivity and concentration."
      />
      {pomodoro && !pomodoro.isCompleted ? (
        <div className="flex flex-col gap-1 mt-4">
          <h1 className="text-lg text-light-text">Upcoming Pomodoro Timer</h1>
          <div className="relative cursor-pointer w-[200px] h-[200px] overflow-hidden rounded-xl shadow-xl border border-gray-200 flex flex-col items-center justify-center">
            <motion.div
              initial={{ left: 0 }}
              animate={{ left: [-40, 180, -40] }}
              transition={{ duration: 10, ease: "linear", repeat: Infinity }}
              className="absolute w-44 h-44 bg-primary/30 rounded-full  -top-5 -left-5"
            ></motion.div>
            <motion.div
              initial={{ right: 0 }}
              animate={{ right: [-40, 180, -40] }}
              transition={{ duration: 10, ease: "linear", repeat: Infinity }}
              className="absolute w-44 h-44 bg-primary/20 rounded-full blur-lg -bottom-10 -right-10"
            ></motion.div>
            <div className="absolute w-full h-full rounded-xl bg-white/50 z-10 backdrop-blur-lg flex flex-col items-center justify-center">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[90%] border border-gray-300 rounded-full" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-[70%] border border-gray-00 rounded-full" />
              <span className="absolute top-12 text-sm text-gray-400">
                Just Focus
              </span>
              <h1 className="text-light-text font-bold text-2xl">
                {getRemainingTime(pomodoro.timeStamp)}
              </h1>
              <span className="text-primary text-base font-medium">
                {pomodoro?.musicName}
              </span>
            </div>
            <Button
              onClick={() => handleEnd(pomodoro?.pomodoroId)}
              variant="destructive"
              className="absolute bottom-2 left-2 right-2 z-10 bg-rose-500 hover:bg-rose-600"
            >
              End
            </Button>
          </div>
        </div>
      ) : pomodoro && !pomodoro.isBreak ? (
        <div className="flex flex-col gap-1 mt-4">
          <h1 className="text-lg text-light-text">Break Time</h1>
          <div className="relative w-[200px] h-[200px] overflow-hidden rounded-xl shadow-xl border border-gray-200 flex flex-col items-center justify-center">
            <motion.div
              initial={{ left: 0 }}
              animate={{ left: [-40, 180, -40] }}
              transition={{ duration: 10, ease: "linear", repeat: Infinity }}
              className="absolute w-44 h-44 bg-primary/30 rounded-full  -top-5 -left-5"
            ></motion.div>
            <motion.div
              initial={{ right: 0 }}
              animate={{ right: [-40, 180, -40] }}
              transition={{ duration: 10, ease: "linear", repeat: Infinity }}
              className="absolute w-44 h-44 bg-primary/20 rounded-full blur-lg -bottom-10 -right-10"
            ></motion.div>
            <div className="absolute w-full h-full rounded-xl bg-white/50 z-10 backdrop-blur-lg flex flex-col items-center justify-center">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[90%] border border-gray-300 rounded-full" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-[70%] border border-gray-00 rounded-full" />
              <span className="absolute top-12 text-sm text-gray-400">
                Just Relax
              </span>
              <div className="flex flex-col items-center">
                <h1 className="text-light-text font-bold text-2xl">
                  {pomodoro.breakTime}{" "}
                  {pomodoro.breakTime > 1 ? "Minutes" : "Minute"}
                </h1>
                <h1 className="text-light-text font-bold text-2xl">Break</h1>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-1">
          <h1 className="text-lg text-light-text">Add new Pomodoro Timer</h1>
          <CreateNewDialog
            isOpen={isOpen}
            setIsOpen={setIsOpen}
            setPomodoroData={setPomodoroData}
          />
        </div>
      )}

      <PreviousPomodoros
        prevPomodoros={prevPomodoros}
        setPrevPomodoros={setPrevPomodoros}
      />
    </section>
  );
};

export default PomodoroPage;

interface CreateNewDialogProps {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  setPomodoroData: Dispatch<
    SetStateAction<null | {
      timeStamp: number;
      musicName: string;
      break: number;
      isLoop: boolean;
      hours: number;
      minutes: number;
    }>
  >;
}

const CreateNewDialog = ({
  isOpen,
  setIsOpen,
  setPomodoroData,
}: CreateNewDialogProps) => {
  const [selectedTime, setSelectedTime] = useState<{
    hours: number;
    minutes: number;
  } | null>({
    hours: 0,
    minutes: 0,
  });
  const [selectedMusic, setSelectedMusic] = useState("Alone");
  const [selectedBreak, setSelectedBreak] = useState(0);
  const [isLoop, setIsLoop] = useState(false);

  const handleCreate = () => {
    if (!selectedTime) {
      toast.error("Hours or minutes not defined.");
      return;
    }

    const now = new Date();
    const time = new Date();

    time.setHours(time.getHours() + selectedTime.hours);
    time.setMinutes(time.getMinutes() + selectedTime.minutes);
    // time.setSeconds(time.getSeconds() + 10);

    if (time <= now) {
      toast.error("Please select future time.");
      return;
    }

    setPomodoroData({
      timeStamp: time.getTime(),
      break: selectedBreak,
      isLoop: isLoop,
      musicName: selectedMusic,
      hours: selectedTime.hours,
      minutes: selectedTime.minutes,
    });
  };
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger className="w-fit">
        <div className="cursor-pointer w-[200px] h-[200px] border border-gray-300 hover:bg-gray-100 hover:shadow-md bg-white transition-all duration-200 ease-initial rounded-xl flex flex-col items-center justify-center">
          <PlusIcon className="size-5 text-light-text" />
          <span className="text-light-text text-base font-medium">Create</span>
        </div>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create New Pomodoro Timer</DialogTitle>
          <DialogDescription>
            Select your desired duration for your Pomodoro session.
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-1">
          <h3>Select Time</h3>
          <Select onValueChange={(value) => setSelectedTime(JSON.parse(value))}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select a time" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Times</SelectLabel>
                {TIMES_PRESETS.map((item, index) => (
                  <SelectItem
                    key={index}
                    value={JSON.stringify({
                      hours: item.hours,
                      minutes: item.minutes,
                    })}
                  >
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-col gap-1">
          <h3>Select Music</h3>
          <Select defaultValue={selectedMusic} onValueChange={setSelectedMusic}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select a music" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Musics</SelectLabel>
                {MUSIC_PRESETS.map((item, index) => (
                  <SelectItem key={index} value={item.title}>
                    {item.title}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col w-full">
            <h2 className="text-light-text font-medium text-base">
              Break (minutes)
            </h2>
            <Input
              type="number"
              min={0}
              value={selectedBreak}
              onChange={(e) => setSelectedBreak(parseInt(e.target.value))}
              className="w-full border border-gray-300 rounded-md bg-white text-dark-text"
            />
          </div>
          <label className="flex items-center gap-2 cursor-pointer">
            <Checkbox
              checked={isLoop}
              onCheckedChange={(e) => setIsLoop(!isLoop)}
              className="border-gray-400"
            />
            <h2 className="text-light-text font-medium text-base">Loop</h2>
          </label>
        </div>
        <Button onClick={handleCreate}>Create</Button>
      </DialogContent>
    </Dialog>
  );
};

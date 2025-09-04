import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { getJwt } from "@/lib/utils";
import axios from "axios";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface Props {
  prevPomodoros: {
    timeStamp: number;
    remainingTimeStamp: number;
    musicName: string;
    breakTime: number;
    isLoop: boolean;
    pomodoroId: string;
    isCompleted: boolean;
    hours: number;
    minutes: number;
    createdAt: string;
    isBreak: boolean;
    breakTimeStamp: number;
  }[];
  setPrevPomodoros: Dispatch<
    SetStateAction<
      {
        timeStamp: number;
        remainingTimeStamp: number;
        musicName: string;
        breakTime: number;
        isLoop: boolean;
        pomodoroId: string;
        isCompleted: boolean;
        hours: number;
        minutes: number;
        createdAt: string;
        isBreak: boolean;
        breakTimeStamp: number;
      }[]
    >
  >;
}

export const PreviousPomodoros = ({
  prevPomodoros,
  setPrevPomodoros,
}: Props) => {
  useEffect(() => {
    const loadPomodoros = async () => {
      try {
        const token = await getJwt();
        const { data } = await axios.get(
          `${process.env.NEXT_PUBLIC_API_BASE_URL!}/pomodoro/previous`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setPrevPomodoros(data);
      } catch (error) {
        console.log(error);
      }
    };
    loadPomodoros();
  }, []);

  const getTime = ({ hours, minutes }: { hours: number; minutes: number }) => {
    if (hours > 0 && minutes > 0) {
      return `${hours} Hour${hours > 1 ? "s" : ""} and ${minutes} Minute${
        minutes > 1 ? "s" : ""
      }`;
    } else if (hours > 0) {
      return `${hours} Hour${hours > 1 ? "s" : ""}`;
    } else if (minutes > 0) {
      return `${minutes} Minute${minutes > 1 ? "s" : ""}`;
    }
  };

  const getCreatedDate = (createdAt: string) => {
    const date = new Date(createdAt);
    return date.toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (!prevPomodoros || prevPomodoros.length < 1) {
    return;
  }

  return (
    <div className="flex flex-col gap-1 mt-4">
      <h1 className="text-lg text-light-text">Previous Pomodoro Timers</h1>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Time</TableHead>
            <TableHead>Music</TableHead>
            <TableHead>Loop</TableHead>
            <TableHead>Break</TableHead>
            <TableHead>Date</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {prevPomodoros.map((item, index) => (
            <TableRow key={index}>
              <TableCell>
                {getTime({ hours: item.hours, minutes: item.minutes })}
              </TableCell>
              <TableCell>{item.musicName}</TableCell>
              <TableCell>{item.isLoop ? "Yes" : "No"}</TableCell>
              <TableCell>
                {item.breakTime === 0
                  ? "None"
                  : `${item.breakTime} ${
                      item.breakTime > 1 ? "Minutes" : "Minute"
                    }`}
              </TableCell>
              <TableCell>{getCreatedDate(item.createdAt)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

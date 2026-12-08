"use client";

import { useEffect, useState } from "react";
import { Clock } from "lucide-react";
import type {
  SiteBusinessHours,
  SiteBusinessHoursDay,
} from "@/types/site";

type BusinessStatus =
  | "checking"
  | "open"
  | "closed"
  | "pending"
  | "unavailable";

type LocalTime = {
  day: number;
  hour: number;
  minute: number;
  second: number;
};

const dayIndexes: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

const secondsPerDay = 24 * 60 * 60;
const secondsPerWeek = 7 * secondsPerDay;

function getLocalTime(date: Date, timeZone: string): LocalTime | undefined {
  let parts: Intl.DateTimeFormatPart[];

  try {
    parts = new Intl.DateTimeFormat("en-US", {
      timeZone,
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23",
    }).formatToParts(date);
  } catch (error) {
    if (error instanceof RangeError) {
      return undefined;
    }

    throw error;
  }

  const values = Object.fromEntries(
    parts.map(({ type, value }) => [type, value]),
  );
  const weekday = values.weekday;
  const day = weekday ? dayIndexes[weekday] : undefined;
  const hour = Number(values.hour);
  const minute = Number(values.minute);
  const second = Number(values.second);

  if (
    day === undefined ||
    !Number.isInteger(hour) ||
    !Number.isInteger(minute) ||
    !Number.isInteger(second)
  ) {
    return undefined;
  }

  return { day, hour, minute, second };
}

function getDaySchedule(
  schedule: SiteBusinessHours,
  day: number,
): SiteBusinessHoursDay | undefined {
  if (day === 0) {
    return schedule.sunday;
  }

  if (day === 6) {
    return schedule.saturday;
  }

  return schedule.mondayToFriday;
}

function parseTime(value: string): number | undefined {
  const match = /^(?:[01]\d|2[0-3]):[0-5]\d$/.exec(value);
  if (!match) {
    return undefined;
  }

  const [hours, minutes] = value.split(":").map(Number);
  return hours * 60 + minutes;
}

function formatTime(value: string): string | undefined {
  const minutesAfterMidnight = parseTime(value);
  if (minutesAfterMidnight === undefined) {
    return undefined;
  }

  const hours = Math.floor(minutesAfterMidnight / 60);
  const minutes = minutesAfterMidnight % 60;
  const period = hours < 12 ? "AM" : "PM";

  return `${hours % 12 || 12}:${String(minutes).padStart(2, "0")} ${period}`;
}

function getDayHours(day: SiteBusinessHoursDay | undefined): string {
  if (!day) {
    return "Hours not configured";
  }

  if ("closed" in day) {
    return "Closed";
  }

  const open = formatTime(day.open);
  const close = formatTime(day.close);
  const openMinutes = parseTime(day.open);
  const closeMinutes = parseTime(day.close);

  if (
    !open ||
    !close ||
    openMinutes === undefined ||
    closeMinutes === undefined ||
    openMinutes >= closeMinutes
  ) {
    return "Hours not configured";
  }

  const hours = `${open}–${close}`;
  return day.confirmation === "pending"
    ? `${hours} (pending company confirmation)`
    : hours;
}

function getBusinessStatus(
  date: Date,
  schedule: SiteBusinessHours,
): BusinessStatus {
  const localTime = getLocalTime(date, schedule.timeZone);
  if (!localTime) {
    return "unavailable";
  }

  const day = getDaySchedule(schedule, localTime.day);
  if (!day) {
    return "unavailable";
  }

  if ("closed" in day) {
    return "closed";
  }

  const open = parseTime(day.open);
  const close = parseTime(day.close);
  if (open === undefined || close === undefined || open >= close) {
    return "unavailable";
  }

  if (day.confirmation === "pending") {
    return "pending";
  }

  const currentMinutes = localTime.hour * 60 + localTime.minute;
  return currentMinutes >= open && currentMinutes < close ? "open" : "closed";
}

function getNextBoundaryDelay(
  date: Date,
  schedule: SiteBusinessHours,
): number | undefined {
  const localTime = getLocalTime(date, schedule.timeZone);
  if (!localTime) {
    return undefined;
  }

  const boundaries: number[] = [];
  const addBoundary = (day: number, minute: number) => {
    boundaries.push(day * secondsPerDay + minute * 60);
  };

  for (let day = 0; day < 7; day += 1) {
    const hours = getDaySchedule(schedule, day);

    if (hours && "closed" in hours) {
      continue;
    }

    const open = hours ? parseTime(hours.open) : undefined;
    const close = hours ? parseTime(hours.close) : undefined;

    if (
      hours &&
      hours.confirmation !== "pending" &&
      open !== undefined &&
      close !== undefined &&
      open < close
    ) {
      addBoundary(day, open);
      addBoundary(day, close);
      continue;
    }

    addBoundary(day, 0);
    addBoundary((day + 1) % 7, 0);
  }

  if (boundaries.length === 0) {
    return undefined;
  }

  const currentSeconds =
    localTime.day * secondsPerDay +
    localTime.hour * 60 * 60 +
    localTime.minute * 60 +
    localTime.second +
    date.getMilliseconds() / 1000;
  const nextBoundary = Math.min(
    ...boundaries.map((boundary) => {
      const difference = (boundary - currentSeconds + secondsPerWeek) % secondsPerWeek;
      return difference > 0 ? difference : secondsPerWeek;
    }),
  );

  return Math.max(100, Math.ceil(nextBoundary * 1000) + 50);
}

function getStatusLabel(status: BusinessStatus): string {
  switch (status) {
    case "checking":
      return "Checking current status…";
    case "open":
      return "Open Now";
    case "closed":
      return "Closed Now";
    case "pending":
      return "Hours pending company confirmation";
    case "unavailable":
      return "Status unavailable — hours not configured";
  }
}

export default function BusinessHours({
  schedule,
}: {
  schedule: SiteBusinessHours;
}) {
  const [status, setStatus] = useState<BusinessStatus>("checking");
  const days: { label: string; schedule?: SiteBusinessHoursDay }[] = [
    { label: "Monday–Friday", schedule: schedule.mondayToFriday },
    { label: "Saturday", schedule: schedule.saturday },
    { label: "Sunday", schedule: schedule.sunday },
  ];

  useEffect(() => {
    let timer: number | undefined;

    const refreshStatus = () => {
      if (timer !== undefined) {
        window.clearTimeout(timer);
      }

      const now = new Date();
      setStatus(getBusinessStatus(now, schedule));

      const delay = getNextBoundaryDelay(now, schedule);
      if (delay !== undefined) {
        timer = window.setTimeout(refreshStatus, delay);
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        refreshStatus();
      }
    };

    refreshStatus();
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      if (timer !== undefined) {
        window.clearTimeout(timer);
      }

      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [schedule]);

  return (
    <section
      className="mt-10 border-t border-background/20 pt-6"
      aria-labelledby="business-hours-heading"
    >
      <div className="flex items-start gap-4">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
          <Clock aria-hidden="true" className="size-5" focusable="false" />
        </span>
        <div className="min-w-0 flex-1">
          <h3
            id="business-hours-heading"
            className="text-sm font-semibold text-white"
          >
            Business hours
          </h3>
          <dl className="mt-3 space-y-2 text-sm leading-6 text-background/85">
            {days.map(({ label, schedule: day }) => (
              <div
                className="grid gap-x-4 sm:grid-cols-[minmax(7rem,0.8fr)_minmax(0,1.2fr)]"
                key={label}
              >
                <dt className="font-medium text-white">{label}</dt>
                <dd>{getDayHours(day)}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-2 text-xs text-background/65">
            Times shown in {schedule.timeZone}.
          </p>
          <p
            className={`mt-4 flex items-center gap-2 text-sm font-semibold ${
              status === "open" || status === "pending"
                ? "text-accent"
                : "text-background/85"
            }`}
            role="status"
            aria-live="polite"
          >
            <span
              aria-hidden="true"
              className={`size-2 shrink-0 rounded-full ${
                status === "open" || status === "pending"
                  ? "bg-accent"
                  : "bg-background/50"
              }`}
            />
            {getStatusLabel(status)}
          </p>
        </div>
      </div>
    </section>
  );
}

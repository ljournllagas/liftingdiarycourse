"use client";

import { useState } from "react";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

type Workout = {
  id: number;
  name: string;
  sets: number;
  reps: number;
  weight: number;
};

const PLACEHOLDER_WORKOUTS: Workout[] = [
  { id: 1, name: "Bench Press", sets: 4, reps: 8, weight: 80 },
  { id: 2, name: "Squat", sets: 3, reps: 5, weight: 120 },
  { id: 3, name: "Deadlift", sets: 3, reps: 5, weight: 140 },
];

export function WorkoutLog() {
  const [date, setDate] = useState<Date>(new Date());

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" className="w-52 justify-start gap-2">
              <CalendarIcon className="size-4 shrink-0" />
              {format(date, "do MMM yyyy")}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="single"
              selected={date}
              onSelect={(day) => day && setDate(day)}
              initialFocus
            />
          </PopoverContent>
        </Popover>
      </div>

      <div className="space-y-3">
        <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
          Workouts — {format(date, "do MMM yyyy")}
        </h2>

        {PLACEHOLDER_WORKOUTS.length === 0 ? (
          <p className="text-muted-foreground text-sm py-8 text-center">
            No workouts logged for this day.
          </p>
        ) : (
          <ul className="divide-y divide-border rounded-lg border">
            {PLACEHOLDER_WORKOUTS.map((workout) => (
              <li
                key={workout.id}
                className="flex items-center justify-between px-4 py-3"
              >
                <span className="font-medium">{workout.name}</span>
                <span className="text-sm text-muted-foreground">
                  {workout.sets} × {workout.reps} @ {workout.weight}kg
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

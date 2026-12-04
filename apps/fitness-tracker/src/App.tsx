import { useState, type FormEvent } from "react";
import { Button, formatDate, isInCurrentWeek } from "@acme/shared";

interface Workout {
  id: string;
  name: string;
  minutes: number;
  date: string;
}

export default function App() {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [name, setName] = useState("");
  const [minutes, setMinutes] = useState("30");

  function logWorkout(event: FormEvent) {
    event.preventDefault();
    const trimmed = name.trim();
    const duration = Number(minutes);
    if (!trimmed || !Number.isFinite(duration) || duration <= 0) return;
    setWorkouts((prev) => [
      { id: crypto.randomUUID(), name: trimmed, minutes: duration, date: new Date().toISOString() },
      ...prev,
    ]);
    // Pendo Track Event: a workout passed validation and was added to the list.
    window.pendo?.track("workout_logged", {
      minutes: duration,
      weeklyTotal: weeklyTotal + duration,
      workoutCount: workouts.length + 1,
    });
    setName("");
  }

  const weeklyTotal = workouts
    .filter((w) => isInCurrentWeek(w.date))
    .reduce((sum, w) => sum + w.minutes, 0);

  return (
    <main className="app">
      <h1>Fitness Tracker</h1>

      <form className="row" onSubmit={logWorkout}>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Workout name"
        />
        <input
          type="number"
          min={1}
          value={minutes}
          onChange={(e) => setMinutes(e.target.value)}
          aria-label="Minutes"
        />
        <Button type="submit">Log</Button>
      </form>

      <p className="total">This week: {weeklyTotal} min</p>

      <ul>
        {workouts.map((w) => (
          <li key={w.id}>
            <span>
              {w.name} · {w.minutes} min
            </span>
            <small>{formatDate(w.date)}</small>
          </li>
        ))}
      </ul>
    </main>
  );
}

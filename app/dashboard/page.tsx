import { WorkoutLog } from "./workout-log";

export default function DashboardPage() {
  return (
    <main className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-semibold mb-8">Dashboard</h1>
      <WorkoutLog />
    </main>
  );
}

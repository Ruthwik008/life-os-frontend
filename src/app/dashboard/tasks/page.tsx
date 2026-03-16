import TaskList from "@/components/tasks/TaskList";
import CreateTask from "@/components/tasks/CreateTask";

export default function TasksPage() {

  return (
    <div className="min-h-[calc(100vh-5rem)] bg-gradient-to-br from-slate-100 via-slate-50 to-slate-200 py-8 px-4 sm:px-6">
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-2xl backdrop-blur">
          <h1 className="mt-1 text-4xl font-black text-black" style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.15)" }}>
            Tasks
          </h1>
          <p className="mt-2 text-sm text-slate-600">Keep your day on track with quick tasks, status, and progress.</p>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl">
          <CreateTask />
          <div className="mt-5">
            <TaskList />
          </div>
        </div>
      </div>
    </div>
  );
}
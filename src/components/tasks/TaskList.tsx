import TaskCard from "./TaskCard";

export default function TaskList() {

  const tasks = [
    { id: 1, title: "Study ML", progress: 40 },
    { id: 2, title: "Workout", progress: 60 },
  ];

  return (
    <div className="space-y-3">

      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} />
      ))}

    </div>
  );
}
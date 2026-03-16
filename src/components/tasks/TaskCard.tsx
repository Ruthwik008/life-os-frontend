export default function TaskCard({ task }: any) {

  return (
    <div className="bg-white p-4 rounded-xl shadow flex justify-between items-center">

      <div>
        <h3 className="font-semibold text-black" style={{ textShadow: "1px 1px 2px rgba(0,0,0,0.2)" }}>
          {task.title}
        </h3>

        <p className="text-sm text-slate-600">
          Progress: {task.progress}%
        </p>
      </div>

      <button className="text-green-600">
        ✓ Done
      </button>

    </div>
  );
}
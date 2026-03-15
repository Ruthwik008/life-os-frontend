import Link from "next/link";

export default function Dashboard() {

  return (
    <div className="text-slate-900">

      <h1 className="text-3xl font-bold mb-6 text-slate-900">
        Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        <div className="bg-white p-6 rounded shadow text-slate-800">
          Tasks Today
        </div>

        <div className="bg-white p-6 rounded shadow text-slate-800">
          Goals Active
        </div>

        <div className="bg-white p-6 rounded shadow text-slate-800">
          Mood
        </div>

      </div>

    </div>
  );
}
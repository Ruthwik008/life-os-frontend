"use client";

import { useState } from "react";

export default function CreateTask() {

  const [title, setTitle] = useState("");

  return (
    <div className="bg-white p-5 rounded-xl shadow">

      <h2 className="font-semibold mb-3 text-black" style={{ textShadow: "1px 1px 3px rgba(0,0,0,0.2)" }}>
        Create Task
      </h2>

      <div className="flex gap-3">

        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What do you want to accomplish?"
          className="flex-1 border p-2 rounded text-black placeholder-black focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <button
          className="bg-indigo-600 text-white px-4 py-2 rounded"
        >
          Add
        </button>

      </div>

    </div>
  );
}
"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

export default function Sidebar() {

  const { logout } = useAuth();

  return (
    <div
      className="w-64 text-white p-6 flex flex-col justify-between shadow-lg border border-emerald-300/20 bg-cover bg-center relative overflow-hidden"
      style={{
        backgroundImage: "linear-gradient(rgba(4, 8, 15, 0.7), rgba(4, 8, 15, 0.75)), url('https://www.baltana.com/files/wallpapers-33/Tree-Photography-High-Definition-Wallpaper-119024.jpg')",
      }}
    >

      <div>

        <h2 className="text-2xl font-bold mb-8 text-emerald-100">
          LifeOS
        </h2>

        <nav className="flex flex-col gap-4">

          <Link href="/dashboard">Dashboard</Link>

          <Link href="/dashboard/tasks">Tasks</Link>

          <Link href="/dashboard/notes">Notes</Link>

          <Link href="/dashboard/goals">Goals</Link>

          <Link href="/dashboard/mood">Mood</Link>

          <Link href="/dashboard/analytics">Analytics</Link>

        </nav>

      </div>

      <button
  onClick={logout}
  className="
  mt-8
  px-6 py-3
  text-white font-semibold
  bg-gradient-to-r from-green-500 to-emerald-600
  rounded-[50px_20px_50px_20px]
  shadow-lg shadow-green-900/30
  hover:scale-105
  hover:shadow-xl
  transition-all duration-300
  "
>
  🌿 Logout
</button>

    </div>
  );
}
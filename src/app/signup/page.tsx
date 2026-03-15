"use client";

import { useState } from "react";
import axios from "axios";

export default function Signup() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone_number, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {

    try {

      await axios.post(
        "http://localhost:8000/api/v1/auth/register",
        {
          name,
          email,
          phone_number,
          password
        }
      );

      alert("User registered successfully");

    } catch (error) {
      console.log(error);
      alert("Registration failed");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-sky-100 to-emerald-100 text-slate-900 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md rounded-2xl bg-white shadow-xl p-6 md:p-8 border border-slate-200">
        <div className="mb-6 text-center">
          <p className="text-md uppercase tracking-[0.3em] text-sky-500 font-semibold">Create Account</p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">Join LifeOS</h1>
          <p className="mt-2 text-sm text-slate-600">Start managing your life better with one account.</p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="mb-1 block text-sm text-slate-700">Full Name</label>
            <input
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white p-2.5 text-sm text-slate-900 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm text-slate-700">Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white p-2.5 text-sm text-slate-900 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm text-slate-700">Phone Number</label>
            <input
              placeholder="(555) 123-4567"
              value={phone_number}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white p-2.5 text-sm text-slate-900 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm text-slate-700">Password</label>
            <input
              type="password"
              placeholder="Choose a strong password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white p-2.5 text-sm text-slate-900 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
            />
          </div>
        </div>

        <button
          onClick={handleSignup}
          className="mt-6 w-full rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-sky-300 transition hover:scale-[1.01] hover:shadow-sky-400"
        >
          Register
        </button>

        <p className="mt-4 text-center text-xs text-slate-500">By registering, you agree to our terms and privacy policy.</p>
      </div>
    </div>
  );
}
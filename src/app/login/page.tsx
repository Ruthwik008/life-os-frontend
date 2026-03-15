"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import API from "../../services/api";
import { useAuth } from "../../context/AuthContext";
import { toast } from "sonner";

export default function Login() {

  const router = useRouter();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {

    try {

      const response = await API.post("/auth/login", {
        email,
        password
      });

      const token = response.data.access_token;

      // store token via context
      login(token);

      toast.success("Welcome back to LifeOS ☁️");

      router.push("/dashboard");

    } catch (error) {
      console.log(error);
      toast.error("Invalid email or password");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-sky-100 to-emerald-100 text-slate-900 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md rounded-2xl bg-white shadow-xl p-6 md:p-8 border border-slate-200">

        <div className="mb-6 text-center">
          <p className="text-md uppercase tracking-[0.3em] text-sky-500 font-semibold">
            Welcome Back
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Log in to LifeOS
          </h1>

          <p className="mt-2 text-sm text-slate-600">
            Enter your credentials to continue.
          </p>
        </div>

        <div className="space-y-4">

          <div>
            <label className="mb-1 block text-sm text-slate-700">
              Email
            </label>

            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white p-2.5 text-sm text-slate-900 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm text-slate-700">
              Password
            </label>

            <input
              type="password"
              placeholder="Your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white p-2.5 text-sm text-slate-900 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
            />
          </div>

        </div>

        <button
          onClick={handleLogin}
          className="mt-6 w-full rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-sky-300 transition hover:scale-[1.01] hover:shadow-sky-400"
        >
          Login
        </button>

        <p className="mt-4 text-center text-xs text-slate-500">
          Don&apos;t have an account? {" "}
          <a href="/signup" className="text-sky-600 hover:text-sky-500">
            Sign up
          </a>
        </p>

      </div>
    </div>
  );
}
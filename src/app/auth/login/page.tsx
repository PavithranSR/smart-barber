"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { X } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Login failed");
        setLoading(false);
        return;
      }

      // ✅ Store only safe data
      localStorage.setItem("role", "owner");
      localStorage.setItem("owner", JSON.stringify(data.owner));

      alert("Owner Login Successful");
      router.push("/admin");

    } catch (error) {
      console.error("Login Error:", error);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-black to-[#111] px-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-xl p-8 relative">
        <button
          type="button"
          aria-label="Close"
          onClick={() => router.push("/")}
          className="absolute right-4 top-4 rounded-full p-2 text-gray-500 hover:text-black hover:bg-gray-100 transition"
        >
          <X className="h-5 w-5" />
        </button>

        <h1 className="text-3xl font-bold text-center mb-2">
          Owner Login
        </h1>

        <p className="text-center text-gray-500 mb-6">
          Login to manage your barber shop
        </p>

        <form onSubmit={handleLogin} className="space-y-4">

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            required
            onChange={handleChange}
            className="w-full border px-4 py-3 rounded-md focus:ring-2 focus:ring-yellow-400 outline-none"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            required
            onChange={handleChange}
            className="w-full border px-4 py-3 rounded-md focus:ring-2 focus:ring-yellow-400 outline-none"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-yellow-400 py-3 rounded-md font-semibold hover:bg-yellow-400 hover:text-black transition disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        <p className="text-center text-sm text-gray-600 mt-6">
          Owner not registered?{" "}
          <Link href="/user/register" className="text-yellow-600 font-semibold">
            Register Here
          </Link>
        </p>

      </div>
    </div>
  );
}

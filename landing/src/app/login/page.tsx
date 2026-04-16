"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { Brand } from "../components";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(email, password);
      router.push("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#0d0d1a] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/">
            <Brand className="text-white text-4xl" />
          </Link>
          <p className="text-gray-400 mt-3 text-[15px]">
            Sign in to your account
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl p-8 shadow-2xl"
        >
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-5 text-[14px]">
              {error}
            </div>
          )}

          <div className="mb-5">
            <label className="block text-gray-700 text-[14px] font-semibold mb-1.5">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 border border-gray-200 rounded-lg text-[15px] focus:outline-none focus:ring-2 focus:ring-[#4353ff]/30 focus:border-[#4353ff] transition"
              placeholder="you@company.com"
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 text-[14px] font-semibold mb-1.5">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-3 border border-gray-200 rounded-lg text-[15px] focus:outline-none focus:ring-2 focus:ring-[#4353ff]/30 focus:border-[#4353ff] transition"
              placeholder="Your password"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#4353ff] hover:bg-[#3444e6] text-white font-semibold py-3 rounded-lg transition text-[15px] disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>

          <p className="text-center text-gray-500 text-[14px] mt-5">
            Don&apos;t have an account?{" "}
            <Link
              href="/register"
              className="text-[#4353ff] font-semibold hover:underline"
            >
              Sign up free
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

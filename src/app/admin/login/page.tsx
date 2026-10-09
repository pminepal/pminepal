"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, ArrowRight, ShieldCheck } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function AdminLogin() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const username = formData.get("username");
    const password = formData.get("password");

    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        router.push("/admin/dashboard");
      } else {
        setError(data.message || "Invalid credentials");
      }
    } catch (err) {
      setError("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }<span></span>
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#eef4f8] p-4 font-sans selection:bg-[#005E9E] selection:text-white sm:p-8">
      {/* Background decoration */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -right-[10%] w-[60%] h-[60%] rounded-full bg-gradient-to-b from-[#005E9E]/10 to-transparent blur-3xl" />
        <div className="absolute -bottom-[20%] -left-[10%] w-[60%] h-[60%] rounded-full bg-gradient-to-t from-[#F37021]/5 to-transparent blur-3xl" />
      </div>

      <div className="relative z-10 grid w-full max-w-6xl overflow-hidden rounded-[2rem] bg-white shadow-[0_24px_80px_rgba(0,48,80,0.14)] lg:min-h-[680px] lg:grid-cols-[1.08fr_0.92fr]">
        <div className="relative hidden min-h-[680px] overflow-hidden bg-[linear-gradient(135deg,#00284a_0%,#1a0a3d_49%,#4f17a8_77%,#ff6f00_100%)] lg:flex lg:items-center lg:justify-center [clip-path:polygon(0_0,88%_0,100%_50%,88%_100%,0_100%)]">
          <div className="relative z-10 max-w-lg px-14 text-white">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.28em] text-[#ff9a5c]">
              PMI® Nepal Chapter
            </p>
            <h2 className="text-4xl font-extrabold leading-tight">
              Advance the practice of project management.
            </h2>
            <p className="mt-5 text-base leading-7 text-white/80">
              A secure workspace for managing events, members, courses, and
              chapter content.
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-center px-6 py-10 sm:px-12 lg:px-16">
          <div className="mb-8 animate-fade-in-up">
            <Link href="/" className="mb-7 inline-flex items-center gap-3">
              <Image
                src="/logo.png"
                alt="PMI® Nepal Chapter Logo"
                width={260}
                height={98}
                className="h-16 w-auto object-contain hover:opacity-95 transition-opacity"
                priority
              />
            </Link>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#111111]">
              Welcome back
            </h1>
            <p className="mt-2 font-medium text-gray-500">
              Sign in to PMI Nepal Administration.
            </p>
          </div>

          <div
            className="animate-fade-in-up"
            style={{ animationDelay: "100ms", animationFillMode: "both" }}
          >
            {error && (
              <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-xl text-sm font-semibold border border-red-100 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-500 flex-shrink-0" />
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  className="block text-sm font-bold text-gray-700 mb-2"
                  htmlFor="username"
                >
                  Username
                </label>
                <input
                  type="text"
                  name="username"
                  id="username"
                  required
                  className="w-full px-4 py-3 bg-white/50 border border-gray-200 rounded-xl focus:bg-white focus:border-[#005E9E] focus:ring-4 focus:ring-[#005E9E]/10 outline-none transition-all placeholder:text-gray-400 font-medium text-gray-900"
                  placeholder="admin"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label
                    className="block text-sm font-bold text-gray-700"
                    htmlFor="password"
                  >
                    Password
                  </label>
                  <Link
                    href="#"
                    className="text-xs font-semibold text-[#005E9E] hover:text-[#004a7c] transition-colors"
                  >
                    Forgot?
                  </Link>
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="password"
                    name="password"
                    id="password"
                    required
                    className="w-full pl-11 pr-4 py-3 bg-white/50 border border-gray-200 rounded-xl focus:bg-white focus:border-[#005E9E] focus:ring-4 focus:ring-[#005E9E]/10 outline-none transition-all placeholder:text-gray-400 font-medium text-gray-900"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 bg-[#7302a0] hover:bg-[#b805ff] text-white py-3.5 rounded-xl font-bold transition-all disabled:opacity-70 disabled:cursor-not-allowed group shadow-lg shadow-[#005E9E]/20"
                >
                  {loading ? "Authenticating..." : "Sign In"}
                  {!loading && (
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  )}
                </button>
              </div>
            </form>
          </div>

          <div
            className="mt-8 text-center animate-fade-in-up"
            style={{ animationDelay: "200ms", animationFillMode: "both" }}
          >
            <Link
              href="/"
              className="text-sm font-semibold text-gray-500 hover:text-[#111111] transition-colors inline-flex items-center gap-2"
            >
              <ArrowRight className="w-4 h-4 rotate-180" /> Back to Website
            </Link>
          </div>
        </div>
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `,
        }}
      />
    </div>
  );
}

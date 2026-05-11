"use client";

import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Chrome, Eye, EyeOff, Facebook, Github, Lock, Mail, X } from "lucide-react";

type AuthFormProps = {
  mode: "login" | "register";
  initialEmail?: string;
  initialStatus?: string | null;
};

export function AuthForm({ mode, initialEmail = "", initialStatus = null }: AuthFormProps) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState(initialEmail);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState<string | null>(initialStatus);

  async function attemptSignIn(emailValue: string, passwordValue: string) {
    return signIn("credentials", {
      email: emailValue,
      password: passwordValue,
      redirect: false,
    });
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const normalizedEmail = email.trim().toLowerCase();
    const normalizedName = name.trim();

    if (password.trim().length < 6) {
      setStatus("Password must be at least 6 characters.");
      return;
    }

    setStatus(mode === "login" ? "Signing in..." : "Creating account...");

    if (mode === "register") {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: normalizedName, email: normalizedEmail, password }),
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => null);
        setStatus(payload?.error ?? "Registration failed.");
        return;
      }

      setStatus("Account created. Signing you in...");
    }

    let result = await attemptSignIn(normalizedEmail, password);

    if (mode === "register" && result?.error) {
      await new Promise((resolve) => setTimeout(resolve, 700));
      result = await attemptSignIn(normalizedEmail, password);
    }

    if (result?.error) {
      const normalizedError = decodeURIComponent(result.error);
      if (normalizedError.toLowerCase().includes("suspended")) {
        setStatus("This account is suspended. Contact an administrator.");
      } else if (mode === "register" && normalizedError.toLowerCase().includes("credentials")) {
        router.push(`/login?registered=1&email=${encodeURIComponent(normalizedEmail)}`);
      } else if (normalizedError.toLowerCase().includes("credentials")) {
        setStatus("Invalid email or password.");
      } else if (normalizedError.toLowerCase().includes("backend request failed")) {
        if (mode === "register") {
          router.push(`/login?registered=1&email=${encodeURIComponent(normalizedEmail)}`);
        } else {
          setStatus("Login failed. Check that the backend is running and your account exists.");
        }
      } else {
        setStatus(normalizedError);
      }
      return;
    }

    const sessionResponse = await fetch("/api/auth/session");
    const session = await sessionResponse.json();
    const destination = session?.user?.role === "admin" ? "/admin" : "/dashboard";

    router.push(destination);
    router.refresh();
  }

  return (
    <div className="w-full max-w-[520px] rounded-[28px] bg-white p-8 text-slate-900 shadow-[0_30px_80px_rgba(15,23,32,0.18)]">
      <div className="flex justify-end">
        <Link href="/" aria-label="Close" className="rounded-full p-1 text-slate-700 transition hover:bg-slate-100">
          <X className="h-6 w-6" />
        </Link>
      </div>

      <div className="px-4 pb-2 text-center">
        <h1 className="text-[44px] font-black leading-none">{mode === "login" ? "Sign in" : "Register"}</h1>
        <p className="mt-4 text-lg text-slate-700">
          {mode === "login" ? "Get access to more learning features" : "Create an account to unlock more learning features"}
        </p>
        <p className="mt-6 text-lg font-semibold text-slate-800">
          {mode === "login" ? "Don't have an account?" : "Already have an account?"}{" "}
          <Link href={mode === "login" ? "/register" : "/login"} className="text-[var(--brand)]">
            {mode === "login" ? "Register" : "Sign in"}
          </Link>
        </p>
      </div>

      <div className="mt-7 grid gap-3 sm:grid-cols-2">
        {[
          { label: "Google", icon: Chrome },
          { label: "Facebook", icon: Facebook },
          { label: "Github", icon: Github },
          { label: "Feide", icon: Lock },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              type="button"
              className="flex items-center justify-between rounded-xl border border-slate-200 px-5 py-3 text-lg font-semibold transition hover:bg-slate-50"
            >
              {item.label}
              <Icon className="h-6 w-6" />
            </button>
          );
        })}
      </div>

      <div className="my-6 flex items-center gap-4">
        <div className="h-px flex-1 bg-slate-200" />
        <span className="text-xl text-slate-400">OR</span>
        <div className="h-px flex-1 bg-slate-200" />
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid gap-3">
          {mode === "register" && (
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="full name"
              required
              className="rounded-xl border border-slate-200 px-5 py-3 text-lg outline-none transition focus:border-[var(--brand)]"
            />
          )}
          <div className="relative">
            <Mail className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="email"
              required
              className="w-full rounded-xl border border-slate-200 py-3 pl-12 pr-5 text-lg outline-none transition focus:border-[var(--brand)]"
            />
          </div>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="password"
              required
              minLength={6}
              className="w-full rounded-xl border border-slate-200 py-3 pl-12 pr-14 text-lg outline-none transition focus:border-[var(--brand)]"
            />
            <button
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              onClick={() => setShowPassword((current) => !current)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-700"
            >
              {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {status && <p className="mt-4 text-sm text-slate-500">{status}</p>}

        <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_1fr]">
          <button
            type="button"
            className="rounded-xl border border-slate-200 px-5 py-3 text-lg font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Forgot Password?
          </button>
          <button
            type="submit"
            className="rounded-xl bg-[var(--brand)] px-5 py-3 text-lg font-bold text-white transition hover:bg-[var(--brand-dark)]"
          >
            {mode === "login" ? "Sign in" : "Register"}
          </button>
        </div>

        {mode === "login" && (
          <p className="mt-5 text-center text-sm text-slate-500">
            Demo admin: <span className="font-semibold">admin@aplus.dev</span> / <span className="font-semibold">admin123</span>
          </p>
        )}
      </form>
    </div>
  );
}

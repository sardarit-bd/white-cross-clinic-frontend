"use client";

import { motion } from "framer-motion";
import {
  Mail,
  Lock,
  UserRound,
  Stethoscope,
  HeartPulse,
  ClipboardCheck,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { setAuthCookie } from "./authActions";
import { DEMO_MODE, DEMO_ROLES, DEMO_USERS } from "@/lib/demoAuth";

const ROLE_ICONS = {
  patient: UserRound,
  doctor: Stethoscope,
  nurse: HeartPulse,
  receptionist: ClipboardCheck,
  admin: ShieldCheck,
};

export default function LoginPage() {
  const router = useRouter();
  const { login, demoLogin } = useAuth();
  const [selectedRole, setSelectedRole] = useState("patient");
  const [email, setEmail] = useState(DEMO_MODE ? DEMO_USERS.patient.email : "");
  const [password, setPassword] = useState(DEMO_MODE ? "demo1234" : "");
  const [loading, setLoading] = useState(false);

  const handleSelectRole = (role) => {
    setSelectedRole(role);
    setEmail(DEMO_USERS[role].email);
    setPassword("demo1234");
  };

  const handleLogin = async () => {
    // DEMO MODE: no backend, log in as the selected role
    if (DEMO_MODE) {
      setLoading(true);
      const demoUser = demoLogin(selectedRole);
      toast.success(`Logged in as ${demoUser.name}`);
      router.replace("/dashboard");
      return;
    }

    try {
      setLoading(true);
      const res = await login({ email, password });
      const userData = res;
      if (userData?.success) {
        const accessToken = userData?.data?.accessToken;
        await setAuthCookie(accessToken);
        toast.success("Login successful! Redirecting to dashboard...");
        router.push("/dashboard");
      } else {
        toast.error(userData?.message || "Login failed. Please try again.");
      }
      setLoading(false);
    } catch (err) {
      toast.error("Incorrect Password");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-(--bgLight) px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md bg-white shadow-[var(--shadowCard)] rounded-2xl p-8"
      >
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <Link href="/">
            <Image
              src="/logos/navLogo.png"
              width={100}
              height={100}
              alt="White Cross Clinic"
              className="rounded-lg shadow-md"
            />
          </Link>
        </div>

        <h2 className="text-center text-2xl font-bold text-[var(--textDark)] mb-2">
          Welcome Back
        </h2>
        <p className="text-center text-[var(--textLight)] mb-6">
          {DEMO_MODE ? "Demo login: choose a role to continue" : "Please login to continue"}
        </p>

        {/* DEMO ROLE PICKER */}
        {DEMO_MODE && (
          <div className="mb-5">
            <label className="font-medium text-[var(--textDark)] text-sm">
              Login as
            </label>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {DEMO_ROLES.map(({ role, label }) => {
                const Icon = ROLE_ICONS[role];
                const active = selectedRole === role;
                return (
                  <button
                    key={role}
                    type="button"
                    onClick={() => handleSelectRole(role)}
                    className={`flex flex-col items-center gap-1 rounded-lg border px-2 py-3 text-xs font-medium transition ${
                      active
                        ? "border-[var(--brandColor)] bg-[var(--brandColorLight)] text-[var(--brandColor)] shadow-[var(--shadowSoft)]"
                        : "border-[var(--borderLight)] bg-white text-[var(--textMedium)] hover:border-[var(--borderSoft)] hover:bg-[var(--bgLight)]"
                    }`}
                  >
                    <Icon size={20} />
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Email */}
        <div className="mb-4">
          <label className="font-medium text-[var(--textDark)] text-sm">
            Email
          </label>
          <div className="mt-1 flex items-center border border-[var(--borderLight)] rounded-lg px-3 py-2 bg-white">
            <Mail size={18} className="text-[var(--textLight)]" />
            <input
              type="email"
              placeholder="Enter your email"
              className="ml-2 w-full focus:outline-none text-[var(--textDark)]"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>

        {/* Password */}
        <div className="mb-2">
          <label className="font-medium text-[var(--textDark)] text-sm">
            Password
          </label>
          <div className="mt-1 flex items-center border border-[var(--borderLight)] rounded-lg px-3 py-2 bg-white">
            <Lock size={18} className="text-[var(--textLight)]" />
            <input
              type="password"
              placeholder="Enter your password"
              className="ml-2 w-full focus:outline-none text-[var(--textDark)]"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </div>

        {/* Forgot Password */}
        <div className="text-right mb-6">
          <Link
            href="/forgot-password"
            className="text-[var(--brandColor)] text-sm hover:underline"
          >
            Forgot password?
          </Link>
        </div>

        {/* LOGIN BUTTON */}
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={handleLogin}
          disabled={loading}
          className={`w-full py-3 rounded-lg text-white font-medium shadow-md ${loading ? "opacity-50" : ""}`}
          style={{
            background:
              "linear-gradient(90deg, var(--brandColor), var(--brandAccent))",
          }}
        >
          Login
        </motion.button>

        {/* Divider */}
        <div className="my-6 text-center text-[var(--textLight)] text-sm">
          OR
        </div>

        {/* Sign Up Link */}
        <p className="text-center text-sm text-[var(--textLight)]">
          Don’t have an account?{" "}
          <Link
            href="/register"
            className="text-[var(--brandColor)] font-medium hover:underline"
          >
            Create Account
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
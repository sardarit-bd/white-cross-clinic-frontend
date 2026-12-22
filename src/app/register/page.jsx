"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { User, Mail, Lock, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const { register } = useAuth();
  const router = useRouter();

  // basic fields
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegister = async () => {
    const payload = {
      firstName,
      lastName,
      email,
      phone: phone || undefined,
      password,
      confirmPassword,
    };
    const res = await register(payload);
    if (res?.success) {
      toast.success(res.message);
      router.push("/login");
    } else {
      toast.error(res?.message || "Registration failed. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--bgLight)] px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-4xl bg-white rounded-2xl shadow-[var(--shadowCard)] p-10"
      >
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

        <h2 className="text-center text-3xl font-bold text-[var(--textDark)] mb-2">
          Create Your Account
        </h2>

        <p className="text-center text-[var(--textLight)] mb-8">
          Register as a patient to continue
        </p>

        {/* FORM (2 columns layout for desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* FIRST NAME */}
          <div>
            <label className="text-sm font-medium text-[var(--textDark)]">
              First Name
            </label>
            <div className="mt-1 flex items-center border border-[var(--borderLight)] rounded-lg px-3 py-2">
              <User size={18} className="text-[var(--textLight)]" />
              <input
                type="text"
                placeholder="Enter your first name"
                className="ml-2 w-full focus:outline-none"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
            </div>
          </div>

          {/* LAST NAME */}
          <div>
            <label className="text-sm font-medium text-[var(--textDark)]">
              Last Name
            </label>
            <div className="mt-1 flex items-center border border-[var(--borderLight)] rounded-lg px-3 py-2">
              <User size={18} className="text-[var(--textLight)]" />
              <input
                type="text"
                placeholder="Enter your last name"
                className="ml-2 w-full focus:outline-none"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
            </div>
          </div>

          {/* EMAIL */}
          <div>
            <label className="text-sm font-medium text-[var(--textDark)]">
              Email
            </label>
            <div className="mt-1 flex items-center border border-[var(--borderLight)] rounded-lg px-3 py-2">
              <Mail size={18} className="text-[var(--textLight)]" />
              <input
                type="email"
                placeholder="Enter your email"
                className="ml-2 w-full focus:outline-none"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          {/* PHONE */}
          <div>
            <label className="text-sm font-medium text-[var(--textDark)]">
              Phone
            </label>
            <div className="mt-1 flex items-center border border-[var(--borderLight)] rounded-lg px-3 py-2">
              <Phone size={18} className="text-[var(--textLight)]" />
              <input
                type="text"
                placeholder="Phone number"
                className="ml-2 w-full focus:outline-none"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
          </div>

          {/* PASSWORD */}
          <div>
            <label className="text-sm font-medium text-[var(--textDark)]">
              Password
            </label>
            <div className="mt-1 flex items-center border border-[var(--borderLight)] rounded-lg px-3 py-2">
              <Lock size={18} className="text-[var(--textLight)]" />
              <input
                type="password"
                placeholder="Create a password"
                className="ml-2 w-full focus:outline-none"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          {/* CONFIRM PASSWORD */}
          <div>
            <label className="text-sm font-medium text-[var(--textDark)]">
              Confirm Password
            </label>
            <div className="mt-1 flex items-center border border-[var(--borderLight)] rounded-lg px-3 py-2">
              <Lock size={18} className="text-[var(--textLight)]" />
              <input
                type="password"
                placeholder="Re-enter your password"
                className="ml-2 w-full focus:outline-none"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* REGISTER BUTTON */}
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={handleRegister}
          className="w-full mt-10 py-3 rounded-lg text-white font-semibold shadow-md"
          style={{
            background:
              "linear-gradient(90deg, var(--brandColor), var(--brandAccent))",
          }}
        >
          Create Account
        </motion.button>

        {/* LOGIN LINK */}
        <p className="text-center mt-6 text-sm text-[var(--textLight)]">
          Already registered?{" "}
          <Link
            href="/login"
            className="text-[var(--brandColor)] font-medium hover:underline"
          >
            Login
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
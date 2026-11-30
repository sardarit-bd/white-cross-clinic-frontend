"use client";

import { useAuth } from "@/hooks/useAuth";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { DEMO_MODE } from "@/lib/demoAuth";
import { clearAuthCookie } from "@/app/login/authActions";

export default function NavButton() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await logout();
      if (!DEMO_MODE) await clearAuthCookie();
    } catch {
      toast.error("Logout failed. Please try again.");
      return;
    }
    router.push("/");
  };

  return (
    <div className="flex items-center gap-3">
      {loading ? (
        <></>
      ) : user ? (
        <>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-5 py-2 rounded-md font-medium border border-(--brandColor) text-(--brandColor) bg-white shadow-sm hover:bg-[var(--brandColorLight)] transition"
          >
            <Link href="/dashboard">Dashboard</Link>
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleLogout}
            className="px-5 py-2 rounded-md font-medium border border-[var(--borderLight)] text-[var(--textMedium)] bg-white shadow-sm hover:border-[var(--brandRed)] hover:text-[var(--brandRed)] transition"
          >
            Logout
          </motion.button>
        </>
      ) : (
        <>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-5 py-2 rounded-md font-medium border border-(--brandColor) text-(--brandColor) bg-white shadow-sm hover:bg-[var(--brandColorLight)] transition"
          >
            <Link href="/login">Login</Link>
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-5 py-2 rounded-md font-medium border border-(--brandColor) bg-(--brandColor) text-white shadow-sm hover:bg-[var(--brandColorDark)] transition"
          >
            <Link href="/register">Register</Link>
          </motion.button>
        </>
      )}
    </div>
  );
}
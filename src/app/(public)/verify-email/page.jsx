"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";

function VerifyEmail() {
  const { verifyEmail } = useAuth();
  const token = useSearchParams().get("token");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleVerify = async () => {
    setLoading(true);
    setResult(await verifyEmail(token));
    setLoading(false);
  };

  const message = !token
    ? "This verification link is missing its token."
    : result?.message || "Click the button below to verify your email address.";

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--bgLight)] px-4 py-10">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-[var(--shadowCard)] p-10 text-center">
        <h2 className="text-3xl font-bold text-[var(--textDark)] mb-4">
          Verify Email
        </h2>
        <p className="text-[var(--textLight)] mb-8">{message}</p>

        {token && !result?.success && (
          <button
            onClick={handleVerify}
            disabled={loading}
            className="w-full py-3 rounded-lg text-white font-semibold shadow-md disabled:opacity-70"
            style={{
              background:
                "linear-gradient(90deg, var(--brandColor), var(--brandAccent))",
            }}
          >
            {loading ? "Verifying..." : "Verify Email"}
          </button>
        )}

        <Link
          href="/login"
          className="mt-6 inline-block text-sm text-[var(--brandColor)] font-medium hover:underline"
        >
          Go to Login
        </Link>
      </div>
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={null}>
      <VerifyEmail />
    </Suspense>
  );
}
"use client";

import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import api from "@/lib/api";
import {
  setAccessToken,
  refreshAccessToken,
  onSessionExpired,
} from "@/lib/session";
import { loginAction, logoutAction } from "@/app/login/authActions";
import {
  DEMO_MODE,
  DEMO_USERS,
  getStoredDemoUser,
  saveDemoUser,
  clearDemoUser,
} from "@/lib/demoAuth";

const AuthContext = createContext();

const STAFF_ROLE_PRIORITY = ["admin", "doctor", "receptionist", "nurse"];

// Convert the backend account into the shape the frontend already uses
const toFrontendUser = (account) => ({
  ...account,
  name: `${account.firstName} ${account.lastName}`.trim(),
  role:
    account.kind === "patient"
      ? "patient"
      : STAFF_ROLE_PRIORITY.find((role) => account.roles.includes(role)) ||
        account.roles[0] ||
        "staff",
});

const toFailure = (err) => {
  const data = err?.response?.data;
  return {
    success: false,
    message:
      data?.message ||
      (typeof data === "string" ? data : "Request failed. Please try again."),
  };
};

const fetchCurrentUser = async () => {
  const res = await api.get("/auth/me");
  return toFrontendUser(res.data.data);
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (DEMO_MODE) {
      setUser(getStoredDemoUser());
      setLoading(false);
      return;
    }

    onSessionExpired(() => setUser(null));

    (async () => {
      try {
        const token = await refreshAccessToken();
        setUser(token ? await fetchCurrentUser() : null);
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    })();

    return () => onSessionExpired(null);
  }, []);

  // DEMO LOGIN (no backend): pick a role, get a fake user
  const demoLogin = (role) => {
    const demoUser = DEMO_USERS[role];
    if (!demoUser) return null;
    saveDemoUser(demoUser);
    setUser(demoUser);
    return demoUser;
  };

  const register = async (form) => {
    try {
      const res = await api.post("/auth/patient/register", form);
      return res.data;
    } catch (err) {
      return toFailure(err);
    }
  };

  const verifyEmail = async (token) => {
    try {
      const res = await api.post("/auth/patient/verify-email", { token });
      return res.data;
    } catch (err) {
      return toFailure(err);
    }
  };

  const login = async (payload) => {
    const result = await loginAction(payload);
    if (!result.success) return result;

    try {
      setAccessToken(result.accessToken);
      setUser(await fetchCurrentUser());
      return { success: true, message: result.message };
    } catch (err) {
      return toFailure(err);
    }
  };

  const logout = async () => {
    if (DEMO_MODE) {
      clearDemoUser();
      setUser(null);
      return { success: true };
    }
    const res = await logoutAction();
    setAccessToken(null);
    setUser(null);
    return res;
  };

  // The form does not know the account type, so ask both
  const sendResetPassword = async (payload) => {
    try {
      const [res] = await Promise.all([
        api.post("/auth/patient/forgot-password", payload),
        api.post("/auth/staff/forgot-password", payload),
      ]);
      return res.data;
    } catch (err) {
      return toFailure(err);
    }
  };

  const resetPassword = async ({ kind, ...payload }) => {
    try {
      const res = await api.post(`/auth/${kind}/reset-password`, payload);
      return res.data;
    } catch (err) {
      return toFailure(err);
    }
  };

  const sendContactEmail = async (payload) => {
    try {
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/auth/send-email`,
        payload,
      );
      return res.data;
    } catch (err) {
      setLoading(false);
    }
  };

  const updateProfile = async (payload) => {
    const res = await axios.patch(
      `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/users/update-profile`,
      payload,
      { withCredentials: true },
    );
    return res.data;
  };

  const getProfile = async () => {
    const res = await axios.get(
      `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/users/profile`,
      { withCredentials: true },
    );
    return res.data;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        demoLogin,
        logout,
        register,
        verifyEmail,
        updateProfile,
        sendResetPassword,
        resetPassword,
        getProfile,
        sendContactEmail,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuthContext = () => useContext(AuthContext);
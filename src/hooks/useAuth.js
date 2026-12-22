import { useAuthContext } from "@/providers/AuthProvider";

export const useAuth = () => {
  const {
    user,
    loading,
    login,
    demoLogin,
    logout,
    register,
    verifyEmail,
    sendResetPassword,
    resetPassword,
    getProfile,
    sendContactEmail,
  } = useAuthContext();

  return {
    user,
    loading,
    login,
    demoLogin,
    logout,
    register,
    verifyEmail,
    sendResetPassword,
    resetPassword,
    getProfile,
    sendContactEmail,
  };
};
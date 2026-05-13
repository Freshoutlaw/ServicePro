// useAuth.js
import { useMutation } from "@tanstack/react-query";
import { loginUser, registerUser } from "@/services/auth.service";
import { useAuthStore } from "@/store/authStore";

export const useLogin = () => {
  const setAuth = useAuthStore((s) => s.setAuth);

  return useMutation({
    mutationFn: loginUser,
    onSuccess: (data) => {
      setAuth({
        user: data.user,
        accessToken: data.accessToken,
      });
    },
  });
};

export const useRegister = () => {
  const setAuth = useAuthStore((s) => s.setAuth);

  return useMutation({
    mutationFn: registerUser,
    onSuccess: (data) => {
      setAuth({
        user: data.user,
        accessToken: data.accessToken,
      });
    },
  });
};
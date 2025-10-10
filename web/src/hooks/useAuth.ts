import { authApi } from "@/api/auth";
import { useAuthStore } from "@/store/authStore";
import type { LoginRequest, RegisterRequest } from "@/types/auth";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export function useLogin() {
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);

  return useMutation({
    mutationFn: (data: LoginRequest) => authApi.login(data),
    onSuccess: (data) => {
      setAuth(data.token, data.user);
      toast.success("Login successful!");
      router.push("/dashboard");
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || "Login failed");
    },
  });
}

export function useRegister() {
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);

  return useMutation({
    mutationFn: (data: RegisterRequest) => authApi.register(data),
    onSuccess: (data) => {
      setAuth(data.token, data.user);
      toast.success("Registration successful!");
      router.push("/dashboard");
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || "Registration failed");
    },
  });
}

export function useLogout() {
  const router = useRouter();
  const logout = useAuthStore((state) => state.logout);

  return () => {
    logout();
    toast.success("Logged out successfully");
    router.push("/login");
  };
}

export function useValidateAuth() {
  const { token, user, setAuth, logout } = useAuthStore((state) => ({
    token: state.token,
    user: state.user,
    setAuth: state.setAuth,
    logout: state.logout,
  }));

  return useMutation({
    mutationFn: () => authApi.profile(),
    onSuccess: (data) => {
      if (token && !user) {
        // We have a token but no user data, update the store
        setAuth(token, data.user);
      }
    },
    onError: () => {
      // Token is invalid, logout
      logout();
    },
  });
}

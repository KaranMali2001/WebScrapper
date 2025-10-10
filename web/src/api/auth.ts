import { axiosInstance } from "@/lib/axios";
import type { AuthResponse, LoginRequest, RegisterRequest } from "@/types/auth";

export const authApi = {
  register: async (data: RegisterRequest): Promise<AuthResponse> => {
    const response = await axiosInstance.post<AuthResponse>("/auth/register", data);
    return response.data;
  },

  login: async (data: LoginRequest): Promise<AuthResponse> => {
    const response = await axiosInstance.post<AuthResponse>("/auth/login", data);
    return response.data;
  },

  profile: async () => {
    const response = await axiosInstance.get("/auth/profile");
    return response.data;
  },
};

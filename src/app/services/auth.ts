import { useMutation } from "@tanstack/react-query";
import api from "../../lib/axios";

export interface AuthResponse {
  data: {
    token: string;
    user: {
      id: string;
      name: string;
      email: string;
    };
  };
}

export const useSignup = () => {
  return useMutation({
    mutationFn: async (data: any) => {
      const response = await api.post<AuthResponse>("/auth/signup", data);
      return response.data;
    },
  });
};

export const useLogin = () => {
  return useMutation({
    mutationFn: async (data: any) => {
      const response = await api.post<AuthResponse>("/auth/login", data);
      return response.data;
    },
  });
};

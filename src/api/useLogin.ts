import type { LoginPayload, LoginResponse, ErrorResponse } from "@/lib/types";
import type { AxiosError } from "axios";
import { useMutation } from "@tanstack/react-query";
import apiClient from "./client";

interface useLoginOption {
  onSuccess?: (data: LoginResponse) => void;
  onError?: (error: AxiosError<ErrorResponse>) => void;
}

export default function useLogin({ onSuccess, onError }: useLoginOption) {
  return useMutation<LoginResponse, AxiosError<ErrorResponse>, LoginPayload>({
    mutationFn: async (payload: LoginPayload) => {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      const response = await apiClient.post<LoginResponse>(
        "/auth/login",
        payload
      );

      return response.data;
    },
    onSuccess,
    onError,
  });
}

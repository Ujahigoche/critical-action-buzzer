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
      const response = await apiClient.post<LoginResponse>(
        "/auth/login",
        payload
      );

      return response.data;
      // await new Promise((resolve) => setTimeout(resolve, 2000));
      // return {
      //   user_email: "mchimaraoke@ecobank.com",
      //   login_msg: "SUCCESS",
      //   access_token:
      //     "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJtY2hpbWFyYW9rZUBlY29iYW5rLmNvbSIsImp0aSI6ImFlNTk0Mjg5LTBhMWQtNDhkYi1hNTRkLWNlYWRiNTkzYTY5OCIsImlhdCI6MTc1MzA4OTkyOCwibmJmIjoxNzUzMDg5OTI4LCJleHAiOjE3NTMxMDA3MjgsImlzcyI6Imh0dHA6Ly9sb2NhbGhvc3Q6NTI5OSIsImF1ZCI6Imh0dHA6Ly9sb2NhbGhvc3Q6NTI5OSJ9.g0FlBVYW_B6erxciQLjJ8IbehMzOfmGSJn0BXiEF7CU",
      //   expires_at: "2025-07-25T12:25:29.019735Z",
      // };
    },
    onSuccess,
    onError,
  });
}

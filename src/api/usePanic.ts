import type {
  ErrorResponse,
  PanicResponse,
  PanicPayloadWithEmail,
} from "@/lib/types";
import type { AxiosError } from "axios";
import { useMutation } from "@tanstack/react-query";
import apiClient from "./client";

interface usePanicOption {
  onSuccess?: (data: PanicResponse) => void;
  onError?: (error: AxiosError<ErrorResponse>) => void;
}

export default function usePanic({ onSuccess, onError }: usePanicOption) {
  return useMutation<
    PanicResponse,
    AxiosError<ErrorResponse>,
    PanicPayloadWithEmail
  >({
    mutationFn: async (payload: PanicPayloadWithEmail) => {
      const response = await apiClient.post<PanicResponse>(
        "/panic-report",
        payload
      );

      return response.data;
      // await new Promise((resolve) => setTimeout(resolve, 2000));
      // return {
      //   success: true,
      //   panic_report_msg:
      //     "Panic report email sent successfully. Panic Alert: ACCOUNT OPENING",
      //   status_code: 200,
      // };
    },
    onSuccess,
    onError,
  });
}

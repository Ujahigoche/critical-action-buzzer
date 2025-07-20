import { z } from "zod";
import type { panicSchema } from "./schemas";

export interface AuthState {
  token: string | null;
  email: string | null;
  setAuth: (token: string, email: string) => void;
  logout: () => void;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  email: string;
}

export type ErrorResponse = {
  apiPath: string;
  errorCode: "100 CONTINUE";
  errorMessage: string;
  errorTime: string;
};

export type PanicPayload = z.infer<typeof panicSchema>;

// 2. Create an extended type with email
export type PanicPayloadWithEmail = PanicPayload & {
  userEmail: string;
};

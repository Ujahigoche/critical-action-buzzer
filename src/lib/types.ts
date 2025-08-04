import { z } from "zod";
import type { panicSchema } from "./schemas";

export interface AuthState {
  user_email: string | null;
  login_msg: string | null;
  access_token: string | null;
  expires_at: string | null;
  setAuth: (
    access_token: string,
    user_email: string,
    login_msg: string,
    expires_at: string
  ) => void;
  logout: () => void;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface LoginResponse {
  user_email: string;
  login_msg: string;
  access_token: string;
  expires_at: string;
}

export type ErrorResponse = {
  user_email: null;
  login_msg: string;
  access_token: null;
  expires_at: string;
};

export type PanicPayload = z.infer<typeof panicSchema>;

// 2. Create an extended type with email
export type PanicPayloadWithEmail = PanicPayload & {
  user_email: string;
};

export type PanicResponse = {
  success: true;
  panic_report_msg: string;
  status_code: number;
};

export type PanicReport = {
  id: number;
  submitted_by_email: string;
  submitted_by: string;
  category: string;
  description: string;
  account_number: string;
  sysaid_ticket: string;
  assigned_sysaid_resolver: string;
  sysaid_ticket_log_duration: string;
  impact: string;
  status: string;
  created_at: string;
  resolved_by: string;
  resolved_at: string | null;
  resolver_comments: string;
};

export type GetAllPanics = {
  success: boolean;
  message: string;
  status_code: number;
  data: PanicReport[];
};

export type PanicQueryParams = {
  searchTerm?: string;
  category?: string;
  sysaidTicket?: string;
};


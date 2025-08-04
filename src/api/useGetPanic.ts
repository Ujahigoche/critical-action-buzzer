import type { GetAllPanics, PanicQueryParams } from "@/lib/types";
import apiClient from "./client";

export const fetchPanicReports = async (params: PanicQueryParams): Promise<GetAllPanics> => {
  const response = await apiClient.get<GetAllPanics>("/panic", {
    params,
  });
  return response.data;
};

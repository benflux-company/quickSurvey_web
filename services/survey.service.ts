
import { apiClient } from "@/lib/api-client";
import { Survey } from "@/types";

export const surveyService = {
  getAll: () => apiClient<Survey[]>("/surveys"),
  create: (data: Partial<Survey>) => 
    apiClient<Survey>("/surveys", {
      method: "POST",
      body: JSON.stringify(data),
    }),
};
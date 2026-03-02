import { useQuery } from "@tanstack/react-query";
import { api, type ExamResponse } from "@shared/routes";

export function useExams() {
  return useQuery({
    queryKey: [api.exams.list.path],
    queryFn: async (): Promise<ExamResponse[]> => {
      const res = await fetch(api.exams.list.path, { credentials: "include" });
      if (!res.ok) {
        throw new Error("Failed to fetch exams");
      }
      const data = await res.json();
      return api.exams.list.responses[200].parse(data);
    },
  });
}

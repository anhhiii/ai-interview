import { useQuery } from "@tanstack/react-query";
import apiClient from "../../../shared/services/apiClient";
import type { CvTemplate } from "../api/cvTemplateAdmin.api";

export const useCvTemplatesClient = () => {
  const { data: templates = [], isLoading } = useQuery({
    queryKey: ["client-cv-templates"],
    queryFn: async () => {
      try {
        const allTemplates = await apiClient.get<any, CvTemplate[]>("/cv-templates");
        return allTemplates.filter(t => t.isActive);
      } catch (error) {
        console.error("Lỗi khi fetch templates:", error);
        return [];
      }
    },
  });

  return { templates, isLoading };
};

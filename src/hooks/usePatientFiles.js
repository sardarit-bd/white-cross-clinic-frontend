import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import api from "@/lib/api";

const URL_BASE = "/v1/patient-files";

export const usePatientFiles = (kind) => {
  const queryClient = useQueryClient();
  const refresh = () => queryClient.invalidateQueries({ queryKey: ["patient-files", kind] });
  const onError = (error) => toast.error(error.response?.data?.message || "Something went wrong");

  const list = useQuery({
    queryKey: ["patient-files", kind],
    queryFn: async () => (await api.get(`${URL_BASE}/mine?kind=${kind}`)).data.data,
  });
  const upload = useMutation({
    mutationFn: (file) => {
      const form = new FormData();
      form.append("file", file);
      return api.post(`${URL_BASE}/mine`, form);
    },
    onSuccess: () => {
      toast.success("Document uploaded");
      return refresh();
    },
    onError,
  });
  const remove = useMutation({
    mutationFn: (id) => api.delete(`${URL_BASE}/mine/${id}`),
    onSuccess: refresh,
    onError,
  });

  return { ...list, files: list.data || [], upload: upload.mutate, remove: remove.mutate };
};

export const downloadPatientFile = async (id, name) => {
  try {
    const { data } = await api.get(`${URL_BASE}/${id}/download`, { responseType: "blob" });
    const url = URL.createObjectURL(data);
    const link = document.createElement("a");
    link.href = url;
    link.download = name;
    link.click();
    URL.revokeObjectURL(url);
  } catch {
    toast.error("Could not download the file");
  }
};

export const formatFileDate = (date) =>
  new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

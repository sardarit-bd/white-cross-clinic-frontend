import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api";

const QUERY_KEY = ["doctor-patients"];

export const useDoctorPatients = () =>
  useQuery({
    queryKey: QUERY_KEY,
    queryFn: async () => (await api.get("/v1/doctor/patients")).data.data,
  });

export const useUpdatePatientRecord = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ patientId, condition, notes }) =>
      api.patch(`/v1/doctor/patients/${patientId}`, { condition, notes }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEY }),
  });
};
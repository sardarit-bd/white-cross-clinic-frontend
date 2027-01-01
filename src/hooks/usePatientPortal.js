import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api";

const APPOINTMENTS_KEY = ["patient-appointments"];

const fetchData = async (url) => (await api.get(url)).data.data;

export const usePatientAppointments = () => {
  const queryClient = useQueryClient();
  const list = useQuery({
    queryKey: APPOINTMENTS_KEY,
    queryFn: () => fetchData("/v1/patients/me/appointments"),
  });

  const cancelAppointment = useMutation({
    mutationFn: (id) => api.patch(`/v1/patients/me/appointments/${id}/cancel`),
    onSettled: () =>
      queryClient.invalidateQueries({ queryKey: APPOINTMENTS_KEY }),
  });

  return {
    appointments: list.data,
    isLoading: list.isLoading,
    isError: list.isError,
    cancelAppointment,
  };
};

export const usePatientPrescriptions = () =>
  useQuery({
    queryKey: ["patient-prescriptions"],
    queryFn: () => fetchData("/v1/patients/me/prescriptions"),
  });

export const usePatientInvoices = () =>
  useQuery({
    queryKey: ["patient-invoices"],
    queryFn: () => fetchData("/v1/patients/me/invoices"),
  });

export const usePatientMedicalRecords = () =>
  useQuery({
    queryKey: ["patient-medical-records"],
    queryFn: () => fetchData("/v1/patients/me/medical-records"),
  });

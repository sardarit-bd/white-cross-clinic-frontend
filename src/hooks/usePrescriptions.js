import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api";
import { DEMO_MODE } from "@/lib/demoAuth";
import { useDoctorPatients } from "@/hooks/useDoctorPatients";
import {
  initialPrescriptions,
  prescriptionPatients,
} from "@/components/modules/dashboard/doctor/prescriptionsDemoData";

const KEY = ["doctor-prescriptions"];
const URL = "/v1/doctor/prescriptions";

const useRealPrescriptions = () => {
  const queryClient = useQueryClient();
  const refresh = () => queryClient.invalidateQueries({ queryKey: KEY });
  const list = useQuery({
    queryKey: KEY,
    queryFn: async () => (await api.get(URL)).data.data,
  });
  const patients = useDoctorPatients();

  const create = useMutation({
    mutationFn: ({ patient, medication, dose, instructions }) =>
      api.post(URL, { patientId: patient, medication, dose, instructions }),
    onSuccess: refresh,
  });
  const update = useMutation({
    mutationFn: ({ id, status }) => api.patch(`${URL}/${id}/status`, { status }),
    onSettled: refresh,
  });

  return {
    prescriptions: list.data || [],
    patients: (patients.data || []).map((p) => ({
      value: p.id,
      label: p.age == null ? p.name : `${p.name} (${p.age})`,
    })),
    loading: list.isLoading,
    failed: list.isError,
    isCreating: create.isPending,
    createPrescription: create.mutateAsync,
    updateStatus: (id, status) => update.mutateAsync({ id, status }),
  };
};

const useDemoPrescriptions = () => {
  const [prescriptions, setPrescriptions] = useState(initialPrescriptions);

  return {
    prescriptions,
    patients: prescriptionPatients,
    loading: false,
    failed: false,
    isCreating: false,
    createPrescription: async (values) =>
      setPrescriptions((prev) => [
        {
          id: Date.now(),
          issuedOn: new Date().toISOString().split("T")[0],
          patient: values.patient,
          medication: values.medication,
          dose: values.dose,
          instructions: values.instructions || "",
          status: "active",
        },
        ...prev,
      ]),
    updateStatus: async (id, status) =>
      setPrescriptions((prev) =>
        prev.map((p) => (p.id === id ? { ...p, status } : p)),
      ),
  };
};

export const usePrescriptions = DEMO_MODE
  ? useDemoPrescriptions
  : useRealPrescriptions;
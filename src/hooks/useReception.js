import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import api from "@/lib/api";

const APPOINTMENTS = "/v1/front-desk/appointments";
const fetchData = async (url, params) => (await api.get(url, { params })).data.data;
const onError = (error) => toast.error(error.response?.data?.message || "Something went wrong");

export const todayKey = () => new Date().toLocaleDateString("en-CA");

export const usePatientSearch = (search) => {
  const [term, setTerm] = useState(search);
  useEffect(() => {
    const timer = setTimeout(() => setTerm(search), 400);
    return () => clearTimeout(timer);
  }, [search]);

  return useQuery({
    queryKey: ["reception-patients", term],
    queryFn: async () => (await fetchData("/v1/patients", { limit: 50, search: term })).items,
  });
};

export const useRegisterPatient = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (body) => api.post("/v1/patients", body),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["reception-patients"] }),
    onError,
  });
};

export const useDoctors = () =>
  useQuery({
    queryKey: ["reception-doctors"],
    queryFn: async () => (await fetchData("/v1/doctors", { limit: 50, status: "active" })).items,
  });

export const useFrontDeskAppointments = () => {
  const queryClient = useQueryClient();
  const refresh = () => queryClient.invalidateQueries({ queryKey: ["front-desk"] });
  const list = useQuery({
    queryKey: ["front-desk"],
    queryFn: () => fetchData(APPOINTMENTS, { from: todayKey() }),
  });
  const book = useMutation({
    mutationFn: (body) => api.post(APPOINTMENTS, body),
    onSuccess: refresh,
    onError,
  });
  const status = useMutation({
    mutationFn: ({ id, status }) => api.patch(APPOINTMENTS + "/" + id + "/status", { status }),
    onSuccess: refresh,
    onError,
  });

  return { items: list.data || [], book: book.mutate, updateStatus: status.mutate };
};

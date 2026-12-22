import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api";

const QUERY_KEY = ["doctor-schedule"];

const toSchedules = (res) => res.data.data.map(({ id, ...slot }) => ({ _id: id, ...slot }));

export const useDoctorSchedule = () => {
  const queryClient = useQueryClient();
  const { data, isLoading, isError } = useQuery({
    queryKey: QUERY_KEY,
    queryFn: async () => toSchedules(await api.get("/v1/schedules/me")),
  });

  const updateSchedule = useMutation({
    mutationFn: async (available) =>
      toSchedules(await api.put("/v1/schedules/me", { available })),
    onSuccess: (saved) => queryClient.setQueryData(QUERY_KEY, saved),
  });

  return { schedules: data, isLoading, isError, updateSchedule };
};
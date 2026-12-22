import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api";

const QUERY_KEY = ["doctor-queue"];
const EMPTY_SUMMARY = { total: 0, waiting: 0, consulted: 0 };
const TYPE_LABELS = {
  in_person: "In person",
  video_call: "Video call",
  phone_call: "Phone call",
};

const formatTime = (time) => {
  const [hours, minutes] = time.split(":").map(Number);
  const hour = String(hours % 12 || 12).padStart(2, "0");
  const minute = String(minutes).padStart(2, "0");
  return `${hour}:${minute} ${hours < 12 ? "AM" : "PM"}`;
};

const toQueueRow = (item) => ({
  id: item.id,
  time: formatTime(item.time),
  patient: `${item.patient.firstName} ${item.patient.lastName}`,
  reason: item.reason || "-",
  type: TYPE_LABELS[item.type],
  status: item.status.replace("_", "-"),
});

const fetchQueue = async () => {
  const date = new Date().toLocaleDateString("en-CA");
  const res = await api.get("/v1/appointments/doctor", { params: { date } });
  return res.data.data;
};

export const useDoctorQueue = () => {
  const queryClient = useQueryClient();
  const { data, isLoading, isError } = useQuery({
    queryKey: QUERY_KEY,
    queryFn: fetchQueue,
  });

  const updateStatus = useMutation({
    mutationFn: ({ id, status }) =>
      api.patch(`/v1/appointments/${id}/status`, {
        status: status.replace("-", "_"),
      }),
    onSettled: () => queryClient.invalidateQueries({ queryKey: QUERY_KEY }),
  });

  const queue = (data?.items ?? [])
    .filter((item) => item.status !== "cancelled")
    .map(toQueueRow);

  return {
    queue,
    summary: data?.summary ?? EMPTY_SUMMARY,
    isLoading,
    isError,
    updateStatus,
  };
};
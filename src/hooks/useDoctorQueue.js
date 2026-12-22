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

const PAGE_TYPE_LABELS = {
  in_person: "In Place",
  video_call: "Video Call",
  phone_call: "Phone Call",
};

const CLINIC_ADDRESS =
  "Meanwhile Garden Medical Centre Westbourne Park 5 Elkstone Rd, London";

const toAppointment = (item) => ({
  id: item.id,
  patientName: `${item.patient.firstName} ${item.patient.lastName}`,
  day: new Date(`${item.date}T00:00:00`).toLocaleDateString("en-GB", {
    weekday: "long",
  }),
  from: formatTime(item.time),
  type: PAGE_TYPE_LABELS[item.type],
  status: item.status,
  location: item.type === "in_person" ? CLINIC_ADDRESS : "",
  notes: item.reason,
  date: item.date,
});

const fetchAllMine = async () => {
  const res = await api.get("/v1/appointments/doctor");
  return res.data.data.items.map(toAppointment);
};

export const useDoctorAppointmentList = () => {
  const queryClient = useQueryClient();
  const {
    data = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: [...QUERY_KEY, "all"],
    queryFn: fetchAllMine,
  });

  const cancelAppointment = useMutation({
    mutationFn: (id) =>
      api.patch(`/v1/appointments/${id}/status`, { status: "cancelled" }),
    onSettled: () => queryClient.invalidateQueries({ queryKey: QUERY_KEY }),
  });

  return { appointments: data, isLoading, isError, cancelAppointment };
};

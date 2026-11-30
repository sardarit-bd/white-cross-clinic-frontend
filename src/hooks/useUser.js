import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { DEMO_MODE, getStoredDemoUser } from "@/lib/demoAuth";

const BASE = process.env.NEXT_PUBLIC_BACKEND_URL;

const fetchProfile = async () => {
  const res = await axios.get(`${BASE}/api/users/profile`, {
    withCredentials: true,
  });
  return res.data.data;
};

// Demo mode: build a profile from the logged-in demo user, no API call
const fetchDemoProfile = async () => {
  const user = getStoredDemoUser();
  const phone = "+44 20 7946 0000";
  const address = "White Cross Clinic, London";
  return {
    _id: user?.id || "demo-user",
    name: user?.name || "Demo User",
    email: user?.email || "demo@whitecross.demo",
    role: user?.role || "doctor",
    avatar: "",
    verified: true,
    phone,
    address,
    doctorInfo: {
      phone,
      address,
      designation: "Senior General Practitioner",
      yearsOfExperience: "12+ years",
      education: "MBBS, MRCGP",
      expertices: "General Practice, Hypertension, Diabetes Care",
      intro:
        "Experienced GP focused on preventive care and long-term condition management, with a patient-first approach.",
      department: "",
      subDepartment: "",
    },
  };
};

const fetchDoctorsBySubDept = async (id) => {
  const res = await axios.get(`${BASE}/api/users/doctors/${id}`, {
    withCredentials: true,
  });
  return res.data.data;
};

const fetchDoctorsByDept = async (id) => {
  const res = await axios.get(`${BASE}/api/users/doctors-by-department/${id}`, {
    withCredentials: true,
  });
  return res.data.data;
};

const fetchSingleUserById = async (id) => {
  const res = await axios.get(`${BASE}/api/users/single-profile/${id}`, {
    withCredentials: true,
  });
  return res.data.data;
};

const fetchDoctorAndArticles = async (ai, query) => {
  const res = await axios.get(`${BASE}/api/search/ai?query=${query}&ai=${ai}`, {
    withCredentials: true,
  });
  return res.data.data;
};
// Demo mode: apply an update (as sent by PersonalInfo / ProfessionalInfo) to the cached profile
const mergeDemoProfile = (old, payload) => {
  const next = { ...old, doctorInfo: { ...old?.doctorInfo } };
  Object.entries(payload || {}).forEach(([key, value]) => {
    if (key === "name" || key === "avatar") {
      next[key] = value;
    } else if (key === "phone" || key === "address") {
      next[key] = value; // read by ProfileHeader
      next.doctorInfo[key] = value; // read by PersonalInfo
    } else {
      next.doctorInfo[key] = value; // professional fields
    }
  });
  return next;
};

export const useProfile = () => {
  const queryClient = useQueryClient();

  // Demo mode: one cached profile per demo user
  const profileKey = DEMO_MODE
    ? ["profile", "demo", getStoredDemoUser()?.id]
    : ["profile"];

  const profileQuery = useQuery({
    queryKey: profileKey,
    queryFn: DEMO_MODE ? fetchDemoProfile : fetchProfile,
    // Demo mode keeps local edits: never refetch over them
    staleTime: DEMO_MODE ? Infinity : 0,
  });

  const updateProfile = useMutation({
    mutationFn: async (payload) => {
      if (DEMO_MODE) {
        queryClient.setQueryData(profileKey, (old) =>
          mergeDemoProfile(old, payload),
        );
        return { data: { success: true } };
      }
      return axios.patch(`${BASE}/api/users/update-profile`, payload, {
        withCredentials: true,
      });
    },
    onSuccess: () => {
      if (!DEMO_MODE) {
        queryClient.invalidateQueries({ queryKey: ["profile"] });
      }
    },
  });

  return {
    profile: profileQuery.data,
    loading: profileQuery.isLoading,
    updateProfile,
  };
};
export const useDoctorsBySubDept = (id) => {
  return useQuery({
    queryKey: ["profile", "subcategory", id],
    queryFn: () => fetchDoctorsBySubDept(id),
    enabled: !!id,
  });
};

export const useDoctorsByDept = (id) => {
  return useQuery({
    queryKey: ["profile", "subcategory", id],
    queryFn: () => fetchDoctorsByDept(id),
    enabled: !!id,
  });
};

export const useSingleUserById = (id) => {
  return useQuery({
    queryKey: ["profile", "subcategory", id],
    queryFn: () => fetchSingleUserById(id),
    enabled: !!id,
  });
};

export const useAiSearchDoctorAndArticles = (ai = false, query) => {
  return useQuery({
    queryKey: [ai, query],
    queryFn: () => fetchDoctorAndArticles(ai, query),
    staleTime: 0,
    cacheTime: 0,
    refetchOnWindowFocus: true,
  });
};

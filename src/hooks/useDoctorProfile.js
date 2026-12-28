import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import api from "@/lib/api";
import { DEMO_MODE } from "@/lib/demoAuth";
import { useProfile } from "@/hooks/useUser";
import { useCategory } from "@/hooks/useCategory";

const PROFILE_KEY = ["doctor-profile"];

const useCategoryList = () =>
  useQuery({
    queryKey: ["doctor-categories"],
    queryFn: async () => (await api.get("/v1/categories")).data.data,
    retry: false,
    retryOnMount: false,
  });

const toUiProfile = (doctor, categories) => {
  const details = doctor.doctorProfile || {};
  const staff = doctor.profile || {};
  const match = categories.find((c) => c.name === staff.department);
  const phone = doctor.phone || "";

  return {
    _id: doctor.id,
    name: `${doctor.firstName} ${doctor.lastName}`,
    email: doctor.email,
    avatar: staff.profileImage || "",
    phone,
    address: "",
    doctorInfo: {
      phone,
      address: "",
      designation: staff.designation || "",
      yearsOfExperience: details.experienceYears?.toString() ?? "",
      education: details.qualification || "",
      expertices: details.specialization || "",
      intro: details.biography || "",
      department: match ? match.parentId || match.id : "",
      subDepartment: match?.parentId ? match.id : "",
    },
  };
};

const toRequestBody = (payload, current, categories) => {
  const body = {};
  const has = (key) => key in payload;
  const text = (value) => String(value ?? "").trim() || null;

  if (has("name")) {
    const name = payload.name.trim().replace(/\s+/g, " ");
    if (name !== current?.name) {
      const [firstName, ...rest] = name.split(" ");
      if (!rest.length) throw new Error("Please enter first and last name");
      body.firstName = firstName;
      body.lastName = rest.join(" "); 
    }
  }
  if (has("phone")) body.phone = text(payload.phone);
  if (has("avatar") && payload.avatar && payload.avatar !== current?.avatar) {
    body.profileImage = payload.avatar;
  }
  if (has("designation")) body.designation = text(payload.designation);
  if (has("education")) body.qualification = text(payload.education);
  if (has("expertices")) body.specialization = text(payload.expertices);
  if (has("intro")) body.biography = text(payload.intro);

  if (has("yearsOfExperience")) {
    const years = text(payload.yearsOfExperience);
    if (years && !/^\d+$/.test(years)) {
      throw new Error("Years of experience must be a whole number");
    }
    body.experienceYears = years ? Number(years) : null;
  }

  const categoryId = payload.subDepartment || payload.department;
  const category = categories.find((c) => c.id === categoryId);
  if (category) body.department = category.name;

  return body;
};

const useRealDoctorProfile = () => {
  const queryClient = useQueryClient();
  const categoryQuery = useCategoryList();
  const categories = categoryQuery.data || [];

  const profileQuery = useQuery({
    queryKey: PROFILE_KEY,
    queryFn: async () => (await api.get("/v1/doctors/me")).data.data,
    retry: false,
    retryOnMount: false,
  });

  const profile = profileQuery.data
    ? toUiProfile(profileQuery.data, categories)
    : undefined;

  const updateProfile = useMutation({
    mutationFn: async (payload) =>
      api.patch("/v1/doctors/me", toRequestBody(payload, profile, categories)),
    onSuccess: (_, payload) => {
      if (payload.address?.trim()) toast.error("Address is not saved yet");
      return queryClient.invalidateQueries({ queryKey: PROFILE_KEY });
    },
    onError: (error) =>
      toast.error(error.response?.data?.message || error.message),
  });

  return {
    profile,
    loading: profileQuery.isLoading || categoryQuery.isLoading,
    failed: profileQuery.isError,
    updateProfile,
  };
};

const useRealDoctorCategories = () => {
  const { data = [] } = useCategoryList();
  return {
    categories: data
      .filter((c) => !c.parentId)
      .map((c) => ({ _id: c.id, name: c.name })),
    subcategories: data
      .filter((c) => c.parentId)
      .map((c) => ({ _id: c.id, name: c.name, category: { _id: c.parentId } })),
  };
};

export const useDoctorProfile = DEMO_MODE ? useProfile : useRealDoctorProfile;
export const useDoctorCategories = DEMO_MODE
  ? useCategory
  : useRealDoctorCategories;

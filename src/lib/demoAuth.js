export const DEMO_MODE = process.env.NEXT_PUBLIC_DEMO_MODE !== "false";

const STORAGE_KEY = "wcc_demo_user";

export const DEMO_USERS = {
  patient: {
    id: "demo-patient",
    name: "Sarah Johnson",
    email: "patient@whitecross.demo",
    role: "patient",
  },
  doctor: {
    id: "demo-doctor",
    name: "Dr. Michael Carter",
    email: "doctor@whitecross.demo",
    role: "doctor",
  },
  nurse: {
    id: "demo-nurse",
    name: "Nurse Emily Davis",
    email: "nurse@whitecross.demo",
    role: "nurse",
  },
  receptionist: {
    id: "demo-receptionist",
    name: "Olivia Brown",
    email: "reception@whitecross.demo",
    role: "receptionist",
  },
  admin: {
    id: "demo-admin",
    name: "Admin User",
    email: "admin@whitecross.demo",
    role: "admin",
  },
};

export const DEMO_ROLES = [
  { role: "patient", label: "Patient" },
  { role: "doctor", label: "Doctor" },
  { role: "nurse", label: "Nurse" },
  { role: "receptionist", label: "Receptionist" },
  { role: "admin", label: "Admin" },
];

export function getStoredDemoUser() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveDemoUser(user) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  } catch {}
}

export function clearDemoUser() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {}
}

const ROLE_SEGMENTS = ["admin", "doctor", "nurse", "patient", "receptionist"];

// A user may only open /dashboard/<their-role>/... (admin may also open the shared chat page)
export function isPathAllowed(role, pathname) {
  const match = pathname.match(/^\/dashboard\/([^/]+)/);
  if (!match) return true;

  const segment = match[1];
  if (!ROLE_SEGMENTS.includes(segment)) return true;

  const userSegment = role === "super_admin" ? "admin" : role;
  if (segment === userSegment) return true;

  if (
    userSegment === "admin" &&
    pathname.startsWith("/dashboard/doctor/chat")
  ) {
    return true;
  }
  return false;
}

import dayjs from "dayjs";
import {
  demoSubcategoriesByCategory,
  demoDoctorsBySub,
  demoDoctorsById,
} from "@/lib/doctorsDemo";

// Demo categories (id = slug, same slugs as the /doctors pages)
export const demoAppointmentCategories = [
  {
    _id: "cardiology",
    name: "Cardiology",
    description:
      "Heart and vascular health specialists focused on prevention, diagnosis, and treatment.",
    image: "/images/cardiology.jpg",
  },
  {
    _id: "neurology",
    name: "Neurology",
    description: "Experts in brain, spinal, and nervous system conditions.",
    image: "/images/neurology.jpg",
  },
  {
    _id: "pediatrics",
    name: "Pediatrics",
    description: "Compassionate care for children, infants, and adolescents.",
    image: "/images/pediatrics.jpg",
  },
  {
    _id: "orthopedics",
    name: "Orthopedics",
    description: "Specialists in bones, joints, and muscular health.",
    image: "/images/ophthalmology.jpg",
  },
  {
    _id: "endocrinology",
    name: "Endocrinology",
    description:
      "Hormone and metabolism experts managing diabetes and thyroid disorders.",
    image: "/images/hepatology.jpg",
  },
];

// Demo doctors per category (same shape the appointment form reads: d.user._id / d.user.name ...)
export const demoDoctorsByCategory = {};

Object.keys(demoSubcategoriesByCategory).forEach((slug) => {
  demoDoctorsByCategory[slug] = [];
  demoSubcategoriesByCategory[slug].forEach((sub) => {
    (demoDoctorsBySub[sub._id] || []).forEach((doc) => {
      const full = demoDoctorsById[doc.user._id];
      demoDoctorsByCategory[slug].push({
        ...doc,
        education: full?.doctorInfo?.education,
        address: full?.doctorInfo?.address,
      });
    });
  });
});

// 10 slots per day
const SLOT_HOURS = [9, 10, 11, 12, 14, 15, 16, 17, 18, 19];

// Small deterministic hash so "Fully Booked" / seats never change between renders
const hashString = (str) => {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h * 31 + str.charCodeAt(i)) >>> 0;
  }
  return h;
};

// Generates `totalDays` days starting from today (31 = today + 30 days)
export function generateDemoDays(doctorId, totalDays = 31) {
  const now = dayjs();
  const today = now.startOf("day");

  return Array.from({ length: totalDays }, (_, d) => {
    const date = today.add(d, "day");
    const dateKey = date.format("YYYY-MM-DD");

    const slots = SLOT_HOURS.map((hour, i) => {
      const start = date.hour(hour).minute(0);
      const end = start.add(1, "hour");
      const h = hashString(`${doctorId}-${dateKey}-${i}`);
      const booked = h % 6 === 0;
      const isPast = start.isBefore(now);

      return {
        id: `${dateKey}-${i}`,
        from: start.format("hh:mm A"),
        to: end.format("hh:mm A"),
        shift: hour < 14 ? "morning" : "evening",
        seats: booked || isPast ? 0 : (h % 4) + 1,
        status: isPast ? "closed" : booked ? "full" : "open",
      };
    });

    return {
      date: dateKey,
      weekday: date.format("ddd"),
      dayNumber: date.format("D"),
      month: date.format("MMM"),
      full: date.format("dddd, D MMM YYYY"),
      slots,
    };
  });
}

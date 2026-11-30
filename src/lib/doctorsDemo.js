// Demo data for the doctors pages (used only when the API returns nothing)

const AVATARS = [
  "/images/doctor1.jpg",
  "/images/doctor2.jpg",
  "/images/doctor3.jpg",
  "/images/doctor4.jpg",
];

const SCHEDULE = [
  {
    id: "s1",
    day: "Monday",
    shift: "morning",
    from: "09:00 AM",
    to: "01:00 PM",
  },
  {
    id: "s2",
    day: "Wednesday",
    shift: "evening",
    from: "04:00 PM",
    to: "08:00 PM",
  },
  {
    id: "s3",
    day: "Friday",
    shift: "morning",
    from: "10:00 AM",
    to: "02:00 PM",
  },
];

// [name, designation, years, education]
const RAW = {
  cardiology: {
    "Interventional Cardiology": [
      [
        "Walter White",
        "Consultant Interventional Cardiologist",
        "18 years",
        "MBBS, MD (Cardiology)",
      ],
      [
        "Sarah Johnson",
        "Senior Cardiologist",
        "12 years",
        "MBBS, FCPS (Cardiology)",
      ],
      [
        "Aaron Mitchell",
        "Cardiac Catheterization Specialist",
        "9 years",
        "MBBS, MRCP",
      ],
    ],
    "Heart Failure & Rhythm": [
      [
        "William Anderson",
        "Consultant Electrophysiologist",
        "15 years",
        "MBBS, MD, FACC",
      ],
      [
        "Priya Nair",
        "Heart Failure Specialist",
        "11 years",
        "MBBS, DM (Cardiology)",
      ],
      ["Daniel Foster", "Cardiologist", "8 years", "MBBS, MRCP"],
    ],
  },
  neurology: {
    "Stroke & Neurovascular": [
      [
        "Amanda Jepson",
        "Consultant Neurologist",
        "16 years",
        "MBBS, MD (Neurology)",
      ],
      ["Omar Rahman", "Stroke Specialist", "10 years", "MBBS, FCPS (Medicine)"],
      ["Grace Liu", "Neurovascular Specialist", "7 years", "MBBS, MRCP"],
    ],
    "Epilepsy & Movement Disorders": [
      ["Henry Clarke", "Senior Neurologist", "20 years", "MBBS, MD, PhD"],
      ["Nadia Karim", "Epilepsy Specialist", "9 years", "MBBS, DM (Neurology)"],
      ["Lucas Meyer", "Movement Disorder Specialist", "13 years", "MD, FAAN"],
    ],
  },
  pediatrics: {
    "General Pediatrics": [
      [
        "Emily Carter",
        "Consultant Pediatrician",
        "14 years",
        "MBBS, DCH, MD (Pediatrics)",
      ],
      ["Rahul Sen", "Pediatrician", "8 years", "MBBS, FCPS (Pediatrics)"],
      [
        "Olivia Bennett",
        "Adolescent Health Specialist",
        "10 years",
        "MBBS, MRCPCH",
      ],
    ],
    Neonatology: [
      [
        "Sophia Alvarez",
        "Consultant Neonatologist",
        "17 years",
        "MBBS, MD (Neonatology)",
      ],
      [
        "Tariq Hossain",
        "Neonatal Intensive Care Specialist",
        "11 years",
        "MBBS, DCH",
      ],
      ["Chloe Dubois", "Neonatologist", "6 years", "MD, FAAP"],
    ],
  },
  orthopedics: {
    "Joint Replacement": [
      [
        "Michael Brown",
        "Consultant Orthopedic Surgeon",
        "19 years",
        "MBBS, MS (Orthopedics)",
      ],
      [
        "Ayesha Siddiqua",
        "Joint Replacement Surgeon",
        "12 years",
        "MBBS, FCPS (Orthopedics)",
      ],
      ["Ethan Walker", "Orthopedic Surgeon", "9 years", "MBBS, MRCS"],
    ],
    "Sports Injury & Spine": [
      ["Isabella Rossi", "Sports Medicine Specialist", "10 years", "MD, CAQSM"],
      ["Kevin Park", "Spine Surgeon", "15 years", "MBBS, MS, FRCS"],
      ["Laila Haque", "Orthopedic Specialist", "7 years", "MBBS, DOrtho"],
    ],
  },
  endocrinology: {
    "Diabetes Care": [
      [
        "Victoria Hayes",
        "Consultant Endocrinologist",
        "16 years",
        "MBBS, MD, DM (Endocrinology)",
      ],
      ["Imran Chowdhury", "Diabetologist", "13 years", "MBBS, FCPS, CCD"],
      ["Noah Bennett", "Endocrinologist", "8 years", "MBBS, MRCP"],
    ],
    "Thyroid & Hormones": [
      ["Hannah Schmidt", "Thyroid Specialist", "14 years", "MD, FACE"],
      [
        "Arjun Mehta",
        "Hormone Specialist",
        "11 years",
        "MBBS, DM (Endocrinology)",
      ],
      ["Zoe Fletcher", "Endocrinologist", "6 years", "MBBS, MRCP"],
    ],
  },
};

const titleCase = (s) => s.charAt(0).toUpperCase() + s.slice(1);

export const demoSubcategoriesByCategory = {};
export const demoDoctorsBySub = {};
export const demoDoctorsById = {};

let avatarCounter = 0;

Object.entries(RAW).forEach(([categorySlug, subs]) => {
  demoSubcategoriesByCategory[categorySlug] = [];

  Object.entries(subs).forEach(([subName, doctors], si) => {
    const subId = `demo-sub-${categorySlug}-${si + 1}`;

    demoSubcategoriesByCategory[categorySlug].push({
      _id: subId,
      name: subName,
      category: { slug: categorySlug },
    });

    demoDoctorsBySub[subId] = doctors.map(
      ([name, designation, years, education], di) => {
        const userId = `demo-doc-${categorySlug}-${si + 1}-${di + 1}`;
        const avatar = AVATARS[avatarCounter++ % AVATARS.length];
        const intro = `${name} is a ${designation.toLowerCase()} specializing in ${subName.toLowerCase()}. With ${years} of clinical experience, ${name} provides compassionate, patient-focused care using the latest evidence-based practices.`;

        // Full profile shape (used by the profile page)
        demoDoctorsById[userId] = {
          _id: userId,
          name,
          email: `${name.toLowerCase().replace(/\s+/g, ".")}@whitecrossclinic.demo`,
          avatar,
          specialties: [subName, titleCase(categorySlug)],
          doctorInfo: {
            department: categorySlug,
            designation,
            yearsOfExperience: years,
            education,
            intro,
            phone: "+44 20 7000 0000",
            address: "White Cross Clinic, London",
            available: SCHEDULE,
          },
        };

        // List card shape (used by the category page)
        return {
          id: `${userId}-profile`,
          designation,
          yearsOfExperience: years,
          intro,
          user: { _id: userId, name, avatar },
        };
      },
    );
  });
});

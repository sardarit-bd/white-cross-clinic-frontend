import { demoSubcategoriesByCategory } from "@/lib/doctorsDemo";

// Demo categories (same slugs as the doctors / appointment demo data)
export const demoArticleCategories = [
  {
    slug: "cardiology",
    name: "Cardiology",
    description: "Learn about heart conditions, treatments, and prevention.",
    image: "/images/cardiology.jpg",
  },
  {
    slug: "neurology",
    name: "Neurology",
    description: "Discover insights into brain health, disorders, and care.",
    image: "/images/neurology.jpg",
  },
  {
    slug: "pediatrics",
    name: "Pediatrics",
    description:
      "Child health, nutrition, and development guidance for every stage.",
    image: "/images/pediatrics.jpg",
  },
  {
    slug: "orthopedics",
    name: "Orthopedics",
    description:
      "Bone, joint, and muscle care to keep you moving with confidence.",
    image: "/images/ophthalmology.jpg",
  },
  {
    slug: "endocrinology",
    name: "Endocrinology",
    description: "Understand hormones, metabolism, and diabetes management.",
    image: "/images/hepatology.jpg",
  },
];

const ARTICLE_IMAGES = [
  "/articles/heart.webp",
  "/articles/mental.jpg",
  "/articles/child.jpg",
  "/images/doctor-consult.webp",
  "/images/stetho.webp",
  "/images/specialties.webp",
];

const AUTHORS = [
  "Dr. Walter White",
  "Dr. Sarah Johnson",
  "Dr. William Anderson",
  "Dr. Amanda Jepson",
];

const TEMPLATES = [
  (s) => ({
    title: `Understanding ${s}: A Patient's Guide`,
    description: `A clear, practical overview of ${s.toLowerCase()} — what it involves, who it helps, and what to expect at your first consultation.`,
  }),
  (s) => ({
    title: `When to See a Specialist for ${s}`,
    description: `Warning signs, common symptoms, and the right time to book an appointment with a ${s.toLowerCase()} specialist.`,
  }),
  (s) => ({
    title: `${s}: Latest Treatments and Advances`,
    description: `Our doctors explain the newest approaches in ${s.toLowerCase()} and how they can improve recovery and long-term outcomes.`,
  }),
  (s) => ({
    title: `Everyday Habits That Support ${s}`,
    description: `Simple lifestyle, nutrition, and follow-up habits recommended by our specialists to support your ${s.toLowerCase()} care.`,
  }),
];

// Demo articles keyed by demo sub-specialty id
export const demoArticlesBySub = {};

let counter = 0;
Object.values(demoSubcategoriesByCategory)
  .flat()
  .forEach((sub) => {
    demoArticlesBySub[sub._id] = TEMPLATES.map((make, i) => {
      const { title, description } = make(sub.name);
      const idx = counter++;
      return {
        slug: `demo-${sub._id}-${i + 1}`,
        title,
        description,
        image: ARTICLE_IMAGES[idx % ARTICLE_IMAGES.length],
        user: { name: AUTHORS[idx % AUTHORS.length] },
        createdAt: new Date(
          Date.UTC(2026, 10, 28 - (idx % 20), 12),
        ).toISOString(),
        readTime: 3 + (idx % 5),
      };
    });
  });

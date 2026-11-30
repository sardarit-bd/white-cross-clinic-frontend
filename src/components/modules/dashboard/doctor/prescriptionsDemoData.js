// status: "active" | "completed" | "cancelled"
export const initialPrescriptions = [
  { id: 1, issuedOn: "2026-11-27", patient: "Daniel Mitchell", medication: "Aspirin", dose: "75 mg, once daily", instructions: "Take after food.", status: "active" },
  { id: 2, issuedOn: "2026-11-27", patient: "Priya Nair", medication: "Metformin", dose: "850 mg, twice daily", instructions: "Take with meals.", status: "active" },
  { id: 3, issuedOn: "2026-11-25", patient: "Fatima Rahman", medication: "Amlodipine", dose: "5 mg, once daily", instructions: "Take in the morning.", status: "active" },
  { id: 4, issuedOn: "2026-11-20", patient: "Omar Haddad", medication: "Amoxicillin", dose: "500 mg, three times daily", instructions: "Finish the full course.", status: "completed" },
  { id: 5, issuedOn: "2026-11-18", patient: "Laura Chen", medication: "Ibuprofen", dose: "400 mg, as needed", instructions: "Maximum 3 tablets per day.", status: "cancelled" },
  { id: 6, issuedOn: "2026-11-15", patient: "Samuel Okoye", medication: "Atorvastatin", dose: "20 mg, once daily", instructions: "Take in the evening.", status: "completed" },
];

export const prescriptionPatients = [
  "Daniel Mitchell",
  "Priya Nair",
  "Fatima Rahman",
  "Omar Haddad",
  "Laura Chen",
  "Samuel Okoye",
];
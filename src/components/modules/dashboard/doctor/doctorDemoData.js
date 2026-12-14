export const clinicOverview = {
  appointmentsToday: 24,
  waitingPatients: 8,
};

export const consultationSummary = {
  consulted: 18,
  prescribed: 15,
  followUps: 22,
};

// status: "waiting" | "in-consultation" | "scheduled" | "consulted"
export const appointmentQueue = [
  {
    id: 1,
    time: "09:00 AM",
    patient: "Fatima Rahman",
    reason: "Hypertension follow-up",
    type: "In person",
    status: "consulted",
  },
  {
    id: 2,
    time: "09:30 AM",
    patient: "Daniel Mitchell",
    reason: "Chest discomfort",
    type: "In person",
    status: "in-consultation",
  },
  {
    id: 3,
    time: "10:00 AM",
    patient: "Priya Nair",
    reason: "Diabetes review",
    type: "Video call",
    status: "waiting",
  },
  {
    id: 4,
    time: "10:15 AM",
    patient: "Omar Haddad",
    reason: "Persistent cough",
    type: "In person",
    status: "waiting",
  },
  {
    id: 5,
    time: "10:45 AM",
    patient: "Laura Chen",
    reason: "Lab results discussion",
    type: "Phone call",
    status: "scheduled",
  },
  {
    id: 6,
    time: "11:15 AM",
    patient: "Samuel Okoye",
    reason: "Medication review",
    type: "In person",
    status: "scheduled",
  },
];

// level: "critical" | "warning" | "info"
export const patientAlerts = [
  {
    id: 1,
    level: "critical",
    message: "Daniel Mitchell: troponin result flagged high",
    time: "10 min ago",
  },
  {
    id: 2,
    level: "warning",
    message: "Priya Nair: HbA1c above target",
    time: "35 min ago",
  },
  {
    id: 3,
    level: "info",
    message: "Laura Chen: new lab report available",
    time: "1 hr ago",
  },
];

export const clinicalTasks = [
  {
    id: 1,
    title: "Review ECG report for Daniel Mitchell",
    due: "Today, 11:00 AM",
    done: false,
  },
  {
    id: 2,
    title: "Sign prescription renewal for Fatima Rahman",
    due: "Today, 12:00 PM",
    done: false,
  },
  {
    id: 3,
    title: "Call Omar Haddad about chest X-ray",
    due: "Today, 02:00 PM",
    done: false,
  },
  {
    id: 4,
    title: "Complete clinical notes for the 09:00 consultation",
    due: "Today, 10:00 AM",
    done: true,
  },
];

export const staffContacts = ["Nurse Amina", "Dr. Rahman", "Reception"];

export const initialStaffMessages = [
  {
    id: 1,
    from: "Nurse Amina",
    to: "You",
    text: "Mr. Mitchell's vitals are recorded. SpO2 is 94%.",
    time: "09:42 AM",
    mine: false,
  },
  {
    id: 2,
    from: "You",
    to: "Nurse Amina",
    text: "Thanks. Please keep him under observation.",
    time: "09:44 AM",
    mine: true,
  },
  {
    id: 3,
    from: "Reception",
    to: "You",
    text: "Priya Nair has arrived and is waiting.",
    time: "09:58 AM",
    mine: false,
  },
];

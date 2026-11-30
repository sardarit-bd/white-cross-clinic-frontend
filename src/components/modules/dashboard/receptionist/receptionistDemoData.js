export const CURRENCY = "£";

export const doctors = ["Dr. Michael Carter", "Dr. Anna Smith", "Dr. Priya Nair"];

export const services = [
  { name: "General Consultation", price: 60 },
  { name: "Blood Test", price: 45 },
  { name: "Physiotherapy Session", price: 75 },
  { name: "Vaccination", price: 35 },
  { name: "X-Ray", price: 90 },
];

export const timeSlots = [
  "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
  "12:00 PM", "02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM", "04:00 PM",
];

export const paymentMethods = ["Card", "Cash", "Insurance", "Bank Transfer"];

export function formatMoney(amount) {
  return `${CURRENCY}${Number(amount).toFixed(2)}`;
}

export function getDayLabel(offset) {
  if (offset === 0) return "Today";
  if (offset === 1) return "Tomorrow";
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
}

export function nowTime() {
  return new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
}

// day = number of days from today (0 = today)
export const initialAppointments = [
  { id: 1, patient: "Sarah Johnson", doctor: doctors[0], service: "General Consultation", day: 0, time: "09:30 AM", status: "Scheduled" },
  { id: 2, patient: "David Lee", doctor: doctors[1], service: "Blood Test", day: 0, time: "10:00 AM", status: "Confirmed" },
  { id: 3, patient: "Maria Gomez", doctor: doctors[0], service: "General Consultation", day: 0, time: "10:30 AM", status: "Scheduled" },
  { id: 4, patient: "James Wilson", doctor: doctors[2], service: "Physiotherapy Session", day: 0, time: "11:00 AM", status: "Confirmed" },
  { id: 5, patient: "Emily Brown", doctor: doctors[1], service: "Vaccination", day: 1, time: "09:00 AM", status: "Scheduled" },
  { id: 6, patient: "Ahmed Hassan", doctor: doctors[2], service: "X-Ray", day: 1, time: "11:30 AM", status: "Confirmed" },
  { id: 7, patient: "Linda Park", doctor: doctors[0], service: "General Consultation", day: 2, time: "02:00 PM", status: "Scheduled" },
  { id: 8, patient: "Omar Farouk", doctor: doctors[1], service: "Blood Test", day: 3, time: "10:00 AM", status: "Scheduled" },
  { id: 9, patient: "Grace Miller", doctor: doctors[2], service: "Physiotherapy Session", day: 4, time: "03:00 PM", status: "Confirmed" },
];

export const initialQueue = [
  { id: 101, patient: "Fatima Noor", doctor: doctors[1], arrived: "08:40 AM", status: "With Doctor" },
  { id: 102, patient: "Noah Williams", doctor: doctors[0], arrived: "08:55 AM", status: "Waiting" },
  { id: 103, patient: "Chloe Adams", doctor: doctors[2], arrived: "09:10 AM", status: "Waiting" },
];

export const initialPayments = [
  { id: "PAY-3025", patient: "Chloe Adams", service: "Physiotherapy Session", amount: 75, method: "Card", status: "Paid", time: "09:15 AM" },
  { id: "PAY-3024", patient: "Noah Williams", service: "General Consultation", amount: 60, method: "Cash", status: "Paid", time: "09:00 AM" },
  { id: "PAY-3023", patient: "Fatima Noor", service: "General Consultation", amount: 60, method: "Card", status: "Paid", time: "08:50 AM" },
  { id: "PAY-3022", patient: "Ahmed Hassan", service: "X-Ray", amount: 90, method: "Insurance", status: "Pending", time: "08:30 AM" },
  { id: "PAY-3021", patient: "Linda Park", service: "Vaccination", amount: 35, method: "Card", status: "Refunded", time: "08:10 AM" },
];

export const initialInvoices = [
  { id: "INV-1042", patient: "David Lee", service: "Blood Test", amount: 45, issued: "Today", status: "Unpaid" },
  { id: "INV-1041", patient: "Noah Williams", service: "General Consultation", amount: 60, issued: "Today", status: "Unpaid" },
  { id: "INV-1040", patient: "Chloe Adams", service: "Physiotherapy Session", amount: 75, issued: "Yesterday", status: "Paid" },
  { id: "INV-1038", patient: "Linda Park", service: "Vaccination", amount: 35, issued: "3 days ago", status: "Overdue" },
  { id: "INV-1035", patient: "Ahmed Hassan", service: "X-Ray", amount: 90, issued: "5 days ago", status: "Overdue" },
];

export const initialPatients = [
  { id: "P-1004", name: "Chloe Adams", phone: "+44 7700 900114", email: "chloe@example.com", dob: "1992-04-12", registered: "Today" },
  { id: "P-1003", name: "Noah Williams", phone: "+44 7700 900113", email: "noah@example.com", dob: "1985-09-30", registered: "Today" },
  { id: "P-1002", name: "Fatima Noor", phone: "+44 7700 900112", email: "fatima@example.com", dob: "1978-01-22", registered: "Yesterday" },
  { id: "P-1001", name: "Omar Farouk", phone: "+44 7700 900111", email: "omar@example.com", dob: "2001-06-05", registered: "Yesterday" },
];
"use client";

import { useEffect, useState } from "react";
import {
  Search,
  Calendar,
  HeartPulse,
  FileText,
  ChevronRight,
  X,
  User,
  Activity,
} from "lucide-react";

import UpdateConditionForm from "@/components/modules/dashboard/doctor/patients/UpdateConditionForm";
import PrescriptionUpload from "@/components/modules/dashboard/doctor/patients/PrescriptionUpload";
import PDFViewerModal from "@/components/modules/dashboard/doctor/patients/PDFViewerModal";

const tabs = [
  { id: "overview", label: "Overview" },
  { id: "reports", label: "Reports" },
  { id: "prescription", label: "Prescription" },
];

const statusTone = {
  Stable: "bg-green-100 text-green-800 border-green-200",
  Critical: "bg-red-100 text-red-800 border-red-200",
};
const defaultStatusTone = "bg-yellow-100 text-yellow-800 border-yellow-200";

export default function DoctorPatientManagementPage() {
  const [patients, setPatients] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [selected, setSelected] = useState(null);
  const [tab, setTab] = useState("overview");

  const [search, setSearch] = useState("");

  // PDF Viewer
  const [pdfModalOpen, setPdfModalOpen] = useState(false);
  const [pdfList, setPdfList] = useState([]);
  const [currentPdfIndex, setCurrentPdfIndex] = useState(0);

  // Load demo data
  useEffect(() => {
    const demoPatients = [
      {
        id: 1,
        name: "John Doe",
        age: 42,
        condition: "Hypertension",
        lastVisit: "2025-01-15",
        status: "Stable",
        reports: [
          { title: "Blood Test Report", url: "/test.pdf" },
          { title: "ECG Scan", url: "/test.pdf" },
        ],
      },
      {
        id: 2,
        name: "Sarah Ahmed",
        age: 34,
        condition: "Diabetes Type II",
        lastVisit: "2025-01-19",
        status: "Under Observation",
        reports: [{ title: "Sugar Level Test", url: "/test.pdf" }],
      },
    ];

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPatients(demoPatients);
    setFiltered(demoPatients);
  }, []);

  // Search filtering
  useEffect(() => {
    let result = patients;

    if (search.trim() !== "") {
      result = result.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setFiltered(result);
  }, [search, patients]);

  // Open PDF modal
  const openPDFViewer = (reports, index) => {
    setPdfList(reports);
    setCurrentPdfIndex(index);
    setPdfModalOpen(true);
  };

  const openPatient = (patient) => {
    setSelected(patient);
    setTab("overview");
  };

  const initials = selected
    ? selected.name
        .split(" ")
        .map((n) => n[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : "";

  return (
    <div className="p-6 space-y-6">

      {/* HEADER */}
      <div className="flex justify-between items-center flex-wrap gap-4">
        <h1 className="text-2xl font-bold text-[var(--textDark)]">
          Patient Management
        </h1>

        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-3 text-[var(--textLight)]"
          />
          <input
            type="text"
            placeholder="Search patient..."
            className="pl-10 border border-[var(--borderLight)] rounded-lg px-3 py-2 text-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* PATIENT LIST */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filtered.map((p) => (
          <div
            key={p.id}
            className="bg-white p-5 rounded-xl shadow-[var(--shadowCard)] hover:shadow-lg transition cursor-pointer group"
            onClick={() => openPatient(p)}
          >
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-lg font-semibold text-[var(--textDark)]">
                  {p.name}
                </h2>
                <p className="text-sm text-[var(--textLight)]">Age: {p.age}</p>
              </div>
              <ChevronRight className="text-[var(--textLight)] group-hover:text-[var(--brandColor)] transition" />
            </div>

            <div className="mt-4 space-y-2">

              <div className="flex items-center gap-2 text-sm text-[var(--textLight)]">
                <Calendar size={16} />
                Last Visit: {p.lastVisit}
              </div>

              <div className="flex items-center gap-2 text-sm text-[var(--textLight)]">
                <HeartPulse size={16} />
                Condition: {p.condition}
              </div>

              {/* Status */}
              {/* <span
                className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-semibold
                ${
                  p.status === "Stable"
                    ? "bg-green-100 text-green-600"
                    : p.status === "Critical"
                    ? "bg-red-100 text-red-600"
                    : "bg-yellow-100 text-yellow-600"
                }`}
              >
                {p.status}
              </span> */}
            </div>
          </div>
        ))}
      </div>

      {/* ===================== PATIENT DETAIL MODAL ===================== */}
      {selected && (
        <div
          className="animate-fadeIn fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="animate-slideUp flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-[var(--shadowStrong)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div
              className="relative px-6 py-5 text-white"
              style={{ background: "var(--brandGradient)" }}
            >
              <button
                onClick={() => setSelected(null)}
                aria-label="Close"
                className="absolute right-4 top-4 rounded-full p-1.5 text-white/90 transition-colors hover:bg-white/20"
              >
                <X size={20} />
              </button>

              <div className="flex items-center gap-4 pr-10">
                <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white/20 text-lg font-bold">
                  {initials}
                </div>
                <div className="min-w-0">
                  <h2 className="truncate text-xl font-bold">{selected.name}</h2>
                  <p className="text-sm text-white/85">
                    {selected.age} years · {selected.condition}
                  </p>
                </div>
              </div>

              <span className="mt-4 inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-medium">
                {selected.status}
              </span>
            </div>

            {/* Tabs */}
            <div className="flex gap-1 border-b border-[var(--borderLight)] px-4">
              {tabs.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={`relative px-4 py-3 text-sm font-medium transition-colors ${
                    tab === t.id
                      ? "text-[var(--brandColor)]"
                      : "text-[var(--textLight)] hover:text-[var(--textDark)]"
                  }`}
                >
                  {t.label}
                  {t.id === "reports" && ` (${selected.reports.length})`}
                  {tab === t.id && (
                    <span className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-[var(--brandColor)]" />
                  )}
                </button>
              ))}
            </div>

            {/* Body (all panels stay mounted so typed values are kept) */}
            <div className="flex-1 overflow-y-auto p-6">
              {/* Overview */}
              <div className={tab === "overview" ? "block space-y-5" : "hidden"}>
                <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                  {[
                    { label: "Age", value: `${selected.age} years`, icon: User },
                    { label: "Last Visit", value: selected.lastVisit, icon: Calendar },
                    { label: "Condition", value: selected.condition, icon: HeartPulse },
                    { label: "Status", value: selected.status, icon: Activity },
                  ].map(({ label, value, icon: Icon }) => (
                    <div
                      key={label}
                      className="rounded-xl border border-[var(--borderSoft)] bg-[var(--bgLight)] p-3"
                    >
                      <div className="mb-1 flex items-center gap-1.5 text-xs text-[var(--textLight)]">
                        <Icon size={14} className="text-[var(--brandColor)]" />
                        {label}
                      </div>
                      {label === "Status" ? (
                        <span
                          className={`inline-block rounded-full border px-2 py-0.5 text-xs font-medium ${
                            statusTone[value] || defaultStatusTone
                          }`}
                        >
                          {value}
                        </span>
                      ) : (
                        <p className="text-sm font-semibold text-[var(--textDark)]">{value}</p>
                      )}
                    </div>
                  ))}
                </div>

                <UpdateConditionForm
                  patientId={selected.id}
                  initialCondition={selected.condition}
                />
              </div>

              {/* Reports */}
              <div className={tab === "reports" ? "block space-y-3" : "hidden"}>
                {selected.reports.map((report, index) => (
                  <div
                    key={index}
                    onClick={() => openPDFViewer(selected.reports, index)}
                    className="flex cursor-pointer items-center justify-between rounded-xl border border-[var(--borderLight)] bg-white p-4 transition hover:border-[var(--brandColor)] hover:bg-[var(--brandColorLight)]"
                  >
                    <div className="flex items-center gap-3">
                      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[var(--brandColorLight)] text-[var(--brandColor)]">
                        <FileText size={20} />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-[var(--textDark)]">{report.title}</p>
                        <p className="text-xs text-[var(--textLight)]">PDF · Click to preview</p>
                      </div>
                    </div>
                    <ChevronRight size={18} className="text-[var(--textLight)]" />
                  </div>
                ))}
                {selected.reports.length === 0 && (
                  <p className="py-8 text-center text-[var(--textLight)]">No reports available</p>
                )}
              </div>

              {/* Prescription */}
              <div className={tab === "prescription" ? "block" : "hidden"}>
                <PrescriptionUpload patientId={selected.id} />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===================== PDF VIEWER MODAL ===================== */}
      {pdfModalOpen && (
        <PDFViewerModal
          files={pdfList}
          index={currentPdfIndex}
          onClose={() => setPdfModalOpen(false)}
          onPrev={() =>
            setCurrentPdfIndex((i) =>
              i === 0 ? pdfList.length - 1 : i - 1
            )
          }
          onNext={() =>
            setCurrentPdfIndex((i) =>
              i === pdfList.length - 1 ? 0 : i + 1
            )
          }
        />
      )}
    </div>
  );
}
"use client";

import { useState } from "react";
import { Search, Calendar, HeartPulse, FileText, ChevronRight, X, User, Activity } from "lucide-react";

import UpdateConditionForm from "@/components/modules/dashboard/doctor/patients/UpdateConditionForm";
import PDFViewerModal from "@/components/modules/dashboard/doctor/patients/PDFViewerModal";
import PrescriptionUpload from "@/components/modules/dashboard/doctor/patients/PrescriptionUpload";
import { useDoctorPatients } from "@/hooks/useDoctorPatients";

const tabs = [
  { id: "overview", label: "Overview" },
  { id: "reports", label: "Reports" },
  { id: "prescription", label: "Prescription" },
];

const defaultStatusTone = "border-[var(--borderLight)] text-[var(--textMedium)]";

const getInitials = (name) =>
  name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase();

export default function DoctorPatientManagementPage() {
  const { data: patients = [], isLoading, isError } = useDoctorPatients();
  const [selectedId, setSelectedId] = useState(null);
  const [tab, setTab] = useState("overview");
  const [search, setSearch] = useState("");

  // PDF Viewer
  const [pdfModalOpen, setPdfModalOpen] = useState(false);
  const [pdfList, setPdfList] = useState([]);
  const [currentPdfIndex, setCurrentPdfIndex] = useState(0);

  const filtered = patients.filter((p) =>
    p.name.toLowerCase().includes(search.trim().toLowerCase()),
  );
  const selected = patients.find((p) => p.id === selectedId);
  const reports = selected?.reports ?? [];
  const initials = selected ? getInitials(selected.name) : "";

  const openPDFViewer = (list, index) => {
    setPdfList(list);
    setCurrentPdfIndex(index);
    setPdfModalOpen(true);
  };

  const openPatient = (patient) => {
    setSelectedId(patient.id);
    setTab("overview");
  };
  return (
    <div className="p-6 space-y-6">
      {/* HEADER */}
      <header className="flex flex-col gap-4 rounded-2xl bg-gradient-to-r from-[var(--brandColor)] to-[var(--brandColorDark)] p-6 text-white md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Patient Management</h1>
          <p className="mt-1 text-sm text-white/80">{patients.length} patients</p>
        </div>
        <div className="relative">
          <Search size={18} className="absolute left-3 top-2.5 text-[var(--textLight)]" />
          <input
            type="text"
            placeholder="Search patient..."
            aria-label="Search patient"
            className="w-full rounded-xl bg-white py-2 pl-10 pr-3 text-sm text-[var(--textDark)] outline-none md:w-72"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </header>

      {/* PATIENT LIST */}
      {filtered.length === 0 && (
        <p className="py-10 text-center text-sm text-[var(--textLight)]">
          {isLoading ? "Loading patients…" : isError ? "Could not load patients" : "No patients found"}
        </p>
      )}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((p) => (
          <button
            type="button"
            key={p.id}
            onClick={() => openPatient(p)}
            className="group rounded-2xl border border-[var(--borderSoft)] bg-white p-5 text-left shadow-[var(--shadowSoft)] transition hover:-translate-y-0.5 hover:border-[var(--brandColor)]"
          >
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[var(--brandColorLight)] font-bold text-[var(--brandColor)]">
                {getInitials(p.name)}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold text-[var(--textDark)]">{p.name}</p>
                <p className="text-sm text-[var(--textLight)]">Age: {p.age ?? "-"}</p>
              </div>
              <ChevronRight className="text-[var(--textLight)] group-hover:text-[var(--brandColor)]" />
            </div>
            <div className="mt-4 space-y-2 text-sm text-[var(--textLight)]">
              <p className="flex items-center gap-2">
                <Calendar size={16} /> Last Visit: {p.lastVisit ?? "-"}
              </p>
              <p className="flex items-center gap-2">
                <HeartPulse size={16} /> Condition: {p.condition ?? "-"}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* ===================== PATIENT DETAIL MODAL ===================== */}
      {selected && (
        <div
          className="animate-fadeIn fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
          onClick={() => setSelectedId(null)}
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
                onClick={() => setSelectedId(null)}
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

              {selected.status && (
                <span className="mt-4 inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-medium">
                {selected.status}
              </span>
              )}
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
                  {t.id === "reports" && ` (${reports.length})`}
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
                    { label: "Status", value: selected.status ?? "-", icon: Activity },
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
                            defaultStatusTone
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
                  initialNotes={selected.notes}
                />
              </div>

              {/* Reports */}
              <div className={tab === "reports" ? "block space-y-3" : "hidden"}>
                {reports.map((report, index) => (
                  <div
                    key={index}
                    onClick={() => openPDFViewer(reports, index)}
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
                {reports.length === 0 && (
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
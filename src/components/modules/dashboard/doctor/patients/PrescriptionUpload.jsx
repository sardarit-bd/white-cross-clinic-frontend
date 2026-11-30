"use client";

import { useState } from "react";
import { UploadCloud } from "lucide-react";

export default function PrescriptionUpload({ patientId }) {
  const [file, setFile] = useState(null);

  const uploadPrescription = async () => {
    console.log("API → Upload prescription:", file);
  };

  return (
    <div className="rounded-xl border border-[var(--borderSoft)] bg-white p-5">
      <h3 className="mb-4 text-base font-semibold text-[var(--textDark)]">Upload Prescription</h3>

      <label className="mb-4 flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-[var(--borderSoft)] bg-[var(--bgLight)] px-4 py-8 text-center transition-colors hover:border-[var(--brandColor)] hover:bg-[var(--brandColorLight)]">
        <UploadCloud size={28} className="text-[var(--brandColor)]" />
        <span className="text-sm font-medium text-[var(--textDark)]">
          {file ? file.name : "Choose a PDF prescription"}
        </span>
        <span className="text-xs text-[var(--textLight)]">PDF files only</span>
        <input
          type="file"
          accept="application/pdf"
          onChange={(e) => setFile(e.target.files[0])}
          className="hidden"
        />
      </label>

      <button
        disabled={!file}
        onClick={uploadPrescription}
        className={`flex w-full items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-medium transition ${
          file
            ? "bg-[var(--brandColor)] text-white shadow-sm hover:bg-[var(--brandColorDark)]"
            : "cursor-not-allowed bg-[var(--bgGray)] text-[var(--textMuted)]"
        }`}
      >
        <UploadCloud size={18} /> Upload Prescription
      </button>
    </div>
  );
}
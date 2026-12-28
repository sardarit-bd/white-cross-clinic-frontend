"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { User, Briefcase } from "lucide-react";

// Components
import ProfileHeader from "./components/ProfileHeader";
import PersonalInfo from "./components/PersonalInfo";
import ProfessionalInfo from "./components/ProfessionalInfo";
import DocumentsManager from "./components/DocumentsManager";
import { useDoctorProfile } from "@/hooks/useDoctorProfile";

export default function DoctorProfilePage() {
  const [doctorData, setDoctorData] = useState(null);
  const [activeTab, setActiveTab] = useState("personal");

  const { loading, failed, profile, updateProfile } = useDoctorProfile();
  console.log(profile);

  const tabs = [
    { id: "personal", label: "Personal Info", icon: User },
    { id: "professional", label: "Professional Info", icon: Briefcase },
    // { id: "documents", label: "Documents", icon: FileText },
  ];

  if (failed) {
    return (
      <p className="py-10 px-4 text-center text-gray-600">
        Could not load your profile. Please refresh the page.
      </p>
    );
  }

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl px-3 py-4 sm:px-6 sm:py-6 animate-pulse space-y-4">
        <div className="h-8 w-48 rounded-lg bg-gray-200" />
        <div className="h-44 rounded-2xl bg-gray-200" />
        <div className="h-72 rounded-2xl bg-gray-200" />
      </div>
    );
  }

  return (
    <div className="px-3 py-4 sm:px-6 sm:py-6">
      <div className="mx-auto max-w-5xl space-y-4 sm:space-y-6">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl sm:text-3xl font-bold text-(--textDark)">
            My Profile
          </h1>
          <p className="mt-1 text-sm text-(--textLight)">
            Manage your personal and professional information
          </p>
        </motion.div>

        {/* Profile Header Card */}
        <ProfileHeader doctorData={profile} />

        {/* Tabs Navigation */}
        <div className="flex w-full sm:w-fit gap-1 rounded-xl border border-(--borderSoft) bg-white p-1 shadow-(--shadowSoft)">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-1 sm:flex-none items-center justify-center gap-2 rounded-lg px-3 sm:px-5 py-2.5 text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? "bg-(--brandColor) text-white shadow-sm"
                  : "text-gray-600 hover:bg-(--bgLight)"
              }`}
            >
              <tab.icon size={16} className="shrink-0" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
        >
          {activeTab === "personal" && (
            <PersonalInfo doctorData={profile} onUpdate={updateProfile} />
          )}

          {activeTab === "professional" && (
            <ProfessionalInfo doctorData={profile} onUpdate={updateProfile} />
          )}

          {activeTab === "documents" && (
            <DocumentsManager
              doctorData={doctorData}
              onUpdate={fetchDoctorProfile}
            />
          )}
        </motion.div>
      </div>
    </div>
  );
}
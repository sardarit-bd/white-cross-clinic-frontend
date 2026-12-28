"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";
import {
  Briefcase,
  GraduationCap,
  Award,
  BookOpen,
  Star,
  Save,
  Edit2,
  FolderTree,
} from "lucide-react";
import { useDoctorProfile } from "@/hooks/useDoctorProfile";
import { useCategory } from "@/hooks/useCategory";
import { useDoctorCategories } from "@/hooks/useDoctorProfile";

const labelClass = "mb-1.5 flex items-center gap-1.5 text-sm font-medium text-gray-700";
const inputClass =
  "w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-base sm:text-sm outline-none transition focus:border-(--brandColor) focus:ring-2 focus:ring-(--brandColor)/20 disabled:bg-gray-100";
const viewClass =
  "w-full whitespace-pre-line wrap-break-word rounded-xl bg-(--bgLight) px-4 py-2.5 text-sm text-(--textDark)";

export default function ProfessionalInfo({ doctorData, onUpdate }) {
  const [formData, setFormData] = useState({
    designation: doctorData?.doctorInfo?.designation || "",
    yearsOfExperience: doctorData?.doctorInfo?.yearsOfExperience || "",
    education: doctorData?.doctorInfo?.education || "",
    expertices: doctorData?.doctorInfo?.expertices || "",
    intro: doctorData?.doctorInfo?.intro || "",
    category: doctorData?.doctorInfo?.department || "",
    subcategory: doctorData?.doctorInfo?.subDepartment || "",
  });
  const { categories, subcategories } = useCategory();
  const [loading, setLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const { updateProfile } = useDoctorProfile();

  const filteredSubs = subcategories?.filter(
    (s) => s.category?._id === formData.category,
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = {
        designation: formData.designation,
        yearsOfExperience: formData.yearsOfExperience,
        education: formData.education,
        expertices: formData.expertices,
        intro: formData.intro,
        department: formData.category,
        subDepartment: formData.subcategory,
      };

      const data = await updateProfile.mutateAsync(payload);

      if (data?.data?.success) {
        toast.success("Professional info updated successfully");
        setIsEditing(false);
      } else {
        toast.error(data.message || "Update failed");
      }
    } catch (error) {
      toast.error("Failed to update professional info");
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleEditClick = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setFormData({
      designation: doctorData?.doctorInfo?.designation || "",
      yearsOfExperience: doctorData?.doctorInfo?.yearsOfExperience || "",
      education: doctorData?.doctorInfo?.education || "",
      expertices: doctorData?.doctorInfo?.expertices || "",
      intro: doctorData?.doctorInfo?.intro || "",
      category: doctorData?.doctorInfo?.department || "",
      subcategory: doctorData?.doctorInfo?.subDepartment || "",
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="overflow-hidden rounded-2xl border border-(--borderSoft) bg-white shadow-(--shadowSoft)"
    >
      <div className="flex items-center justify-between gap-3 border-b border-gray-100 px-4 py-3 sm:px-6 sm:py-4">
        <h2 className="flex min-w-0 items-center gap-2 text-base sm:text-lg font-semibold text-(--textDark)">
          <span className="rounded-lg bg-(--brandColorLight) p-2 text-(--brandColor)">
            <Briefcase size={18} />
          </span>
          Professional Information
        </h2>
        {!isEditing && (
          <button
            type="button"
            onClick={handleEditClick}
            className="flex shrink-0 items-center gap-2 rounded-lg border border-(--brandColor) px-3 py-2 text-sm font-medium text-(--brandColor) transition-colors hover:bg-(--brandColor) hover:text-white"
          >
            <Edit2 size={15} />
            Edit
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="p-4 sm:p-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
          <div>
            <label className={labelClass}>
              <Award size={16} className="text-(--brandColor)" />
              Designation / Title
            </label>
            {isEditing ? (
              <input
                type="text"
                value={formData.designation}
                onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                className={inputClass}
                placeholder="e.g., Senior Cardiologist"
              />
            ) : (
              <div className={viewClass}>{formData.designation || "Not provided"}</div>
            )}
          </div>

          <div>
            <label className={labelClass}>
              <Star size={16} className="text-(--brandColor)" />
              Years of Experience
            </label>
            {isEditing ? (
              <input
                type="text"
                inputMode="numeric"
                value={formData.yearsOfExperience}
                onChange={(e) =>
                  setFormData({ ...formData, yearsOfExperience: e.target.value })
                }
                className={inputClass}
                placeholder="e.g., 10"
              />
            ) : (
              <div className={viewClass}>{formData.yearsOfExperience || "Not provided"}</div>
            )}
          </div>

          <div>
            <label className={labelClass}>
              <FolderTree size={16} className="text-(--brandColor)" />
              Category <span className="text-red-500">*</span>
            </label>
            {isEditing ? (
              <select
                value={formData.category}
                onChange={(e) => {
                  setFormData({ ...formData, category: e.target.value, subcategory: "" });
                }}
                className={inputClass}
              >
                <option value="">Select Category</option>
                {categories?.map((c) => (
                  <option key={c._id} value={c._id}>{c.name}</option>
                ))}
              </select>
            ) : (
              <div className={viewClass}>
                {categories?.find((c) => c._id === formData.category)?.name || "Not provided"}
              </div>
            )}
          </div>

          <div>
            <label className={labelClass}>
              <FolderTree size={16} className="text-(--brandColor)" />
              Subcategory <span className="text-xs text-gray-400">(optional)</span>
            </label>
            {isEditing ? (
              <select
                value={formData.subcategory}
                onChange={(e) => setFormData({ ...formData, subcategory: e.target.value })}
                className={inputClass}
                disabled={!formData.category}
              >
                <option value="">Select Subcategory</option>
                {filteredSubs?.map((s) => (
                  <option key={s._id} value={s._id}>{s.name}</option>
                ))}
              </select>
            ) : (
              <div className={viewClass}>
                {subcategories?.find((s) => s._id === formData.subcategory)?.name ||
                  "Not provided"}
              </div>
            )}
          </div>

          <div>
            <label className={labelClass}>
              <GraduationCap size={16} className="text-(--brandColor)" />
              Education
            </label>
            {isEditing ? (
              <textarea
                value={formData.education}
                onChange={(e) => setFormData({ ...formData, education: e.target.value })}
                rows="3"
                className={`${inputClass} resize-none`}
                placeholder="MBBS, MD, PhD - Enter your educational qualifications"
              />
            ) : (
              <div className={`${viewClass} min-h-20`}>
                {formData.education || "Not provided"}
              </div>
            )}
          </div>

          <div>
            <label className={labelClass}>
              <BookOpen size={16} className="text-(--brandColor)" />
              Expertise / Specialization
            </label>
            {isEditing ? (
              <>
                <textarea
                  value={formData.expertices}
                  onChange={(e) => setFormData({ ...formData, expertices: e.target.value })}
                  rows="3"
                  className={`${inputClass} resize-none`}
                  placeholder="Cardiology, Internal Medicine, etc."
                />
                <p className="mt-1 text-xs text-gray-400">
                  Separate multiple expertise with commas
                </p>
              </>
            ) : (
              <div className={`${viewClass} min-h-20`}>
                {formData.expertices || "Not provided"}
              </div>
            )}
          </div>

          <div className="md:col-span-2">
            <label className={labelClass}>Professional Introduction</label>
            {isEditing ? (
              <textarea
                value={formData.intro}
                onChange={(e) => setFormData({ ...formData, intro: e.target.value })}
                rows="4"
                className={`${inputClass} resize-none`}
                placeholder="Write a brief introduction about yourself and your practice..."
              />
            ) : (
              <div className={`${viewClass} min-h-[100px]`}>
                {formData.intro || "Not provided"}
              </div>
            )}
          </div>
        </div>

        {isEditing && (
          <div className="mt-6 flex flex-col-reverse gap-3 border-t border-gray-100 pt-4 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={handleCancel}
              className="w-full rounded-xl border border-gray-300 px-6 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 sm:w-auto"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-(--brandColor) px-6 py-2.5 text-sm font-semibold text-white hover:bg-(--brandColorDark) disabled:opacity-50 sm:w-auto"
            >
              {loading ? (
                <>
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <Save size={16} />
                  <span>Save Professional Info</span>
                </>
              )}
            </button>
          </div>
        )}
      </form>
    </motion.div>
  );
}
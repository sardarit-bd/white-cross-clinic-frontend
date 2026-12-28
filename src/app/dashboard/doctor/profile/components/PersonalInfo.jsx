"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";
import { User, Save, Camera, Edit2 } from "lucide-react";
import Image from "next/image";
import { useDoctorProfile } from "@/hooks/useDoctorProfile";
import api from "@/lib/api";
import { DEMO_MODE } from "@/lib/demoAuth";

const labelClass = "mb-1.5 block text-sm font-medium text-gray-700";
const inputClass =
  "w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-base sm:text-sm outline-none transition focus:border-(--brandColor) focus:ring-2 focus:ring-(--brandColor)/20";
const viewClass =
  "w-full wrap-break-word rounded-xl bg-(--bgLight) px-4 py-2.5 text-sm text-(--textDark)";

export default function PersonalInfo({ doctorData, onUpdate }) {
  const [formData, setFormData] = useState({
    name: doctorData?.name || "",
    phone: doctorData?.doctorInfo?.phone || "",
    address: doctorData?.doctorInfo?.address || "",
    avatar: doctorData?.avatar || "",
  });
  const [loading, setLoading] = useState(false);
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(
    doctorData?.user?.avatar || "",
  );
  const [isEditing, setIsEditing] = useState(false);
  const { updateProfile } = useDoctorProfile();

  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please upload an image file");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      toast.error("Image size should be less than 2MB");
      return;
    }

    setAvatarFile(file);
    setAvatarPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      let imgUrl = formData?.avatar;
      const ImageformData = new FormData();
      if (avatarFile) {
        if (DEMO_MODE) {
          // Demo mode: no upload API, keep the local preview as the photo
          imgUrl = avatarPreview;
        } else {
          ImageformData.append("image", avatarFile);
          const res = await api.post("/upload/image", ImageformData, {
            headers: { "Content-Type": "multipart/form-data" },
          });
          imgUrl = res.data?.data?.url;
        }
      }

      const payload = {
        name: formData.name,
        phone: formData.phone,
        avatar: imgUrl,
        address: formData.address,
      };
      const data = await updateProfile.mutateAsync(payload);
      console.log(data?.data);
      if (data?.data?.success) {
        toast.success("Profile updated successfully");
        setIsEditing(false);
      } else {
        toast.error(data.message || "Update failed");
      }
    } catch (error) {
      toast.error("Failed to update profile");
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
      name: doctorData?.name || "",
      phone: doctorData?.doctorInfo?.phone || "",
      address: doctorData?.doctorInfo?.address || "",
      avatar: doctorData?.avatar || "",
    });
    setAvatarPreview(doctorData?.user?.avatar || "");
    setAvatarFile(null);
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
            <User size={18} />
          </span>
          Personal Information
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
        <div className="flex flex-col gap-6 md:flex-row md:gap-8">
          {/* Avatar Upload Section */}
          <div className="flex flex-col items-center md:w-48 md:shrink-0">
            <span className={labelClass}>Profile Photo</span>
            <div className="relative">
              <div className="h-32 w-32 sm:h-40 sm:w-40 overflow-hidden rounded-2xl border border-gray-200 bg-gray-100">
                {avatarPreview || formData?.avatar ? (
                  <Image
                    width={400}
                    height={400}
                    src={avatarPreview || formData?.avatar}
                    alt="Avatar"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center">
                    <User size={40} className="text-gray-400" />
                  </div>
                )}
              </div>
              {isEditing && (
                <>
                  <label
                    htmlFor="avatar-upload"
                    title="Change photo"
                    className="absolute -bottom-2 -right-2 cursor-pointer rounded-full border-2 border-white bg-(--brandColor) p-2.5 text-white shadow-md hover:bg-(--brandColorDark)"
                  >
                    <Camera size={16} />
                  </label>
                  <input
                    type="file"
                    id="avatar-upload"
                    accept="image/*"
                    onChange={handleAvatarChange}
                    className="hidden"
                  />
                </>
              )}
            </div>
            {isEditing && (
              <p className="mt-3 text-center text-xs text-gray-400">Max 2MB</p>
            )}
          </div>

          {/* Form Fields */}
          <div className="grid min-w-0 flex-1 grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Full Name</label>
              {isEditing ? (
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className={inputClass}
                  placeholder="Dr. John Doe"
                  required
                />
              ) : (
                <div className={viewClass}>{formData.name || "Not provided"}</div>
              )}
            </div>

            <div>
              <label className={labelClass}>Phone Number</label>
              {isEditing ? (
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className={inputClass}
                  placeholder="+1 234 567 8900"
                />
              ) : (
                <div className={viewClass}>{formData.phone || "Not provided"}</div>
              )}
            </div>

            <div className="sm:col-span-2">
              <label className={labelClass}>Address</label>
              {isEditing ? (
                <textarea
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  rows="3"
                  className={`${inputClass} resize-none`}
                  placeholder="Your full address"
                />
              ) : (
                <div className={`${viewClass} min-h-20`}>
                  {formData.address || "Not provided"}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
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
                  <span>Save Changes</span>
                </>
              )}
            </button>
          </div>
        )}
      </form>
    </motion.div>
  );
}
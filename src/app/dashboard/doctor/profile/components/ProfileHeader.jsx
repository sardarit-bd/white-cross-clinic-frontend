"use client";

import { motion } from "framer-motion";
import { User, Mail, MapPin, Phone, Award, Briefcase } from "lucide-react";
import Image from "next/image";

export default function ProfileHeader({ doctorData }) {
  const user = doctorData || {};
  const info = user.doctorInfo || {};

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="overflow-hidden rounded-2xl border border-(--borderSoft) bg-white shadow-(--shadowSoft)"
    >
      <div className="h-20 sm:h-28 bg-linear-to-r from-(--brandColor) to-(--brandColorDark)" />

      <div className="px-4 pb-5 sm:px-6">
        <div className="-mt-12 flex flex-col items-center gap-3 text-center sm:flex-row sm:items-start sm:gap-5 sm:text-left">
          <div className="relative shrink-0">
            <div className="h-24 w-24 sm:h-28 sm:w-28 overflow-hidden rounded-full border-4 border-white bg-gray-100 shadow-md">
              {user.avatar ? (
                <Image
                  src={user.avatar}
                  alt={user.name}
                  width={112}
                  height={112}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  <User size={40} className="text-gray-400" />
                </div>
              )}
            </div>
            {user.verified && (
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 rounded-full bg-(--brandAccent) px-2.5 py-0.5 text-xs font-semibold text-white">
                Verified
              </span>
            )}
          </div>

          <div className="min-w-0 flex-1 sm:pt-14">
            <h2 className="wrap-break-word text-xl sm:text-2xl font-bold text-(--textDark)">
              {user.name || "Doctor Name"}
            </h2>

            {(info.designation || info.yearsOfExperience) && (
              <div className="mt-2 flex flex-wrap justify-center gap-2 sm:justify-start">
                {info.designation && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-(--brandColorLight) px-3 py-1 text-xs font-medium text-(--brandColorDark)">
                    <Award size={13} />
                    {info.designation}
                  </span>
                )}
                {info.yearsOfExperience && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-(--brandColorLight) px-3 py-1 text-xs font-medium text-(--brandColorDark)">
                    <Briefcase size={13} />
                    Experience: {info.yearsOfExperience}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-2 border-t border-gray-100 pt-4 text-sm text-gray-600 sm:flex-row sm:flex-wrap sm:gap-x-8">
          <div className="flex min-w-0 items-center gap-2">
            <Mail size={16} className="shrink-0 text-(--brandColor)" />
            <span className="break-all">{user.email || "No email provided"}</span>
          </div>
          {user.phone && (
            <div className="flex items-center gap-2">
              <Phone size={16} className="shrink-0 text-(--brandColor)" />
              {user.phone}
            </div>
          )}
          {user.address && (
            <div className="flex min-w-0 items-center gap-2">
              <MapPin size={16} className="shrink-0 text-(--brandColor)" />
              <span className="wrap-break-word">{user.address}</span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
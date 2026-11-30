"use client";
import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import dayjs from "dayjs";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  GraduationCap,
  MapPin,
  Timer,
  Wallet,
} from "lucide-react";
import toast from "react-hot-toast";
import axios from "axios";
import { useCategory } from "@/hooks/useCategory";
import { useDoctorsByDept } from "@/hooks/useUser";
import { useDoctorAppointment } from "@/hooks/useDoctorAppointment";
import { useAuth } from "@/hooks/useAuth";
import { fetchSingleCoupon } from "@/hooks/useCoupon";
import {
  demoAppointmentCategories,
  demoDoctorsByCategory,
  generateDemoDays,
} from "@/lib/appointmentDemo";

const BASE = process.env.NEXT_PUBLIC_BACKEND_URL;
const EMPTY_LIST = [];
const STEPS = ["Category", "Doctor", "Date & Details"];

const inputClass =
  "w-full border border-gray-200 rounded-xl px-4 py-3 text-sm bg-white focus:ring-2 focus:ring-[var(--brandColor)] focus:border-transparent outline-none transition";

function Label({ children }) {
  return (
    <label className="block text-sm font-medium text-[var(--textDark)] mb-1.5">
      {children}
    </label>
  );
}

function InfoCard({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3 bg-gray-50 border border-gray-100 rounded-xl p-4 min-w-0">
      <div className="p-2 bg-[#0076BC]/10 rounded-lg shrink-0">
        <Icon size={18} className="text-[#0076BC]" />
      </div>
      <div className="min-w-0">
        <p className="text-xs uppercase tracking-wide text-[var(--textLight)]">{label}</p>
        <p className="text-sm font-medium text-[var(--textDark)] mt-0.5 break-words">{value}</p>
      </div>
    </div>
  );
}

function StepHeader({ title, subtitle }) {
  return (
    <div className="text-center mb-8">
      <h2 className="text-2xl md:text-3xl font-semibold text-[var(--textDark)]">{title}</h2>
      <p className="text-[var(--textLight)] mt-2 text-sm md:text-base">{subtitle}</p>
    </div>
  );
}

export default function AppointmentFormPro() {
  const router = useRouter()
  const { user } = useAuth()
  const params = useSearchParams()
  const paramsDepartment = params.get('department')
  const paramsDoctor = params.get('doctor')

  const [step, setStep] = useState(
    paramsDepartment && paramsDoctor ? 3 : paramsDepartment ? 2 : 1
  )
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(paramsDepartment || "")
  const [selectedDoctor, setSelectedDoctor] = useState(paramsDoctor || "")
  const [selectedSlot, setSelectedSlot] = useState(null)
  const [days, setDays] = useState([])
  const { createAppointment } = useDoctorAppointment()

  // refs used for smooth scrolling
  const sectionRef = useRef(null)
  const datesRef = useRef(null)
  const formRef = useRef(null)
  const stripRef = useRef(null)
  const isFirstRender = useRef(true)

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    note: "",
    coupon: ''
  });
  const { categories, catLoading } = useCategory()
  const [price, setPrice] = useState(29)
  const [finalPrice, setFinalPrice] = useState(29)
  const [couponText, setCouponTest] = useState("Add Coupon to get Discount.")

  // Demo fallback: only when the API finished loading and returned nothing
  const categoryList =
    categories?.length > 0 || catLoading
      ? categories || EMPTY_LIST
      : demoAppointmentCategories

  const { data: apiDoctors } = useDoctorsByDept(selectedCategory)
  const doctors =
    apiDoctors?.length > 0
      ? apiDoctors
      : demoDoctorsByCategory[selectedCategory] || EMPTY_LIST

  const doctorInfo = doctors?.find(d => d?.user?._id === selectedDoctor)

  // Demo dates: today + next 30 days, 10 slots per day (built on the client)
  useEffect(() => {
    if (!selectedDoctor) return
    const list = generateDemoDays(selectedDoctor)
    setDays(list)
    setSelectedDate(list[0]?.date || null)
    setSelectedSlot(null)
  }, [selectedDoctor])

  // When the step changes, bring the booking section back into view
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
  }, [step])

  const activeDay = days.find((d) => d.date === selectedDate)

  const scrollToRef = (ref) => {
    setTimeout(() => {
      ref.current?.scrollIntoView({ behavior: "smooth", block: "start" })
    }, 150)
  }

  // Selecting a slot takes the user straight to the form
  const handleSelectSlot = (slot) => {
    setSelectedSlot(slot)
    scrollToRef(formRef)
  }

  const scrollStrip = (dir) =>
    stripRef.current?.scrollBy({ left: dir * 240, behavior: "smooth" })

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const applyCoupn = async () => {
    const coupon = formData.coupon
    if (!coupon) {
      toast.error("Add Coupon.")
      return
    }

    const res = await fetchSingleCoupon(coupon)
    if (res?.data) {
      const percentage = res?.data?.percentage
      let discount = (price * percentage) / 100
      if (res?.data?.amount) {
        discount = Math.min(discount, res?.data?.amount)
      }
      setCouponTest(`${percentage}% discount is added.`)
      setFinalPrice(price - discount)
    } else {
      setCouponTest("Coupon is Expired. Use Valid Coupon.")
    }

  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedSlot) {
      toast.error("Please Select Schedule.")
      return
    }

    if (!selectedDate) {
      toast.error("Please Select Date")
      return
    }

    const payload = {
      ...formData,
      doctor: selectedDoctor,
      category: selectedCategory,
      day: dayjs(selectedDate).format("dddd"),
      shift: selectedSlot.shift,
      from: selectedSlot.from,
      to: selectedSlot.to,
      date: selectedDate
    }

    // Demo doctors have no backend record
    if (String(selectedDoctor).startsWith("demo-")) {
      toast.success("Demo appointment confirmed.")
      setSelectedSlot(null)
      return
    }

    const res = await createAppointment.mutateAsync(payload)
    if (res?.data?.success) {
      const appointmentId = res?.data?.data?._id
      const paymentRes = await axios.post(`${BASE}/api/payments/create-checkout`, { appointmentId: appointmentId }, {
        withCredentials: true,
      })
      const paymentUrl = paymentRes?.data?.data?.url
      if (paymentUrl) {
        router.push(paymentUrl)
      }
      toast.success("Appointment is Confirmed.")
      setFormData({
        name: "",
        email: "",
        phone: "",
        note: "",
      })
    } else {
      toast.success("Something is Wrong. Contact with admin")
      console.log(res)
    }

  };

  return (
    <section ref={sectionRef} className="py-20 bg-[var(--bgLight)] scroll-mt-32">
      <div className="container mx-auto px-6 md:px-10">

        {/* Step indicator */}
        <ol className="flex items-start justify-center mb-12">
          {STEPS.map((label, i) => {
            const n = i + 1;
            const done = step > n;
            const active = step === n;
            return (
              <li key={label} className="flex items-start">
                <div className="flex flex-col items-center gap-2 w-20 sm:w-28">
                  <button
                    type="button"
                    disabled={!done}
                    onClick={() => setStep(n)}
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all ${done
                      ? "bg-[var(--brandColor)] text-white cursor-pointer hover:opacity-90"
                      : active
                        ? "bg-[var(--brandColor)] text-white ring-4 ring-[#0076BC]/20"
                        : "bg-white text-gray-400 border border-gray-200 cursor-default"
                      }`}
                  >
                    {done ? <Check size={18} /> : n}
                  </button>
                  <span
                    className={`text-xs sm:text-sm text-center font-medium ${active || done ? "text-[var(--textDark)]" : "text-[var(--textLight)]"
                      }`}
                  >
                    {label}
                  </span>
                </div>
                {n < STEPS.length && (
                  <div
                    className={`mt-5 h-[2px] w-8 sm:w-20 ${done ? "bg-[var(--brandColor)]" : "bg-gray-200"
                      }`}
                  />
                )}
              </li>
            );
          })}
        </ol>

        {/* STEP 1 — Category */}
        {step === 1 && (
          <motion.div
            key="step-1"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <StepHeader
              title="Select a Category"
              subtitle="Choose the department that matches your health needs."
            />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {categoryList.map((c) => {
                const img = c.thumbnail || c.image;
                return (
                  <button
                    type="button"
                    key={c._id}
                    onClick={() => {
                      setSelectedCategory(c._id);
                      setSelectedDoctor("");
                      setSelectedSlot(null);
                      setStep(2);
                    }}
                    className="group text-left bg-white rounded-2xl shadow-md overflow-hidden border border-[var(--borderLight)] hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="relative h-44 w-full bg-gray-100 overflow-hidden">
                      {img && (
                        <Image
                          src={img}
                          alt={c.name}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      )}
                    </div>
                    <div className="p-6">
                      <h3 className="text-lg font-semibold text-[var(--textDark)]">{c.name}</h3>
                      {c.description && (
                        <p className="text-[var(--textLight)] text-sm mt-2 line-clamp-2">
                          {c.description}
                        </p>
                      )}
                      <span className="mt-4 inline-flex items-center gap-1 text-[var(--brandColor)] font-medium text-sm group-hover:gap-2 transition-all">
                        Select <ArrowRight size={16} />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* STEP 2 — Doctor */}
        {step === 2 && (
          <motion.div
            key="step-2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <button
              type="button"
              onClick={() => setStep(1)}
              className="mb-6 inline-flex items-center gap-2 text-sm text-[var(--brandColor)] font-medium hover:underline"
            >
              <ArrowLeft size={16} /> Change category
            </button>
            <StepHeader
              title="Select a Doctor"
              subtitle="Pick a specialist to see their available dates."
            />

            {doctors.length === 0 ? (
              <p className="text-center text-[var(--textLight)]">
                No doctors found in this category.
              </p>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {doctors.map((d) => (
                  <button
                    type="button"
                    key={d?.user?._id}
                    onClick={() => {
                      setSelectedDoctor(d?.user?._id);
                      setSelectedSlot(null);
                      setStep(3);
                    }}
                    className="group text-left bg-white rounded-2xl shadow-md overflow-hidden border border-[var(--borderLight)] hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="relative h-56 w-full bg-gray-100 overflow-hidden">
                      {d?.user?.avatar && (
                        <Image
                          src={d.user.avatar}
                          alt={d?.user?.name || "Doctor"}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      )}
                    </div>
                    <div className="p-6 text-center">
                      <h3 className="text-lg font-semibold text-[var(--textDark)]">
                        {d?.user?.name}
                      </h3>
                      <p className="text-[var(--brandColor)] font-medium text-sm mt-1">
                        {d?.designation}
                      </p>
                      <p className="text-[var(--textLight)] text-sm mt-1">
                        {d?.yearsOfExperience} experience
                      </p>
                      <span className="mt-4 inline-flex items-center gap-1 text-[var(--brandColor)] font-medium text-sm group-hover:gap-2 transition-all">
                        Book with this doctor <ArrowRight size={16} />
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        )}

        {/* STEP 3 — Doctor info (left) + dates & form (right) */}
        {step === 3 && (
          <motion.div
            key="step-3"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <button
              type="button"
              onClick={() => setStep(2)}
              className="mb-6 inline-flex items-center gap-2 text-sm text-[var(--brandColor)] font-medium hover:underline"
            >
              <ArrowLeft size={16} /> Change doctor
            </button>

            {!doctorInfo ? (
              <p className="text-center text-[var(--textLight)] py-20">
                Loading doctor details...
              </p>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-[360px_minmax(0,1fr)] gap-8 items-start">
                {/* LEFT: doctor information */}
                <aside className="min-w-0 bg-white rounded-2xl shadow-md border border-[var(--borderLight)] overflow-hidden lg:sticky lg:top-28">
                  <div
                    className="h-20"
                    style={{
                      background:
                        "linear-gradient(135deg, var(--brandColor), var(--brandColorDark))",
                    }}
                  />
                  <div className="px-6 pb-6 text-center">
                    <div className="relative w-28 h-28 -mt-14 mx-auto rounded-full overflow-hidden ring-4 ring-white bg-gray-100 shadow-md">
                      {doctorInfo?.user?.avatar && (
                        <Image
                          src={doctorInfo.user.avatar}
                          alt={doctorInfo?.user?.name || "Doctor"}
                          fill
                          className="object-cover"
                        />
                      )}
                    </div>
                    <h3 className="mt-4 text-xl font-bold text-[var(--textDark)]">
                      {doctorInfo?.user?.name}
                    </h3>
                    <p className="text-[var(--brandColor)] font-medium text-sm mt-1">
                      {doctorInfo?.designation}
                    </p>

                    <div className="mt-5 space-y-3 text-left text-sm">
                      <div className="flex items-center gap-3 text-[var(--textLight)]">
                        <Briefcase size={16} className="text-[var(--brandColor)] shrink-0" />
                        <span>{doctorInfo?.yearsOfExperience} experience</span>
                      </div>
                      {doctorInfo?.education && (
                        <div className="flex items-center gap-3 text-[var(--textLight)]">
                          <GraduationCap size={16} className="text-[var(--brandColor)] shrink-0" />
                          <span>{doctorInfo.education}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-3 text-[var(--textLight)]">
                        <MapPin size={16} className="text-[var(--brandColor)] shrink-0" />
                        <span>{doctorInfo?.address || "White Cross Clinic"}</span>
                      </div>
                    </div>

                    {doctorInfo?.intro && (
                      <p className="mt-5 pt-5 border-t border-gray-100 text-left text-sm text-[var(--textLight)] leading-relaxed line-clamp-4">
                        {doctorInfo.intro}
                      </p>
                    )}
                  </div>
                </aside>

                {/* RIGHT */}
                <div className="min-w-0 space-y-8">
                  {/* Dates panel */}
                  <div
                    ref={datesRef}
                    className="scroll-mt-36 bg-white rounded-2xl shadow-md border border-[var(--borderLight)] overflow-hidden"
                  >
                    <div className="h-1.5 bg-[var(--brandColor)]" />
                    <div className="p-6 md:p-8">
                      <h2 className="text-2xl font-semibold text-[var(--textDark)]">
                        Select Date &amp; Time
                      </h2>
                      <p className="text-sm text-[var(--textLight)] mt-1">
                        Choose an available slot. You&apos;ll be taken to the booking form.
                      </p>

                      <div className="grid sm:grid-cols-3 gap-3 mt-6">
                        <InfoCard icon={Wallet} label="Cost" value={`$${price} USD per appointment`} />
                        <InfoCard
                          icon={MapPin}
                          label="Location"
                          value={doctorInfo?.address || "White Cross Clinic"}
                        />
                        <InfoCard icon={Timer} label="Duration" value="1 hour per appointment" />
                      </div>

                      {/* Month + arrows */}
                      <div className="flex items-center justify-between mt-8 mb-3">
                        <h3 className="text-base font-semibold text-[var(--textDark)]">
                          {selectedDate ? dayjs(selectedDate).format("MMMM YYYY") : ""}
                        </h3>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => scrollStrip(-1)}
                            className="p-2 rounded-full border border-gray-200 text-[var(--textDark)] hover:bg-gray-50 transition"
                            aria-label="Previous days"
                          >
                            <ChevronLeft size={16} />
                          </button>
                          <button
                            type="button"
                            onClick={() => scrollStrip(1)}
                            className="p-2 rounded-full border border-gray-200 text-[var(--textDark)] hover:bg-gray-50 transition"
                            aria-label="Next days"
                          >
                            <ChevronRight size={16} />
                          </button>
                        </div>
                      </div>

                      {/* Day strip */}
                      <div
                        ref={stripRef}
                        className="flex gap-2 overflow-x-auto pb-2 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                      >
                        {days.map((d, i) => (
                          <button
                            type="button"
                            key={d.date}
                            onClick={() => {
                              setSelectedDate(d.date);
                              setSelectedSlot(null);
                            }}
                            className={`shrink-0 w-[68px] py-3 rounded-xl border text-center transition-all ${selectedDate === d.date
                              ? "bg-[var(--brandColor)] text-white border-[var(--brandColor)] shadow-md"
                              : "bg-white border-gray-200 text-[var(--textDark)] hover:border-[var(--brandColor)]"
                              }`}
                          >
                            <div className="text-[11px] uppercase tracking-wide opacity-80">
                              {i === 0 ? "Today" : d.weekday}
                            </div>
                            <div className="text-xl font-semibold leading-tight">{d.dayNumber}</div>
                            <div className="text-[11px] opacity-80">{d.month}</div>
                          </button>
                        ))}
                      </div>

                      {/* Slot list */}
                      <div className="mt-5 rounded-xl border border-gray-100 overflow-hidden">
                        <div className="grid grid-cols-[minmax(0,1fr)_auto] sm:grid-cols-[minmax(0,1fr)_110px_130px] items-center gap-4 px-4 py-3 bg-gray-50 text-xs uppercase tracking-wide text-[var(--textLight)]">
                          <span className="truncate">{activeDay?.full}</span>
                          <span className="hidden sm:block">Availability</span>
                          <span />
                        </div>

                        <div className="divide-y divide-gray-100">
                          {activeDay?.slots.map((slot) => {
                            const isSelected = selectedSlot?.id === slot.id;
                            return (
                              <div
                                key={slot.id}
                                className={`grid grid-cols-[minmax(0,1fr)_auto] sm:grid-cols-[minmax(0,1fr)_110px_130px] items-center gap-4 px-4 py-3.5 text-sm transition-colors ${isSelected ? "bg-[#0076BC]/5" : "bg-white hover:bg-gray-50"
                                  }`}
                              >
                                <div className="min-w-0">
                                  <span className="flex items-center gap-2 font-medium text-[var(--textDark)]">
                                    <Clock size={15} className="text-gray-400 shrink-0" />
                                    <span className="truncate">
                                      {slot.from} – {slot.to}
                                    </span>
                                  </span>
                                  {slot.status === "open" && (
                                    <span className="sm:hidden text-xs text-[var(--textLight)] ml-[23px]">
                                      {slot.seats} seat{slot.seats > 1 ? "s" : ""} left
                                    </span>
                                  )}
                                </div>

                                <div className="hidden sm:block">
                                  {slot.status === "open" ? (
                                    <span
                                      className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium ${slot.seats <= 2
                                        ? "bg-amber-50 text-amber-700"
                                        : "bg-green-50 text-green-700"
                                        }`}
                                    >
                                      {slot.seats} seat{slot.seats > 1 ? "s" : ""} left
                                    </span>
                                  ) : (
                                    <span className="inline-block px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-500">
                                      {slot.status === "full" ? "Full" : "Unavailable"}
                                    </span>
                                  )}
                                </div>

                                {slot.status === "open" ? (
                                  <button
                                    type="button"
                                    onClick={() => handleSelectSlot(slot)}
                                    className={`justify-self-end inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-semibold border transition-all ${isSelected
                                      ? "bg-[var(--brandColor)] text-white border-[var(--brandColor)]"
                                      : "text-[var(--brandColor)] border-[var(--brandColor)] hover:bg-[var(--brandColor)] hover:text-white"
                                      }`}
                                  >
                                    {isSelected ? (
                                      <>
                                        Selected <Check size={14} />
                                      </>
                                    ) : (
                                      <>
                                        Book <ArrowRight size={14} />
                                      </>
                                    )}
                                  </button>
                                ) : (
                                  <span className="justify-self-end text-sm font-semibold text-gray-400">
                                    {slot.status === "full" ? "Fully Booked" : "Closed"}
                                  </span>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Booking form */}
                  <form
                    ref={formRef}
                    onSubmit={handleSubmit}
                    className="scroll-mt-36 bg-white rounded-2xl shadow-md border border-[var(--borderLight)] p-6 md:p-8 space-y-6"
                  >
                    <div>
                      <h2 className="text-2xl font-semibold text-[var(--textDark)]">Your Details</h2>
                      <p className="text-sm text-[var(--textLight)] mt-1">
                        Confirm your slot and tell us who we&apos;re booking for.
                      </p>
                    </div>

                    {/* Selected slot banner */}
                    {selectedSlot ? (
                      <div className="flex items-center justify-between gap-4 bg-green-50 border border-green-200 rounded-xl p-4">
                        <div className="flex items-start gap-3 min-w-0">
                          <CheckCircle2 size={20} className="text-green-600 shrink-0 mt-0.5" />
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[var(--textDark)]">
                              {activeDay?.full}
                            </p>
                            <p className="text-sm text-[var(--textLight)]">
                              {selectedSlot.from} – {selectedSlot.to} · {doctorInfo?.user?.name}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => scrollToRef(datesRef)}
                          className="shrink-0 text-sm font-medium text-[var(--brandColor)] hover:underline"
                        >
                          Change
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between gap-4 bg-amber-50 border border-amber-200 rounded-xl p-4">
                        <p className="text-sm text-amber-800">
                          Select a time slot above to continue.
                        </p>
                        <button
                          type="button"
                          onClick={() => scrollToRef(datesRef)}
                          className="shrink-0 text-sm font-medium text-[var(--brandColor)] hover:underline"
                        >
                          Choose slot
                        </button>
                      </div>
                    )}

                    {/* Basic Info */}
                    <div className="grid md:grid-cols-2 gap-5">
                      <div>
                        <Label>Full Name</Label>
                        <input
                          name="name"
                          placeholder="Full Name"
                          required
                          onChange={handleChange}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <Label>Email Address</Label>
                        <input
                          type="email"
                          name="email"
                          placeholder="Email Address"
                          required
                          onChange={handleChange}
                          className={inputClass}
                        />
                      </div>
                      <div className="md:col-span-2">
                        <Label>Phone Number</Label>
                        <input
                          name="phone"
                          placeholder="Phone Number"
                          required
                          onChange={handleChange}
                          className={inputClass}
                        />
                      </div>
                    </div>

                    {/* Notes */}
                    <div>
                      <Label>Additional Notes</Label>
                      <textarea
                        name="note"
                        placeholder="Additional Notes (Optional)"
                        onChange={handleChange}
                        className={`${inputClass} h-28 resize-none`}
                      />
                    </div>

                    <div className="flex items-center justify-between bg-gray-50 border border-gray-100 py-4 rounded-xl px-4">
                      <span className="font-semibold text-gray-700">Fee</span>
                      <span className="text-xl font-bold text-[var(--brandColor)]">
                        $29 USD
                      </span>
                    </div>

                    <div>
                      <Label>Coupon Code</Label>
                      <div className="flex flex-col sm:flex-row gap-3">
                        <input
                          name="coupon"
                          placeholder="Coupon Code (Optional)"
                          onChange={handleChange}
                          className={`${inputClass} sm:flex-1`}
                        />
                        <button
                          type="button"
                          onClick={applyCoupn}
                          disabled={!formData?.coupon}
                          className={`bg-[var(--brandColor)] ${!formData?.coupon ? "opacity-50 cursor-not-allowed " : 'cursor-pointer'} hover:bg-[var(--brandColorDark)] text-white px-8 py-3 rounded-xl font-semibold shadow-sm transition`}
                        >
                          Apply Coupon
                        </button>
                      </div>
                      <p className="text-sm text-[var(--textLight)] mt-2">{couponText}</p>
                    </div>

                    {/* Submit */}
                    <div className="text-center pt-2">
                      <button
                        type="submit"
                        disabled={!user}
                        className={`w-full sm:w-auto bg-[var(--brandColor)] ${!user ? "opacity-50" : ''} hover:bg-[var(--brandColorDark)] text-white px-12 py-3.5 rounded-full font-semibold shadow-md transition`}
                      >
                        {user ? `Pay ${finalPrice} USD` : "Need to Login"}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </div >
    </section >
  );
}
import Link from "next/link";
import {
  Video,
  CalendarCheck,
  ShieldCheck,
  Clock,
  Stethoscope,
  FileText,
} from "lucide-react";

export const metadata = {
  title: "Online Consultation | White Cross Clinic",
  description:
    "Speak to a White Cross Clinic doctor by secure video or phone, wherever you are.",
};

const steps = [
  {
    title: "Choose a doctor",
    text: "Browse our doctors by specialty and pick the one that suits you.",
    icon: Stethoscope,
  },
  {
    title: "Book a time",
    text: "Select a day and time slot that fits your schedule.",
    icon: CalendarCheck,
  },
  {
    title: "Meet online",
    text: "Join your consultation by secure video or phone call.",
    icon: Video,
  },
  {
    title: "Get your plan",
    text: "Receive advice, prescriptions or referrals after your appointment.",
    icon: FileText,
  },
];

const benefits = [
  {
    title: "Convenient",
    text: "See a doctor from home, work or while travelling.",
    icon: Clock,
  },
  {
    title: "Private and secure",
    text: "Your consultation and medical information stay confidential.",
    icon: ShieldCheck,
  },
  {
    title: "Qualified doctors",
    text: "Consult the same experienced doctors you would meet in the clinic.",
    icon: Stethoscope,
  },
];

export default function OnlineConsultationPage() {
  return (
    <div className="bg-[var(--bgLight)]">
      {/* Hero */}
      <section
        className="px-6 pb-16 pt-[150px] text-white md:pt-[170px] lg:px-12"
        style={{ background: "var(--brandGradient)" }}
      >
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="mb-4 text-4xl font-bold md:text-5xl">
            Online Consultation
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-white/90">
            Speak to a White Cross Clinic doctor by secure video or phone,
            wherever you are.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/appointment"
              className="rounded-md bg-white px-6 py-3 font-semibold text-[var(--brandColor)] shadow-[var(--shadowCard)] transition hover:bg-[var(--brandColorLight)]"
            >
              Book Appointment
            </Link>
            <Link
              href="/doctors"
              className="rounded-md border border-white px-6 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              Find a Doctor
            </Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="px-6 py-16 lg:px-12">
        <div className="container mx-auto">
          <h2 className="mb-10 text-center text-3xl font-bold text-[var(--textDark)]">
            How it works
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ title, text, icon: Icon }, i) => (
              <div
                key={title}
                className="rounded-2xl border border-[var(--borderSoft)] bg-white p-6 shadow-[var(--shadowSoft)] transition-shadow hover:shadow-[var(--shadowHover)]"
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--brandColorLight)] text-[var(--brandColor)]">
                    <Icon size={22} />
                  </div>
                  <span className="text-sm font-semibold text-[var(--textLight)]">
                    Step {i + 1}
                  </span>
                </div>
                <h3 className="mb-2 text-lg font-semibold text-[var(--textDark)]">
                  {title}
                </h3>
                <p className="text-sm text-[var(--textLight)]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-[var(--bgSection)] px-6 py-16 lg:px-12">
        <div className="container mx-auto">
          <h2 className="mb-10 text-center text-3xl font-bold text-[var(--textDark)]">
            Why consult online
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {benefits.map(({ title, text, icon: Icon }) => (
              <div
                key={title}
                className="rounded-2xl border border-[var(--borderSoft)] bg-white p-6 text-center shadow-[var(--shadowSoft)]"
              >
                <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-full bg-[var(--brandAccent)] text-white">
                  <Icon size={22} />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-[var(--textDark)]">
                  {title}
                </h3>
                <p className="text-sm text-[var(--textLight)]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-16 lg:px-12">
        <div className="container mx-auto max-w-3xl rounded-2xl border border-[var(--borderSoft)] bg-white p-10 text-center shadow-[var(--shadowCard)]">
          <h2 className="mb-3 text-2xl font-bold text-[var(--textDark)]">
            Ready to speak to a doctor?
          </h2>
          <p className="mb-6 text-[var(--textLight)]">
            Book your online consultation in a few minutes.
          </p>
          <Link
            href="/appointment"
            className="inline-block rounded-md bg-[var(--brandAccent)] px-6 py-3 font-semibold text-white transition hover:bg-[var(--btnAccentHover)]"
          >
            Book Appointment
          </Link>
        </div>
      </section>
    </div>
  );
}
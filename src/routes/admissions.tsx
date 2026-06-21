import { createFileRoute } from "@tanstack/react-router";
import { Phone, MessageCircle, ChevronRight, MapPin, Mail, Clock } from "lucide-react";
import { PageHero, OfferStrip } from "@/components/site/layout";
import { AdmissionForm } from "@/components/site/admission-form";
import { CALL_LINK, WA_LINK, PHONE_DISPLAY, EMAIL, ADDRESS, SCHOOL_NAME } from "@/lib/site";

export const Route = createFileRoute("/admissions")({
  head: () => ({
    meta: [
      { title: "Admissions Open — Apply Now | The Elevators Schooling System" },
      { name: "description", content: "Apply for admission to The Elevators Schooling System. Montessori to Grade IX, Cambridge curriculum, 50% admission discount — limited seats." },
      { property: "og:title", content: "Apply for Admission — The Elevators" },
      { property: "og:description", content: "Get your seat. Get your 50% discount. Limited time admissions." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/admissions" },
    ],
    links: [{ rel: "canonical", href: "/admissions" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "EducationalOrganization",
          name: SCHOOL_NAME,
          email: EMAIL,
          telephone: PHONE_DISPLAY,
          address: ADDRESS,
        }),
      },
    ],
  }),
  component: AdmissionsPage,
});

function AdmissionsPage() {
  return (
    <>
      <PageHero
        kicker="Admissions 2026"
        title="Apply for Admission"
        subtitle="Reserve your child's seat in 10 seconds — and unlock 50% off."
      />

      <section className="py-16 sm:py-24 bg-gradient-navy">
        <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_1px_1px,_var(--gold)_1px,_transparent_0)] [background-size:32px_32px] pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10">
          <div>
            <h2 className="font-display font-black text-white text-3xl sm:text-4xl">
              Speak to <span className="text-gold">Admissions</span>
            </h2>
            <p className="mt-3 text-white/80 text-lg">
              Our admissions team replies within an hour — by call, WhatsApp or form.
            </p>

            <a href={CALL_LINK} className="mt-8 group flex items-center gap-4 rounded-2xl bg-urgent text-white p-5 glow-red hover:scale-[1.02] transition">
              <div className="size-14 shrink-0 rounded-xl bg-white/15 grid place-items-center">
                <Phone className="size-7" />
              </div>
              <div className="min-w-0">
                <div className="text-xs uppercase tracking-widest opacity-80">Call Now</div>
                <div className="text-xl sm:text-2xl font-black truncate">{PHONE_DISPLAY}</div>
              </div>
              <ChevronRight className="ml-auto size-7 group-hover:translate-x-1 transition shrink-0" />
            </a>

            <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="mt-3 group flex items-center gap-4 rounded-2xl bg-gradient-gold text-navy-deep p-5 hover:scale-[1.02] transition">
              <div className="size-14 shrink-0 rounded-xl bg-navy text-gold grid place-items-center">
                <MessageCircle className="size-7" />
              </div>
              <div className="min-w-0">
                <div className="text-xs uppercase tracking-widest opacity-80">WhatsApp</div>
                <div className="text-xl sm:text-2xl font-black truncate">Chat with Admissions</div>
              </div>
              <ChevronRight className="ml-auto size-7 group-hover:translate-x-1 transition shrink-0" />
            </a>

            <div className="mt-6 grid sm:grid-cols-2 gap-3 text-sm">
              <div className="flex items-start gap-3 rounded-xl bg-white/5 border border-white/10 p-4">
                <MapPin className="size-5 text-gold shrink-0 mt-0.5" />
                <div className="text-white/85">{ADDRESS}</div>
              </div>
              <div className="flex items-start gap-3 rounded-xl bg-white/5 border border-white/10 p-4">
                <Mail className="size-5 text-gold shrink-0 mt-0.5" />
                <div className="text-white/85 break-all">{EMAIL}</div>
              </div>
              <div className="flex items-start gap-3 rounded-xl bg-white/5 border border-white/10 p-4 sm:col-span-2">
                <Clock className="size-5 text-gold shrink-0 mt-0.5" />
                <div className="text-white/85">Mon – Sat · 8:00 AM – 4:00 PM</div>
              </div>
            </div>
          </div>

          <AdmissionForm />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-16">
          <OfferStrip variant="red" />
        </div>
      </section>
    </>
  );
}

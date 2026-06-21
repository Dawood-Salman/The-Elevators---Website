import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Phone, MessageCircle, ChevronRight, Sparkles, Clock, Star,
  ShieldCheck, GraduationCap, BookOpen, Trophy, Users, Award,
} from "lucide-react";
import heroImg from "@/assets/hero-students.jpg";
import { CALL_LINK, WA_LINK, PHONE_DISPLAY } from "@/lib/site";
import { OfferStrip, SectionHeading } from "@/components/site/layout";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Elevators Schooling System | Admissions Open – 50% Off" },
      { name: "description", content: "Admission open at The Elevators Schooling System — Montessori to Grade IX. Cambridge curriculum, experienced teachers, 50% admission discount. Limited seats." },
      { property: "og:title", content: "Admissions Open – The Elevators Schooling System" },
      { property: "og:description", content: "Montessori to Grade IX. Cambridge curriculum. 50% admission discount – limited seats. Call or WhatsApp now." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { property: "og:image", content: heroImg },
      { name: "twitter:image", content: heroImg },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <Hero />
      <OfferBand />
      <FeaturesGrid />
      <ProgramsTeaser />
      <TestimonialsBlock />
      <FinalHomeCTA />
    </>
  );
}

function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-deep">
      {/* BLUE-dominant background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,_#0d2a6b_0%,_#071A3A_55%,_#040f24_100%)]" />
      {/* Subtle dot pattern */}
      <div className="absolute inset-0 opacity-[0.18] [background-image:radial-gradient(circle_at_1px_1px,_var(--gold)_1px,_transparent_0)] [background-size:28px_28px]" />
      {/* Glow blobs */}
      <div className="absolute -top-40 -right-40 size-[28rem] rounded-full bg-gold/25 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 size-96 rounded-full bg-blue-500/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32 grid lg:grid-cols-[1.15fr_1fr] gap-10 lg:gap-14 items-center">
        {/* Text column */}
        <div>
          <div className="flex flex-wrap items-center gap-2.5 mb-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-urgent text-white px-3 py-1.5 text-xs font-bold uppercase tracking-wider glow-red">
              <Clock className="size-3.5" /> Limited Seats
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-gold text-navy-deep px-3 py-1.5 text-xs font-extrabold uppercase tracking-wider">
              <Sparkles className="size-3.5" /> Admissions 2026
            </span>
          </div>

          <h1 className="font-display font-black text-white text-5xl sm:text-7xl lg:text-[5.5rem] leading-[0.95] tracking-tight">
            ADMISSION
            <br />
            <span className="text-gold drop-shadow-[0_4px_30px_rgba(255,199,44,0.45)]">OPEN</span>
          </h1>
          <p className="mt-5 text-lg sm:text-2xl text-white/90 font-semibold">
            Montessori to <span className="text-gold">Grade IX</span> · Cambridge Curriculum
          </p>

          <div className="mt-8 inline-flex items-center gap-4 rounded-2xl bg-white/5 backdrop-blur-md border border-gold/40 p-3 sm:p-4 pr-5 sm:pr-6 max-w-full">
            <div className="relative grid place-items-center size-16 sm:size-20 shrink-0 rounded-full bg-gradient-gold text-navy-deep font-black text-center leading-none animate-floaty shadow-[0_10px_40px_-5px_rgba(255,199,44,0.6)]">
              <div>
                <div className="text-xl sm:text-2xl">50%</div>
                <div className="text-[9px] sm:text-[10px] tracking-widest">OFF</div>
              </div>
            </div>
            <div className="min-w-0">
              <div className="text-[10px] sm:text-xs uppercase tracking-widest text-gold font-bold">Special Offer</div>
              <div className="text-white font-bold text-base sm:text-xl">50% Admission Discount</div>
              <div className="text-white/70 text-xs sm:text-sm">Apply within 7 days to lock in</div>
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4">
            <a
              href={CALL_LINK}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-urgent text-white px-5 sm:px-7 py-4 text-sm sm:text-lg font-extrabold glow-red hover:scale-[1.03] transition"
            >
              <Phone className="size-5 shrink-0" />
              <span className="truncate">Call {PHONE_DISPLAY}</span>
            </a>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-gold text-navy-deep px-5 sm:px-7 py-4 text-sm sm:text-lg font-extrabold glow-gold hover:scale-[1.03] transition"
            >
              <MessageCircle className="size-5" />
              WhatsApp Inquiry
              <ChevronRight className="size-5 group-hover:translate-x-1 transition" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4 max-w-md">
            {[
              { n: "15+", l: "Years" },
              { n: "1,200+", l: "Students" },
              { n: "98%", l: "Pass Rate" },
            ].map((s) => (
              <div key={s.l} className="text-center">
                <div className="text-2xl sm:text-3xl font-black text-gold">{s.n}</div>
                <div className="text-[10px] sm:text-xs text-white/70 uppercase tracking-wider">{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Image column — blue framed photo card */}
        <div className="relative hidden lg:block">
          <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-gold/40 via-blue-500/30 to-gold/10 blur-2xl" />
          <div className="relative rounded-[1.75rem] overflow-hidden border-4 border-gold/60 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]">
            <img
              src={heroImg}
              alt="Happy students at The Elevators Schooling System"
              width={800}
              height={900}
              className="w-full h-[520px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/40 via-transparent to-transparent" />
            {/* Floating badge */}
            <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-navy-deep/90 backdrop-blur text-gold px-3 py-1.5 text-xs font-extrabold uppercase tracking-wider border border-gold/40">
              <Sparkles className="size-3.5" /> Campus Life
            </div>
          </div>
          {/* Decorative sticker */}
          <div className="absolute -bottom-6 -left-6 rounded-2xl bg-gradient-gold text-navy-deep px-5 py-4 shadow-2xl animate-floaty">
            <div className="text-3xl font-black leading-none">A+</div>
            <div className="text-[10px] font-bold uppercase tracking-wider">Top Results</div>
          </div>
        </div>
      </div>
    </section>
  );

}

function OfferBand() {
  return (
    <section className="bg-gradient-gold text-navy-deep py-6 border-y-4 border-navy-deep/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-[minmax(0,1fr)_auto] sm:flex sm:flex-row sm:justify-between items-center gap-4">
        <div className="flex min-w-0 items-center gap-4">
          <div className="size-14 shrink-0 rounded-xl bg-navy text-gold grid place-items-center font-black text-xl shadow-lg">
            50%
          </div>
          <div className="min-w-0">
            <div className="font-black text-lg sm:text-2xl truncate">Admission Discount — Today Only</div>
            <div className="text-xs sm:text-sm font-semibold opacity-80 hidden sm:block">
              Reserve your child's seat before it's gone. No registration fee.
            </div>
          </div>
        </div>
        <Link
          to="/admissions"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-navy text-gold px-4 sm:px-6 py-3 font-extrabold hover:bg-navy-deep transition shadow-elevate text-sm sm:text-base"
        >
          Claim <ChevronRight className="size-5" />
        </Link>
      </div>
    </section>
  );
}

function FeaturesGrid() {
  const features = [
    { icon: Users, title: "Experienced Teachers", desc: "Trained, caring faculty who know every student by name." },
    { icon: ShieldCheck, title: "Safe Environment", desc: "CCTV-monitored campus with secure entry and trained staff." },
    { icon: GraduationCap, title: "Cambridge Curriculum", desc: "Globally benchmarked syllabus from Primary to O-Level." },
    { icon: Sparkles, title: "Modern Teaching", desc: "Smartboards, hands-on labs and project-based learning." },
    { icon: Trophy, title: "Activity-Based Learning", desc: "Sports, arts, robotics and clubs for all-round growth." },
    { icon: BookOpen, title: "Reading Culture", desc: "Stocked library and daily reading time across all grades." },
  ];
  return (
    <section className="relative py-20 sm:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--navy-deep),_var(--navy))]" />
      <SectionHeading kicker="Why The Elevators" title="An Environment Built to Inspire" subtitle="Every detail of our school is designed around your child's growth." />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {features.map((f) => (
          <div key={f.title} className="group relative rounded-2xl border border-white/10 bg-white/5 p-6 hover:border-gold/60 hover:bg-white/10 transition">
            <div className="size-12 rounded-xl bg-navy border border-gold/30 grid place-items-center text-gold group-hover:shadow-[0_0_40px_-5px_var(--gold)] transition">
              <f.icon className="size-6" strokeWidth={2.4} />
            </div>
            <h3 className="mt-4 text-lg font-extrabold text-white">{f.title}</h3>
            <p className="mt-1.5 text-sm text-white/70 leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function ProgramsTeaser() {
  const programs = [
    { icon: Sparkles, title: "Montessori", tag: "Ages 3–6" },
    { icon: BookOpen, title: "Primary", tag: "Class 1–5" },
    { icon: GraduationCap, title: "Cambridge", tag: "Class 6–8" },
    { icon: Award, title: "O-Level", tag: "Grade IX" },
  ];
  return (
    <section className="relative py-20 sm:py-24 bg-navy-deep">
      <SectionHeading kicker="Our Programs" title="From First Steps to Top Grades" subtitle="A complete academic pathway, designed to elevate every learner." />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {programs.map((p) => (
          <Link
            to="/programs"
            key={p.title}
            className="group relative rounded-2xl bg-card border border-white/10 p-5 sm:p-6 hover:border-gold/60 transition"
          >
            <div className="size-12 sm:size-14 rounded-xl bg-gold text-navy-deep grid place-items-center mb-4 group-hover:scale-110 transition">
              <p.icon className="size-6 sm:size-7" strokeWidth={2.5} />
            </div>
            <div className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-gold/90">{p.tag}</div>
            <h3 className="mt-1 text-lg sm:text-xl font-extrabold text-white">{p.title}</h3>
            <div className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-gold">
              Learn more <ChevronRight className="size-3.5" />
            </div>
          </Link>
        ))}
      </div>
      <div className="mt-10 text-center">
        <Link to="/programs" className="inline-flex items-center gap-2 rounded-full border-2 border-gold text-gold px-6 py-3 font-bold hover:bg-gold hover:text-navy-deep transition">
          View All Programs <ChevronRight className="size-4" />
        </Link>
      </div>
    </section>
  );
}

function TestimonialsBlock() {
  const reviews = [
    { name: "Ayesha Khan", role: "Parent of Grade 5", text: "My daughter has bloomed at The Elevators. Teachers truly care, and her confidence has grown tremendously." },
    { name: "Hassan Raza", role: "Parent of Montessori", text: "The Montessori environment is warm and engaging. My son begs to go to school every morning." },
    { name: "Sana Iqbal", role: "Parent of Grade 8", text: "Excellent Cambridge program. The teachers are accessible and the discipline is exactly what we wanted." },
    { name: "Bilal Ahmed", role: "Parent of Grade 3", text: "Safe, modern campus and friendly staff. The 50% admission discount was a beautiful surprise too!" },
  ];
  return (
    <section className="relative py-20 sm:py-28">
      <SectionHeading kicker="Parent Testimonials" title="Loved by Families Across Karachi" subtitle="Real stories from parents who chose The Elevators." />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
        {reviews.map((r) => (
          <div key={r.name} className="rounded-2xl bg-card border border-white/10 p-6 hover:border-gold/50 transition">
            <div className="flex gap-1 text-gold">
              {[...Array(5)].map((_, i) => <Star key={i} className="size-4 fill-gold" />)}
            </div>
            <p className="mt-4 text-white/85 text-sm leading-relaxed">"{r.text}"</p>
            <div className="mt-5 flex items-center gap-3 pt-4 border-t border-white/10">
              <div className="size-10 shrink-0 rounded-full bg-gradient-gold grid place-items-center text-navy-deep font-black">{r.name[0]}</div>
              <div className="min-w-0">
                <div className="text-white font-bold text-sm truncate">{r.name}</div>
                <div className="text-white/60 text-xs truncate">{r.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function FinalHomeCTA() {
  return (
    <section className="relative py-20 sm:py-24 bg-gradient-navy">
      <div className="mx-auto max-w-4xl text-center px-4 sm:px-6 lg:px-8">
        <h2 className="font-display font-black text-white text-4xl sm:text-5xl">
          Ready to <span className="text-gold">Apply?</span>
        </h2>
        <p className="mt-3 text-white/80 text-lg">Speak directly with our admissions team — and lock in 50% OFF.</p>
        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
          <Link to="/admissions" className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-gold text-navy-deep px-7 py-4 font-extrabold glow-gold">
            Apply for Admission <ChevronRight className="size-5" />
          </Link>
          <a href={CALL_LINK} className="inline-flex items-center justify-center gap-2 rounded-full bg-urgent text-white px-7 py-4 font-extrabold glow-red">
            <Phone className="size-5" /> Call Now
          </a>
        </div>
        <div className="mt-12">
          <OfferStrip variant="red" />
        </div>
      </div>
    </section>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Phone,
  MessageCircle,
  GraduationCap,
  Sparkles,
  ShieldCheck,
  BookOpen,
  Trophy,
  Users,
  Clock,
  Star,
  MapPin,
  Mail,
  ChevronRight,
  Flame,
  Award,
  Heart,
  X,
} from "lucide-react";
import logoAsset from "@/assets/elevators-logo.png.asset.json";
import heroImg from "@/assets/hero-students.jpg";
import galMontessori from "@/assets/gallery-montessori.jpg";
import galScience from "@/assets/gallery-science.jpg";
import galSports from "@/assets/gallery-sports.jpg";
import galEvents from "@/assets/gallery-events.jpg";
import galTeacher from "@/assets/gallery-teacher.jpg";
import galLibrary from "@/assets/gallery-library.jpg";

const PHONE = "+923001234567";
const PHONE_DISPLAY = "+92 300 1234567";
const WHATSAPP = "923001234567";
const WA_LINK = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
  "Assalam o Alaikum! I want to inquire about admission at The Elevators Schooling System."
)}`;
const CALL_LINK = `tel:${PHONE}`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Elevators Schooling System | Admissions Open – 50% Off" },
      {
        name: "description",
        content:
          "Admission open at The Elevators Schooling System — Montessori to Grade IX. Cambridge curriculum, experienced teachers, 50% admission discount. Limited seats — apply now.",
      },
      { property: "og:title", content: "Admissions Open – The Elevators Schooling System" },
      {
        property: "og:description",
        content:
          "Montessori to Grade IX. Cambridge curriculum. 50% admission discount – limited seats. Call or WhatsApp now.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: heroImg },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: heroImg },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <UrgencyRibbon />
      <NavBar />
      <Hero />
      <OfferBand />
      <Programs />
      <About />
      <Features />
      <Testimonials />
      <Gallery />
      <FinalCTA />
      <Footer />
      <StickyMobileBar />
      <FloatingWhatsApp />
      <PopupForm />
    </div>
  );
}

/* ─────────── Top Ribbon ─────────── */
function UrgencyRibbon() {
  const items = [
    "🔥 ADMISSIONS OPEN — Montessori to Grade IX",
    "🎓 50% ADMISSION DISCOUNT — Limited Time",
    "📞 Call Now to Reserve Your Seat",
    "⚡ ONLY A FEW SEATS LEFT",
    "🏆 Cambridge Curriculum • Experienced Faculty",
  ];
  const loop = [...items, ...items];
  return (
    <div className="relative z-50 bg-urgent text-white border-b border-white/10 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap py-2 text-sm font-semibold">
        {loop.map((t, i) => (
          <span key={i} className="mx-8 flex items-center gap-2">
            <Flame className="size-4 shrink-0" />
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ─────────── Nav ─────────── */
function NavBar() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-navy-deep/85 border-b border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3">
          <img src={logoAsset.url} alt="The Elevators Schooling System logo" className="size-11 rounded-lg" />
          <div className="leading-tight">
            <div className="font-display font-extrabold text-white text-sm sm:text-base tracking-tight">
              THE ELEVATORS
            </div>
            <div className="text-[10px] sm:text-xs text-gold font-semibold tracking-widest">
              SCHOOLING SYSTEM
            </div>
          </div>
        </a>
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-white/85">
          <a href="#programs" className="hover:text-gold transition">Programs</a>
          <a href="#about" className="hover:text-gold transition">About</a>
          <a href="#features" className="hover:text-gold transition">Why Us</a>
          <a href="#gallery" className="hover:text-gold transition">Gallery</a>
          <a href="#contact" className="hover:text-gold transition">Contact</a>
        </nav>
        <a
          href={CALL_LINK}
          className="hidden sm:inline-flex items-center gap-2 rounded-full bg-urgent text-white px-4 py-2 text-sm font-bold glow-red hover:scale-105 transition"
        >
          <Phone className="size-4" /> Call Now
        </a>
      </div>
    </header>
  );
}

/* ─────────── Hero ─────────── */
function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      <img
        src={heroImg}
        alt="Happy students at The Elevators Schooling System"
        width={1600}
        height={1024}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-[var(--gradient-overlay)]" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/95 via-navy/70 to-transparent" />

      {/* Decorative glow blobs */}
      <div className="absolute -top-32 -right-32 size-96 rounded-full bg-gold/30 blur-3xl" />
      <div className="absolute bottom-0 -left-32 size-96 rounded-full bg-urgent/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-24 sm:pt-24 sm:pb-32 lg:pt-32 lg:pb-40">
        <div className="max-w-3xl">
          {/* Sticker badges */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-urgent text-white px-3 py-1.5 text-xs font-bold uppercase tracking-wider glow-red">
              <Clock className="size-3.5" /> Limited Seats Available
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-gold text-navy-deep px-3 py-1.5 text-xs font-extrabold uppercase tracking-wider">
              <Sparkles className="size-3.5" /> Admissions 2026
            </span>
          </div>

          <h1 className="font-display font-black text-white text-5xl sm:text-7xl lg:text-8xl leading-[0.95] tracking-tight">
            ADMISSION
            <br />
            <span className="text-gold drop-shadow-[0_4px_30px_rgba(255,199,44,0.4)]">
              OPEN
            </span>
          </h1>
          <p className="mt-5 text-xl sm:text-2xl text-white/90 font-semibold">
            Montessori to <span className="text-gold">Grade IX</span> · Cambridge Curriculum
          </p>

          {/* 50% OFF sticker */}
          <div className="mt-8 inline-flex items-center gap-4 rounded-2xl bg-white/10 backdrop-blur-md border border-gold/40 p-4 pr-6">
            <div className="relative grid place-items-center size-20 rounded-full bg-gradient-gold text-navy-deep font-black text-center leading-none animate-floaty shadow-[0_10px_40px_-5px_rgba(255,199,44,0.6)]">
              <div>
                <div className="text-2xl">50%</div>
                <div className="text-[10px] tracking-widest">OFF</div>
              </div>
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-gold font-bold">Special Offer</div>
              <div className="text-white font-bold text-lg sm:text-xl">50% Admission Discount</div>
              <div className="text-white/70 text-sm">Apply within 7 days to lock in</div>
            </div>
          </div>

          {/* CTAs */}
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <a
              href={CALL_LINK}
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-urgent text-white px-7 py-4 text-base sm:text-lg font-extrabold glow-red hover:scale-[1.03] transition"
            >
              <Phone className="size-5" />
              Call Now: {PHONE_DISPLAY}
              <ChevronRight className="size-5 group-hover:translate-x-1 transition" />
            </a>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-gradient-gold text-navy-deep px-7 py-4 text-base sm:text-lg font-extrabold glow-gold hover:scale-[1.03] transition"
            >
              <MessageCircle className="size-5" />
              WhatsApp Inquiry
              <ChevronRight className="size-5 group-hover:translate-x-1 transition" />
            </a>
          </div>

          {/* Trust strip */}
          <div className="mt-10 grid grid-cols-3 gap-4 max-w-md">
            {[
              { n: "15+", l: "Years" },
              { n: "1,200+", l: "Students" },
              { n: "98%", l: "Pass Rate" },
            ].map((s) => (
              <div key={s.l} className="text-center">
                <div className="text-2xl sm:text-3xl font-black text-gold">{s.n}</div>
                <div className="text-xs text-white/70 uppercase tracking-wider">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────── Offer Band ─────────── */
function OfferBand() {
  return (
    <section className="bg-gradient-gold text-navy-deep py-6 border-y-4 border-navy-deep/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="size-14 rounded-xl bg-navy text-gold grid place-items-center font-black text-xl shadow-lg">
            50%
          </div>
          <div>
            <div className="font-black text-xl sm:text-2xl">Admission Discount — Today Only</div>
            <div className="text-sm font-semibold opacity-80">
              Reserve your child's seat before it's gone. No registration fee.
            </div>
          </div>
        </div>
        <a
          href={WA_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-navy text-gold px-6 py-3 font-extrabold hover:bg-navy-deep transition shadow-elevate"
        >
          Claim 50% OFF <ChevronRight className="size-5" />
        </a>
      </div>
    </section>
  );
}

/* ─────────── Programs ─────────── */
function Programs() {
  const programs = [
    {
      icon: Sparkles,
      title: "Montessori",
      tag: "Ages 3–6",
      benefit: "Discovery-based learning that builds curiosity and confidence.",
      color: "from-gold/20 to-gold/0",
    },
    {
      icon: BookOpen,
      title: "Primary Education",
      tag: "Class 1–5",
      benefit: "Strong foundations in literacy, numeracy and creative thinking.",
      color: "from-urgent/20 to-urgent/0",
    },
    {
      icon: GraduationCap,
      title: "Cambridge System",
      tag: "Class 6–8",
      benefit: "Globally recognized curriculum that opens international doors.",
      color: "from-blue-400/20 to-blue-400/0",
    },
    {
      icon: Award,
      title: "O-Level Preparation",
      tag: "Grade IX Focus",
      benefit: "Intensive coaching for top O-Level results and university entry.",
      color: "from-emerald-400/20 to-emerald-400/0",
    },
  ];
  return (
    <section id="programs" className="relative py-20 sm:py-28">
      <SectionHeader
        kicker="Our Programs"
        title="From First Steps to Top Grades"
        subtitle="A complete academic pathway, designed to elevate every learner."
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {programs.map((p) => (
          <div
            key={p.title}
            className={`group relative rounded-2xl bg-card border border-white/10 p-6 overflow-hidden hover:border-gold/60 transition`}
          >
            <div
              className={`absolute inset-0 bg-gradient-to-br ${p.color} opacity-0 group-hover:opacity-100 transition`}
            />
            <div className="relative">
              <div className="size-14 rounded-xl bg-gold text-navy-deep grid place-items-center mb-4 group-hover:scale-110 transition shadow-[0_10px_30px_-10px_rgba(255,199,44,0.7)]">
                <p.icon className="size-7" strokeWidth={2.5} />
              </div>
              <div className="text-xs font-bold uppercase tracking-widest text-gold/90">
                {p.tag}
              </div>
              <h3 className="mt-1 text-xl font-extrabold text-white">{p.title}</h3>
              <p className="mt-2 text-sm text-white/70 leading-relaxed">{p.benefit}</p>
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-gold hover:text-gold-glow"
              >
                Apply Now <ChevronRight className="size-4" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─────────── About ─────────── */
function About() {
  return (
    <section id="about" className="relative py-20 sm:py-28 bg-navy-deep">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        <div className="relative">
          <img
            src={galTeacher}
            alt="Teacher with students at The Elevators"
            loading="lazy"
            width={800}
            height={800}
            className="rounded-3xl shadow-elevate w-full h-auto object-cover"
          />
          <div className="absolute -bottom-6 -right-6 hidden sm:flex items-center gap-3 rounded-2xl bg-gold text-navy-deep px-5 py-4 shadow-2xl">
            <Heart className="size-7 fill-navy-deep" />
            <div>
              <div className="text-2xl font-black leading-none">15+</div>
              <div className="text-xs font-bold uppercase tracking-wider">Years of Excellence</div>
            </div>
          </div>
        </div>
        <div>
          <div className="text-xs font-bold uppercase tracking-[0.3em] text-gold">About Our School</div>
          <h2 className="mt-3 font-display font-black text-white text-4xl sm:text-5xl leading-tight">
            Where Young Minds <span className="text-gold">Rise Higher</span>.
          </h2>
          <p className="mt-5 text-white/80 text-lg leading-relaxed">
            At The Elevators Schooling System, we don't just teach — we elevate. Our mission
            is to nurture confident, curious and compassionate learners through a balance of
            modern pedagogy, strong values and individual attention.
          </p>
          <p className="mt-4 text-white/70 leading-relaxed">
            With a Cambridge-aligned curriculum, experienced teachers, and a safe campus
            designed for discovery, we prepare children for academic excellence and the
            character to lead.
          </p>

          <div className="mt-8 grid grid-cols-3 gap-4">
            {[
              { i: ShieldCheck, t: "Discipline" },
              { i: GraduationCap, t: "Excellence" },
              { i: Heart, t: "Values" },
            ].map((x) => (
              <div key={x.t} className="rounded-xl bg-white/5 border border-white/10 p-4 text-center">
                <x.i className="size-7 mx-auto text-gold" />
                <div className="mt-2 text-sm font-bold text-white">{x.t}</div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={CALL_LINK} className="inline-flex items-center gap-2 rounded-full bg-urgent text-white px-6 py-3 font-bold glow-red">
              <Phone className="size-4" /> Talk to Admissions
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full border-2 border-gold text-gold px-6 py-3 font-bold hover:bg-gold hover:text-navy-deep transition">
              Visit Campus
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────── Features ─────────── */
function Features() {
  const features = [
    { icon: Users, title: "Experienced Teachers", desc: "Trained, caring faculty who know every student by name." },
    { icon: ShieldCheck, title: "Safe Environment", desc: "CCTV-monitored campus with secure entry and trained staff." },
    { icon: GraduationCap, title: "Cambridge Curriculum", desc: "Globally benchmarked syllabus from Primary to O-Level." },
    { icon: Sparkles, title: "Modern Teaching", desc: "Smartboards, hands-on labs and project-based learning." },
    { icon: Trophy, title: "Activity-Based Learning", desc: "Sports, arts, robotics and clubs for all-round growth." },
    { icon: BookOpen, title: "Reading Culture", desc: "Stocked library and daily reading time across all grades." },
  ];
  return (
    <section id="features" className="relative py-20 sm:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--navy-deep),_var(--navy))]" />
      <SectionHeader
        kicker="Why The Elevators"
        title="An Environment Built to Inspire"
        subtitle="Every detail of our school is designed around your child's growth."
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {features.map((f) => (
          <div
            key={f.title}
            className="group relative rounded-2xl border border-white/10 bg-white/5 p-6 hover:border-gold/60 hover:bg-white/10 transition"
          >
            <div className="size-12 rounded-xl bg-navy border border-gold/30 grid place-items-center text-gold group-hover:shadow-[0_0_40px_-5px_var(--gold)] transition">
              <f.icon className="size-6" strokeWidth={2.4} />
            </div>
            <h3 className="mt-4 text-lg font-extrabold text-white">{f.title}</h3>
            <p className="mt-1.5 text-sm text-white/70 leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>

      {/* Second 50% callout */}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-16">
        <div className="rounded-3xl bg-gradient-gold p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 text-navy-deep shadow-elevate">
          <div className="flex items-center gap-5">
            <Flame className="size-12" />
            <div>
              <div className="text-2xl sm:text-3xl font-black">50% OFF — LIMITED TIME</div>
              <div className="font-semibold opacity-80">Don't miss the admission window. Seats fill fast.</div>
            </div>
          </div>
          <a
            href={CALL_LINK}
            className="inline-flex items-center gap-2 rounded-full bg-navy text-gold px-7 py-4 font-extrabold hover:bg-navy-deep transition"
          >
            <Phone className="size-5" /> Reserve Seat
          </a>
        </div>
      </div>
    </section>
  );
}

/* ─────────── Testimonials ─────────── */
function Testimonials() {
  const reviews = [
    {
      name: "Ayesha Khan",
      role: "Parent of Grade 5 Student",
      text: "My daughter has bloomed at The Elevators. Teachers truly care, and her confidence has grown tremendously this year.",
    },
    {
      name: "Hassan Raza",
      role: "Parent of Montessori Child",
      text: "The Montessori environment is warm and engaging. My son begs to go to school every morning — that says everything.",
    },
    {
      name: "Sana Iqbal",
      role: "Parent of Grade 8 Student",
      text: "Excellent Cambridge program. The teachers are accessible and the discipline is exactly what we wanted.",
    },
    {
      name: "Bilal Ahmed",
      role: "Parent of Grade 3 Student",
      text: "Safe, modern campus and friendly staff. The 50% admission discount was a beautiful surprise too!",
    },
  ];
  return (
    <section className="relative py-20 sm:py-28 bg-navy-deep">
      <SectionHeader
        kicker="Parent Testimonials"
        title="Loved by Families Across Karachi"
        subtitle="Real stories from parents who chose The Elevators."
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
        {reviews.map((r) => (
          <div key={r.name} className="rounded-2xl bg-card border border-white/10 p-6 hover:border-gold/50 transition">
            <div className="flex gap-1 text-gold">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="size-4 fill-gold" />
              ))}
            </div>
            <p className="mt-4 text-white/85 text-sm leading-relaxed">"{r.text}"</p>
            <div className="mt-5 flex items-center gap-3 pt-4 border-t border-white/10">
              <div className="size-10 rounded-full bg-gradient-gold grid place-items-center text-navy-deep font-black">
                {r.name[0]}
              </div>
              <div>
                <div className="text-white font-bold text-sm">{r.name}</div>
                <div className="text-white/60 text-xs">{r.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─────────── Gallery ─────────── */
function Gallery() {
  const imgs = [
    { src: galMontessori, alt: "Montessori children with blocks", span: "sm:col-span-2 sm:row-span-2" },
    { src: galScience, alt: "Students in science lab", span: "" },
    { src: galSports, alt: "Children playing sports", span: "" },
    { src: galEvents, alt: "Annual day stage performance", span: "sm:col-span-2" },
    { src: galLibrary, alt: "Student reading in library", span: "" },
    { src: galTeacher, alt: "Teacher with students", span: "" },
  ];
  return (
    <section id="gallery" className="relative py-20 sm:py-28">
      <SectionHeader
        kicker="Campus Life"
        title="Moments from The Elevators"
        subtitle="A look inside our classrooms, events and everyday joy."
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-12 grid grid-cols-1 sm:grid-cols-4 auto-rows-[180px] gap-3">
        {imgs.map((g) => (
          <div
            key={g.src}
            className={`relative overflow-hidden rounded-2xl group ${g.span}`}
          >
            <img
              src={g.src}
              alt={g.alt}
              loading="lazy"
              className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-navy/0 to-transparent opacity-80" />
            <div className="absolute bottom-3 left-3 text-white text-xs font-semibold">{g.alt}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─────────── Final CTA / Contact ─────────── */
function FinalCTA() {
  return (
    <section id="contact" className="relative py-20 sm:py-28 bg-gradient-navy">
      <div className="absolute inset-0 opacity-30 [background-image:radial-gradient(circle_at_1px_1px,_var(--gold)_1px,_transparent_0)] [background-size:32px_32px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12">
        <div>
          <div className="text-xs font-bold uppercase tracking-[0.3em] text-gold">Contact / Admissions</div>
          <h2 className="mt-3 font-display font-black text-white text-4xl sm:text-5xl leading-tight">
            Ready to <span className="text-gold">Apply?</span>
            <br />Call us in 10 seconds.
          </h2>
          <p className="mt-4 text-white/80 text-lg">
            Speak directly with our admissions team. Get your seat, get your 50% discount.
          </p>

          <a
            href={CALL_LINK}
            className="mt-8 group flex items-center gap-4 rounded-2xl bg-urgent text-white p-5 glow-red hover:scale-[1.02] transition"
          >
            <div className="size-14 rounded-xl bg-white/15 grid place-items-center">
              <Phone className="size-7" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest opacity-80">Call Now</div>
              <div className="text-2xl sm:text-3xl font-black">{PHONE_DISPLAY}</div>
            </div>
            <ChevronRight className="ml-auto size-7 group-hover:translate-x-1 transition" />
          </a>

          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 group flex items-center gap-4 rounded-2xl bg-gradient-gold text-navy-deep p-5 hover:scale-[1.02] transition"
          >
            <div className="size-14 rounded-xl bg-navy text-gold grid place-items-center">
              <MessageCircle className="size-7" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest opacity-80">WhatsApp</div>
              <div className="text-2xl font-black">Chat with Admissions</div>
            </div>
            <ChevronRight className="ml-auto size-7 group-hover:translate-x-1 transition" />
          </a>

          <div className="mt-6 grid sm:grid-cols-2 gap-3 text-sm">
            <div className="flex items-start gap-3 rounded-xl bg-white/5 border border-white/10 p-4">
              <MapPin className="size-5 text-gold shrink-0 mt-0.5" />
              <div className="text-white/85">Main Campus, Karachi, Pakistan</div>
            </div>
            <div className="flex items-start gap-3 rounded-xl bg-white/5 border border-white/10 p-4">
              <Mail className="size-5 text-gold shrink-0 mt-0.5" />
              <div className="text-white/85">admissions@elevators.edu.pk</div>
            </div>
          </div>
        </div>

        {/* Admission form */}
        <AdmissionForm />
      </div>

      {/* Third 50% callout */}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-16">
        <div className="rounded-3xl bg-urgent text-white p-6 text-center font-extrabold text-xl sm:text-2xl flex flex-wrap items-center justify-center gap-3 glow-red">
          <Flame className="size-6" /> 50% ADMISSION DISCOUNT — ENDS SOON
          <a href={CALL_LINK} className="ml-2 underline decoration-gold underline-offset-4 hover:text-gold">
            Call now →
          </a>
        </div>
      </div>
    </section>
  );
}

function AdmissionForm() {
  const [submitted, setSubmitted] = useState(false);
  const [data, setData] = useState({ name: "", phone: "", grade: "Montessori" });
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const msg = `Assalam o Alaikum! Admission inquiry%0AName: ${encodeURIComponent(
          data.name
        )}%0APhone: ${encodeURIComponent(data.phone)}%0AGrade: ${encodeURIComponent(data.grade)}`;
        window.open(`https://wa.me/${WHATSAPP}?text=${msg}`, "_blank");
        setSubmitted(true);
      }}
      className="rounded-3xl bg-card border border-gold/30 p-6 sm:p-8 shadow-elevate"
    >
      <div className="flex items-center gap-2 mb-5">
        <span className="rounded-full bg-gold text-navy-deep text-xs font-black px-3 py-1 uppercase tracking-wider">Quick Form</span>
        <span className="text-white/70 text-sm">Reply within 1 hour</span>
      </div>
      <h3 className="text-2xl font-black text-white">Apply for Admission</h3>
      <p className="text-white/70 text-sm mt-1">Get a callback from our admissions team.</p>

      <div className="mt-6 space-y-4">
        <Field label="Parent / Student Name">
          <input
            required
            value={data.name}
            onChange={(e) => setData({ ...data, name: e.target.value })}
            className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-gold"
            placeholder="Your full name"
          />
        </Field>
        <Field label="Phone / WhatsApp">
          <input
            required
            type="tel"
            value={data.phone}
            onChange={(e) => setData({ ...data, phone: e.target.value })}
            className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-gold"
            placeholder="03XX XXXXXXX"
          />
        </Field>
        <Field label="Grade Interested In">
          <select
            value={data.grade}
            onChange={(e) => setData({ ...data, grade: e.target.value })}
            className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-3 text-white focus:outline-none focus:border-gold"
          >
            <option className="bg-navy-deep">Montessori</option>
            <option className="bg-navy-deep">Primary (1–5)</option>
            <option className="bg-navy-deep">Cambridge (6–8)</option>
            <option className="bg-navy-deep">Grade IX / O-Level</option>
          </select>
        </Field>
      </div>

      <button
        type="submit"
        className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-gold text-navy-deep px-6 py-4 text-base font-extrabold glow-gold hover:scale-[1.02] transition"
      >
        Submit & Claim 50% OFF <ChevronRight className="size-5" />
      </button>
      {submitted && (
        <div className="mt-3 text-center text-sm text-gold font-bold">
          ✓ Opening WhatsApp — we'll reply shortly!
        </div>
      )}
      <p className="mt-3 text-[11px] text-white/50 text-center">
        By submitting, you agree to be contacted about admissions.
      </p>
    </form>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-xs font-bold text-white/80 uppercase tracking-wider">{label}</span>
      <div className="mt-1.5">{children}</div>
    </label>
  );
}

/* ─────────── Footer ─────────── */
function Footer() {
  return (
    <footer className="bg-navy-deep border-t border-white/10 py-12 pb-28 md:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-3">
            <img src={logoAsset.url} alt="" className="size-12 rounded-lg" />
            <div>
              <div className="font-display font-extrabold text-white">THE ELEVATORS</div>
              <div className="text-xs text-gold font-semibold tracking-widest">SCHOOLING SYSTEM</div>
            </div>
          </div>
          <p className="mt-4 text-sm text-white/65 leading-relaxed">
            Elevating young minds through Cambridge education, modern teaching and strong values.
          </p>
        </div>
        <div>
          <div className="text-sm font-bold text-gold uppercase tracking-widest">Quick Links</div>
          <ul className="mt-4 space-y-2 text-sm text-white/75">
            <li><a href="#programs" className="hover:text-gold">Programs</a></li>
            <li><a href="#about" className="hover:text-gold">About School</a></li>
            <li><a href="#features" className="hover:text-gold">Why Choose Us</a></li>
            <li><a href="#gallery" className="hover:text-gold">Gallery</a></li>
            <li><a href="#contact" className="hover:text-gold">Admissions</a></li>
          </ul>
        </div>
        <div>
          <div className="text-sm font-bold text-gold uppercase tracking-widest">Get in Touch</div>
          <ul className="mt-4 space-y-2 text-sm text-white/75">
            <li className="flex items-center gap-2"><Phone className="size-4 text-gold" /> {PHONE_DISPLAY}</li>
            <li className="flex items-center gap-2"><Mail className="size-4 text-gold" /> admissions@elevators.edu.pk</li>
            <li className="flex items-center gap-2"><MapPin className="size-4 text-gold" /> Karachi, Pakistan</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-10 pt-6 border-t border-white/10 text-xs text-white/50 flex flex-col sm:flex-row justify-between gap-2">
        <div>© {new Date().getFullYear()} The Elevators Schooling System. All rights reserved.</div>
        <div>Admissions Open · Montessori to Grade IX</div>
      </div>
    </footer>
  );
}

/* ─────────── Sticky Mobile Bar ─────────── */
function StickyMobileBar() {
  return (
    <div className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-navy-deep/95 backdrop-blur border-t border-white/10 grid grid-cols-3 text-center text-white text-xs font-bold">
      <a href={CALL_LINK} className="py-3 bg-urgent flex flex-col items-center gap-1">
        <Phone className="size-5" /> Call Now
      </a>
      <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="py-3 bg-gradient-gold text-navy-deep flex flex-col items-center gap-1">
        <MessageCircle className="size-5" /> WhatsApp
      </a>
      <a href="#contact" className="py-3 bg-navy flex flex-col items-center gap-1 border-l border-white/10">
        <GraduationCap className="size-5" /> Admissions
      </a>
    </div>
  );
}

/* ─────────── Floating WhatsApp ─────────── */
function FloatingWhatsApp() {
  return (
    <a
      href={WA_LINK}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp"
      className="hidden md:flex fixed bottom-6 right-6 z-40 items-center gap-2 rounded-full bg-gradient-gold text-navy-deep px-5 py-4 font-extrabold glow-gold hover:scale-105 transition"
    >
      <MessageCircle className="size-5" /> WhatsApp Us
    </a>
  );
}

/* ─────────── Popup form ─────────── */
function PopupForm() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (sessionStorage.getItem("elev_popup")) return;
    const t = setTimeout(() => setOpen(true), 10000);
    return () => clearTimeout(t);
  }, []);
  if (!open) return null;
  const close = () => {
    sessionStorage.setItem("elev_popup", "1");
    setOpen(false);
  };
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-navy-deep/80 backdrop-blur-sm p-4 animate-in fade-in">
      <div className="relative w-full max-w-md rounded-3xl bg-card border border-gold/40 p-7 shadow-2xl">
        <button
          onClick={close}
          aria-label="Close"
          className="absolute top-3 right-3 size-8 rounded-full bg-white/10 grid place-items-center text-white hover:bg-white/20"
        >
          <X className="size-4" />
        </button>
        <div className="size-16 rounded-2xl bg-gradient-gold text-navy-deep grid place-items-center font-black text-xl mx-auto">
          50%
        </div>
        <h3 className="mt-4 text-center text-2xl font-black text-white">
          Don't Miss 50% OFF!
        </h3>
        <p className="mt-2 text-center text-white/75 text-sm">
          Admissions close soon. Reserve your seat in one click.
        </p>
        <div className="mt-5 space-y-2.5">
          <a
            href={CALL_LINK}
            onClick={close}
            className="flex items-center justify-center gap-2 w-full rounded-full bg-urgent text-white py-3 font-extrabold glow-red"
          >
            <Phone className="size-4" /> Call Admissions
          </a>
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            onClick={close}
            className="flex items-center justify-center gap-2 w-full rounded-full bg-gradient-gold text-navy-deep py-3 font-extrabold"
          >
            <MessageCircle className="size-4" /> WhatsApp Now
          </a>
        </div>
      </div>
    </div>
  );
}

/* ─────────── Helpers ─────────── */
function SectionHeader({ kicker, title, subtitle }: { kicker: string; title: string; subtitle: string }) {
  return (
    <div className="mx-auto max-w-3xl text-center px-4">
      <div className="text-xs font-bold uppercase tracking-[0.3em] text-gold">{kicker}</div>
      <h2 className="mt-3 font-display font-black text-white text-4xl sm:text-5xl leading-tight">{title}</h2>
      <p className="mt-3 text-white/70 text-lg">{subtitle}</p>
    </div>
  );
}

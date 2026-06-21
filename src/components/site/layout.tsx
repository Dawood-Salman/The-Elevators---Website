import { Link } from "@tanstack/react-router";
import { Phone, MessageCircle, GraduationCap, Mail, MapPin, Flame } from "lucide-react";
import { useEffect, useState } from "react";
import logoAsset from "@/assets/elevators-logo.png.asset.json";
import { CALL_LINK, WA_LINK, PHONE_DISPLAY, EMAIL, ADDRESS, SCHOOL_NAME } from "@/lib/site";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/programs", label: "Programs" },
  { to: "/about", label: "About" },
  { to: "/gallery", label: "Gallery" },
  { to: "/admissions", label: "Admissions" },
] as const;

export function UrgencyRibbon() {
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
          <span key={i} className="mx-6 flex items-center gap-2">
            <Flame className="size-4 shrink-0" />
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-navy-deep/90 border-b border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 grid grid-cols-[minmax(0,1fr)_auto] sm:flex sm:justify-between items-center gap-3">
        <Link to="/" className="flex min-w-0 items-center gap-2.5">
          <img src={logoAsset.url} alt={`${SCHOOL_NAME} logo`} className="size-10 shrink-0 rounded-lg" />
          <div className="leading-tight min-w-0">
            <div className="font-display font-extrabold text-white text-xs sm:text-sm tracking-tight truncate">
              THE ELEVATORS
            </div>
            <div className="text-[10px] text-gold font-semibold tracking-[0.2em] truncate">
              SCHOOLING SYSTEM
            </div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-white/85">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="hover:text-gold transition"
              activeProps={{ className: "text-gold" }}
              activeOptions={{ exact: true }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={CALL_LINK}
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-urgent text-white px-4 py-2 text-sm font-bold glow-red hover:scale-105 transition"
          >
            <Phone className="size-4" /> Call
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle navigation"
            className="md:hidden size-10 grid place-items-center rounded-lg bg-white/10 text-white"
          >
            <span className="sr-only">Menu</span>
            <div className="space-y-1.5">
              <span className="block h-0.5 w-5 bg-current" />
              <span className="block h-0.5 w-5 bg-current" />
              <span className="block h-0.5 w-5 bg-current" />
            </div>
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-white/10 bg-navy-deep">
          <nav className="px-4 py-3 grid gap-1 text-sm font-semibold text-white">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="px-3 py-2.5 rounded-lg hover:bg-white/10"
                activeProps={{ className: "text-gold bg-white/5" }}
                activeOptions={{ exact: true }}
              >
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-navy-deep border-t border-white/10 py-12 pb-28 md:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-3">
            <img src={logoAsset.url} alt="" className="size-12 rounded-lg" />
            <div className="min-w-0">
              <div className="font-display font-extrabold text-white truncate">THE ELEVATORS</div>
              <div className="text-xs text-gold font-semibold tracking-widest">SCHOOLING SYSTEM</div>
            </div>
          </div>
          <p className="mt-4 text-sm text-white/65 leading-relaxed">
            Elevating young minds through Cambridge education, modern teaching and strong values.
          </p>
        </div>
        <div>
          <div className="text-sm font-bold text-gold uppercase tracking-widest">Explore</div>
          <ul className="mt-4 space-y-2 text-sm text-white/75">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="hover:text-gold">{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="text-sm font-bold text-gold uppercase tracking-widest">Get in Touch</div>
          <ul className="mt-4 space-y-2 text-sm text-white/75">
            <li className="flex items-center gap-2"><Phone className="size-4 text-gold" /> {PHONE_DISPLAY}</li>
            <li className="flex items-center gap-2"><Mail className="size-4 text-gold" /> {EMAIL}</li>
            <li className="flex items-center gap-2"><MapPin className="size-4 text-gold" /> {ADDRESS}</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-10 pt-6 border-t border-white/10 text-xs text-white/50 flex flex-col sm:flex-row justify-between gap-2">
        <div>© {new Date().getFullYear()} {SCHOOL_NAME}. All rights reserved.</div>
        <div>Admissions Open · Montessori to Grade IX</div>
      </div>
    </footer>
  );
}

export function StickyMobileBar() {
  return (
    <div className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-navy-deep/95 backdrop-blur border-t border-white/10 grid grid-cols-3 text-center text-white text-xs font-bold">
      <a href={CALL_LINK} className="py-3 bg-urgent flex flex-col items-center gap-1">
        <Phone className="size-5" /> Call Now
      </a>
      <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="py-3 bg-gradient-gold text-navy-deep flex flex-col items-center gap-1">
        <MessageCircle className="size-5" /> WhatsApp
      </a>
      <Link to="/admissions" className="py-3 bg-navy flex flex-col items-center gap-1 border-l border-white/10">
        <GraduationCap className="size-5" /> Admissions
      </Link>
    </div>
  );
}

export function FloatingWhatsApp() {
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

export function PopupForm() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined") return;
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
    <div className="fixed inset-0 z-50 grid place-items-center bg-navy-deep/80 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-md rounded-3xl bg-card border border-gold/40 p-7 shadow-2xl">
        <button
          onClick={close}
          aria-label="Close"
          className="absolute top-3 right-3 size-8 rounded-full bg-white/10 grid place-items-center text-white hover:bg-white/20"
        >
          ✕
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
          <a href={CALL_LINK} onClick={close} className="flex items-center justify-center gap-2 w-full rounded-full bg-urgent text-white py-3 font-extrabold glow-red">
            <Phone className="size-4" /> Call Admissions
          </a>
          <a href={WA_LINK} target="_blank" rel="noopener noreferrer" onClick={close} className="flex items-center justify-center gap-2 w-full rounded-full bg-gradient-gold text-navy-deep py-3 font-extrabold">
            <MessageCircle className="size-4" /> WhatsApp Now
          </a>
        </div>
      </div>
    </div>
  );
}

export function SectionHeader({ kicker, title, subtitle }: { kicker: string; title: string; subtitle?: string }) {
  return (
    <div className="mx-auto max-w-3xl text-center px-4">
      <div className="text-xs font-bold uppercase tracking-[0.3em] text-gold">{kicker}</div>
      <h1 className="mt-3 font-display font-black text-white text-4xl sm:text-5xl lg:text-6xl leading-tight">{title}</h1>
      {subtitle && <p className="mt-3 text-white/70 text-lg">{subtitle}</p>}
    </div>
  );
}

export function SectionHeading({ kicker, title, subtitle }: { kicker: string; title: string; subtitle?: string }) {
  return (
    <div className="mx-auto max-w-3xl text-center px-4">
      <div className="text-xs font-bold uppercase tracking-[0.3em] text-gold">{kicker}</div>
      <h2 className="mt-3 font-display font-black text-white text-3xl sm:text-4xl lg:text-5xl leading-tight">{title}</h2>
      {subtitle && <p className="mt-3 text-white/70 text-lg">{subtitle}</p>}
    </div>
  );
}

export function OfferStrip({ variant = "gold" }: { variant?: "gold" | "red" }) {
  if (variant === "red") {
    return (
      <div className="rounded-3xl bg-urgent text-white p-6 text-center font-extrabold text-xl sm:text-2xl flex flex-wrap items-center justify-center gap-3 glow-red">
        <Flame className="size-6" /> 50% ADMISSION DISCOUNT — ENDS SOON
        <a href={CALL_LINK} className="ml-2 underline decoration-gold underline-offset-4 hover:text-gold">
          Call now →
        </a>
      </div>
    );
  }
  return (
    <div className="rounded-3xl bg-gradient-gold p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 text-navy-deep shadow-elevate">
      <div className="flex items-center gap-5">
        <Flame className="size-12 shrink-0" />
        <div className="min-w-0">
          <div className="text-2xl sm:text-3xl font-black">50% OFF — LIMITED TIME</div>
          <div className="font-semibold opacity-80">Don't miss the admission window. Seats fill fast.</div>
        </div>
      </div>
      <a
        href={CALL_LINK}
        className="inline-flex items-center gap-2 rounded-full bg-navy text-gold px-7 py-4 font-extrabold hover:bg-navy-deep transition shrink-0"
      >
        <Phone className="size-5" /> Reserve Seat
      </a>
    </div>
  );
}

export function PageHero({ kicker, title, subtitle }: { kicker: string; title: string; subtitle?: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-navy">
      <div className="absolute -top-32 -right-32 size-96 rounded-full bg-gold/20 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 size-96 rounded-full bg-urgent/15 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center">
        <SectionHeader kicker={kicker} title={title} subtitle={subtitle} />
      </div>
    </section>
  );
}

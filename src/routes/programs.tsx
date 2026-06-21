import { createFileRoute, Link } from "@tanstack/react-router";
import { Sparkles, BookOpen, GraduationCap, Award, ChevronRight, CheckCircle2 } from "lucide-react";
import { PageHero, OfferStrip } from "@/components/site/layout";
import { WA_LINK } from "@/lib/site";

export const Route = createFileRoute("/programs")({
  head: () => ({
    meta: [
      { title: "Academic Programs — Montessori to Grade IX | The Elevators" },
      { name: "description", content: "Explore Montessori, Primary, Cambridge, and O-Level programs at The Elevators Schooling System. A complete academic pathway with experienced teachers." },
      { property: "og:title", content: "Academic Programs — The Elevators Schooling System" },
      { property: "og:description", content: "Montessori, Primary, Cambridge and O-Level — a complete academic pathway." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/programs" },
    ],
    links: [{ rel: "canonical", href: "/programs" }],
  }),
  component: ProgramsPage,
});

const PROGRAMS = [
  {
    icon: Sparkles,
    title: "Montessori Program",
    tag: "Ages 3 – 6",
    desc: "A discovery-based environment where children develop independence, focus and a love of learning through hands-on materials.",
    points: ["Practical life skills", "Sensorial development", "Phonics & early math", "Social & emotional growth"],
  },
  {
    icon: BookOpen,
    title: "Primary Education",
    tag: "Class 1 – 5",
    desc: "A strong academic foundation in literacy, numeracy and inquiry, supported by activity-based learning and creative arts.",
    points: ["English, Maths, Science core", "Urdu & Islamic studies", "Art, music and PE", "Reading & writing focus"],
  },
  {
    icon: GraduationCap,
    title: "Cambridge System",
    tag: "Class 6 – 8 (Checkpoint)",
    desc: "Cambridge Lower Secondary curriculum that prepares students for IGCSE / O-Level with international benchmarking.",
    points: ["Cambridge Checkpoint prep", "Stronger STEM focus", "Project-based learning", "Critical thinking & writing"],
  },
  {
    icon: Award,
    title: "O-Level Preparation",
    tag: "Grade IX Focus",
    desc: "Intensive coaching for high achievement in O-Level examinations, with subject specialists and small group attention.",
    points: ["Subject specialists", "Past papers practice", "Career counselling", "Top-grade focus"],
  },
];

function ProgramsPage() {
  return (
    <>
      <PageHero
        kicker="Academic Programs"
        title="A Pathway Built to Elevate"
        subtitle="Four stages of learning — from your child's first day of school to their O-Level success."
      />
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-6">
          {PROGRAMS.map((p) => (
            <article key={p.title} className="group rounded-3xl bg-card border border-white/10 p-7 sm:p-8 hover:border-gold/60 transition">
              <div className="flex flex-wrap items-center gap-4">
                <div className="size-14 rounded-xl bg-gold text-navy-deep grid place-items-center shrink-0">
                  <p.icon className="size-7" strokeWidth={2.5} />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold uppercase tracking-widest text-gold">{p.tag}</div>
                  <h2 className="text-2xl font-black text-white">{p.title}</h2>
                </div>
              </div>
              <p className="mt-5 text-white/75 leading-relaxed">{p.desc}</p>
              <ul className="mt-5 grid sm:grid-cols-2 gap-2">
                {p.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2 text-sm text-white/85">
                    <CheckCircle2 className="size-4 text-gold mt-0.5 shrink-0" /> {pt}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/admissions" className="inline-flex items-center gap-1.5 rounded-full bg-gradient-gold text-navy-deep px-5 py-2.5 font-extrabold text-sm">
                  Apply Now <ChevronRight className="size-4" />
                </Link>
                <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-white/20 text-white px-5 py-2.5 font-bold text-sm hover:border-gold hover:text-gold transition">
                  Ask a question
                </a>
              </div>
            </article>
          ))}
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-12">
          <OfferStrip />
        </div>
      </section>
    </>
  );
}

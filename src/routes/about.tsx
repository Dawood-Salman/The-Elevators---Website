import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart, ShieldCheck, GraduationCap, Phone } from "lucide-react";
import galTeacher from "@/assets/gallery-teacher.jpg";
import { PageHero, OfferStrip } from "@/components/site/layout";
import { CALL_LINK } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — The Elevators Schooling System" },
      { name: "description", content: "Learn about The Elevators Schooling System — our mission, teaching philosophy, and 15+ years of nurturing confident, curious learners in Karachi." },
      { property: "og:title", content: "About The Elevators Schooling System" },
      { property: "og:description", content: "Where young minds rise higher. Our mission, philosophy and values." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/about" },
      { property: "og:image", content: galTeacher },
      { name: "twitter:image", content: galTeacher },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHero
        kicker="About Our School"
        title="Where Young Minds Rise Higher"
        subtitle="15+ years of educating Karachi — building character, confidence and academic excellence."
      />

      <section className="py-16 sm:py-24">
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
            <h2 className="font-display font-black text-white text-3xl sm:text-4xl leading-tight">
              Our <span className="text-gold">Mission</span>
            </h2>
            <p className="mt-5 text-white/80 text-lg leading-relaxed">
              At The Elevators Schooling System, we don't just teach — we elevate. Our mission is to nurture confident, curious and compassionate learners through a balance of modern pedagogy, strong values and individual attention.
            </p>
            <p className="mt-4 text-white/70 leading-relaxed">
              With a Cambridge-aligned curriculum, experienced teachers, and a safe campus designed for discovery, we prepare children for academic excellence and the character to lead.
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
              <Link to="/admissions" className="inline-flex items-center gap-2 rounded-full border-2 border-gold text-gold px-6 py-3 font-bold hover:bg-gold hover:text-navy-deep transition">
                Visit Campus
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-navy-deep">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-black text-white text-3xl sm:text-4xl text-center">
            Teaching <span className="text-gold">Philosophy</span>
          </h2>
          <div className="mt-10 grid md:grid-cols-3 gap-5">
            {[
              { t: "Child-First", d: "Every lesson starts with how a child learns best — through play, inquiry and respect." },
              { t: "High Standards", d: "We hold every student to high expectations and give them the support to meet them." },
              { t: "Whole-Person", d: "Academics, character, creativity and confidence — all developed in equal measure." },
            ].map((b) => (
              <div key={b.t} className="rounded-2xl bg-card border border-white/10 p-6">
                <div className="text-gold text-3xl font-black">{b.t[0]}</div>
                <h3 className="mt-2 text-white font-extrabold text-lg">{b.t}</h3>
                <p className="mt-2 text-white/70 text-sm leading-relaxed">{b.d}</p>
              </div>
            ))}
          </div>
          <div className="mt-12">
            <OfferStrip />
          </div>
        </div>
      </section>
    </>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import galMontessori from "@/assets/gallery-montessori.jpg";
import galScience from "@/assets/gallery-science.jpg";
import galSports from "@/assets/gallery-sports.jpg";
import galEvents from "@/assets/gallery-events.jpg";
import galTeacher from "@/assets/gallery-teacher.jpg";
import galLibrary from "@/assets/gallery-library.jpg";
import { PageHero, OfferStrip } from "@/components/site/layout";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Campus Gallery — The Elevators Schooling System" },
      { name: "description", content: "Photos from classrooms, science labs, sports, library, and annual events at The Elevators Schooling System." },
      { property: "og:title", content: "Campus Gallery — The Elevators" },
      { property: "og:description", content: "A look inside our classrooms, events and everyday joy." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/gallery" },
      { property: "og:image", content: galEvents },
      { name: "twitter:image", content: galEvents },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: GalleryPage,
});

const IMAGES = [
  { src: galMontessori, alt: "Montessori children with blocks", span: "sm:col-span-2 sm:row-span-2" },
  { src: galScience, alt: "Students in science lab", span: "" },
  { src: galSports, alt: "Children playing sports", span: "" },
  { src: galEvents, alt: "Annual day stage performance", span: "sm:col-span-2" },
  { src: galLibrary, alt: "Student reading in library", span: "" },
  { src: galTeacher, alt: "Teacher with students", span: "" },
];

function GalleryPage() {
  return (
    <>
      <PageHero kicker="Campus Life" title="Moments from The Elevators" subtitle="A look inside our classrooms, events and everyday joy." />
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-4 auto-rows-[200px] gap-3">
          {IMAGES.map((g) => (
            <figure key={g.src} className={`relative overflow-hidden rounded-2xl group ${g.span}`}>
              <img
                src={g.src}
                alt={g.alt}
                loading="lazy"
                className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-navy/0 to-transparent opacity-80" />
              <figcaption className="absolute bottom-3 left-3 right-3 text-white text-xs font-semibold">{g.alt}</figcaption>
            </figure>
          ))}
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-12">
          <OfferStrip />
        </div>
      </section>
    </>
  );
}

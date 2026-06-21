import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { WHATSAPP } from "@/lib/site";

export function AdmissionForm() {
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
      <div className="flex flex-wrap items-center gap-2 mb-5">
        <span className="rounded-full bg-gold text-navy-deep text-xs font-black px-3 py-1 uppercase tracking-wider">Quick Form</span>
        <span className="text-white/70 text-sm">Reply within 1 hour</span>
      </div>
      <h2 className="text-2xl font-black text-white">Apply for Admission</h2>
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

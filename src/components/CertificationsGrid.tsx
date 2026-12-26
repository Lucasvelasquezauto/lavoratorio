"use client";

import Image from "next/image";
import { useLang } from "@/lib/i18n";
import { certifications, type Certification, type CertificationGroup } from "@/data/certifications";
import ScrollReveal from "./ScrollReveal";

const groups: { id: CertificationGroup; label: "certsAi" | "certsLeadership" }[] = [
  { id: "ia", label: "certsAi" },
  { id: "liderazgo", label: "certsLeadership" },
];

function FeaturedCard({ c }: { c: Certification }) {
  const { lang } = useLang();
  return (
    <div className="rounded-lg overflow-hidden bg-[var(--lab-bg-2)] border border-[var(--lab-amber)] sm:grid sm:grid-cols-2">
      <div className="relative aspect-[4/3] bg-[var(--lab-paper)]">
        <Image
          src={c.image}
          alt={`${c.title} — ${c.issuer}`}
          fill
          sizes="(min-width: 640px) 50vw, 100vw"
          className="object-contain p-2"
        />
      </div>
      <div className="p-5 sm:p-8 flex flex-col justify-center">
        <p className="font-display text-xl sm:text-2xl leading-snug">{c.title}</p>
        <p className="lab-tag mt-2">{c.issuer}</p>
        <p className="mt-4 text-[var(--lab-muted)] leading-relaxed">{c.featured?.[lang]}</p>
        <p className="mt-4 text-sm font-medium text-[var(--lab-amber)]">{typeof c.meta === "string" ? c.meta : c.meta[lang]}</p>
      </div>
    </div>
  );
}

function Card({ c }: { c: Certification }) {
  const { lang } = useLang();
  return (
    <div className="hairline rounded-lg overflow-hidden bg-[var(--lab-bg-2)] h-full">
      <div className="relative aspect-[4/3] bg-[var(--lab-paper)]">
        <Image
          src={c.image}
          alt={`${c.title} — ${c.issuer}`}
          fill
          sizes="(min-width: 640px) 33vw, 50vw"
          className="object-contain p-2"
        />
      </div>
      <div className="p-3">
        <p className="text-sm font-medium leading-snug">{c.title}</p>
        <p className="lab-tag mt-1">{c.issuer}</p>
        <p className="text-xs text-[var(--lab-amber)] mt-2">{typeof c.meta === "string" ? c.meta : c.meta[lang]}</p>
      </div>
    </div>
  );
}

export default function CertificationsGrid() {
  const { t } = useLang();
  return (
    <section id="certificaciones" className="px-6 mx-auto max-w-6xl py-20 border-t border-[var(--lab-line)]">
      <ScrollReveal>
        <span className="lab-tag mb-3 block">{t("certsTitle")} · 002</span>
        <h2 className="font-display text-2xl mb-2">{t("certsTitle")}</h2>
        <p className="text-[var(--lab-muted)] max-w-md mb-10">{t("certsSub")}</p>
      </ScrollReveal>
      {groups.map((g) => (
        <div key={g.id} className="mb-14 last:mb-0">
          <h3 className="font-display text-lg mb-5">{t(g.label)}</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
            {certifications
              .filter((c) => c.group === g.id)
              .map((c) => (
                <ScrollReveal key={c.id} className={c.featured ? "col-span-full" : undefined}>
                  {c.featured ? <FeaturedCard c={c} /> : <Card c={c} />}
                </ScrollReveal>
              ))}
          </div>
        </div>
      ))}
    </section>
  );
}

/**
 * Temporary restored SelectedWork — simple grid until full scroll showcase is restored.
 * Full animated version is in artifacts/SelectedWork-FIXED.tsx
 */
import { ArrowUpRight } from "lucide-react";

type Project = {
  id: string;
  name: string;
  short: string;
  description: string;
  category: string;
  context: string;
  url: string;
  domain: string;
  accent: string;
};

const PROJECTS: Project[] = [
  {
    id: "agri-edge",
    name: "Agri-Edge Precision SA",
    short: "Agri-Edge",
    description: "Made-to-order precision sowing systems built for South African growers.",
    category: "WEBSITE · DESIGN & DEVELOPMENT",
    context: "AGTECH · SOUTH AFRICA",
    url: "https://mellow-belekoy-f878dc.netlify.app/",
    domain: "mellow-belekoy-f878dc.netlify.app",
    accent: "#B87B58",
  },
  {
    id: "sweet-charlie",
    name: "Sweet Charlie Strawberry Plants",
    short: "Sweet Charlie",
    description: "Healthy strawberry plants for home gardens, farms, nurseries and bulk orders.",
    category: "WEBSITE · DESIGN & DEVELOPMENT",
    context: "HORTICULTURE · GAUTENG",
    url: "https://sweet-charlie.co.za/",
    domain: "sweet-charlie.co.za",
    accent: "#C47D64",
  },
  {
    id: "lotus-divya-marigold",
    name: "Lotus & Divya Light — Marigold",
    short: "Lotus & Divya",
    description: "Hand-harvested marigold boxes and prayer goods, prepared to order in Gauteng.",
    category: "WEBSITE · DESIGN & DEVELOPMENT",
    context: "PRE-ORDER · GAUTENG",
    url: "https://lotusanddivyalight.co.za/",
    domain: "lotusanddivyalight.co.za",
    accent: "#CC8A52",
  },
  {
    id: "goldveld-charters",
    name: "Goldveld Charters",
    short: "Goldveld",
    description: "Reliable private bus and group transport across Southern Africa, direct on WhatsApp.",
    category: "WEBSITE · DESIGN & DEVELOPMENT",
    context: "GROUP TRANSPORT · GAUTENG",
    url: "https://goldveld-charters.netlify.app/",
    domain: "goldveld-charters.netlify.app",
    accent: "#C49A67",
  },
  {
    id: "coastal-view",
    name: "Coastal View (Mossel Bay)",
    short: "Coastal View",
    description:
      "Premium coastal holiday accommodation concept on the Mossel Bay shoreline — panoramic ocean views and effortless booking enquiry.",
    category: "WEBSITE · DESIGN & DEVELOPMENT",
    context: "HOSPITALITY · WESTERN CAPE",
    url: "https://joubesigheidhier.netlify.app/",
    domain: "joubesigheidhier.netlify.app",
    accent: "#7BA3B0",
  },
];

export default function SelectedWork() {
  return (
    <section
      id="work"
      className="relative bg-[#f2f0e9] py-24 md:py-32"
      aria-label="Selected work"
    >
      <div className="mx-auto max-w-[1200px] px-5 md:px-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#a86b4e]">
          Skerp Studio
        </p>
        <h2 className="mt-3 font-[family-name:Inter_Tight,sans-serif] text-4xl font-semibold tracking-tight text-[#242620] md:text-5xl">
          Built to work.
        </h2>
        <p className="mt-4 max-w-xl text-[#242620]/70">
          A few examples of the digital experiences we create for businesses.
        </p>
        <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#242620]/50">
          05 live websites
        </p>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((pr) => (
            <a
              key={pr.id}
              href={pr.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col border border-[#242620]/10 bg-white p-6 transition-shadow hover:shadow-lg"
              style={{ borderTopColor: pr.accent, borderTopWidth: 3 }}
            >
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#242620]/45">
                {pr.context}
              </span>
              <h3 className="mt-3 text-xl font-semibold text-[#242620] group-hover:text-[#a86b4e]">
                {pr.name}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-[#242620]/65">
                {pr.description}
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#a86b4e]">
                Visit website
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

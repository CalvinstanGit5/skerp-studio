/* ------------------------------------------------------------------
 * Editable landing-page content. Everything here is real Skerp copy
 * (or short diagnostic lines derived from it).
 * ------------------------------------------------------------------ */
import eagle from "@/assets/eagle-hero.webp";

/** Hero image (eagle on the right; the reticle in Hero.tsx is locked to its eye). */
export const HERO_IMAGE = eagle;
export const HERO_IMAGE_ALT = "Close-up portrait of an eagle looking sharply ahead";
export const TAGLINE = "Skerper as dié, kry jy nie!";

export const NAV_LINKS = [
  { label: "Work", href: "/work" },
  { label: "Automation", href: "/automation" },
  { label: "Business impact", href: "/impact" },
  { label: "Packages", href: "/packages" },
  { label: "Marketing", href: "/marketing" },
  { label: "Estimate", href: "/estimate" },
  { label: "About", href: "/about" },
];

/** Chapter rail (right edge, desktop). `id` must match a section wrapper id. */
export const CHAPTERS = [
  { id: "top", label: "Entry" },
  { id: "leaks", label: "The leak" },
  { id: "work", label: "Work" },
  { id: "automation", label: "Automation" },
  { id: "services", label: "Impact" },
  { id: "pricing", label: "Packages" },
  { id: "contact", label: "Start" },
];

/* ---------------- 02 · The Problem — sticky diagnostic sequence ---------------- */
export const LEAKS = [
  { tag: "VISIBILITY", line: "Customers can't find you or figure out how to reach you.", note: "If they can't see a clear way in, they move on." },
  { tag: "SLOW RESPONSE", line: "Enquiries sit unread for hours or overnight.", note: "Warm leads cool fast. The faster competitor answers first." },
  { tag: "FOLLOW-UP", line: "Follow-ups live in someone's head.", note: "Nothing is tracked. Enquiries stall after the first message." },
  { tag: "MANUAL WORK", line: "Booking, quoting and invoicing still happen by hand.", note: "Every manual step is a place to drop the ball." },
  { tag: "SCATTERED INFO", line: "Leads and notes are scattered across tools and chats.", note: "Nothing connects. Context gets lost." },
  { tag: "HIDDEN ADMIN", line: "Your team retypes the same admin every week.", note: "Hours disappear into work a system could do." },
];

/* ---------------- 03 · Selected work (live links) ---------------- */
export const PROJECTS = [
  {
    name: "Agri-Edge Precision SA",
    url: "https://mellow-belekoy-f878dc.netlify.app/",
    sector: "Precision agriculture",
    discipline: "WEBSITE · DESIGN & DEVELOPMENT",
  },
  {
    name: "Sweet Charlie Strawberry Plants",
    url: "https://sweet-charlie.co.za/",
    sector: "Nursery & growers",
    discipline: "WEBSITE · DESIGN & DEVELOPMENT",
  },
  {
    name: "Lotus & Divya Light — Marigold",
    url: "https://lotusanddivyalight.co.za/",
    sector: "Wellness & lifestyle",
    discipline: "WEBSITE · DESIGN & DEVELOPMENT",
  },
  {
    name: "Goldveld Charters",
    url: "https://goldveld-charters.netlify.app/",
    sector: "Group transport",
    discipline: "WEBSITE · DESIGN & DEVELOPMENT",
  },
  {
    name: "Coastal View (Mossel Bay)",
    url: "https://joubesigheidhier.netlify.app/",
    sector: "Hospitality · coastal accommodation",
    discipline: "WEBSITE · DESIGN & DEVELOPMENT",
  },
];

/* ---------------- 05 · Impact defaults (same as the original calculators) ---------------- */
export const IMPACT_DEFAULTS = {
  adminHoursPerWeek: 8,
  staffCostPerHour: 100,
  missedEnquiries: 10,
  recoveryRate: 50,
  adBudget: 5000,
  costPerClick: 25,
  enquiryRate: 4,
};

/* ---------------- 07 · Journey ---------------- */
export const JOURNEY = ["Scan", "Call", "Clear Proposal", "Written Total", "Deposit", "Build", "Review", "Publish"];

/* ---------------- FAQ ---------------- */
export const FAQ = [
  {
    q: "What is a Free Leak Scan?",
    a: "Submit your business name and website using the enquiry form. We review the public information and follow up on WhatsApp. You can also request a free 30-minute video call. The scan is not an instant report, locked price or implementation plan.",
  },
  { q: "How do I start?", a: "Free Leak Scan → 30-minute call → clear package or tier → written total → deposit (50% for Start/Flow; Deep Audit for Business and above) → build." },
  {
    q: "How do payments work?",
    a: "Start and Flow: 50% EFT deposit to start, balance on delivery. Business, Custom and Automation Build: Deep Audit (R3,500 / $1,250) paid upfront and credited in full toward the build if agreed within 30 days, then 50% of the remaining build price as deposit, then 50% on delivery. Banking details are provided on invoices only. Invoices are payable within 48 hours. A late fee of R500 per week applies after the agreed due date.",
  },
  {
    q: "What is the Deep Audit?",
    a: "The Deep Audit (R3,500 / $1,250) maps every leak, confirms scope and locks the build plan. It is paid upfront for Business and above and is credited in full against the build deposit if the build is agreed within 30 days.",
  },
  {
    q: "How long is a quote valid?",
    a: "All quotes (website estimates and formal proposals) are valid for 7 days. After that the price may change.",
  },
  {
    q: "What about third-party costs (domain, payment provider, etc.)?",
    a: "If we buy a domain, payment-provider setup or similar for you, that cost is collected with the first build payment (on top of the deposit). It is never part of the project total. Costs you pay directly (e.g. transaction fees) are listed only.",
  },
  {
    q: "What do the monthly amounts cover?",
    a: "Only the care and support inclusions listed for your package or written proposal. New pages, features, integrations, or other out-of-scope work are quoted as a change request or change bundle (R200 per small edit, or an edit bundle).",
  },
  {
    q: "How does Custom start at R15,000 if a project may cost more?",
    a: "R15,000 is the Custom Site floor. The final price depends on systems connected, custom logic and effort. After the Deep Audit the quote names the tier, lists the scope, and fixes the total in writing. Custom is uncapped.",
  },
  {
    q: "How is marketing priced?",
    a: "Optional. Management fee is the higher of R1,500/month or 12% of ad spend. Your own ad budget is separate (Meta from R3,000, Google from R5,000). Existing clients may receive a 15% loyalty discount on ad-management fees only.",
  },
  {
    q: "Do you guarantee leads or sales?",
    a: "No. We use research, platform data and structured testing, but do not guarantee leads or sales from marketing or builds.",
  },
  {
    q: "What about quote revisions and rush work?",
    a: "The first quote and one revision are free. From the third quote onward each revised quote costs R650 (or $40). A 20% rush fee applies if you request an earlier delivery date, even if we deliver early.",
  },
];

import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Cloud,
  Handshake,
  Lightbulb,
  MapPin,
  ShieldCheck,
  Users,
} from "lucide-react";
import Reveal from "@/app/components/newsletter/Reveal";

export const metadata: Metadata = {
  title: "Quarterly Partner Newsletter | ACME Global Hub",
  description:
    "Insights, service updates, and partner news from ACME Global Hub.",
  alternates: { canonical: "/newsletter" },
};

const newsletterSections = [
  ["Insights", "insights"],
  ["Updates", "updates"],
  ["Feature Story", "feature-story"],
  ["Partner", "partner"],
  ["Campaigns", "campaigns"],
  ["People", "people"],
  ["Our Presence", "our-presence"],
] as const;

const insights = [
  {
    number: "1",
    title: "AI needs proof",
    description: "Customers expect pilots with a measurable baseline.",
    link: "See our AI offering",
    href: "/services/ai-and-generative-ai-services",
  },
  {
    number: "2",
    title: "ERP is moving to cloud",
    description: "Modernisation and managed support are in demand.",
    link: "See the ERP campaign",
    href: "/services/erp-business-platforms",
  },
  {
    number: "3",
    title: "Specialist talent is scarce",
    description: "Flexible engagement models close skill gaps.",
    link: "See talent solutions",
    href: "/services/staff-augmentation-services",
  },
];

const highlights = [
  {
    title: "Enterprise AI & Automation",
    description: "AI services across AWS, Microsoft Azure and Oracle.",
    benefit: "Faster, measurable productivity gains.",
    href: "/services/ai-and-generative-ai-services",
  },
  {
    title: "ERP Solutions",
    description:
      "Consulting, upgrades, cloud migration and support across Dynamics 365, SAP and Oracle.",
    benefit: "Lower-risk modernisation.",
    href: "/services/erp-business-platforms",
  },
  {
    title: "Specialised IT Talent",
    description:
      "Recruitment-as-a-Service, staff augmentation and offshore centres.",
    benefit: "Access to scarce skills.",
    href: "/services/staff-augmentation-services",
  },
];

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-6">
      <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#1A4FD6]">
        {eyebrow}
      </p>
      <h2 className="font-playfair text-2xl font-bold leading-tight text-[#0B1120] sm:text-3xl">
        {title}
      </h2>
      <p className="mt-2 text-sm leading-6 text-[#64748B] sm:text-base">
        {description}
      </p>
    </div>
  );
}

function ActionLink({
  href,
  children,
  subtle = false,
}: {
  href: string;
  children: React.ReactNode;
  subtle?: boolean;
}) {
  return (
    <Link
      href={href}
      className={
        subtle
          ? "inline-flex min-h-10 items-center gap-2 text-xs font-semibold text-[#1A4FD6] underline-offset-4 transition hover:text-[#0B3FAF] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E66FF]"
          : "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#1A4FD6] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_5px_16px_rgba(26,79,214,0.2)] transition hover:-translate-y-0.5 hover:bg-[#2E66FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E66FF] focus-visible:ring-offset-2"
      }
    >
      <span>{children}</span>
      <ArrowRight aria-hidden="true" size={15} />
    </Link>
  );
}

export default function NewsletterPage() {
  return (
    <main id="top" className="min-h-screen bg-white pt-[72px] text-[#0B1120]">
      <header className="border-b border-[#E5EAF2] bg-[#F8FAFD]">
        <div className="mx-auto flex max-w-5xl flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="text-sm font-bold text-[#0B1120]">
            Quarterly Partner Newsletter
          </p>
          <p className="text-xs text-[#64748B] sm:text-right">
            2026 <span aria-hidden="true">|</span> Volume 01 <span aria-hidden="true">|</span> Issue 01
          </p>
        </div>
        <nav
          aria-label="Newsletter sections"
          className="border-t border-[#E5EAF2] bg-white"
        >
          <div className="mx-auto flex max-w-5xl flex-wrap justify-center gap-2 px-5 py-3 sm:px-8">
            {newsletterSections.map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                className="shrink-0 rounded-full border border-[#C9D7F2] px-3 py-1.5 text-[11px] font-semibold text-[#173B7A] transition-colors hover:border-[#1A4FD6] hover:bg-[#F2F7FF] hover:text-[#1A4FD6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E66FF]"
              >
                {label}
              </a>
            ))}
          </div>
        </nav>
      </header>

      <div className="mx-auto max-w-5xl px-5 pb-20 sm:px-8">
        <section className="pt-6 sm:pt-8" aria-labelledby="newsletter-title">
          <Reveal>
            <div className="overflow-hidden rounded-2xl border border-[#173B7A] bg-[#173B7A] text-white shadow-[0_12px_30px_rgba(15,36,79,0.12)]">
              <div className="contact-gradient px-5 py-7 sm:px-8 sm:py-8">
                <h1
                  id="newsletter-title"
                  className="max-w-3xl font-playfair text-3xl font-bold leading-[1.12] sm:text-4xl"
                >
                  Empowering System Integrators Through{" "}
                  <span className="text-[#BCEBFF]">Technology &amp; Talent</span>
                </h1>
                <p className="mt-3 text-sm leading-6 text-white/90 sm:text-base">
                  Smarter solutions, stronger partnerships and sustainable business growth.
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-4 max-w-3xl text-sm leading-6 text-[#64748B]">
              Welcome to the first edition of ACME Global Hub’s quarterly update for our system integration partners across the GCC.
            </p>
          </Reveal>
        </section>

        <section id="insights" className="scroll-mt-28 pt-12 sm:pt-14">
          <Reveal>
            <SectionHeading
              eyebrow="Insights"
              title="Three shifts shaping GCC system integration"
              description="What your customers are asking for, and where we can help."
            />
          </Reveal>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {insights.map((item, index) => (
              <Reveal key={item.number} delay={index * 0.07} className="h-full">
                <article className="flex h-full min-h-[190px] flex-col rounded-xl border border-[#DCE5F5] bg-white p-4 shadow-[0_3px_12px_rgba(15,36,79,0.04)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_10px_24px_rgba(15,36,79,0.09)] sm:p-5">
                  <span className="mb-3 flex size-7 items-center justify-center rounded-full bg-[#1A4FD6] text-xs font-bold text-white">
                    {item.number}
                  </span>
                  <h3 className="text-sm font-bold leading-5 text-[#0B1120]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 flex-1 text-xs leading-5 text-[#64748B]">
                    {item.description}
                  </p>
                  <ActionLink href={item.href} subtle>
                    {item.link}
                  </ActionLink>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="updates" className="scroll-mt-28 pt-14 sm:pt-16">
          <Reveal>
            <SectionHeading
              eyebrow="Updates"
              title="This quarter’s highlights"
              description="Capabilities and initiatives designed to create value for SI partners and their customers."
            />
          </Reveal>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {highlights.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.07} className="h-full">
                <Link
                  href={item.href}
                  className="group flex h-full min-h-[190px] flex-col rounded-xl border border-[#DCE5F5] bg-white p-4 shadow-[0_3px_12px_rgba(15,36,79,0.04)] transition duration-200 hover:-translate-y-1 hover:border-[#B8CBF4] hover:shadow-[0_10px_24px_rgba(15,36,79,0.09)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E66FF] sm:p-5"
                >
                  <h3 className="text-sm font-bold leading-5 text-[#0B1120] group-hover:text-[#1A4FD6]">
                    {item.title}
                  </h3>
                  <p className="mt-2 flex-1 text-xs leading-5 text-[#64748B]">
                    {item.description}
                  </p>
                  <p className="mt-3 text-xs leading-5 text-[#334155]">
                    <span className="font-bold text-[#1A4FD6]">Why it matters:</span>{" "}
                    {item.benefit}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-[#1A4FD6]">
                    Explore capability <ArrowUpRight aria-hidden="true" size={13} />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>

        <section
          id="feature-story"
          className="scroll-mt-28 pt-3"
          aria-labelledby="feature-story-title"
        >
          <Reveal>
            <div className="rounded-2xl border border-[#DCE5F5] bg-[#F4F7FC] p-5 sm:p-6">
              <div className="mb-3 flex size-9 items-center justify-center rounded-xl bg-[#DBEAFE] text-[#1A4FD6]">
                <Lightbulb aria-hidden="true" size={19} />
              </div>
              <h2
                id="feature-story-title"
                className="text-base font-bold text-[#0B1120] sm:text-lg"
              >
                Intellectual property in development
              </h2>
              <p className="mt-1 text-sm leading-6 text-[#64748B]">
                Reusable accelerators designed to shorten delivery timelines.
              </p>
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-xs leading-5 text-[#334155]">
                <li>
                  DR failover automation <StatusPill />
                </li>
                <li>
                  Cloud migration assessment kit <StatusPill />
                </li>
                <li>
                  AI pilot baseline framework <StatusPill />
                </li>
              </ul>
              <div className="mt-5">
                <ActionLink href="/services">View the full service portfolio</ActionLink>
              </div>
            </div>
          </Reveal>
        </section>

        <section id="partner" className="scroll-mt-28 pt-14 sm:pt-16">
          <Reveal>
            <div className="flex flex-col gap-5 rounded-2xl border border-[#DCE5F5] bg-white p-5 shadow-[0_3px_12px_rgba(15,36,79,0.04)] sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div>
                <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#1A4FD6]">
                  Partner
                </p>
                <h2 className="font-playfair text-xl font-bold text-[#0B1120] sm:text-2xl">
                  Stronger partnerships. Shared progress.
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-[#64748B]">
                  Explore how we work with technology and delivery partners across the region.
                </p>
              </div>
              <ActionLink href="/partner">Explore partnership opportunities</ActionLink>
            </div>
          </Reveal>
        </section>

        <section id="campaigns" className="scroll-mt-28 pt-14 sm:pt-16">
          <Reveal>
            <SectionHeading
              eyebrow="Campaigns"
              title="Solutions for the conversations customers are having"
              description="Explore the service areas featured in this issue."
            />
          </Reveal>
          <div className="grid gap-3 sm:grid-cols-2">
            <Reveal delay={0.04} className="h-full">
              <Link
                href="/services/cloud-services"
                className="group flex h-full items-start gap-3 rounded-xl border border-[#DCE5F5] bg-[#F8FAFD] p-4 transition hover:border-[#B8CBF4] hover:bg-[#F2F7FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E66FF]"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#DBEAFE] text-[#1A4FD6]">
                  <Cloud aria-hidden="true" size={20} />
                </span>
                <span>
                  <span className="block text-sm font-bold text-[#0B1120] group-hover:text-[#1A4FD6]">
                    Cloud services
                  </span>
                  <span className="mt-1 block text-xs leading-5 text-[#64748B]">
                    Cloud architecture, migration and managed operations.
                  </span>
                  <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-[#1A4FD6]">
                    Explore cloud services <ArrowRight aria-hidden="true" size={13} />
                  </span>
                </span>
              </Link>
            </Reveal>
            <Reveal delay={0.11} className="h-full">
              <Link
                href="/services/cyber-security"
                className="group flex h-full items-start gap-3 rounded-xl border border-[#DCE5F5] bg-[#F8FAFD] p-4 transition hover:border-[#B8CBF4] hover:bg-[#F2F7FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E66FF]"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#DBEAFE] text-[#1A4FD6]">
                  <ShieldCheck aria-hidden="true" size={20} />
                </span>
                <span>
                  <span className="block text-sm font-bold text-[#0B1120] group-hover:text-[#1A4FD6]">
                    Cybersecurity services
                  </span>
                  <span className="mt-1 block text-xs leading-5 text-[#64748B]">
                    Security capabilities to help protect business environments.
                  </span>
                  <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-[#1A4FD6]">
                    Explore cybersecurity <ArrowRight aria-hidden="true" size={13} />
                  </span>
                </span>
              </Link>
            </Reveal>
          </div>
        </section>

        <section id="people" className="scroll-mt-28 pt-14 sm:pt-16">
          <Reveal>
            <div className="flex flex-col gap-5 rounded-2xl bg-[#F4F7FC] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div className="max-w-2xl">
                <div className="mb-3 flex size-9 items-center justify-center rounded-xl bg-[#DBEAFE] text-[#1A4FD6]">
                  <Users aria-hidden="true" size={19} />
                </div>
                <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#1A4FD6]">
                  People
                </p>
                <h2 className="font-playfair text-xl font-bold text-[#0B1120] sm:text-2xl">
                  Specialist skills make strong delivery possible.
                </h2>
                <p className="mt-2 text-sm leading-6 text-[#64748B]">
                  Find out how AGH supports customers with talent solutions, or explore opportunities to join our team.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <ActionLink href="/services/staff-augmentation-services">
                  Explore talent solutions
                </ActionLink>
                <Link
                  href="/careers"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#C9D7F2] px-4 py-2.5 text-sm font-semibold text-[#173B7A] transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E66FF]"
                >
                  <BriefcaseBusiness aria-hidden="true" size={15} /> Careers
                </Link>
              </div>
            </div>
          </Reveal>
        </section>

        <section id="our-presence" className="scroll-mt-28 pt-14 sm:pt-16">
          <Reveal>
            <SectionHeading
              eyebrow="Our Presence"
              title="Connected across the GCC"
              description="Contact our team to find the right regional point of contact."
            />
          </Reveal>
          <Reveal delay={0.06}>
            <div className="flex flex-col gap-4 rounded-2xl border border-[#DCE5F5] bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div className="flex items-start gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#DBEAFE] text-[#1A4FD6]">
                  <MapPin aria-hidden="true" size={19} />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-[#0B1120]">
                    ACME Global Hub
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-[#64748B]">
                    Hyderabad, India · Serving partners and customers across the GCC
                  </p>
                </div>
              </div>
              <ActionLink href="/contact">Contact our team</ActionLink>
            </div>
          </Reveal>
        </section>

        <footer className="mt-14 border-t border-[#E5EAF2] pt-5 text-center text-xs text-[#64748B]">
          <p>ACME Global Hub · Quarterly Partner Newsletter</p>
          <a
            href="#top"
            className="mt-2 inline-flex min-h-9 items-center gap-1 font-semibold text-[#1A4FD6] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E66FF]"
          >
            Back to top <ArrowRight aria-hidden="true" size={13} className="-rotate-90" />
          </a>
        </footer>
      </div>
    </main>
  );
}

function StatusPill() {
  return (
    <span className="ml-1 inline-flex rounded-full bg-[#DBEAFE] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-[#174BD3]">
      In development
    </span>
  );
}

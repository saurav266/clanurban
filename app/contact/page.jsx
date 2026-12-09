import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ContactForm from "./ContactForm";
import {
  ArrowRight,
  ChevronDown,
  Mail,
  Globe,
  MapPin,
  Building2,
  Headphones,
  Store,
  Truck,
  Cpu,
  ShieldCheck,
  Scale,
  CheckCircle2,
  Info,
} from "lucide-react";

export const metadata = {
  title: "Contact Us | Clan Urban (OPC) Private Limited",
  description:
    "Contact Clan Urban (OPC) Private Limited for general business enquiries, customer support, vendor and restaurant partnerships, delivery enquiries, technology collaborations, privacy, or grievance redressal.",
  keywords: [
    "Contact Clan Urban",
    "Clan Urban (OPC) Private Limited",
    "talktous@clanurban.in",
    "Clan Fresh",
    "Tanggy",
    "Ranchi",
  ],
  openGraph: {
    title: "Contact Us | Clan Urban (OPC) Private Limited",
    description:
      "We'd love to hear from you. Connect with Clan Urban (OPC) Private Limited through our dedicated support, partnership, and corporate channels.",
    type: "website",
  },
};

const heroChannels = [
  {
    value: "talktous@clanurban.in",
    label: "Official Email",
    href: "mailto:talktous@clanurban.in",
  },
  {
    value: "www.clanurban.in",
    label: "Corporate Website",
    href: "https://www.clanurban.in",
  },
  {
    value: "Ranchi, Jharkhand",
    label: "Registered Office",
    href: "#talk-to-us",
  },
  {
    value: "7 Dedicated Desks",
    label: "Support, Partners & Governance",
    href: "#channels",
  },
];

const customerSupportItems = [
  "Account and registration enquiries.",
  "Order-related assistance.",
  "Payment and refund enquiries.",
  "Service-related questions.",
  "Feedback and suggestions.",
  "Other customer support matters.",
];

const vendorPartnershipItems = [
  "Vendor registration.",
  "Restaurant partnerships.",
  "Product and menu listing.",
  "Business onboarding.",
  "Commercial and operational enquiries.",
  "Partnership opportunities.",
];

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <main className="bg-white text-[#13231e]">
        {/* 1. HERO SECTION — Compact Above-the-Fold Editorial Header */}
        <section className="relative overflow-hidden border-b border-neutral-200/80 bg-[#fcfdfc]">
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(#dfe3e0_1px,transparent_1px)] [background-size:26px_26px] opacity-55"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-[1240px] px-5 pb-7 pt-8 lg:pb-9 lg:pt-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
              {/* Left Copy */}
              <div>
                <h1 className="mb-4 font-[var(--font-heading)] text-[34px] font-extrabold leading-[1.06] tracking-[-1.2px] text-[#13231e] sm:text-[44px] lg:text-[50px]">
                  We&apos;d Love To{" "}
                  <span className="relative z-10 inline-block">
                    Hear From You
                    <span
                      className="absolute bottom-1 left-0 -z-10 h-2.5 w-full rounded-xs bg-[#b8f34b]/75 sm:bottom-1.5 sm:h-3"
                      aria-hidden="true"
                    />
                  </span>
                </h1>

                <p className="mb-6 max-w-[640px] text-[15px] leading-[1.72] text-[#4e5a56] sm:text-[16px]">
                  At{" "}
                  <strong className="font-semibold text-[#13231e]">
                    Clan Urban (OPC) Private Limited
                  </strong>
                  , we believe meaningful business relationships begin with
                  communication. Whether you are a customer, vendor, restaurant
                  partner, delivery partner, technology provider or business
                  collaborator, we are here to assist you. Please contact us
                  through the appropriate channel below.
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="#contact-form"
                    className="inline-flex items-center gap-2 rounded-full bg-[#b8f34b] px-7 py-3 text-sm font-extrabold text-[#13231e] shadow-[0_8px_20px_-6px_rgba(184,243,75,0.7)] transition-all hover:-translate-y-0.5 hover:bg-[#a9e63a]"
                  >
                    Send an Enquiry
                    <ArrowRight size={15} />
                  </a>

                  <a
                    href="#channels"
                    className="inline-flex items-center gap-2 rounded-full border border-[#13231e]/20 bg-white px-5 py-3 text-sm font-semibold text-[#13231e] transition-all hover:border-[#13231e] hover:bg-neutral-50"
                  >
                    Browse Channels
                    <ChevronDown size={15} />
                  </a>
                </div>
              </div>

              {/* Right Layered Visual Collage */}
              <div className="relative pb-4 sm:pb-6 lg:pl-4">
                {/* Main Image Frame */}
                <div className="relative overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-100 shadow-[0_24px_55px_-16px_rgba(19,35,30,0.16)]">
                  <img
                    src="/images/home/partner-handshake.jpg"
                    alt="Clan Urban business and partner collaboration"
                    className="h-[260px] w-full object-cover object-center sm:h-[310px] lg:h-[330px]"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#13231e]/50 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                </div>

                {/* Top-Right Floating General Business Badge */}
                <a
                  href="mailto:talktous@clanurban.in"
                  className="mt-3 flex items-center gap-3 rounded-2xl bg-[#13231e] px-3.5 py-2.5 text-white shadow-xl transition-transform hover:-translate-y-0.5 sm:absolute sm:-right-2 sm:top-4 sm:mt-0"
                >
                  <span
                    className="inline-flex items-end gap-[3px]"
                    aria-hidden="true"
                  >
                    <span className="h-2 w-1 rounded-full bg-[#b8f34b]" />
                    <span className="h-3.5 w-1 rounded-full bg-[#b8f34b]" />
                    <span className="h-4.5 w-1 rounded-full bg-[#b8f34b]" />
                  </span>
                  <div>
                    <span className="block text-[9px] font-bold uppercase tracking-[1.5px] text-[#b8f34b]">
                      General Enquiries
                    </span>
                    <span className="text-xs font-semibold text-white">
                      talktous@clanurban.in
                    </span>
                  </div>
                </a>

                {/* Bottom-Left Floating Corporate Info Card */}
                <div className="mt-3 rounded-2xl border border-neutral-200/90 bg-white/95 px-4 py-3 shadow-lg backdrop-blur-md sm:absolute sm:bottom-1 sm:left-0 sm:mt-0 sm:max-w-[275px]">
                  <span className="block text-[9px] font-bold uppercase tracking-[1.5px] text-[#4e7c10]">
                    Clan Urban (OPC) Private Limited
                  </span>
                  <div className="mt-1 flex items-center gap-3 text-[11.5px] font-semibold text-[#13231e]">
                    <span className="inline-flex items-center gap-1">
                      <Globe size={12} className="text-[#4e7c10]" />
                      www.clanurban.in
                    </span>
                    <span className="text-neutral-300">•</span>
                    <span className="inline-flex items-center gap-1">
                      <Building2 size={12} className="text-[#4e7c10]" />
                      Ranchi
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Compact Bottom Directory Strip */}
            <div className="mt-7 grid grid-cols-2 gap-4 border-t border-neutral-200/90 pt-5 sm:grid-cols-4 sm:gap-6">
              {heroChannels.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    item.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="group border-neutral-200/80 sm:border-r sm:pr-4 sm:last:border-r-0"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2 w-2 shrink-0 rounded-xs bg-[#b8f34b]"
                      aria-hidden="true"
                    />
                    <strong className="truncate font-[var(--font-heading)] text-sm font-extrabold text-[#13231e] group-hover:text-[#4e7c10] sm:text-base">
                      {item.value}
                    </strong>
                  </div>
                  <span className="mt-0.5 block pl-4 text-[11px] font-medium text-[#4e5a56]">
                    {item.label}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 2. DEDICATED ENQUIRY CHANNELS */}
        <section id="channels" className="bg-white py-16 lg:py-20">
          <div className="mx-auto max-w-[1240px] px-5">
            <div className="mb-10 max-w-[680px]">
              <div className="mb-2.5 inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[2px] text-[#4e7c10] before:h-[2.5px] before:w-6 before:rounded-full before:bg-[#b8f34b] before:content-['']">
                Appropriate Channels
              </div>
              <h2 className="font-[var(--font-heading)] text-[28px] font-extrabold leading-tight tracking-[-0.8px] text-[#13231e] sm:text-[36px]">
                Connect With the Right Desk
              </h2>
            </div>


            {/* General Business Enquiries */}
            <div className="mb-6 rounded-3xl border border-neutral-200 bg-[#f9faf9] p-7 sm:p-8">
              <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[1.2fr_0.8fr]">
                <div>
                  <div className="mb-3 flex items-center gap-3.5">
                    <div className="grid h-11 w-11 place-items-center rounded-xl border border-[#d8f1a8] bg-[#f4fce7] text-[#3f6a0c]">
                      <Building2 size={20} />
                    </div>
                    <div>
                      <span className="block text-[10px] font-bold uppercase tracking-[1.6px] text-[#4e7c10]">
                        Corporate &amp; General Desk
                      </span>
                      <h3 className="font-[var(--font-heading)] text-xl font-extrabold text-[#13231e]">
                        General Business Enquiries
                      </h3>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed text-[#4e5a56]">
                    For general information about Clan Urban, our business
                    activities, operating brands, corporate information or other
                    enquiries:
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3 rounded-2xl border border-neutral-200/80 bg-white p-5 text-sm sm:grid-cols-3 lg:grid-cols-1">
                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-[#4e5a56]">
                      Company
                    </span>
                    <span className="font-semibold text-[#13231e]">
                      Clan Urban (OPC) Private Limited
                    </span>
                  </div>
                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-[#4e5a56]">
                      Website
                    </span>
                    <a
                      href="https://www.clanurban.in"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#13231e] hover:text-[#4e7c10] hover:underline"
                    >
                      www.clanurban.in
                    </a>
                  </div>
                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-[#4e5a56]">
                      Email
                    </span>
                    <a
                      href="mailto:talktous@clanurban.in"
                      className="font-semibold text-[#13231e] hover:text-[#4e7c10] hover:underline"
                    >
                      talktous@clanurban.in
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Row 1: Customer Support & Vendor/Restaurant Partnership */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {/* Customer Support */}
              <div className="flex flex-col justify-between rounded-3xl border border-neutral-200 bg-[#f9faf9] p-7 sm:p-8">
                <div>
                  <div className="mb-4 flex items-center gap-3.5">
                    <div className="grid h-11 w-11 place-items-center rounded-xl border border-[#d8f1a8] bg-[#f4fce7] text-[#3f6a0c]">
                      <Headphones size={20} />
                    </div>
                    <div>
                      <span className="block text-[10px] font-bold uppercase tracking-[1.6px] text-[#4e7c10]">
                        Platform &amp; Services
                      </span>
                      <h3 className="font-[var(--font-heading)] text-xl font-extrabold text-[#13231e]">
                        Customer Support
                      </h3>
                    </div>
                  </div>

                  <p className="mb-4 text-sm leading-relaxed text-[#4e5a56]">
                    For assistance relating to our platform and services,
                    including:
                  </p>

                  <ul className="mb-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {customerSupportItems.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 rounded-xl border border-neutral-200/80 bg-white px-3.5 py-2.5 text-xs font-medium text-[#22312c]"
                      >
                        <CheckCircle2
                          size={14}
                          className="mt-0.5 shrink-0 text-[#4e7c10]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-start gap-2.5 rounded-2xl border border-[#d8f1a8] bg-[#f4fce7] p-3.5 text-xs leading-relaxed text-[#13231e]">
                  <Info size={15} className="mt-0.5 shrink-0 text-[#4e7c10]" />
                  <span>
                    Customers should mention their{" "}
                    <strong>registered mobile number</strong> and{" "}
                    <strong>Order ID</strong>, where applicable, when contacting
                    customer support.
                  </span>
                </div>
              </div>

              {/* Vendor & Restaurant Partnership */}
              <div className="flex flex-col justify-between rounded-3xl border border-neutral-200 bg-[#f9faf9] p-7 sm:p-8">
                <div>
                  <div className="mb-4 flex items-center gap-3.5">
                    <div className="grid h-11 w-11 place-items-center rounded-xl border border-[#d8f1a8] bg-[#f4fce7] text-[#3f6a0c]">
                      <Store size={20} />
                    </div>
                    <div>
                      <span className="block text-[10px] font-bold uppercase tracking-[1.6px] text-[#4e7c10]">
                        Partner Onboarding
                      </span>
                      <h3 className="font-[var(--font-heading)] text-xl font-extrabold text-[#13231e]">
                        Vendor &amp; Restaurant Partnership
                      </h3>
                    </div>
                  </div>

                  <p className="mb-4 text-sm leading-relaxed text-[#4e5a56]">
                    Interested vendors, restaurants and food businesses can
                    contact us regarding:
                  </p>

                  <ul className="mb-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {vendorPartnershipItems.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 rounded-xl border border-neutral-200/80 bg-white px-3.5 py-2.5 text-xs font-medium text-[#22312c]"
                      >
                        <CheckCircle2
                          size={14}
                          className="mt-0.5 shrink-0 text-[#4e7c10]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-xs">
                  <span className="font-medium text-[#4e5a56]">
                    Explore our partner ecosystem
                  </span>
                  <Link
                    href="/partner"
                    className="inline-flex items-center gap-1.5 font-bold text-[#13231e] hover:text-[#4e7c10]"
                  >
                    Partner With Us
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>

            {/* Row 2: Delivery, Technology/Collaboration, Privacy, Grievance */}
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {/* Delivery Partner Enquiries */}
              <div className="rounded-3xl border border-neutral-200 bg-white p-7 transition-all hover:border-[#b8f34b]">
                <div className="mb-4 flex items-center gap-3.5">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#f4fce7] text-[#3f6a0c]">
                    <Truck size={20} />
                  </div>
                  <h3 className="font-[var(--font-heading)] text-lg font-extrabold text-[#13231e]">
                    Delivery Partner Enquiries
                  </h3>
                </div>
                <p className="mb-4 text-sm leading-relaxed text-[#4e5a56]">
                  Individuals interested in joining our delivery network or
                  existing delivery partners seeking operational assistance may
                  contact:
                </p>
                <a
                  href="mailto:talktous@clanurban.in"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#13231e] hover:text-[#4e7c10]"
                >
                  <Mail size={15} className="text-[#4e7c10]" />
                  talktous@clanurban.in
                </a>
              </div>

              {/* Technology & Business Collaboration */}
              <div className="rounded-3xl border border-neutral-200 bg-white p-7 transition-all hover:border-[#b8f34b]">
                <div className="mb-4 flex items-center gap-3.5">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#f4fce7] text-[#3f6a0c]">
                    <Cpu size={20} />
                  </div>
                  <h3 className="font-[var(--font-heading)] text-lg font-extrabold text-[#13231e]">
                    Technology &amp; Business Collaboration
                  </h3>
                </div>
                <p className="mb-4 text-sm leading-relaxed text-[#4e5a56]">
                  For technology partnerships, software services, business
                  proposals, strategic collaborations and other corporate
                  opportunities:
                </p>
                <div className="text-sm">
                  <span className="text-xs font-semibold text-[#4e5a56]">
                    Business Collaboration Email:{" "}
                  </span>
                  <a
                    href="mailto:talktous@clanurban.in"
                    className="font-bold text-[#13231e] hover:text-[#4e7c10]"
                  >
                    talktous@clanurban.in
                  </a>
                </div>
              </div>

              {/* Privacy & Data Protection */}
              <div className="rounded-3xl border border-neutral-200 bg-white p-7 transition-all hover:border-[#b8f34b]">
                <div className="mb-4 flex items-center gap-3.5">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#f4fce7] text-[#3f6a0c]">
                    <ShieldCheck size={20} />
                  </div>
                  <h3 className="font-[var(--font-heading)] text-lg font-extrabold text-[#13231e]">
                    Privacy &amp; Data Protection
                  </h3>
                </div>
                <p className="mb-3 text-sm leading-relaxed text-[#4e5a56]">
                  For enquiries relating to personal data, privacy, consent
                  withdrawal, data correction, deletion requests or other data
                  protection matters:
                </p>
                <p className="text-sm leading-relaxed text-[#22312c]">
                  Please refer to our{" "}
                  <strong className="font-semibold text-[#13231e]">
                    Privacy Policy &amp; Data Protection Notice
                  </strong>{" "}
                  for further information about how we collect, use and protect
                  personal data.
                </p>
              </div>

              {/* Grievance Redressal */}
              <div className="rounded-3xl border border-neutral-200 bg-white p-7 transition-all hover:border-[#b8f34b]">
                <div className="mb-4 flex items-center gap-3.5">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#f4fce7] text-[#3f6a0c]">
                    <Scale size={20} />
                  </div>
                  <h3 className="font-[var(--font-heading)] text-lg font-extrabold text-[#13231e]">
                    Grievance Redressal
                  </h3>
                </div>
                <p className="mb-3 text-sm leading-relaxed text-[#4e5a56]">
                  For formal complaints relating to our website, applications,
                  services, transactions or other platform-related matters,
                  users may contact our designated Grievance Officer.
                </p>
                <div className="mb-3 text-sm">
                  <span className="text-xs font-semibold text-[#4e5a56]">
                    Grievance Email:{" "}
                  </span>
                  <a
                    href="mailto:talktous@clanurban.in"
                    className="font-bold text-[#13231e] hover:text-[#4e7c10]"
                  >
                    talktous@clanurban.in
                  </a>
                </div>
                <p className="text-xs leading-relaxed text-[#4e5a56]">
                  Consumer complaints shall be acknowledged and addressed in
                  accordance with applicable laws and the Company&apos;s Terms
                  &amp; Conditions.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. CONTACT FORM + TALK TO US / REGISTERED OFFICE */}
        <section
          id="contact-form"
          className="border-y border-neutral-200/80 bg-[#f9faf9] py-16 lg:py-20"
        >
          <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-8 px-5 lg:grid-cols-[0.85fr_1.15fr]">
            {/* Left Talk To Us & Registered Office */}
            <div id="talk-to-us" className="flex flex-col gap-6">
              <div className="rounded-3xl bg-[#13231e] p-8 text-white shadow-[0_24px_55px_-16px_rgba(19,35,30,0.25)]">
                <span className="mb-2 block text-xs font-bold uppercase tracking-[2px] text-[#b8f34b]">
                  Talk To Us
                </span>
                <h2 className="mb-6 font-[var(--font-heading)] text-2xl font-extrabold leading-snug text-white">
                  CLAN URBAN (OPC) PRIVATE LIMITED
                </h2>

                <div className="space-y-5 text-sm text-neutral-300">
                  <div className="flex items-start gap-3">
                    <MapPin
                      size={18}
                      className="mt-0.5 shrink-0 text-[#b8f34b]"
                    />
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-neutral-400">
                        Registered Office Address
                      </span>
                      <p className="mt-1 leading-relaxed text-neutral-200">
                        Clan Urban (OPC) Private Limited
                        <br />
                        Road No-1b, Basant Vihar, Harmu Housing Colony,
                        <br />
                        Ranchi, Jharkhand 834002, India
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Globe
                      size={18}
                      className="mt-0.5 shrink-0 text-[#b8f34b]"
                    />
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-neutral-400">
                        Website
                      </span>
                      <a
                        href="https://www.clanurban.in"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 inline-block font-medium text-white hover:underline"
                      >
                        www.clanurban.in
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail
                      size={18}
                      className="mt-0.5 shrink-0 text-[#b8f34b]"
                    />
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-neutral-400">
                        Email
                      </span>
                      <a
                        href="mailto:talktous@clanurban.in"
                        className="mt-0.5 inline-block font-medium text-white hover:underline"
                      >
                        talktous@clanurban.in
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* We Look Forward to Connecting With You */}
              <div className="rounded-3xl border border-neutral-200 bg-white p-7 sm:p-8">
                <div className="mb-2.5 inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[2px] text-[#4e7c10] before:h-[2.5px] before:w-6 before:rounded-full before:bg-[#b8f34b] before:content-['']">
                  We Look Forward To Connecting With You
                </div>
                <p className="mb-5 text-[15px] leading-[1.75] text-[#4e5a56]">
                  Whether you want to explore our services, join our business
                  network or discuss a new collaboration, we welcome your
                  enquiry.
                </p>
                <div className="border-t border-neutral-100 pt-4 text-xs font-bold text-[#13231e]">
                  Connecting Businesses. Empowering Communities. Building
                  Digital Experiences.
                </div>
              </div>
            </div>

            {/* Right Interactive Contact Form */}
            <ContactForm />
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

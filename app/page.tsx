import Link from "next/link";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import {
  ArrowRight,
  ChevronDown,
  CheckCircle2,
  Smartphone,
  Store,
  Bike,
  BarChart3,
  Cloud,
  ShieldCheck,
  Rocket,
  Gem,
  Heart,
  Users,
  Zap,
  Handshake,
  Award,
  Snowflake,
  Eye,
  Mail,
  MapPin,
  Leaf,
  Layers,
  Network,
  Drumstick,
  Truck,
  BadgeCheck,
  ChefHat,
  Soup,
  Fish,
  Egg,
  Utensils,
  Waves,
  Briefcase,
  Headset,
} from "lucide-react";

const clanFreshFeatures = [
  "Chicken, Fish, Mutton",
  "Hygienic & Fresh Cuts",
  "30-Minute Delivery*",
  "100% FSSAI Compliant",
];

const tanggyFeatures = [
  "Biryani (All Types)",
  "Mutton Rice",
  "Chicken Rice",
  "Fish Rice",
  "Egg Rice",
  "South Indian Dishes",
];

const productCategories = [
  {
    name: "Fresh Chicken",
    description:
      "Explore fresh chicken and hygienic, kitchen-ready cuts for everyday meals.",
    image: "/images/clan-urban-fresh-chicken.jpg",
    href: "/products",
  },
  {
    name: "Fresh Mutton",
    description:
      "Discover tender mutton cuts curated for traditional and special recipes.",
    image: "/images/clan-urban-fresh-mutton.jpg",
    href: "/products",
  },
  {
    name: "Fresh Fish",
    description:
      "Explore fresh fish and seafood varieties for a range of delicious dishes.",
    image: "/images/clan-urban-fresh-fish.jpg",
    href: "/products",
  },
];

const commitmentItems = [
  {
    title: "Quality Focus",
    description:
      "A commitment to making consistent product quality a core pillar of the Clan Urban brand.",
    image: "/images/home/commitment/quality-focus.jpg",
    Icon: ShieldCheck,
  },
  {
    title: "Freshness Awareness",
    description:
      "Recognising the importance of temperature-controlled storage and hygienic handling.",
    image: "/images/home/commitment/freshness-awareness.jpg",
    Icon: Leaf,
  },
  {
    title: "Customer First",
    description:
      "Clear communication and a responsive, customer-focused approach in every interaction.",
    image: "/images/home/commitment/customer-first.jpg",
    Icon: Users,
  },
  {
    title: "Transparency",
    description:
      "Helping customers clearly understand our products, sourcing, and brand standards.",
    image: "/images/home/commitment/transparency.jpg",
    Icon: Eye,
  },
];

const approachSteps = [
  {
    step: "01",
    title: "Product Awareness",
    description:
      "Clear, accessible information about product categories, cuts, and preparation.",
    image: "/images/home/approach/product-awareness.png",
  },
  {
    step: "02",
    title: "Quality Considerations",
    description:
      "Dedicated attention to quality standards, cold-chain care, and appropriate handling.",
    image: "/images/home/approach/quality-considerations.png",
  },
  {
    step: "03",
    title: "Customer Communication",
    description:
      "Making it effortless for customers to connect with us and receive reliable support.",
    image: "/images/home/approach/customer-communication.png",
  },
];

const techItems = [
  { label: "Customer Apps", Icon: Smartphone },
  { label: "Vendor Portal", Icon: Store },
  { label: "Delivery Management", Icon: Bike },
  { label: "Admin Dashboard", Icon: BarChart3 },
  { label: "Scalable Cloud Platform", Icon: Cloud },
  { label: "Secure & Reliable Transactions", Icon: ShieldCheck },
];

const vmvItems = [
  {
    title: "Our Vision",
    text: "To become India's most trusted food-tech company.",
    Icon: Rocket,
  },
  {
    title: "Our Mission",
    text: "To deliver fresh, safe and delicious food with technology.",
    Icon: Gem,
  },
  {
    title: "Our Values",
    text: "Quality | Innovation | Customer First",
    Icon: Heart,
  },
];

const trustPillars = [
  { title: "Our Promise", sub: "Freshness & Quality", Icon: Users },
  { title: "Fast Delivery", sub: "In 30 Minutes", Icon: Zap },
  { title: "Food Safety", sub: "100% Compliant", Icon: ShieldCheck },
  { title: "Growing Together", sub: "With Our Partners", Icon: Handshake },
];

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="bg-white text-cu-ink">
        {/* 1. HERO SECTION */}
        <section id="home" className="relative overflow-hidden bg-[#f7fcf2]">
          {/* Soft organic lime/mint ambient washes on edges */}
          <div
            className="pointer-events-none absolute -left-32 top-1/4 h-[420px] w-[420px] rounded-full bg-[#b8f34b]/20 blur-[90px]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -right-24 -top-20 h-[440px] w-[440px] rounded-full bg-[#a8f034]/20 blur-[95px]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 right-12 h-[320px] w-[320px] rounded-full bg-[#8be824]/15 blur-[85px]"
            aria-hidden="true"
          />

          {/* Soft out-of-focus foreground foliage accents (bottom-left & bottom-right) */}
          <svg
            viewBox="0 0 120 120"
            className="pointer-events-none absolute -bottom-6 -left-6 z-20 hidden h-28 w-28 rotate-12 opacity-65 blur-[5px] lg:block"
            aria-hidden="true"
          >
            <path
              d="M10 110 C15 55, 45 20, 105 15 C95 70, 65 105, 10 110 Z"
              fill="#6cc438"
            />
          </svg>
          <svg
            viewBox="0 0 140 140"
            className="pointer-events-none absolute -bottom-8 -right-4 z-20 hidden h-36 w-36 -rotate-12 opacity-70 blur-[5px] lg:block"
            aria-hidden="true"
          >
            <path
              d="M20 125 C25 65, 58 25, 125 20 C115 80, 82 118, 20 125 Z"
              fill="#5bb331"
            />
            <path
              d="M5 130 C18 85, 48 58, 95 55 C85 98, 55 125, 5 130 Z"
              fill="#7fd43f"
            />
          </svg>

          <div className="relative mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-7 px-4 py-8 sm:gap-8 sm:px-5 sm:py-10 lg:grid-cols-[0.88fr_1.12fr] lg:gap-8 lg:px-8 lg:py-12">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-neutral-200/90 bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-[1.3px] text-[#3f4c47] shadow-xs sm:mb-5 sm:px-3.5 sm:text-[11px] sm:tracking-[1.8px]">
                <span
                  className="inline-flex items-end gap-[2px]"
                  aria-hidden="true"
                >
                  <span className="h-2 w-[2.5px] rounded-full bg-[#9ce22b]" />
                  <span className="h-3 w-[2.5px] rounded-full bg-[#9ce22b]" />
                  <span className="h-4 w-[2.5px] rounded-full bg-[#9ce22b]" />
                </span>
                Clan Urban (OPC) Private Limited
              </div>

              <h1 className="mb-4 font-[var(--font-heading)] text-[31px] font-extrabold leading-[1.1] tracking-[-1px] text-[#13231e] sm:mb-5 sm:text-[46px] sm:leading-[1.06] sm:tracking-[-1.5px] lg:text-[52px]">
                Reimagining the Way{" "}
                <span className="block">
                  India{" "}
                  <span className="relative z-10 inline-block">
                    Buys Food.
                    <span
                      className="absolute bottom-1 left-0 -z-10 h-3 w-full -rotate-1 rounded-full bg-gradient-to-r from-[#b8f34b]/85 via-[#a8f034]/80 to-[#b8f34b]/50 sm:h-3.5"
                      aria-hidden="true"
                    />
                  </span>
                </span>
              </h1>

              <p className="mb-6 max-w-[490px] text-[14.5px] leading-[1.65] text-[#52605b] sm:mb-7 sm:text-[15.5px] sm:leading-[1.7]">
                Clan Urban Private Limited is a technology-driven food commerce
                company building consumer brands, digital platforms and
                connected food ecosystems.
              </p>

              <div className="flex flex-wrap items-center gap-3 sm:gap-3.5">
                <a
                  href="#businesses"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#b6f342] to-[#98e722] px-6 py-3 text-sm font-extrabold text-[#13231e] shadow-[0_12px_26px_-6px_rgba(152,231,34,0.75)] transition-all hover:-translate-y-0.5 hover:brightness-95 sm:w-auto sm:px-7 sm:py-3.5"
                >
                  Explore Our Brands
                  <ArrowRight size={16} />
                </a>

                <a
                  href="#about"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-neutral-300/80 bg-white px-6 py-3 text-sm font-semibold text-[#13231e] shadow-2xs transition-all hover:border-[#13231e]/40 sm:w-auto sm:py-3.5"
                >
                  Know More About Us
                  <ChevronDown size={16} />
                </a>
              </div>

              {/* Hero Bottom Feature Strip */}
              <div className="mt-6 grid max-w-[530px] grid-cols-3 gap-2 border-t border-neutral-200/70 pt-4 sm:mt-8 sm:gap-0 sm:border-t-0 sm:pt-2 sm:divide-x sm:divide-neutral-200/80">
                <div className="flex flex-col items-center gap-1.5 text-center sm:flex-row sm:gap-3 sm:pr-4 sm:text-left">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-[#ebfcd4] text-[#2a6b24] sm:h-9 sm:w-9">
                    <Leaf size={16} />
                  </span>
                  <span className="text-[11px] font-bold leading-snug text-[#13231e] sm:text-[12.5px]">
                    Food Commerce
                    <br />
                    &amp; Brands
                  </span>
                </div>

                <div className="flex flex-col items-center gap-1.5 text-center sm:flex-row sm:gap-3 sm:px-4 sm:text-left">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-[#ebfcd4] text-[#2a6b24] sm:h-9 sm:w-9">
                    <Layers size={16} />
                  </span>
                  <span className="text-[11px] font-bold leading-snug text-[#13231e] sm:text-[12.5px]">
                    Technology
                    <br />
                    Platforms
                  </span>
                </div>

                <div className="flex flex-col items-center gap-1.5 text-center sm:flex-row sm:gap-3 sm:pl-4 sm:text-left">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-[#ebfcd4] text-[#2a6b24] sm:h-9 sm:w-9">
                    <Network size={16} />
                  </span>
                  <span className="text-[11px] font-bold leading-snug text-[#13231e] sm:text-[12.5px]">
                    Connected
                    <br />
                    Food Ecosystems
                  </span>
                </div>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[700px] px-2 pb-3 pt-1 sm:px-0 lg:mx-0 lg:max-w-none">
              <svg
                viewBox="-12 0 632 420"
                className="h-auto w-full overflow-visible drop-shadow-[0_24px_45px_rgba(19,35,30,0.14)]"
                role="img"
                aria-label="Fresh chicken, mutton, and seafood with modern Indian city skyline"
              >
                <defs>
                  <clipPath id="hero-trapezoid-clip">
                    <path d="M 118 82 Q 80 88 70 126 L 24 304 Q 16 342 54 346 L 474 390 Q 512 394 522 354 L 570 68 Q 578 26 536 32 Z" />
                  </clipPath>
                </defs>

                {/* 1. Middle-left lime lobe matching right-side shade */}
                <path
                  d="M 56 136 Q -6 144 -6 196 L -4 252 Q -2 294 42 296 L 74 282 L 84 142 Z"
                  fill="#d2f988"
                  opacity="0.88"
                />

                {/* 2. Bottom-left/center lime curve peeking out */}
                <path
                  d="M 60 334 Q 70 392 152 386 L 340 370 L 328 342 Z"
                  fill="#90eb26"
                />

                {/* 3. Top-right soft pale-lime backing corner */}
                <path
                  d="M 336 56 L 548 10 Q 590 4 592 44 L 582 146 Q 578 172 550 162 L 520 60 Z"
                  fill="#d2f988"
                  opacity="0.88"
                />

                {/* Curved lime vine stems */}
                <path
                  d="M 22 142 C 38 92, 80 76, 118 62"
                  fill="none"
                  stroke="#9ce82c"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  d="M 548 196 C 590 202, 596 292, 546 348"
                  fill="none"
                  stroke="#b5f547"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />

                {/* Clipped hero image */}
                <image
                  href="/images/home/hero-food-skyline.jpg"
                  x="14"
                  y="24"
                  width="568"
                  height="376"
                  preserveAspectRatio="xMidYMid slice"
                  clipPath="url(#hero-trapezoid-clip)"
                />

                {/* Crisp white border around clipped image */}
                <path
                  d="M 118 82 Q 80 88 70 126 L 24 304 Q 16 342 54 346 L 474 390 Q 512 394 522 354 L 570 68 Q 578 26 536 32 Z"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="6"
                />

                {/* Top-left large leaf */}
                <g transform="translate(108, 26) rotate(-14)">
                  <path
                    d="M 2 44 C 4 18, 22 4, 48 4 C 44 28, 28 44, 2 44 Z"
                    fill="#4da528"
                  />
                  <path
                    d="M 4 42 C 18 30, 32 18, 46 6"
                    stroke="#c8f96b"
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                  />
                </g>

                {/* Mid-left small leaf */}
                <g transform="translate(8, 128) rotate(-25)">
                  <path
                    d="M 2 22 C 3 9, 12 2, 24 2 C 22 14, 14 22, 2 22 Z"
                    fill="#6cc438"
                  />
                </g>

                {/* Top-right small leaf */}
                <g transform="translate(584, 92) rotate(28)">
                  <path
                    d="M 2 22 C 4 8, 14 2, 26 3 C 23 16, 14 23, 2 22 Z"
                    fill="#60b832"
                  />
                </g>

                {/* Bottom-right leaf */}
                <g transform="translate(538, 324) rotate(12)">
                  <path
                    d="M 2 40 C 4 16, 22 4, 46 4 C 42 28, 26 40, 2 40 Z"
                    fill="#58b32f"
                  />
                  <path
                    d="M 4 38 C 16 28, 30 16, 44 6"
                    stroke="#d9f99d"
                    strokeWidth="1.8"
                    fill="none"
                    strokeLinecap="round"
                  />
                </g>
              </svg>

              {/* Floating Operating Brands badge */}
              <div className="relative z-20 mx-auto -mt-3 flex w-fit items-center gap-3 rounded-2xl border border-white/15 bg-[#0f3a26] px-4 py-2.5 text-white shadow-xl sm:absolute sm:bottom-11 sm:-left-2 sm:mx-0 sm:mt-0 sm:inline-flex">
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
                    Operating Brands
                  </span>
                  <span className="text-xs font-semibold text-white">
                    Clan Fresh &amp; Tanggy
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. OUR BUSINESSES */}
        <section
          id="businesses"
          className="relative overflow-hidden bg-white py-14 sm:py-16"
        >
          {/* Soft organic top-left & top-right ambient wave glows */}
          <div
            className="pointer-events-none absolute -left-20 -top-24 h-52 w-[420px] -rotate-6 rounded-full bg-[#d8f9a4]/45 blur-2xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -right-16 -top-20 h-60 w-[440px] rotate-12 rounded-full bg-[#ccf684]/55 blur-2xl"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-[1320px] px-5 lg:px-8">
            <div className="mb-8 text-center">
              <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-neutral-200/90 bg-white px-4 py-1 text-[12px] font-bold uppercase tracking-[1.8px] text-[#3f4c47] shadow-xs">
                <span
                  className="inline-flex items-end gap-[2px]"
                  aria-hidden="true"
                >
                  <span className="h-2 w-[2.5px] rounded-full bg-[#8be422]" />
                  <span className="h-3 w-[2.5px] rounded-full bg-[#8be422]" />
                  <span className="h-4 w-[2.5px] rounded-full bg-[#8be422]" />
                </span>
                OUR BUSINESSES
              </div>

              <h2 className="font-[var(--font-heading)] text-[28px] font-extrabold leading-tight tracking-[-0.8px] text-cu-ink sm:text-[38px]">
                One Company. Multiple{" "}
                <span className="relative z-10 inline-block text-[#1b5e20]">
                  Food Experiences.
                  <svg
                    viewBox="0 0 260 14"
                    className="pointer-events-none absolute -bottom-1 left-0 -z-10 h-3 w-full"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M 2 9 Q 130 1 258 8"
                      fill="none"
                      stroke="#98e722"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h2>
              <p className="mt-1.5 text-[15.5px] leading-relaxed text-cu-muted">
                Different consumer needs, connected through technology and a
                unified vision.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              {/* CLAN FRESH CARD */}
              <article className="grid min-h-[340px] grid-cols-1 overflow-hidden rounded-[24px] border border-neutral-200/75 bg-white shadow-[0_16px_42px_-12px_rgba(19,35,30,0.12)] sm:grid-cols-[1.08fr_0.92fr]">
                {/* Left Visual + Curved Dark Green Header */}
                <div className="relative flex min-h-[280px] flex-col overflow-hidden bg-[#124d21]">
                  {/* Curved dark green top banner */}
                  <div className="relative z-10 w-[86%] rounded-br-[44px] bg-gradient-to-br from-[#0e491c] via-[#175e28] to-[#237d35] px-5 pb-3 pt-3 text-center text-white shadow-md">
                    <div className="flex items-center justify-center gap-2">
                      <Leaf size={20} className="text-[#a8f034]" />
                      <strong className="font-[var(--font-heading)] text-[26px] font-black leading-none tracking-[-0.4px]">
                        Clan Fresh<sup className="text-xs font-bold">™</sup>
                      </strong>
                    </div>
                    <span className="mt-1 block text-[12.5px] font-medium text-white/90">
                      Freshness &amp; Hygiene
                    </span>
                  </div>

                  {/* Full food image below banner */}
                  <div className="relative -mt-3 flex-1 overflow-hidden">
                    <img
                      src="/images/home/clan-fresh-chicken.jpg"
                      alt="Clan Fresh hygienic raw chicken cuts"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>

                  {/* Curved S-wave divider on right edge of image */}
                  <svg
                    viewBox="0 0 64 300"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute right-0 top-0 z-10 hidden h-full w-14 sm:block"
                    aria-hidden="true"
                  >
                    <path
                      d="M 16 0 C 62 75, 4 205, 28 300 L 64 300 L 64 0 Z"
                      fill="#ffffff"
                    />
                    <path
                      d="M 16 0 C 62 75, 4 205, 28 300"
                      fill="none"
                      stroke="#7ee018"
                      strokeWidth="5"
                    />
                  </svg>
                </div>

                {/* Right Content */}
                <div className="flex min-w-0 flex-col justify-between bg-gradient-to-br from-white via-white to-[#f6fcf0] px-6 py-6 sm:pl-3 sm:pr-6">
                  <div>
                    <h3 className="mb-4 font-[var(--font-heading)] text-[22px] font-extrabold leading-snug text-[#13231e]">
                      Fresh Meat &amp; Seafood at Your Doorstep
                    </h3>
                    <ul className="mb-6 flex flex-col gap-3">
                      {clanFreshFeatures.map((item, idx) => {
                        const Icon =
                          idx === 0
                            ? Drumstick
                            : idx === 1
                              ? ShieldCheck
                              : idx === 2
                                ? Truck
                                : BadgeCheck;
                        return (
                          <li
                            key={item}
                            className="flex items-center gap-3 text-[15.5px] font-semibold text-[#1c2b25]"
                          >
                            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#e8fcd0] text-[#2a6b24]">
                              <Icon size={15} aria-hidden="true" />
                            </span>
                            <span>{item}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  <div>
                    <Link
                      href="/businesses/clan-fresh"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#164a22] to-[#246e34] px-7 py-3 text-[14.5px] font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:brightness-110 sm:w-auto"
                    >
                      Explore Clan Fresh
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </article>

              {/* TANGGY CARD */}
              <article className="grid min-h-[340px] grid-cols-1 overflow-hidden rounded-[24px] border border-neutral-200/75 bg-gradient-to-br from-[#fffdf9] via-[#fdf3e6] to-[#fae7d0] shadow-[0_16px_42px_-12px_rgba(19,35,30,0.12)] sm:grid-cols-[1.08fr_0.92fr]">
                {/* Left Visual + Curved Purple Header */}
                <div className="relative flex min-h-[280px] flex-col overflow-hidden bg-[#4e156b]">
                  {/* Curved purple top banner */}
                  <div className="relative z-10 mx-3 mt-2.5 rounded-t-[18px] rounded-b-[30px] bg-gradient-to-br from-[#521473] via-[#661d8c] to-[#7c27a6] px-4 pb-2.5 pt-2.5 text-center text-white shadow-md">
                    <div className="flex items-center justify-center gap-2">
                      <ChefHat size={20} className="text-[#ffd27d]" />
                      <strong className="font-[var(--font-heading)] text-[26px] font-black leading-none tracking-[-0.4px]">
                        Tanggy<sup className="text-xs font-bold">™</sup>
                      </strong>
                    </div>
                    <span className="mt-0.5 block text-[12px] font-medium text-white/90">
                      Authentic Meals from Local Kitchens
                    </span>
                  </div>

                  {/* Full food image below banner */}
                  <div className="relative -mt-3 flex-1 overflow-hidden">
                    <img
                      src="/images/home/tanggy-biryani.jpg"
                      alt="Tanggy authentic biryani and local kitchen meals"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>

                  {/* Curved S-wave divider on right edge of image */}
                  <svg
                    viewBox="0 0 64 300"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute right-0 top-0 z-10 hidden h-full w-14 sm:block"
                    aria-hidden="true"
                  >
                    <path
                      d="M 16 0 C 62 75, 4 205, 28 300 L 64 300 L 64 0 Z"
                      fill="#fef8f0"
                    />
                    <path
                      d="M 16 0 C 62 75, 4 205, 28 300"
                      fill="none"
                      stroke="#f5c68c"
                      strokeWidth="5"
                    />
                  </svg>
                </div>

                {/* Right Content */}
                <div className="flex min-w-0 flex-col justify-between px-6 py-6 sm:pl-3 sm:pr-6">
                  <div>
                    <ul className="mb-5 flex flex-col gap-2.5">
                      {tanggyFeatures.map((item, idx) => {
                        const Icon =
                          idx === 0
                            ? Soup
                            : idx === 1
                              ? Drumstick
                              : idx === 2
                                ? Drumstick
                                : idx === 3
                                  ? Fish
                                  : idx === 4
                                    ? Egg
                                    : Utensils;
                        return (
                          <li
                            key={item}
                            className="flex items-center gap-3 text-[15.5px] font-semibold text-[#1c2b25]"
                          >
                            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#f4e8fb] text-[#661d8c]">
                              <Icon size={15} aria-hidden="true" />
                            </span>
                            <span>{item}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  <div>
                    <Link
                      href="/businesses/tanggy"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#5d1882] to-[#7924a3] px-7 py-3 text-[14.5px] font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:brightness-110 sm:w-auto"
                    >
                      Explore Tanggy
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* 3. OUR PRODUCT CATEGORIES */}
        <section
          id="categories"
          className="relative overflow-hidden bg-gradient-to-b from-[#f6fcef] via-[#f8fdf4] to-[#f4fceb] py-8 sm:py-10"
        >
          {/* Soft organic lime background waves & glows */}
          <div
            className="pointer-events-none absolute -left-24 -top-16 h-64 w-96 -rotate-12 rounded-full bg-[#ccf684]/45 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -right-20 top-1/4 h-80 w-80 rounded-full bg-[#d8f9a4]/45 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-20 right-0 h-64 w-96 rounded-full bg-[#ccf684]/40 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-[1240px] px-5 lg:px-8">
            <div className="mb-6 text-center">
              <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-neutral-200/90 bg-white px-4 py-1 text-[12.5px] font-bold uppercase tracking-[1.8px] text-[#3f4c47] shadow-xs">
                <span
                  className="inline-flex items-end gap-[2px]"
                  aria-hidden="true"
                >
                  <span className="h-2 w-[2.5px] rounded-full bg-[#8be422]" />
                  <span className="h-3 w-[2.5px] rounded-full bg-[#8be422]" />
                  <span className="h-4 w-[2.5px] rounded-full bg-[#8be422]" />
                </span>
                OUR PRODUCT CATEGORIES
              </div>

              <h2 className="font-[var(--font-heading)] text-[28px] font-extrabold leading-tight tracking-[-0.8px] text-cu-ink sm:text-[38px]">
                Explore Our{" "}
                <span className="relative z-10 inline-block text-[#2e7d12]">
                  Food Range
                  <svg
                    viewBox="0 0 220 14"
                    className="pointer-events-none absolute -bottom-1 left-0 -z-10 h-3 w-full"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M 2 9 Q 110 1 218 8"
                      fill="none"
                      stroke="#98e722"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h2>
              <p className="mt-1.5 text-[15.5px] leading-relaxed text-cu-muted">
                Discover the categories that define the Clan Urban product
                range.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {productCategories.map((cat, idx) => {
                const CategoryIcon = idx === 1 ? Award : Fish;
                const highlights =
                  idx === 0
                    ? [
                        { label: "Farm Fresh", Icon: Leaf },
                        { label: "Hygienic Cuts", Icon: ShieldCheck },
                        { label: "Chilled & Safe", Icon: Snowflake },
                      ]
                    : idx === 1
                      ? [
                          { label: "Premium Quality", Icon: Award },
                          { label: "Expert Cuts", Icon: Utensils },
                          { label: "Rich in Nutrition", Icon: Leaf },
                        ]
                      : [
                          { label: "Ocean Fresh", Icon: Waves },
                          { label: "Clean & Safe", Icon: ShieldCheck },
                          { label: "Naturally Nutritious", Icon: Leaf },
                        ];

                return (
                  <article
                    key={cat.name}
                    className="group flex flex-col overflow-hidden rounded-[22px] border-2 border-[#98e722] bg-gradient-to-b from-white to-[#f9fef2] shadow-[0_16px_40px_-12px_rgba(152,231,34,0.3)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_48px_-12px_rgba(152,231,34,0.4)]"
                  >
                    {/* Top Image + Smooth Symmetrical Wave */}
                    <div className="relative h-36 overflow-hidden bg-neutral-100">
                      <img
                        src={cat.image}
                        alt={cat.name}
                        className="h-full w-full object-cover"
                      />

                      {/* Symmetrical upward arch wave with crisp lime accent */}
                      <svg
                        viewBox="0 0 400 32"
                        preserveAspectRatio="none"
                        className="pointer-events-none absolute -bottom-[3px] left-0 z-10 h-6 w-full"
                        aria-hidden="true"
                      >
                        <path
                          d="M 0 24 Q 200 -2 400 24 L 400 32 L 0 32 Z"
                          fill="#ffffff"
                        />
                        <path
                          d="M 0 24 Q 200 -2 400 24"
                          fill="none"
                          stroke="#8ee420"
                          strokeWidth="3.5"
                        />
                      </svg>
                    </div>

                    {/* Centered Circular Category Icon */}
                    <div className="relative z-20 -mt-7 flex justify-center">
                      <span className="grid h-14 w-14 place-items-center rounded-full border-4 border-white bg-[#eafcd4] text-[#1f5c23] shadow-sm">
                        {idx === 0 ? (
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.9"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="h-7 w-7"
                            aria-hidden="true"
                          >
                            <path d="M 8 4.5 L 8.5 2.6 L 9.7 3.6 L 10.8 2.6 L 10.8 4.6" />
                            <path d="M 7 6 L 4.8 6.8 L 7 7.8" />
                            <circle
                              cx="8.4"
                              cy="6"
                              r="0.5"
                              fill="currentColor"
                              stroke="none"
                            />
                            <path d="M 7 6 C 7 4.6 8.6 4 10 4.6 C 11 5.2 11 7 11.2 8.2 C 12.8 9.2 14.5 9.2 16 7.8 L 18 6 L 17.8 8.2 L 19.6 7.4 C 19.2 11.2 18.2 14.4 16 16.2 C 14.2 17.6 10.6 17.6 8.6 16.2 C 5.8 14.2 5.6 10 7 7.8" />
                            <path d="M 10.2 12 C 11.4 14 14 14 15.4 12" />
                            <path d="M 10.5 17.3 V 20.5 M 9 20.5 H 12" />
                            <path d="M 14 17.3 V 20.5 M 12.5 20.5 H 15.5" />
                          </svg>
                        ) : (
                          <CategoryIcon
                            size={28}
                            strokeWidth={2.2}
                            aria-hidden="true"
                          />
                        )}
                      </span>
                    </div>

                    {/* Card Content */}
                    <div className="flex flex-1 flex-col justify-between px-4 pb-4 pt-1.5 text-center">
                      <div>
                        <h3 className="mb-1 font-[var(--font-heading)] text-[21px] font-extrabold text-[#13231e]">
                          {cat.name}
                        </h3>
                        <p className="mb-2.5 text-[14px] leading-relaxed text-[#52605b]">
                          {cat.description}
                        </p>

                        {/* 3-Column Mini Highlights */}
                        <div className="mb-3 grid grid-cols-3 divide-x divide-neutral-200/80 border-t border-neutral-100 pt-2.5">
                          {highlights.map(({ label, Icon }) => (
                            <div
                              key={label}
                              className="flex flex-col items-center gap-1 px-1"
                            >
                              <Icon
                                size={18}
                                strokeWidth={2.3}
                                className="text-[#2e7d12]"
                                aria-hidden="true"
                              />
                              <span className="text-[12px] font-bold leading-tight text-[#1c2b25]">
                                {label}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <Link
                          href={cat.href}
                          className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#164a22] to-[#246e34] px-6 py-2 text-[14px] font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:brightness-110"
                        >
                          Learn More
                          <ArrowRight size={15} />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <p className="mt-5 text-center text-[13.5px] text-cu-muted">
              Product categories shown for brand information. Regional
              availability and cut selections may vary.
            </p>
          </div>
        </section>

        {/* 4. ABOUT CLAN URBAN + OUR APPROACH */}
        <section
          id="about"
          className="relative overflow-hidden bg-white py-14 sm:py-16"
        >
          {/* Soft top-left & sweeping bottom-right lime glows */}
          <div
            className="pointer-events-none absolute -left-24 -top-16 h-64 w-80 rounded-full bg-[#dff9b8]/55 blur-3xl"
            aria-hidden="true"
          />
          <svg
            viewBox="0 0 1440 160"
            preserveAspectRatio="none"
            className="pointer-events-none absolute bottom-0 left-0 h-28 w-full"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="about-bottom-wave"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#effce0" stopOpacity="0.2" />
                <stop offset="55%" stopColor="#d9fa9f" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#98e722" stopOpacity="0.85" />
              </linearGradient>
            </defs>
            <path
              d="M 560 160 C 780 95, 1020 145, 1240 85 C 1340 58, 1400 28, 1440 0 L 1440 160 Z"
              fill="url(#about-bottom-wave)"
            />
          </svg>

          <div className="relative mx-auto max-w-[1260px] px-5 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.06fr_1.06fr_0.94fr]">
              {/* Left Column: HQ Building Card */}
              <div className="relative h-[380px] overflow-hidden rounded-[24px] shadow-[0_18px_46px_-12px_rgba(19,35,30,0.16)] sm:h-[440px]">
                <img
                  src="/images/home/clan-urban-hq.jpg"
                  alt="Clan Urban Private Limited corporate building"
                  className="absolute inset-0 h-full w-full object-cover object-center"
                />

                {/* Curved dark green bottom overlay */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-r from-[#0c391d] via-[#104623] to-[#135229]/95 px-5 pb-4 pt-5 text-white [border-top-right-radius:110px_48px]">
                  <div className="border-l-[3px] border-[#98e722] pl-3.5">
                    <span className="block font-[var(--font-heading)] text-[16px] font-extrabold text-[#a8f034]">
                      A Technology-Driven Food Company
                    </span>
                    <p className="mt-1 text-[14px] leading-snug text-white/90">
                      Building trusted brands for India&apos;s food ecosystem.
                    </p>
                  </div>
                </div>
              </div>

              {/* Middle Column: Our Approach */}
              <div className="flex flex-col items-start justify-center py-2">
                <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#eefbe0] px-4 py-1.5 text-[12.5px] font-extrabold uppercase tracking-[1.6px] text-[#1a5324]">
                  <span
                    className="inline-flex items-end gap-[2px]"
                    aria-hidden="true"
                  >
                    <span className="h-2 w-[2.5px] rounded-full bg-[#8be422]" />
                    <span className="h-3 w-[2.5px] rounded-full bg-[#8be422]" />
                    <span className="h-4 w-[2.5px] rounded-full bg-[#8be422]" />
                  </span>
                  OUR APPROACH
                </div>

                <h2 className="mb-4 font-[var(--font-heading)] text-[32px] font-extrabold leading-[1.12] tracking-[-0.8px] text-[#0f3a20] sm:text-[40px]">
                  Fresh food starts with the right{" "}
                  <span className="relative z-10 inline-block">
                    approach.
                    <svg
                      viewBox="0 0 180 14"
                      className="pointer-events-none absolute -bottom-1 left-0 -z-10 h-3 w-full"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M 2 9 Q 90 1 178 8"
                        fill="none"
                        stroke="#98e722"
                        strokeWidth="5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </h2>

                <p className="mb-3.5 text-[16.5px] leading-[1.7] text-[#4e5a56]">
                  At Clan Urban, we combine food, technology and operational
                  excellence to build trusted, scalable and consumer-focused
                  brands.
                </p>
                <p className="mb-6 text-[16.5px] leading-[1.7] text-[#4e5a56]">
                  From sourcing and processing to delivery and experience, we
                  ensure freshness, quality and convenience at every step.
                </p>

                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0e491c] px-7 py-3 text-[15px] font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#0a3614]"
                >
                  Explore Our Approach
                  <ArrowRight size={16} />
                </Link>
              </div>

              {/* Right Column: 3 Stacked Pillar Cards */}
              <div className="flex flex-col gap-4">
                {[
                  {
                    title: "Quality First",
                    text: "Sourced, processed and delivered with strict quality standards.",
                    Icon: Leaf,
                  },
                  {
                    title: "Scalable Operations",
                    text: "A strong and efficient supply chain built for growth.",
                    Icon: Layers,
                  },
                  {
                    title: "Customer Focused",
                    text: "Delivering fresh, safe and great-tasting food experiences.",
                    Icon: Users,
                  },
                ].map(({ title, text, Icon }) => (
                  <div
                    key={title}
                    className="flex items-center gap-4 rounded-[18px] border border-neutral-200/75 bg-white px-5 py-4 shadow-[0_10px_28px_-10px_rgba(19,35,30,0.08)] transition-all hover:-translate-y-0.5 hover:border-[#98e722]/60"
                  >
                    <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-[#eefbe0] text-[#1e5a26]">
                      <Icon size={28} strokeWidth={2.5} aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="mb-0.5 font-[var(--font-heading)] text-[18px] font-extrabold text-[#0f3a20]">
                        {title}
                      </h3>
                      <p className="text-[14.5px] leading-snug text-[#52605b]">
                        {text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. OUR COMMITMENT */}
        <section
          id="commitment"
          className="relative overflow-hidden bg-gradient-to-b from-[#f6fcef] via-[#f8fdf4] to-[#f4fceb] py-14 sm:py-16"
        >
          {/* Soft ambient lime glows */}
          <div
            className="pointer-events-none absolute -left-24 -top-16 h-64 w-80 rounded-full bg-[#d8f9a4]/45 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-16 -right-20 h-64 w-80 rounded-full bg-[#ccf684]/45 blur-3xl"
            aria-hidden="true"
          />

          {/* Decorative top-left & bottom-right leaves */}
          <svg
            viewBox="0 0 64 64"
            className="pointer-events-none absolute left-4 top-6 hidden h-16 w-16 -rotate-12 opacity-90 drop-shadow-md lg:block"
            aria-hidden="true"
          >
            <path
              d="M 8 52 C 12 20, 32 6, 58 6 C 54 34, 38 50, 8 52 Z"
              fill="#5cb82f"
            />
            <path
              d="M 10 50 C 24 36, 40 22, 56 8"
              stroke="#c8f96b"
              strokeWidth="2.2"
              fill="none"
              strokeLinecap="round"
            />
          </svg>
          <svg
            viewBox="0 0 64 64"
            className="pointer-events-none absolute bottom-6 right-5 hidden h-14 w-14 rotate-12 opacity-90 drop-shadow-md lg:block"
            aria-hidden="true"
          >
            <path
              d="M 8 52 C 12 20, 32 6, 58 6 C 54 34, 38 50, 8 52 Z"
              fill="#64bf34"
            />
            <path
              d="M 10 50 C 24 36, 40 22, 56 8"
              stroke="#d9f99d"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
            />
          </svg>

          <div className="relative mx-auto max-w-[1260px] px-5 lg:px-8">
            <div className="mb-10 text-center">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#eefbe0] px-4 py-1.5 text-[12px] font-extrabold uppercase tracking-[1.8px] text-[#1a5324] shadow-2xs">
                <Handshake
                  size={15}
                  className="text-[#2e7d12]"
                  aria-hidden="true"
                />
                OUR COMMITMENT
              </div>

              <h2 className="font-[var(--font-heading)] text-[30px] font-extrabold leading-tight tracking-[-0.8px] text-[#0f3a20] sm:text-[40px]">
                What Matters to{" "}
                <span className="relative z-10 inline-block text-[#4ea424]">
                  Us.
                  <svg
                    viewBox="0 0 90 12"
                    className="pointer-events-none absolute -bottom-1 left-0 -z-10 h-2.5 w-full"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M 2 8 Q 45 1 88 7"
                      fill="none"
                      stroke="#5eb82a"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                    />
                  </svg>
                  <svg
                    viewBox="0 0 28 28"
                    className="pointer-events-none absolute -right-7 -top-3 h-6 w-6"
                    aria-hidden="true"
                  >
                    <path
                      d="M 6 14 L 12 4 M 12 18 L 22 10 M 14 23 L 24 20"
                      stroke="#3d8f1c"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h2>
              <p className="mt-2.5 text-[15.5px] leading-relaxed text-[#4e5a56]">
                The principles we want customers to associate with the Clan
                Urban brand.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {commitmentItems.map(({ title, description, image, Icon }) => (
                <article
                  key={title}
                  className="group flex flex-col overflow-hidden rounded-[22px] border border-neutral-200/80 bg-white shadow-[0_14px_36px_-12px_rgba(19,35,30,0.1)] transition-all duration-300 hover:-translate-y-1 hover:border-[#98e722] hover:shadow-[0_20px_44px_-12px_rgba(152,231,34,0.28)]"
                >
                  {/* Top Image + Symmetrical Upward Arch Wave */}
                  <div className="relative h-40 overflow-hidden bg-neutral-100">
                    <img
                      src={image}
                      alt={title}
                      className="h-full w-full object-cover"
                    />
                    <svg
                      viewBox="0 0 400 32"
                      preserveAspectRatio="none"
                      className="pointer-events-none absolute -bottom-[3px] left-0 z-10 h-6 w-full"
                      aria-hidden="true"
                    >
                      <path
                        d="M 0 24 Q 200 -2 400 24 L 400 32 L 0 32 Z"
                        fill="#ffffff"
                      />
                      <path
                        d="M 0 24 Q 200 -2 400 24"
                        fill="none"
                        stroke="#8ee420"
                        strokeWidth="3.5"
                      />
                    </svg>
                  </div>

                  {/* Centered Rounded-Square Lime Icon Badge */}
                  <div className="relative z-20 -mt-7 flex justify-center">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl border-2 border-[#a8f034] bg-[#eafcd4] text-[#1f5c23] shadow-sm">
                      <Icon size={26} strokeWidth={2.2} aria-hidden="true" />
                    </span>
                  </div>

                  {/* Centered Card Content */}
                  <div className="flex flex-1 flex-col px-5 pb-6 pt-3 text-center">
                    <h3 className="mb-2 font-[var(--font-heading)] text-[19px] font-extrabold text-[#0f3a20]">
                      {title}
                    </h3>
                    <p className="text-[13.5px] leading-relaxed text-[#52605b]">
                      {description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. OUR APPROACH */}
        <section
          id="approach"
          className="relative overflow-hidden bg-white py-8 sm:py-10"
        >
          {/* Soft ambient lime glows */}
          <div
            className="pointer-events-none absolute -left-24 -top-16 h-64 w-80 rounded-full bg-[#d8f9a4]/45 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-16 -right-20 h-64 w-80 rounded-full bg-[#ccf684]/45 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-[1240px] px-5 lg:px-8">
            <div className="mx-auto mb-6 max-w-[700px] text-center">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#eefbe0] px-4 py-1.5 text-[12px] font-extrabold uppercase tracking-[1.8px] text-[#1a5324] shadow-2xs">
                <Layers
                  size={15}
                  className="text-[#2e7d12]"
                  aria-hidden="true"
                />
                OUR APPROACH
              </div>

              <h2 className="font-[var(--font-heading)] text-[30px] font-extrabold leading-tight tracking-[-0.8px] text-[#0f3a20] sm:text-[40px]">
                Building trust through the{" "}
                <span className="relative z-10 inline-block text-[#4ea424]">
                  details.
                  <svg
                    viewBox="0 0 150 12"
                    className="pointer-events-none absolute -bottom-1 left-0 -z-10 h-2.5 w-full"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M 2 8 Q 75 1 148 7"
                      fill="none"
                      stroke="#5eb82a"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                    />
                  </svg>
                  <svg
                    viewBox="0 0 28 28"
                    className="pointer-events-none absolute -right-7 -top-3 h-6 w-6"
                    aria-hidden="true"
                  >
                    <path
                      d="M 6 14 L 12 4 M 12 18 L 22 10 M 14 23 L 24 20"
                      stroke="#3d8f1c"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h2>
              <p className="mt-2.5 text-[15.5px] leading-relaxed text-[#4e5a56]">
                From product information to customer communication, we believe
                the details matter when it comes to fresh meat and
                non-vegetarian food.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
              {approachSteps.map((item) => (
                <article
                  key={item.step}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-[22px] border border-neutral-200/80 border-b-[4px] border-b-[#8ee420] bg-white px-6 pb-4 pt-5 text-center shadow-[0_14px_36px_-12px_rgba(19,35,30,0.09)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_-12px_rgba(152,231,34,0.25)]"
                >
                  {/* Top-left dark green step ribbon */}
                  <span className="absolute left-5 top-0 z-10 rounded-b-xl bg-[#276b18] px-4 py-2 font-[var(--font-heading)] text-[18px] font-extrabold text-white shadow-xs">
                    {item.step}
                  </span>

                  {/* Subtle pastel mint wave behind illustration */}
                  <svg
                    viewBox="0 0 360 120"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute left-0 top-10 h-24 w-full opacity-75"
                    aria-hidden="true"
                  >
                    <path
                      d="M 0 55 Q 90 15 180 50 Q 270 85 360 35 L 360 120 L 0 120 Z"
                      fill="#f1fce4"
                    />
                  </svg>

                  {/* 3D Illustration */}
                  <div className="relative z-10 mb-2.5 flex h-32 items-center justify-center">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="max-h-32 w-auto object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  {/* Text & Bottom Accent */}
                  <div className="relative z-10">
                    <h3 className="mb-1.5 font-[var(--font-heading)] text-[22px] font-extrabold text-[#0f3a20]">
                      {item.title}
                    </h3>
                    <p className="text-[15px] leading-relaxed text-[#52605b]">
                      {item.description}
                    </p>
                    <span
                      className="mx-auto mt-3.5 block h-1.5 w-11 rounded-full bg-[#7ed922]"
                      aria-hidden="true"
                    />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. OUR TECHNOLOGY */}
        <section
          id="technology"
          className="relative overflow-hidden bg-gradient-to-b from-[#f6fcef] via-[#f8fdf4] to-[#f4fceb] py-10 sm:py-12"
        >
          {/* Soft ambient lime glows */}
          <div
            className="pointer-events-none absolute -left-24 -top-16 h-64 w-80 rounded-full bg-[#d8f9a4]/45 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-16 -right-20 h-72 w-80 rounded-full bg-[#ccf684]/50 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-[1260px] px-5 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[0.98fr_1.02fr]">
              <div>
                <div className="mb-2.5 inline-flex items-center gap-2 rounded-full bg-[#eefbe0] px-4 py-1 text-[12px] font-extrabold uppercase tracking-[1.8px] text-[#1a5324] shadow-2xs">
                  <Layers
                    size={15}
                    className="text-[#2e7d12]"
                    aria-hidden="true"
                  />
                  OUR TECHNOLOGY
                </div>

                <h2 className="font-[var(--font-heading)] text-[30px] font-extrabold leading-[1.12] tracking-[-0.8px] text-[#0f3a20] sm:text-[40px]">
                  <span className="relative inline-block">
                    Technology at the Core of
                    <svg
                      viewBox="0 0 28 28"
                      className="pointer-events-none absolute -right-7 -top-3 hidden h-6 w-6 sm:block"
                      aria-hidden="true"
                    >
                      <path
                        d="M 6 14 L 12 4 M 12 18 L 22 10 M 14 23 L 24 20"
                        stroke="#3d8f1c"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>{" "}
                  <span className="relative z-10 inline-block text-[#4ea424]">
                    Everything.
                    <svg
                      viewBox="0 0 210 12"
                      className="pointer-events-none absolute -bottom-1 left-0 -z-10 h-2.5 w-full"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M 2 8 Q 105 1 208 7"
                        fill="none"
                        stroke="#5eb82a"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </h2>
                <p className="mt-2 max-w-[520px] text-[15.5px] leading-relaxed text-[#4e5a56]">
                  Smart platforms for seamless ordering, efficient operations
                  and better food experiences.
                </p>

                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {techItems.map(({ label, Icon }) => (
                    <div
                      key={label}
                      className="flex flex-col items-center justify-center gap-2 rounded-[16px] border border-neutral-200/80 bg-white px-3 py-3.5 text-center shadow-[0_10px_28px_-12px_rgba(19,35,30,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#98e722] hover:shadow-[0_16px_36px_-12px_rgba(152,231,34,0.25)]"
                    >
                      <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#eefbe0] text-[#1f5c23]">
                        <Icon size={21} strokeWidth={2.1} aria-hidden="true" />
                      </div>
                      <span className="text-[13.5px] font-extrabold leading-snug text-[#0f3a20]">
                        {label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative mx-auto w-full max-w-[580px] pb-3 pt-1 lg:mx-0 lg:max-w-none">
                {/* 3D Lime Pedestal Base */}
                <div
                  className="pointer-events-none absolute inset-x-4 bottom-4 h-14 rounded-[100%] bg-gradient-to-b from-[#d9f99d] via-[#b8f34b] to-[#89de1c] shadow-[0_18px_36px_-8px_rgba(137,222,28,0.45)]"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute inset-x-8 bottom-1 h-6 rounded-[100%] bg-[#72c414]/20 blur-md"
                  aria-hidden="true"
                />

                {/* Decorative green leaves behind mockup */}
                <svg
                  viewBox="0 0 64 64"
                  className="pointer-events-none absolute bottom-16 left-0 z-0 h-16 w-16 -rotate-45 opacity-90"
                  aria-hidden="true"
                >
                  <path
                    d="M 10 52 C 12 20, 32 6, 56 6 C 52 34, 38 50, 10 52 Z"
                    fill="#5bb32f"
                  />
                  <path
                    d="M 12 50 C 26 36, 40 22, 54 8"
                    stroke="#c8f96b"
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>

                <img
                  src="/images/home/tech-devices.png"
                  alt="Clan Fresh web storefront and Tanggy mobile app"
                  className="relative z-10 w-full object-contain drop-shadow-[0_18px_32px_rgba(19,35,30,0.14)]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 8. TRUST STRIP + PARTNER / CAREERS / CONTACT US */}
        <section
          id="partner"
          className="relative overflow-hidden bg-white py-12 sm:py-14"
        >
          {/* Soft ambient lime glows */}
          <div
            className="pointer-events-none absolute -left-24 top-10 h-72 w-80 rounded-full bg-[#d8f9a4]/40 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-16 -right-20 h-72 w-80 rounded-full bg-[#ccf684]/45 blur-3xl"
            aria-hidden="true"
          />

          {/* Decorative top-left & bottom-right leaves */}
          <svg
            viewBox="0 0 64 64"
            className="pointer-events-none absolute left-4 top-8 hidden h-14 w-14 -rotate-12 opacity-90 drop-shadow-md xl:block"
            aria-hidden="true"
          >
            <path
              d="M 8 52 C 12 20, 32 6, 58 6 C 54 34, 38 50, 8 52 Z"
              fill="#5cb82f"
            />
            <path
              d="M 10 50 C 24 36, 40 22, 56 8"
              stroke="#c8f96b"
              strokeWidth="2.2"
              fill="none"
              strokeLinecap="round"
            />
          </svg>
          <svg
            viewBox="0 0 64 64"
            className="pointer-events-none absolute bottom-6 right-5 hidden h-14 w-14 rotate-12 opacity-90 drop-shadow-md xl:block"
            aria-hidden="true"
          >
            <path
              d="M 8 52 C 12 20, 32 6, 58 6 C 54 34, 38 50, 8 52 Z"
              fill="#64bf34"
            />
            <path
              d="M 10 50 C 24 36, 40 22, 56 8"
              stroke="#d9f99d"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
            />
          </svg>

          <div className="relative mx-auto max-w-[1260px] px-5 lg:px-8">
            {/* Trust Banner */}
            <div className="mb-8 grid grid-cols-1 overflow-hidden rounded-[20px] bg-gradient-to-r from-[#0b3e1b] via-[#105023] to-[#135c28] text-white shadow-[0_16px_38px_-10px_rgba(11,62,27,0.28)] lg:grid-cols-[1fr_auto]">
              <div className="grid grid-cols-2 gap-4 px-6 py-5 sm:grid-cols-4">
                {trustPillars.map(({ title, sub, Icon }) => (
                  <div
                    key={title}
                    className="flex flex-col items-center gap-1.5 border-b border-white/15 pb-3 text-center last:border-b-0 sm:border-b-0 sm:border-r sm:pb-0 sm:pr-3 sm:last:border-r-0"
                  >
                    <Icon size={24} className="text-[#a8f034]" />
                    <strong className="text-[14.5px] font-extrabold">
                      {title}
                    </strong>
                    <span className="text-[12.5px] text-white/85">{sub}</span>
                  </div>
                ))}
              </div>

              <Link
                href="/contact"
                className="relative flex items-center justify-between gap-4 bg-gradient-to-r from-[#b4f33b] to-[#98e722] px-7 py-5 text-[#0f2917] transition-all hover:brightness-95 lg:[clip-path:polygon(24px_0,100%_0,100%_100%,0_100%)] lg:pl-11"
              >
                <strong className="max-w-[220px] font-[var(--font-heading)] text-[17.5px] font-extrabold leading-snug">
                  Let&apos;s Build a Healthier &amp; Tastier India Together
                </strong>
                <span className="relative grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#0f3a20] text-white shadow-sm">
                  <ArrowRight size={16} />
                </span>
              </Link>
            </div>

            {/* Partner With Us & Careers */}
            <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
              <article className="grid min-h-[210px] grid-cols-1 overflow-hidden rounded-[22px] border border-neutral-200/80 bg-gradient-to-br from-white via-[#fcfefb] to-[#f1fbe6] shadow-[0_14px_36px_-12px_rgba(19,35,30,0.08)] sm:grid-cols-[1.05fr_0.95fr]">
                <div className="flex flex-col items-start justify-between p-6">
                  <div>
                    <div className="mb-2.5 flex items-center gap-2.5">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#e8fcd0] text-[#1f5c23]">
                        <Handshake size={20} />
                      </span>
                      <h3 className="font-[var(--font-heading)] text-[22px] font-extrabold text-[#0f3a20]">
                        Partner With Us
                      </h3>
                    </div>
                    <p className="mb-4 text-[14px] leading-relaxed text-[#52605b]">
                      We welcome partnerships with vendors, delivery partners
                      and business associates to grow together.
                    </p>
                  </div>
                  <Link
                    href="/partner"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#98e722] to-[#5ec420] px-6 py-2.5 text-[13.5px] font-extrabold text-[#0f2917] shadow-xs transition-all hover:-translate-y-0.5 hover:brightness-95"
                  >
                    Partner Now
                    <ArrowRight size={15} />
                  </Link>
                </div>

                <div className="relative min-h-[180px] overflow-hidden">
                  <img
                    src="/images/home/partner-handshake.jpg"
                    alt="Business partnership handshake"
                    className="h-full w-full object-cover"
                  />
                  <svg
                    viewBox="0 0 48 240"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute left-0 top-0 hidden h-full w-10 sm:block"
                    aria-hidden="true"
                  >
                    <path
                      d="M 40 0 C 8 70, 8 170, 40 240 L 0 240 L 0 0 Z"
                      fill="#f4fceb"
                    />
                    <path
                      d="M 40 0 C 8 70, 8 170, 40 240"
                      fill="none"
                      stroke="#8ee420"
                      strokeWidth="4"
                    />
                  </svg>
                </div>
              </article>

              <article className="grid min-h-[210px] grid-cols-1 overflow-hidden rounded-[22px] border border-neutral-200/80 bg-gradient-to-br from-white via-[#fcfefb] to-[#f1fbe6] shadow-[0_14px_36px_-12px_rgba(19,35,30,0.08)] sm:grid-cols-[1.05fr_0.95fr]">
                <div className="flex flex-col items-start justify-between p-6">
                  <div>
                    <div className="mb-2.5 flex items-center gap-2.5">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#e8fcd0] text-[#1f5c23]">
                        <Briefcase size={20} />
                      </span>
                      <h3 className="font-[var(--font-heading)] text-[22px] font-extrabold text-[#0f3a20]">
                        Careers
                      </h3>
                    </div>
                    <p className="mb-4 text-[14px] leading-relaxed text-[#52605b]">
                      Be a part of our journey to revolutionize food commerce.
                    </p>
                  </div>
                  <Link
                    href="/careers"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#98e722] to-[#5ec420] px-6 py-2.5 text-[13.5px] font-extrabold text-[#0f2917] shadow-xs transition-all hover:-translate-y-0.5 hover:brightness-95"
                  >
                    Explore Careers
                    <ArrowRight size={15} />
                  </Link>
                </div>

                <div className="relative min-h-[180px] overflow-hidden">
                  <img
                    src="/images/home/careers-team.jpg"
                    alt="Clan Urban team"
                    className="h-full w-full object-cover"
                  />
                  <svg
                    viewBox="0 0 48 240"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute left-0 top-0 hidden h-full w-10 sm:block"
                    aria-hidden="true"
                  >
                    <path
                      d="M 40 0 C 8 70, 8 170, 40 240 L 0 240 L 0 0 Z"
                      fill="#f4fceb"
                    />
                    <path
                      d="M 40 0 C 8 70, 8 170, 40 240"
                      fill="none"
                      stroke="#8ee420"
                      strokeWidth="4"
                    />
                  </svg>
                </div>
              </article>
            </div>

            {/* 9. DEDICATED CONTACT US SECTION */}
            <div
              id="contact-us"
              className="relative grid grid-cols-1 items-center gap-7 overflow-hidden rounded-[24px] border border-neutral-200/80 bg-gradient-to-br from-white via-[#fcfefb] to-[#f1fbe6] p-7 shadow-[0_14px_38px_-12px_rgba(19,35,30,0.08)] lg:grid-cols-[1.1fr_0.95fr_0.45fr] lg:p-9"
            >
              {/* Soft bottom wave inside Contact card */}
              <svg
                viewBox="0 0 1200 90"
                preserveAspectRatio="none"
                className="pointer-events-none absolute bottom-0 left-0 h-16 w-full opacity-70"
                aria-hidden="true"
              >
                <path
                  d="M 0 55 Q 250 15 550 55 Q 850 90 1200 35 L 1200 90 L 0 90 Z"
                  fill="#e6fad0"
                />
              </svg>

              <div className="relative z-10">
                <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#eefbe0] px-3.5 py-1.5 text-[11.5px] font-extrabold uppercase tracking-[1.6px] text-[#1a5324]">
                  <Headset size={14} className="text-[#2e7d12]" />
                  CONTACT US
                </div>

                <h2 className="mb-3 font-[var(--font-heading)] text-[26px] font-extrabold leading-tight tracking-[-0.6px] text-[#0f3a20] sm:text-[32px]">
                  We are here to help.{" "}
                  <span className="relative z-10 inline-block text-[#4ea424]">
                    Get in touch
                    <svg
                      viewBox="0 0 180 12"
                      className="pointer-events-none absolute -bottom-1 left-0 -z-10 h-2.5 w-full"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M 2 8 Q 90 1 178 7"
                        fill="none"
                        stroke="#8ee420"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>{" "}
                  with us.
                </h2>
                <p className="mb-6 max-w-[500px] text-[14.5px] leading-relaxed text-[#52605b]">
                  Have questions about our products, brand partnerships, or
                  services? Connect with the Clan Urban team and we will respond
                  promptly.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8ee420] to-[#4ea424] px-7 py-3 text-[14px] font-extrabold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:brightness-105"
                >
                  Contact Us
                  <ArrowRight size={16} />
                </Link>
              </div>



              <div className="relative z-10 grid grid-cols-1 gap-3">
                <a
                  href="mailto:talktous@clanurban.in"
                  className="flex items-center gap-3.5 rounded-2xl border border-neutral-200/80 bg-white px-4 py-3.5 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-[#98e722]"
                >
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#eefbe0] text-[#1f5c23]">
                    <Mail size={18} />
                  </div>
                  <div>
                    <span className="block text-[10.5px] font-bold uppercase tracking-wider text-[#64746e]">
                      Email Us
                    </span>
                    <strong className="text-[14px] font-extrabold text-[#0f3a20]">
                      talktous@clanurban.in
                    </strong>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 rounded-2xl border border-neutral-200/80 bg-white px-4 py-3.5 shadow-2xs">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#eefbe0] text-[#1f5c23]">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <span className="block text-[10.5px] font-bold uppercase tracking-wider text-[#64746e]">
                      Location
                    </span>
                    <strong className="text-[14px] font-extrabold text-[#0f3a20]">
                      India
                    </strong>
                  </div>
                </div>
              </div>

              {/* 3D Map Pin + Folded Map SVG Illustration */}
              <div
                className="relative z-10 hidden items-center justify-center lg:flex"
                aria-hidden="true"
              >
                <svg
                  viewBox="0 0 180 160"
                  className="h-48 w-52 drop-shadow-[0_14px_24px_rgba(78,164,36,0.2)]"
                >
                  <defs>
                    <linearGradient
                      id="pin-grad"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#b8f34b" />
                      <stop offset="100%" stopColor="#58b324" />
                    </linearGradient>
                  </defs>
                  {/* Folded Map */}
                  <polygon
                    points="18,128 60,112 60,145 18,154"
                    fill="#d9f99d"
                  />
                  <polygon
                    points="60,112 108,124 108,154 60,145"
                    fill="#f1fce4"
                  />
                  <polygon
                    points="108,124 156,110 156,142 108,154"
                    fill="#c3f574"
                  />
                  <path
                    d="M 18 128 L 60 112 L 108 124 L 156 110"
                    fill="none"
                    stroke="#8ee420"
                    strokeWidth="2.5"
                  />
                  {/* Dashed route */}
                  <path
                    d="M 105 92 C 138 92, 165 65, 132 42"
                    fill="none"
                    stroke="#1f5c23"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                    opacity="0.55"
                  />
                  {/* Map Pin */}
                  <path
                    d="M 88 18 C 66 18, 52 34, 52 54 C 52 80, 88 124, 88 124 C 88 124, 124 80, 124 54 C 124 34, 110 18, 88 18 Z"
                    fill="url(#pin-grad)"
                  />
                  <circle cx="88" cy="54" r="15" fill="#ffffff" />
                </svg>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

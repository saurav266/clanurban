import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import TanggyMenuSection from "./TanggyMenuSection";
import {
  ArrowRight,
  ChevronDown,
  Utensils,
  ChefHat,
  Clock,
  Heart,
  Sparkles,
  Flame,
} from "lucide-react";

export const metadata = {
  title: "Tanggy | Clan Urban Private Limited",
  description:
    "Discover Tanggy, Clan Urban's food experience platform connecting customers with authentic biryanis, rice meals, and local kitchens.",
};

const experiences = [
  {
    step: "01",
    Icon: Utensils,
    title: "Authentic Flavours",
    description:
      "Memorable meals curated around regional recipes, bold spices, and everyday cravings.",
  },
  {
    step: "02",
    Icon: ChefHat,
    title: "Local Kitchens",
    description:
      "Empowering trusted neighbourhood kitchens to reach food lovers with digital ease.",
  },
  {
    step: "03",
    Icon: Clock,
    title: "Everyday Convenience",
    description:
      "Fast discovery, intuitive ordering, and reliable delivery built for busy schedules.",
  },
  {
    step: "04",
    Icon: Heart,
    title: "Made for People",
    description:
      "Putting customer preferences, hygiene, and consistent taste at the centre.",
  },
];

export default function TanggyPage() {
  return (
    <>
      <Navbar />

      <main className="bg-white text-cu-ink">
        {/* 1. HERO SECTION */}
        <section className="relative overflow-hidden border-b border-neutral-200/80 bg-[#fcfdfc] py-10 lg:py-14">
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(#dfe3e0_1px,transparent_1px)] [background-size:26px_26px] opacity-55"
            aria-hidden="true"
          />

          <div className="relative z-[2] mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-10 px-5 lg:grid-cols-[1.08fr_0.92fr]">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-purple-200 bg-purple-50 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[1.8px] text-cu-tanggy-purple">
                <ChefHat size={13} />
                CLAN URBAN BRAND • TANGGY™
              </div>

              <h1 className="mb-4 font-[var(--font-heading)] text-[34px] font-extrabold leading-[1.06] tracking-[-1.2px] text-[#13231e] sm:text-[46px] lg:text-[52px]">
                Authentic Meals from{" "}
                <span className="relative z-10 inline-block">
                  Local Kitchens.
                  <span
                    className="absolute bottom-1 left-0 -z-10 h-2.5 w-full rounded-xs bg-purple-200/80"
                    aria-hidden="true"
                  />
                </span>
              </h1>

              <p className="mb-7 max-w-[540px] text-[15.5px] leading-[1.7] text-[#4e5a56]">
                Tanggy™ connects food lovers with delicious biryanis, rice
                bowls, and South Indian dishes through a seamless,
                technology-powered food experience.
              </p>

              <div className="flex flex-wrap gap-3.5">
                <a
                  href="#menu"
                  className="inline-flex items-center gap-2 rounded-full bg-cu-tanggy-purple px-6 py-3 text-sm font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-cu-tanggy-purple-hover"
                >
                  Explore Menu Range
                  <ChevronDown size={16} />
                </a>

                <Link
                  href="/partner"
                  className="inline-flex items-center gap-2 rounded-full border border-[#13231e]/20 bg-white px-6 py-3 text-sm font-semibold text-[#13231e] transition-all hover:border-[#13231e] hover:bg-neutral-50"
                >
                  Partner Your Kitchen
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-neutral-200 shadow-[0_24px_55px_-16px_rgba(19,35,30,0.16)]">
              <img
                src="/images/home/tanggy-biryani.jpg"
                alt="Tanggy authentic chicken biryani"
                className="h-[320px] w-full object-cover sm:h-[380px]"
              />
            </div>
          </div>
        </section>

        {/* 2. MENU HIGHLIGHTS */}
        <TanggyMenuSection />

        {/* 3. EXPERIENCE PILLARS */}
        <section className="border-y border-cu-border bg-cu-surface py-16">
          <div className="mx-auto max-w-[1240px] px-5">
            <div className="mb-10 max-w-[660px]">
              <div className="mb-2 inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[1.8px] text-cu-tanggy-purple before:h-[2px] before:w-7 before:bg-cu-tanggy-purple before:content-['']">
                THE TANGGY EXPERIENCE
              </div>
              <h2 className="font-[var(--font-heading)] text-[28px] font-extrabold leading-tight tracking-[-0.8px] text-cu-ink sm:text-[38px]">
                Connecting Food Lovers With Neighbourhood Kitchens.
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {experiences.map(({ step, Icon, title, description }) => (
                <div
                  key={step}
                  className="rounded-[18px] border border-cu-border bg-white p-6 shadow-[0_6px_18px_rgba(5,51,32,0.04)] transition-all hover:-translate-y-0.5 hover:border-cu-tanggy-purple/40"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div className="grid h-12 w-12 place-items-center rounded-xl bg-cu-tanggy-gold text-cu-tanggy-purple">
                      <Icon size={22} />
                    </div>
                    <span className="font-[var(--font-heading)] text-sm font-extrabold text-cu-tanggy-purple/50">
                      {step}
                    </span>
                  </div>
                  <h3 className="mb-2 font-[var(--font-heading)] text-lg font-extrabold text-cu-ink">
                    {title}
                  </h3>
                  <p className="text-sm leading-relaxed text-cu-muted">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. KITCHEN PARTNER CTA */}
        <section className="bg-white py-16">
          <div className="mx-auto max-w-[1240px] px-5">
            <div className="flex flex-col items-start justify-between gap-6 rounded-[24px] bg-gradient-to-r from-cu-tanggy-purple to-cu-forest-dark p-8 text-white shadow-[0_20px_48px_rgba(91,25,125,0.18)] md:flex-row md:items-center lg:p-12">
              <div>
                <div className="mb-2 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[2px] text-cu-lime">
                  <Flame size={13} />
                  TANGGY™ BY CLAN URBAN
                </div>
                <h2 className="font-[var(--font-heading)] text-[26px] font-extrabold leading-tight sm:text-[34px]">
                  Run a Local Kitchen? Grow With Tanggy™.
                </h2>
                <p className="mt-2 max-w-[540px] text-sm leading-relaxed text-white/80">
                  Join our local kitchen network to reach more customers with
                  Clan Urban&apos;s vendor portal and delivery ecosystem.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/partner"
                  className="inline-flex items-center gap-2 rounded-full bg-cu-lime px-6 py-3.5 text-sm font-extrabold text-cu-ink transition-all hover:-translate-y-0.5 hover:bg-cu-lime-hover"
                >
                  Partner With Us
                  <ArrowRight size={16} />
                </Link>
                <Link
                  href="/businesses/clan-fresh"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-bold text-white transition-all hover:border-cu-lime"
                >
                  Explore Clan Fresh™
                  <Sparkles size={16} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

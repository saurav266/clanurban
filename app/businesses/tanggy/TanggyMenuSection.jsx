"use client";

import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, X } from "lucide-react";

const biryaniVarieties = [
  {
    name: "Veg Biryani",
    description:
      "Aromatic basmati rice layered with spiced paneer, garden vegetables, and saffron.",
    image: "/images/biryani/veg-biryani.jpg",
  },
  {
    name: "Egg Biryani",
    description:
      "Fragrant masala rice paired with spiced boiled eggs, caramelized onions, and herbs.",
    image: "/images/biryani/egg-biryani.jpg",
  },
  {
    name: "Hyderabadi Chicken Biryani",
    description:
      "Rich, slow-cooked kacchi dum biryani infused with mint, saffron, and bold spices.",
    image: "/images/biryani/hyderabadi-chicken-biryani.jpg",
  },
  {
    name: "Kolkata Chicken Biryani",
    description:
      "Delicately spiced, aromatic biryani featuring tender chicken and golden potato.",
    image: "/images/biryani/kolkata-chicken-biryani.jpg",
  },
  {
    name: "Local Chicken Biryani",
    description:
      "Homestyle neighbourhood favourite packed with robust spices and juicy chicken.",
    image: "/images/biryani/local-chicken-biryani.jpg",
  },
  {
    name: "Mutton Biryani",
    description:
      "Succulent slow-braised mutton layered with long-grain basmati and roasted birista.",
    image: "/images/biryani/mutton-biryani.jpg",
  },
];

const muttonRiceVarieties = [
  {
    name: "Mutton Rice",
    description:
      "Hearty, flavour-packed mutton curry served with fragrant steamed rice prepared fresh in local kitchens.",
    image: "/images/tanggy-mutton-rice.jpg",
  },
];

const chickenRiceVarieties = [
  {
    name: "Chicken Rice",
    description:
      "Classic spiced chicken curry served with steamed rice, perfect for quick lunches and comforting dinners.",
    image: "/images/tanggy-chicken-rice.jpg",
  },
];

const fishRiceVarieties = [
  {
    name: "Fish Rice",
    description:
      "Coastal-inspired fish curry and steamed rice balanced with aromatic herbs and regional masalas.",
    image: "/images/tanggy-fish-rice.jpg",
  },
];

const eggRiceVarieties = [
  {
    name: "Egg Rice",
    description:
      "Wholesome, everyday egg masala curry with steamed rice cooked to order for fast satisfaction.",
    image: "/images/tanggy-egg-rice.jpg",
  },
];

const southIndianVarieties = [
  {
    name: "Butter Masala Dosa Feast",
    description:
      "Golden crispy dosa roasted in butter, served with hot sambar and fresh coconut chutney.",
    image: "/images/south-indian/butter-masala-dosa-feast.jpg",
  },
  {
    name: "South Indian Sambar Vada Feast",
    description:
      "Crispy golden medu vadas soaked in aromatic hot sambar, served with coconut and tomato chutneys.",
    image: "/images/south-indian/south-indian-sambar-vada-feast.jpg",
  },
  {
    name: "Butter Paneer Masala Dosa",
    description:
      "Crisp butter dosa generously stuffed with spiced paneer masala, served with sambar and chutney.",
    image: "/images/south-indian/butter-paneer-masala-dosa.jpg",
  },
  {
    name: "Crispy Rava Dosa",
    description:
      "Lacy, crisp semolina dosa speckled with herbs and onions, served with sambar and dual chutneys.",
    image: "/images/south-indian/crispy-rava-dosa.jpg",
  },
  {
    name: "Butter Plain Dosa Feast",
    description:
      "Light, golden butter-toasted plain dosa paired with traditional sambar and coconut chutney.",
    image: "/images/south-indian/butter-plain-dosa-feast.jpg",
  },
  {
    name: "South Indian Uttapam",
    description:
      "Thick, savoury rice-lentil pancakes topped with fresh onions, tomatoes, and herbs.",
    image: "/images/south-indian/south-indian-uttapam.jpg",
  },
  {
    name: "Cheese Butter Masala Dosa Feast",
    description:
      "Rich butter dosa filled with spiced potato masala and melted cheese, served with sambar and chutney.",
    image: "/images/south-indian/cheese-butter-masala-dosa-feast.jpg",
  },
  {
    name: "South Indian Idli With Sambar Chutney",
    description:
      "Soft, steamed fluffy idlis served on a banana leaf with hot sambar and two fresh chutneys.",
    image: "/images/south-indian/south-indian-idli-with-sambar-chutney.jpg",
  },
  {
    name: "Masala Dosa",
    description:
      "Classic South Indian crisp dosa rolled with spiced potato filling, sambar, and coconut chutney.",
    image: "/images/south-indian/masala-dosa.jpg",
  },
  {
    name: "Golden Butter Rava Dosa",
    description:
      "Crispy lacy rava dosa finished with melting butter, accompanied by sambar and coconut chutney.",
    image: "/images/south-indian/golden-butter-rava-dosa.jpg",
  },
];

const menuCategories = [
  {
    name: "Biryani (All Types)",
    description:
      "Fragrant, slow-cooked dum biryanis crafted with authentic spices and tender cuts.",
    image: "/images/biryani/local-chicken-biryani.jpg",
    badge: "6 Varieties",
    ctaLabel: "View All Biryani Types",
    modalEyebrow: "TANGGY™ BIRYANI COLLECTION",
    modalTitle: "All Types of Biryani",
    modalDescription:
      "Explore our 6 signature biryani varieties prepared fresh in local kitchens.",
    varieties: biryaniVarieties,
  },
  {
    name: "Mutton Rice",
    description:
      "Hearty, flavour-packed mutton rice bowls prepared fresh in local kitchens.",
    image: "/images/tanggy-mutton-rice.jpg",
    badge: "1 Variety",
    ctaLabel: "View Mutton Rice",
    modalEyebrow: "TANGGY™ RICE BOWLS",
    modalTitle: "Mutton Rice",
    modalDescription:
      "Slow-cooked homestyle mutton curry paired with fragrant steamed rice.",
    varieties: muttonRiceVarieties,
  },
  {
    name: "Chicken Rice",
    description:
      "Classic spiced chicken rice meals perfect for quick lunches and comforting dinners.",
    image: "/images/tanggy-chicken-rice.jpg",
    badge: "1 Variety",
    ctaLabel: "View Chicken Rice",
    modalEyebrow: "TANGGY™ RICE BOWLS",
    modalTitle: "Chicken Rice",
    modalDescription:
      "Classic homestyle spiced chicken curry paired with steamed rice.",
    varieties: chickenRiceVarieties,
  },
  {
    name: "Fish Rice",
    description:
      "Coastal-inspired fish rice combos balanced with aromatic herbs and regional masalas.",
    image: "/images/tanggy-fish-rice.jpg",
    badge: "1 Variety",
    ctaLabel: "View Fish Rice",
    modalEyebrow: "TANGGY™ RICE BOWLS",
    modalTitle: "Fish Rice",
    modalDescription:
      "Coastal-style spiced fish curry served with fresh steamed rice.",
    varieties: fishRiceVarieties,
  },
  {
    name: "Egg Rice",
    description:
      "Wholesome, everyday egg rice favourites cooked to order for fast satisfaction.",
    image: "/images/tanggy-egg-rice.jpg",
    badge: "1 Variety",
    ctaLabel: "View Egg Rice",
    modalEyebrow: "TANGGY™ RICE BOWLS",
    modalTitle: "Egg Rice",
    modalDescription:
      "Rich homestyle egg curry served alongside warm steamed rice.",
    varieties: eggRiceVarieties,
  },
  {
    name: "South Indian Dishes",
    description:
      "Authentic regional classics and homestyle meals from trusted neighbourhood kitchens.",
    image: "/images/tanggy-south-indian-dishes.jpg",
    badge: "10 Varieties",
    ctaLabel: "View All South Indian Dishes",
    modalEyebrow: "TANGGY™ SOUTH INDIAN COLLECTION",
    modalTitle: "South Indian Dishes",
    modalDescription:
      "Explore 10 authentic South Indian dosas, idlis, vadas, and uttapams.",
    varieties: southIndianVarieties,
  },
];

export default function TanggyMenuSection() {
  const [selectedCategory, setSelectedCategory] = useState(null);

  useEffect(() => {
    if (!selectedCategory) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedCategory(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedCategory]);

  return (
    <>
      <section id="menu" className="bg-white py-16">
        <div className="mx-auto max-w-[1240px] px-5">
          <div className="mb-10 text-center">
            <div className="mb-2.5 flex items-center justify-center gap-3.5 text-xs font-extrabold uppercase tracking-[2px] text-cu-tanggy-purple before:h-[1.5px] before:w-14 before:bg-cu-tanggy-purple/30 before:content-[''] after:h-[1.5px] after:w-14 after:bg-cu-tanggy-purple/30 after:content-['']">
              TANGGY™ SIGNATURE RANGE
            </div>
            <h2 className="font-[var(--font-heading)] text-[28px] font-extrabold tracking-[-0.8px] text-cu-ink sm:text-[38px]">
              Good Food. Great Moments.
            </h2>
            <p className="mt-2 text-[15px] text-cu-muted">
              Crafted by local kitchens and delivered hot and fresh to your
              table.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {menuCategories.map((item) => {
              const hasVarieties = Boolean(item.varieties?.length);
              const cardContent = (
                <>
                  <div className="relative h-48 overflow-hidden bg-neutral-100">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    {hasVarieties && item.badge && (
                      <span className="absolute right-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-cu-tanggy-purple shadow-xs backdrop-blur-xs">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <div className="p-6">
                    <div className="mb-2.5 flex items-center gap-2.5">
                      <CheckCircle2
                        size={18}
                        className="shrink-0 text-cu-tanggy-purple"
                      />
                      <h3 className="font-[var(--font-heading)] text-lg font-extrabold text-[#13231e]">
                        {item.name}
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed text-[#4e5a56]">
                      {item.description}
                    </p>
                    {hasVarieties && (
                      <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-cu-tanggy-purple">
                        {item.ctaLabel}
                        <ArrowRight
                          size={14}
                          className="transition-transform group-hover:translate-x-0.5"
                        />
                      </div>
                    )}
                  </div>
                </>
              );

              if (hasVarieties) {
                return (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setSelectedCategory(item)}
                    className="group cursor-pointer overflow-hidden rounded-2xl border border-neutral-200 bg-white text-left shadow-xs transition-all hover:-translate-y-0.5 hover:border-cu-tanggy-purple/40 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cu-tanggy-purple"
                  >
                    {cardContent}
                  </button>
                );
              }

              return (
                <article
                  key={item.name}
                  className="group overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-xs transition-all hover:-translate-y-0.5 hover:border-cu-tanggy-purple/40 hover:shadow-md"
                >
                  {cardContent}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {selectedCategory && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#13231e]/70 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="category-modal-title"
          onClick={() => setSelectedCategory(null)}
        >
          <div
            className={`relative max-h-[90vh] w-full overflow-y-auto rounded-3xl border border-neutral-200 bg-white p-6 shadow-2xl sm:p-8 ${
              selectedCategory.varieties.length === 1 ? "max-w-lg" : "max-w-5xl"
            }`}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-6 flex items-start justify-between gap-4 border-b border-neutral-200 pb-4">
              <div>
                <div className="mb-1 text-xs font-extrabold uppercase tracking-[1.8px] text-cu-tanggy-purple">
                  {selectedCategory.modalEyebrow}
                </div>
                <h3
                  id="category-modal-title"
                  className="font-[var(--font-heading)] text-2xl font-extrabold tracking-[-0.5px] text-[#13231e] sm:text-3xl"
                >
                  {selectedCategory.modalTitle}
                </h3>
                <p className="mt-1 text-sm text-[#4e5a56]">
                  {selectedCategory.modalDescription}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedCategory(null)}
                aria-label={`Close ${selectedCategory.name} modal`}
                className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full border border-neutral-200 bg-neutral-50 text-[#13231e] transition-colors hover:border-cu-tanggy-purple/40 hover:bg-purple-50 hover:text-cu-tanggy-purple"
              >
                <X size={18} />
              </button>
            </div>

            <div
              className={`grid grid-cols-1 gap-5 ${
                selectedCategory.varieties.length === 1
                  ? ""
                  : "sm:grid-cols-2 lg:grid-cols-3"
              }`}
            >
              {selectedCategory.varieties.map((variety) => (
                <article
                  key={variety.name}
                  className="group overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-xs transition-all hover:-translate-y-0.5 hover:border-cu-tanggy-purple/40 hover:shadow-md"
                >
                  <div
                    className={`relative overflow-hidden bg-neutral-100 ${
                      selectedCategory.varieties.length === 1 ? "h-64" : "h-44"
                    }`}
                  >
                    <img
                      src={variety.image}
                      alt={variety.name}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <div className="mb-1.5 flex items-center gap-2">
                      <CheckCircle2
                        size={16}
                        className="shrink-0 text-cu-tanggy-purple"
                      />
                      <h4 className="font-[var(--font-heading)] text-base font-extrabold text-[#13231e]">
                        {variety.name}
                      </h4>
                    </div>
                    <p className="text-xs leading-relaxed text-[#4e5a56]">
                      {variety.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

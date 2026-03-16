import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { VendorCard } from "../components/VendorCard";
import { useVendors } from "../services/vendors";
import { ArrowRight, ChevronRight } from "lucide-react";

import { Hero } from "../features/home/Hero";
import { TrustStrip } from "../features/home/TrustStrip";
import { HowItWorks } from "../features/home/HowItWorks";

const categories = [
  { icon: "📷", label: "Photography", value: "Photography" },
  { icon: "🍽️", label: "Catering", value: "Catering" },
  { icon: "🌸", label: "Decor", value: "Decor" },
  { icon: "🏛️", label: "Venues", value: "Venues" },
];



export default function Home() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const { data: apiVendors } = useVendors({ limit: 3 });
  const featuredVendors = apiVendors || [];

  const handleCategoryClick = (value: string) => {
    setActiveCategory(value);
    navigate({ to: "/vendors", search: { category: value } as any });
  };

  return (
    <div className="font-body bg-warm-bg">
      <Navbar transparent />

      <Hero />

      {/* ── CATEGORIES ── */}
      <section className="bg-white py-16">
        <div className="max-w-[1200px] mx-auto px-10">
          <h3 className="font-heading text-[28px] font-medium text-neutral-dark text-center leading-[1.3] mb-10">
            What are you looking for?
          </h3>

          <div className="grid grid-cols-[repeat(auto-fit,minmax(160px,200px))] gap-5 justify-center">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.value;
              return (
                <button
                  key={cat.value}
                  onClick={() => handleCategoryClick(cat.value)}
                  className={`w-full h-[110px] flex flex-col items-center justify-center gap-2.5 border-[1.5px] rounded-xl cursor-pointer transition-all duration-200 ${
                    isActive
                      ? "border-brand bg-brand-light"
                      : "border-warm-border-light bg-white hover:border-brand hover:bg-brand-light"
                  }`}
                >
                  <span className="text-[32px]">{cat.icon}</span>
                  <span
                    className={`font-body text-sm font-medium ${
                      isActive ? "text-brand" : "text-neutral-mid"
                    }`}
                  >
                    {cat.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── FEATURED VENDORS ── */}
      <section className="bg-warm-bg py-20">
        <div className="max-w-[1200px] mx-auto px-10">
          <div className="flex items-center justify-between mb-10 flex-wrap gap-3">
            <h2 className="font-heading text-[40px] font-semibold text-neutral-dark leading-[1.2] m-0">
              Featured Vendors
            </h2>
            <Link
              to="/vendors"
              className="font-body text-[15px] text-brand no-underline flex items-center gap-1 font-medium hover:gap-2 transition-all duration-200"
            >
              View all <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-6">
            {featuredVendors.map((v: import("../services/vendors").IVendor) => (
              <VendorCard key={v.id} vendor={v} />
            ))}
          </div>
        </div>
      </section>

      <TrustStrip />
      <HowItWorks />

      {/* ── CTA BANNER ── */}
      <section className="bg-brand py-16 text-center">
        <div className="max-w-[600px] mx-auto px-6">
          <h2 className="font-heading text-4xl font-semibold text-white mb-4">
            Your perfect wedding starts here
          </h2>
          <p className="font-body text-base text-white/85 mb-8">
            Join thousands of couples who've found their dream vendors on Vivah.
          </p>
          <Link
            to="/signup"
            className="font-body text-[15px] font-medium text-brand no-underline bg-white rounded-lg px-8 py-3 inline-block hover:bg-brand-light transition-colors duration-200"
          >
            Get Started — It's Free
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}

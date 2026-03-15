import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { VendorCard } from "../components/VendorCard";
import { useVendors } from "../services/vendors";
import { ArrowRight, ChevronRight } from "lucide-react";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1666916990621-88c594bdc84e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1600";

const categories = [
  { icon: "📷", label: "Photography", value: "Photography" },
  { icon: "🍽️", label: "Catering", value: "Catering" },
  { icon: "🌸", label: "Decor", value: "Decor" },
  { icon: "🏛️", label: "Venues", value: "Venues" },
];

const steps = [
  {
    num: "1",
    title: "Browse vendors",
    desc: "Explore by category and city — photographers, venues, caterers, and decorators.",
  },
  {
    num: "2",
    title: "View profiles",
    desc: "See portfolios, packages, and pricing to find your perfect match.",
  },
  {
    num: "3",
    title: "Send an inquiry",
    desc: "Connect directly with the vendor and start planning your dream day.",
  },
];

const avatarColors = ["#B5886B", "#8C6149", "#c9a08a", "#d4b09b", "#a07060"];
const avatarLetters = ["P", "R", "A", "S", "N"];

const stats = [
  { number: "500+", label: "Verified vendors" },
  { number: "10,000+", label: "Happy couples" },
  { number: "4 cities", label: "And growing" },
];

export default function Home() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const { data: apiVendors } = useVendors();
  const featuredVendors = apiVendors?.slice(0, 3) || [];

  const handleCategoryClick = (value: string) => {
    setActiveCategory(value);
    navigate({ to: "/vendors", search: { category: value } as any });
  };

  return (
    <div className="font-body bg-warm-bg">
      <Navbar transparent />

      {/* ── HERO ── */}
      <section className="relative h-[640px] overflow-hidden flex items-center justify-center">
        {/* Background image */}
        <img
          src={HERO_IMAGE}
          alt="Wedding"
          className="absolute inset-0 w-full h-full object-cover saturate-[0.7]"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/20 to-transparent" />
        {/* Decorative lines */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, rgba(255,255,255,0.04) 0px, rgba(255,255,255,0.04) 1px, transparent 1px, transparent 32px)",
          }}
        />

        {/* Content */}
        <div className="relative z-[2] text-center max-w-[740px] px-6 flex flex-col items-center gap-6">
          <span className="font-body text-xs font-medium tracking-[0.12em] uppercase text-white/90 bg-white/12 border border-white/25 rounded-full px-[18px] py-1.5 backdrop-blur-sm">
            India's Most Trusted Wedding Marketplace
          </span>

          <h1 className="font-heading text-[clamp(40px,5vw,64px)] font-semibold leading-[1.15] text-white m-0 max-w-[680px]">
            Find the perfect vendors for your perfect day
          </h1>

          <p className="font-body text-lg leading-[1.7] text-white/85 m-0 max-w-[560px]">
            Browse photographers, caterers, decorators, and venues — all in one
            place.
          </p>

          <Link
            to="/vendors"
            className="font-body text-base font-medium text-white no-underline bg-brand hover:bg-brand-dark rounded-lg px-9 py-3.5 mt-4 transition-colors duration-200 inline-block"
          >
            Explore Vendors
          </Link>

          <p className="font-body text-[13px] text-white/60 m-0">
            Trusted by 10,000+ couples across India
          </p>
        </div>
      </section>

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
            {featuredVendors.map((v: any) => (
              <VendorCard key={v.id} vendor={v} />
            ))}
          </div>
        </div>
      </section>

      {/* ── TRUST STRIP ── */}
      <section className="bg-white py-[72px]">
        <div className="max-w-[1200px] mx-auto px-10">
          {/* Stats */}
          <div className="flex items-stretch justify-center flex-wrap mb-12">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`flex flex-col items-center px-12 gap-2 ${
                  i < stats.length - 1
                    ? "border-r border-warm-border-light"
                    : ""
                }`}
              >
                <span className="font-heading text-[40px] font-semibold text-brand leading-none">
                  {stat.number}
                </span>
                <span className="font-body text-sm text-neutral-muted">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          {/* Avatars */}
          <div className="flex flex-col items-center gap-3">
            <div className="flex items-center">
              {avatarColors.map((color, i) => (
                <div
                  key={i}
                  className="w-10 h-10 rounded-full border-2 border-white flex items-center justify-center text-white font-body text-[13px] font-semibold"
                  style={{
                    background: color,
                    marginLeft: i === 0 ? 0 : -10,
                  }}
                >
                  {avatarLetters[i]}
                </div>
              ))}
            </div>
            <p className="font-body text-sm text-neutral-muted m-0">
              Join thousands of happy couples across India
            </p>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="bg-warm-bg py-20">
        <div className="max-w-[1200px] mx-auto px-10">
          <h2 className="font-heading text-[40px] font-semibold text-neutral-dark text-center leading-[1.2] mb-16">
            How it works
          </h2>

          <div className="flex items-start justify-center flex-wrap">
            {steps.map((step, i) => (
              <div
                key={step.num}
                className="flex items-start flex-[1_1_260px]"
              >
                <div className="flex-1 flex flex-col items-center text-center relative px-6">
                  {/* Decorative large number */}
                  <div className="font-heading text-[96px] font-semibold text-brand-light leading-none select-none absolute -top-6 left-1/2 -translate-x-1/2">
                    {step.num}
                  </div>
                  <div className="relative z-[1] flex flex-col items-center gap-3 pt-7">
                    <h4 className="font-body text-lg font-semibold text-neutral-dark m-0">
                      {step.title}
                    </h4>
                    <p className="font-body text-[15px] text-neutral-muted leading-[1.7] m-0 max-w-[220px]">
                      {step.desc}
                    </p>
                  </div>
                </div>
                {i < steps.length - 1 && (
                  <div className="pt-12 text-warm-border-light text-2xl shrink-0">
                    <ChevronRight size={28} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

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

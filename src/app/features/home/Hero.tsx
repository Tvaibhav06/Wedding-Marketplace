import { Link } from "@tanstack/react-router";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1666916990621-88c594bdc84e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1600";

export function Hero() {
  return (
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
  );
}

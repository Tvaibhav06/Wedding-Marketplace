import { ChevronRight } from "lucide-react";

export const steps = [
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

export function HowItWorks() {
  return (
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
  );
}

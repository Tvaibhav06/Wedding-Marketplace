import { useState, useEffect } from "react";
import { Link, useSearch } from "@tanstack/react-router";
import { SlidersHorizontal, X } from "lucide-react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { VendorCard, SkeletonVendorCard } from "../components/VendorCard";
import { SelectFilter } from "../components/SelectFilter";
import { EmptyState } from "../components/EmptyState";
import { useVendors } from "../services/vendors";

const categoryOptions = ["All", "Photography", "Catering", "Decor", "Venues"];
const cityOptions = ["All", "Jaipur", "Mumbai", "Delhi", "Bangalore"];
const budgetOptions = [
  { label: "Any", value: "any" },
  { label: "Under ₹50K", value: "under50k" },
  { label: "₹50K–₹1L", value: "50k-1l" },
  { label: "₹1L–₹2L", value: "1l-2l" },
  { label: "Above ₹2L", value: "above2l" },
];

export default function Vendors() {
  const search = useSearch({ strict: false }) as Record<string, string>;
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const [category, setCategory] = useState(
    search.category || "All"
  );
  const [city, setCity] = useState("All");
  const [budget, setBudget] = useState("any");

  const { data: filtered = [], isLoading: loading } = useVendors({
    category,
    location: city,
    priceRange: budget,
  });

  const hasFilters = category !== "All" || city !== "All" || budget !== "any";

  const clearFilters = () => {
    setCategory("All");
    setCity("All");
    setBudget("any");
  };

  return (
    <div className="font-body bg-warm-bg min-h-screen">
      <Navbar />
      <div className="pt-[72px]">
        {/* Page header */}
        <div className="bg-brand-light py-12">
          <div className="max-w-[1200px] mx-auto px-10">
            <p className="font-body text-[13px] text-neutral-muted mb-2">
              <Link to="/" className="text-neutral-muted no-underline hover:text-brand transition-colors">
                Home
              </Link>{" "}
              /{" "}
              <span className="text-neutral-dark">Vendors</span>
            </p>
            <h2 className="font-heading text-[40px] font-semibold text-neutral-dark mb-3">
              Browse Wedding Vendors
            </h2>
            <p className="font-body text-base text-neutral-muted m-0">
              Discover photographers, caterers, decorators and venues across
              India.
            </p>
          </div>
        </div>

        {/* Filter bar — desktop */}
        <div className="hidden md:block bg-white border-b border-warm-border-light sticky top-[72px] z-40">
          <div className="max-w-[1200px] mx-auto px-10">
            <div className="flex items-center h-20 gap-6">
              <SelectFilter
                label="Category"
                value={category}
                options={categoryOptions}
                onChange={setCategory}
                width={200}
              />
              <SelectFilter
                label="City"
                value={city}
                options={cityOptions}
                onChange={setCity}
                width={180}
              />
              <SelectFilter
                label="Budget"
                value={budget}
                options={budgetOptions}
                onChange={setBudget}
                width={200}
              />
              {hasFilters && (
                <button
                  onClick={clearFilters}
                  className="font-body text-sm text-brand bg-transparent border-none cursor-pointer self-end px-2 ml-2 flex items-center gap-1 hover:text-brand-dark transition-colors"
                >
                  <X size={14} /> Clear filters
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Mobile filter button */}
        <div className="flex md:hidden p-4 justify-end">
          <button
            onClick={() => setMobileFiltersOpen(true)}
            className="flex items-center gap-2 font-body text-sm font-medium text-brand bg-brand-light border-[1.5px] border-brand rounded-lg px-4 py-2 cursor-pointer"
          >
            <SlidersHorizontal size={16} /> Filters
            {hasFilters && (
              <span className="bg-brand text-white rounded-full w-[18px] h-[18px] flex items-center justify-center text-[11px]">
                {
                  [
                    category !== "All",
                    city !== "All",
                    budget !== "any",
                  ].filter(Boolean).length
                }
              </span>
            )}
          </button>
        </div>

        {/* Mobile filter drawer */}
        {mobileFiltersOpen && (
          <div
            className="fixed inset-0 z-[100] bg-black/40"
            onClick={() => setMobileFiltersOpen(false)}
          >
            <div
              className="absolute bottom-0 left-0 right-0 bg-white rounded-t-[20px] p-6 flex flex-col gap-5"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center">
                <h4 className="font-body text-lg font-semibold text-neutral-dark m-0">
                  Filters
                </h4>
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  className="bg-transparent border-none cursor-pointer"
                >
                  <X size={20} className="text-neutral-muted" />
                </button>
              </div>
              <SelectFilter
                label="Category"
                value={category}
                options={categoryOptions}
                onChange={setCategory}
                width={300}
              />
              <SelectFilter
                label="City"
                value={city}
                options={cityOptions}
                onChange={setCity}
                width={300}
              />
              <SelectFilter
                label="Budget"
                value={budget}
                options={budgetOptions}
                onChange={setBudget}
                width={300}
              />
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="bg-brand text-white border-none rounded-lg py-3.5 font-body text-[15px] font-medium cursor-pointer hover:bg-brand-dark transition-colors"
              >
                Apply Filters
              </button>
              {hasFilters && (
                <button
                  onClick={() => {
                    clearFilters();
                    setMobileFiltersOpen(false);
                  }}
                  className="bg-transparent border-none text-brand font-body text-sm cursor-pointer"
                >
                  Clear all filters
                </button>
              )}
            </div>
          </div>
        )}

        {/* Main content */}
        <div className="max-w-[1200px] mx-auto px-10 pt-10 pb-20">
          {/* Desktop: sidebar + grid */}
          <div className="hidden md:flex gap-10">
            {/* Sidebar */}
            <div className="w-60 shrink-0">
              <p className="font-body text-sm text-neutral-muted mb-6">
                Showing {filtered.length} vendor
                {filtered.length !== 1 ? "s" : ""}
              </p>

              <SidebarRadioGroup
                title="Category"
                options={categoryOptions}
                value={category}
                onChange={setCategory}
              />
              <SidebarRadioGroup
                title="City"
                options={cityOptions}
                value={city}
                onChange={setCity}
              />
              <SidebarRadioGroup
                title="Budget"
                options={budgetOptions.map((o) => ({
                  label: o.label,
                  value: o.value,
                }))}
                value={budget}
                onChange={setBudget}
              />
            </div>

            {/* Grid */}
            <div className="flex-1">
              {loading ? (
                <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-6">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <SkeletonVendorCard key={i} />
                  ))}
                </div>
              ) : filtered.length === 0 ? (
                <EmptyState onClear={clearFilters} />
              ) : (
                <>
                  <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-6">
                    {filtered.map((v: any) => (
                      <VendorCard key={v.id} vendor={v} />
                    ))}
                  </div>
                  <p className="font-body text-sm text-neutral-muted text-center mt-10">
                    Showing {filtered.length} of {filtered.length} vendors
                  </p>
                </>
              )}
            </div>
          </div>

          {/* Mobile grid (no sidebar) */}
          <div className="flex md:hidden flex-col gap-5">
            {loading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <SkeletonVendorCard key={i} />
              ))
            ) : filtered.length === 0 ? (
              <EmptyState onClear={clearFilters} />
            ) : (
              filtered.map((v: any) => <VendorCard key={v.id} vendor={v} />)
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

/* ── Sidebar Radio Group ── */

interface RadioOption {
  label: string;
  value: string;
}

function SidebarRadioGroup({
  title,
  options,
  value,
  onChange,
}: {
  title: string;
  options: string[] | RadioOption[];
  value: string;
  onChange: (v: string) => void;
}) {
  const normalized: RadioOption[] =
    typeof options[0] === "string"
      ? (options as string[]).map((o) => ({ label: o, value: o }))
      : (options as RadioOption[]);

  return (
    <div className="mb-7">
      <p className="font-body text-[11px] font-medium text-neutral-muted uppercase tracking-wider mb-3">
        {title}
      </p>
      <div className="flex flex-col gap-2.5">
        {normalized.map((opt) => (
          <label
            key={opt.value}
            className={`flex items-center gap-2 font-body text-sm cursor-pointer transition-colors ${
              value === opt.value ? "text-brand" : "text-neutral-mid"
            }`}
          >
            <input
              type="radio"
              name={title}
              checked={value === opt.value}
              onChange={() => onChange(opt.value)}
              className="accent-brand"
            />
            {opt.label}
          </label>
        ))}
      </div>
    </div>
  );
}

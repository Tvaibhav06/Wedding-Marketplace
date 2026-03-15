import { Link } from "@tanstack/react-router";
import { MapPin, ArrowRight } from "lucide-react";

export interface Vendor {
  id: string;
  name: string;
  category: string;
  location: string;
  price: string;
  image: string;
}

export function VendorCard({ vendor }: { vendor: Vendor }) {
  return (
    <div className="group bg-white rounded-xl overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.07)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.14)] hover:-translate-y-[3px] transition-all duration-200 flex flex-col">
      {/* Cover image */}
      <div className="h-[220px] overflow-hidden">
        <img
          src={vendor.image}
          alt={vendor.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
        />
      </div>

      {/* Card body */}
      <div className="p-5 flex-1 flex flex-col gap-2">
        {/* Category label */}
        <span className="font-body text-xs font-medium tracking-wider uppercase text-brand">
          {vendor.category}
        </span>

        {/* Vendor name */}
        <h4 className="font-body text-lg font-semibold text-neutral-dark m-0">
          {vendor.name}
        </h4>

        {/* Location + price */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <MapPin size={14} className="text-neutral-muted" />
            <span className="font-body text-sm text-neutral-muted">
              {vendor.location}
            </span>
          </div>
          <span className="font-body text-sm text-neutral-mid font-medium">
            {vendor.price}
          </span>
        </div>

        {/* View Profile link */}
        <div className="mt-auto pt-3">
          <Link
            to={`/vendors/${vendor.id}`}
            className="font-body text-sm font-medium text-brand no-underline flex items-center gap-1 hover:gap-2 transition-all duration-200"
          >
            View Profile <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}

export function SkeletonVendorCard() {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.07)]">
      <div
        className="h-[220px] animate-[shimmer_1.5s_infinite]"
        style={{
          background:
            "linear-gradient(90deg, #E8E4DF 25%, #F0EDE9 50%, #E8E4DF 75%)",
          backgroundSize: "200% 100%",
        }}
      />
      <div className="p-5 flex flex-col gap-3">
        <div className="h-3 w-[30%] bg-warm-border rounded" />
        <div className="h-[18px] w-[70%] bg-warm-border rounded" />
        <div className="h-3.5 w-[50%] bg-warm-border rounded" />
        <div className="h-3.5 w-[40%] bg-warm-border rounded mt-2" />
      </div>
    </div>
  );
}

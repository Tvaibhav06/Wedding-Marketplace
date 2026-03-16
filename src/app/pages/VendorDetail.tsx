import { useState } from "react";
import { Link, useParams, useNavigate } from "@tanstack/react-router";
import { MapPin, Mail, Check, ChevronRight } from "lucide-react";
import { toast } from "sonner";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { useVendor } from "../services/vendors";
import { useAuth } from "../context/AuthContext";
import { useSubmitInquiry } from "../services/inquiries";

export default function VendorDetail() {
  const { id } = useParams({ strict: false }) as { id: string };
  const navigate = useNavigate();
  const { isLoggedIn, user } = useAuth();
  const { data: vendor, isLoading } = useVendor(id || "");

  const [name, setName] = useState(user?.name || "");
  const [date, setDate] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const mutation = useSubmitInquiry();

  if (isLoading) {
    return (
      <div className="font-body min-h-screen">
        <Navbar />
        <div className="pt-[72px] min-h-[80vh] flex items-center justify-center">
          <div className="w-10 h-10 border-4 border-warm-border border-t-brand rounded-full animate-spin"></div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!vendor) {
    return (
      <div className="font-body">
        <Navbar />
        <div className="pt-[72px] min-h-[80vh] flex items-center justify-center">
          <div className="text-center">
            <h2 className="font-heading text-[32px] text-neutral-dark">Vendor not found</h2>
            <Link to="/vendors" className="text-brand">Browse all vendors</Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLoggedIn) {
      navigate({ to: "/login" });
      return;
    }
    if (!vendor) return;
    try {
      await mutation.mutateAsync({
        vendor_id: vendor.id,
        event_date: date,
        message,
      });
      setSent(true);
      toast.success("Inquiry sent successfully!");
    } catch (err) {
      toast.error("Failed to send inquiry. Please try again.");
    }
  };

  const inputBase =
    "w-full border-[1.5px] border-warm-border rounded-lg px-4 font-body text-[15px] text-neutral-dark outline-none transition-colors focus:border-brand";

  return (
    <div className="font-body bg-warm-bg min-h-screen">
      <Navbar />
      <div className="pt-[72px]">
        {/* Breadcrumb */}
        <div className="max-w-[1200px] mx-auto px-10 pt-6">
          <p className="font-body text-[13px] text-neutral-muted m-0 flex items-center gap-1 flex-wrap">
            <Link to="/" className="text-neutral-muted no-underline hover:text-brand transition-colors">Home</Link>
            <ChevronRight size={12} />
            <Link to="/vendors" className="text-neutral-muted no-underline hover:text-brand transition-colors">Vendors</Link>
            <ChevronRight size={12} />
            <span className="text-neutral-muted">{vendor.category}</span>
            <ChevronRight size={12} />
            <span className="text-neutral-dark">{vendor.name}</span>
          </p>
        </div>

        {/* Hero image strip */}
        <div className="max-w-[1200px] mx-auto px-10 py-6">
          {/* Desktop: 60/40 split */}
          <div className="hidden md:flex h-[420px] gap-2 rounded-xl overflow-hidden">
            <div className="basis-[60%] shrink-0 overflow-hidden rounded-xl">
              <img
                src={vendor.galleryImages[0]}
                alt={vendor.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="basis-[40%] flex flex-col gap-2">
              {vendor.galleryImages.slice(1, 3).map((img: string, i: number) => (
                <div key={i} className="flex-1 overflow-hidden rounded-xl relative">
                  <img
                    src={img}
                    alt={`${vendor.name} ${i + 2}`}
                    className="w-full h-full object-cover"
                  />
                  {i === 1 && (
                    <button className="absolute bottom-3 right-3 font-body text-[13px] font-medium text-neutral-dark bg-white/90 border-[1.5px] border-warm-border rounded-lg px-3.5 py-1.5 cursor-pointer backdrop-blur-sm">
                      View all 4 photos
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Mobile: single image */}
          <div className="flex md:hidden h-[280px] rounded-xl overflow-hidden">
            <img
              src={vendor.galleryImages[0]}
              alt={vendor.name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Main content */}
        <div className="max-w-[1200px] mx-auto px-10 pb-20">
          <div className="flex gap-12 flex-wrap items-start">
            {/* Left column */}
            <div className="flex-[1_1_400px] min-w-0">
              {/* Identity */}
              <div className="mb-6">
                <span className="inline-block font-body text-xs font-medium tracking-wider uppercase text-brand bg-brand-light rounded px-2.5 py-1 mb-3">
                  {vendor.category}
                </span>
                <h2 className="font-heading text-[40px] font-semibold text-neutral-dark leading-[1.2] mb-3">
                  {vendor.name}
                </h2>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1">
                    <MapPin size={15} className="text-neutral-muted" />
                    <span className="font-body text-[15px] text-neutral-muted">
                      {vendor.location}, India
                    </span>
                  </div>
                  <span className="text-warm-border">·</span>
                  <span className="font-body text-[15px] text-neutral-mid font-medium">
                    {vendor.price}
                  </span>
                </div>
              </div>

              <div className="border-t border-warm-border my-6" />

              {/* About */}
              <div className="mb-8">
                <h4 className="font-body text-lg font-semibold text-neutral-dark mb-3">
                  About
                </h4>
                <p className="font-body text-base text-neutral-mid leading-[1.8] m-0">
                  {vendor.description}
                </p>
              </div>

              {/* Services */}
              <div className="mb-8">
                <h4 className="font-body text-lg font-semibold text-neutral-dark mb-4">
                  Services Offered
                </h4>
                <div className="flex flex-col gap-2.5">
                  {vendor.services.map((s, i) => (
                    <div key={i} className="flex items-start gap-2.5">
                      <span className="text-brand font-bold text-base leading-[1.6] shrink-0">•</span>
                      <span className="font-body text-[15px] text-neutral-mid leading-[1.6]">{s}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact */}
              <div className="flex items-center gap-2">
                <Mail size={14} className="text-neutral-muted" />
                <span className="font-body text-sm text-neutral-muted">{vendor.email}</span>
              </div>
            </div>

            {/* Right column — Inquiry card */}
            <div className="flex-[0_0_340px] sticky top-[104px] self-start">
              <div className="bg-white border-[1.5px] border-warm-border rounded-2xl p-7 shadow-sm">
                {sent ? (
                  /* ── Success state ── */
                  <div className="text-center py-4">
                    <div className="w-14 h-14 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Check size={28} className="text-emerald-700" />
                    </div>
                    <h4 className="font-body text-xl font-semibold text-neutral-dark mb-2">
                      Inquiry Sent!
                    </h4>
                    <p className="font-body text-[15px] text-neutral-mid leading-[1.6] mb-6">
                      {vendor.name} will get back to you soon.
                    </p>
                    <Link
                      to="/dashboard"
                      className="font-body text-sm font-medium text-brand no-underline border-[1.5px] border-brand rounded-lg px-6 py-2.5 inline-block hover:bg-brand-light transition-colors"
                    >
                      View in Dashboard
                    </Link>
                  </div>
                ) : (
                  <>
                    <h4 className="font-body text-lg font-semibold text-neutral-dark mb-1.5">
                      Send an Inquiry
                    </h4>
                    <p className="font-body text-sm text-neutral-muted mb-4">
                      Connect directly with this vendor
                    </p>
                    <div className="border-t border-warm-border mb-5" />

                    {/* Logged-out banner */}
                    {!isLoggedIn && (
                      <div className="bg-amber-50 border border-amber-200 rounded-lg px-3.5 py-2.5 font-body text-[13px] text-amber-800 mb-4">
                        Please log in to send an inquiry
                      </div>
                    )}

                    <form onSubmit={handleSend} className="flex flex-col gap-4">
                      <div>
                        <label className="font-body text-[13px] font-medium text-neutral-mid block mb-1.5">
                          Your Name
                        </label>
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name"
                          disabled={!isLoggedIn}
                          className={`${inputBase} h-12 ${!isLoggedIn ? "bg-warm-bg" : "bg-white"}`}
                        />
                      </div>
                      <div>
                        <label className="font-body text-[13px] font-medium text-neutral-mid block mb-1.5">
                          Event Date
                        </label>
                        <input
                          type="date"
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          disabled={!isLoggedIn}
                          className={`${inputBase} h-12 ${!isLoggedIn ? "bg-warm-bg" : "bg-white"}`}
                        />
                      </div>
                      <div>
                        <label className="font-body text-[13px] font-medium text-neutral-mid block mb-1.5">
                          Message
                        </label>
                        <textarea
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Tell them about your wedding…"
                          disabled={!isLoggedIn}
                          rows={4}
                          className={`${inputBase} py-3 resize-y ${!isLoggedIn ? "bg-warm-bg" : "bg-white"}`}
                        />
                      </div>

                      <button
                        type={isLoggedIn ? "submit" : "button"}
                        onClick={!isLoggedIn ? () => navigate({ to: "/login" }) : undefined}
                        disabled={mutation.isPending}
                        className={`w-full py-3.5 rounded-lg font-body text-[15px] font-medium text-white flex items-center justify-center gap-2 transition-colors ${
                          mutation.isPending
                            ? "bg-warm-border cursor-not-allowed"
                            : "bg-brand hover:bg-brand-dark cursor-pointer"
                        }`}
                      >
                        {mutation.isPending ? (
                          <>
                            <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                            Sending…
                          </>
                        ) : isLoggedIn ? (
                          "Send Inquiry"
                        ) : (
                          "Log in to Inquire"
                        )}
                      </button>
                    </form>

                    <p className="font-body text-xs text-neutral-muted text-center mt-3">
                      Your message goes directly to the vendor.
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

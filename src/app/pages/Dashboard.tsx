import { Link, useNavigate } from "@tanstack/react-router";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { useAuth } from "../context/AuthContext";
import { useMyInquiries } from "../services/inquiries";

export default function Dashboard() {
  const { isLoggedIn, user } = useAuth();
  const navigate = useNavigate();
  const { data: myInquiries = [], isLoading } = useMyInquiries();

  /* ── Logged-out gate ── */
  if (!isLoggedIn) {
    return (
      <div className="font-body bg-warm-bg min-h-screen">
        <Navbar />
        <div className="pt-[72px] min-h-[70vh] flex flex-col items-center justify-center gap-4 text-center px-6 py-[120px]">
          <h2 className="font-heading text-[32px] font-semibold text-neutral-dark m-0">
            Please log in to view your dashboard
          </h2>
          <p className="font-body text-base text-neutral-muted m-0">
            Your inquiries and saved vendors will appear here.
          </p>
          <Link
            to="/login"
            className="bg-brand text-white px-8 py-3 rounded-lg no-underline font-body text-[15px] font-medium hover:bg-brand-dark transition-colors"
          >
            Log In
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="font-body bg-warm-bg min-h-screen">
        <Navbar />
        <div className="pt-[72px] min-h-[80vh] flex items-center justify-center">
          <div className="w-10 h-10 border-4 border-warm-border border-t-brand rounded-full animate-spin"></div>
        </div>
        <Footer />
      </div>
    );
  }

  const statCards = [
    { value: myInquiries.length.toString(), label: "Inquiries Sent" },
    { value: new Set(myInquiries.map((i: any) => i.vendorId)).size.toString(), label: "Vendors Contacted" },
    { value: "Nov 2025", label: "Next Event Date" },
  ];

  return (
    <div className="font-body bg-warm-bg min-h-screen">
      <Navbar />
      <div className="pt-[72px]">
        {/* Page header */}
        <div className="bg-brand-light py-12">
          <div className="max-w-[900px] mx-auto px-10">
            <h2 className="font-heading text-[40px] font-semibold text-neutral-dark mb-2">
              Your Dashboard
            </h2>
            <p className="font-body text-base text-neutral-muted m-0">
              Hi, {user?.name} 👋 Here are all your sent inquiries.
            </p>
          </div>
        </div>

        {/* Main content */}
        <div className="max-w-[900px] mx-auto px-10 pt-10 pb-20">
          {/* Summary strip */}
          <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-5 mb-12">
            {statCards.map((card) => (
              <div
                key={card.label}
                className="bg-white border border-warm-border rounded-xl px-6 py-7 text-center shadow-sm"
              >
                <div className="font-heading text-[40px] font-semibold text-brand leading-none mb-2">
                  {card.value}
                </div>
                <div className="font-body text-xs font-medium text-neutral-muted uppercase tracking-wider">
                  {card.label}
                </div>
              </div>
            ))}
          </div>

          {/* Inquiries list */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-body text-lg font-semibold text-neutral-dark m-0">
                Sent Inquiries
              </h4>
              <span className="font-body text-[13px] text-neutral-muted">
                {myInquiries.length} total
              </span>
            </div>
            <div className="border-t border-warm-border mb-1" />

            {/* Desktop table */}
            <div className="hidden md:block">
              {myInquiries.map((inq: any) => (
                <div
                  key={inq.id}
                  onClick={() => navigate({ to: `/vendors/${inq.vendorId}` })}
                  className="grid grid-cols-[2fr_2fr_1fr_1fr_auto] items-center gap-4 py-5 border-b border-warm-border-light cursor-pointer rounded hover:bg-warm-bg transition-colors"
                >
                  {/* Vendor name + category */}
                  <div className="flex items-center gap-3">
                    <img
                      src={inq.image}
                      alt={inq.vendorName}
                      className="w-10 h-10 rounded-lg object-cover shrink-0"
                    />
                    <div>
                      <div className="font-body text-[15px] font-semibold text-neutral-dark mb-1">
                        {inq.vendorName}
                      </div>
                      <span className="font-body text-[11px] font-medium text-brand bg-brand-light rounded px-2 py-0.5 tracking-wide">
                        {inq.category}
                      </span>
                    </div>
                  </div>

                  {/* Message snippet */}
                  <div className="font-body text-sm text-neutral-muted overflow-hidden text-ellipsis whitespace-nowrap">
                    {inq.message.slice(0, 60)}…
                  </div>

                  {/* Event date */}
                  <div className="font-body text-sm text-neutral-dark">
                    {inq.eventDate}
                  </div>

                  {/* Sent on */}
                  <div className="font-body text-[13px] text-neutral-muted">
                    {inq.sentOn}
                  </div>

                  {/* Status badge */}
                  <span className="font-body text-xs font-medium text-emerald-700 bg-emerald-50 rounded px-2.5 py-1 whitespace-nowrap">
                    {inq.status}
                  </span>
                </div>
              ))}
            </div>

            {/* Mobile cards */}
            <div className="flex md:hidden flex-col gap-4 mt-4">
              {myInquiries.map((inq: any) => (
                <div
                  key={inq.id}
                  onClick={() => navigate({ to: `/vendors/${inq.vendorId}` })}
                  className="bg-white border border-warm-border-light rounded-xl p-4 cursor-pointer shadow-sm"
                >
                  <div className="flex items-start gap-3 mb-3">
                    <img
                      src={inq.image}
                      alt={inq.vendorName}
                      className="w-12 h-12 rounded-lg object-cover shrink-0"
                    />
                    <div className="flex-1">
                      <div className="font-body text-[15px] font-semibold text-neutral-dark mb-1">
                        {inq.vendorName}
                      </div>
                      <span className="font-body text-[11px] text-brand bg-brand-light rounded px-2 py-0.5">
                        {inq.category}
                      </span>
                    </div>
                    <span className="font-body text-xs font-medium text-emerald-700 bg-emerald-50 rounded px-2.5 py-1 shrink-0">
                      {inq.status}
                    </span>
                  </div>
                  <p className="font-body text-sm text-neutral-muted m-0 mb-3 leading-[1.5]">
                    {inq.message.slice(0, 80)}…
                  </p>
                  <div className="flex justify-between">
                    <span className="font-body text-[13px] text-neutral-muted">Event: {inq.eventDate}</span>
                    <span className="font-body text-[13px] text-neutral-muted">Sent: {inq.sentOn}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Simplified footer */}
      <footer className="bg-neutral-dark py-5">
        <div className="max-w-[900px] mx-auto px-10 flex items-center justify-between flex-wrap gap-2">
          <span className="font-heading text-lg font-semibold text-white">
            Vi<span className="text-brand">●</span>vah
          </span>
          <span className="font-body text-[13px] text-neutral-muted">
            © 2025 Vivah. All rights reserved.
          </span>
        </div>
      </footer>
    </div>
  );
}

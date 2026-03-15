import { Link } from "@tanstack/react-router";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";

export default function NotFound() {
  return (
    <div className="font-body bg-warm-bg min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 flex items-center justify-center min-h-[70vh] pt-[72px] px-6 py-[120px] text-center relative">
        {/* Decorative 404 */}
        <div className="absolute font-heading text-[clamp(120px,20vw,200px)] font-semibold text-warm-border-light leading-none select-none pointer-events-none z-0">
          404
        </div>

        {/* Content */}
        <div className="relative z-[1] flex flex-col items-center gap-5">
          <h2 className="font-heading text-4xl font-semibold text-neutral-dark m-0">
            Page not found
          </h2>
          <p className="font-body text-base text-neutral-muted m-0 max-w-[400px] leading-[1.7]">
            The page you're looking for doesn't exist or has been moved.
          </p>

          <div className="flex gap-4 flex-wrap justify-center mt-3">
            <Link
              to="/"
              className="font-body text-[15px] font-medium text-white no-underline bg-brand rounded-lg px-7 py-3 transition-colors hover:bg-brand-dark"
            >
              Go to Home
            </Link>
            <Link
              to="/vendors"
              className="font-body text-[15px] font-medium text-brand no-underline border-[1.5px] border-brand rounded-lg px-7 py-3 transition-colors hover:bg-brand-light"
            >
              Browse Vendors
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

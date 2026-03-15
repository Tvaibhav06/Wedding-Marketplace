import { Link } from "@tanstack/react-router";

const exploreLinks = [
  { label: "Vendors", to: "/vendors" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

const accountLinks = [
  { label: "Log In", to: "/login" },
  { label: "Sign Up", to: "/signup" },
  { label: "Dashboard", to: "/dashboard" },
];

export function Footer() {
  return (
    <footer className="bg-neutral-dark py-12 pb-8">
      <div className="max-w-[1200px] mx-auto px-10">
        <div className="flex flex-wrap justify-between items-start gap-8 mb-10">
          {/* Logo + tagline */}
          <div>
            <div className="font-heading text-2xl font-semibold text-white mb-2">
              Vi<span className="text-brand">●</span>vah
            </div>
            <p className="font-body text-sm text-warm-border-light max-w-[260px] leading-relaxed">
              India's most trusted wedding services marketplace. Connecting
              couples with the best vendors.
            </p>
          </div>

          {/* Links */}
          <div className="flex gap-16 flex-wrap">
            <FooterLinkGroup title="Explore" links={exploreLinks} />
            <FooterLinkGroup title="Account" links={accountLinks} />
          </div>
        </div>

        <div className="border-t border-neutral-mid pt-6">
          <p className="font-body text-[13px] text-neutral-muted text-center">
            © 2025 Vivah. All rights reserved. Made with love for Indian
            couples.
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterLinkGroup({
  title,
  links,
}: {
  title: string;
  links: { label: string; to: string }[];
}) {
  return (
    <div>
      <p className="font-body text-xs font-medium text-neutral-muted uppercase tracking-wider mb-4">
        {title}
      </p>
      <div className="flex flex-col gap-2.5">
        {links.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className="font-body text-sm text-warm-border-light no-underline hover:text-white transition-colors"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

import { Link } from "react-router-dom";
import { BrandLogo } from "../brand/BrandLogo";

const discover = [
  { to: "/", label: "Spaces" },
  { to: "/vendors", label: "Vendors & artists" },
  { to: "/explore", label: "Pop-ups & events" },
] as const;

const participate = [
  { to: "/sign-up", label: "Create a profile" },
  { to: "/sign-up", label: "List a space" },
  { to: "/sign-up", label: "Plan an event" },
] as const;

const about = [
  { to: "/#how-it-works", label: "How it works" },
  { to: "/about", label: "Community journal" },
  { to: "/about", label: "Contact us" },
] as const;

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: readonly { to: string; label: string }[];
}) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-4">
      <p className="font-medium text-lg text-midnight">{title}</p>
      {links.map((item) => (
        <Link
          key={item.label}
          to={item.to}
          className="font-medium text-body/60 text-sm transition hover:text-primary"
        >
          {item.label}
        </Link>
      ))}
    </div>
  );
}

function LegalBar({ variant }: { variant: LandingFooterVariant }) {
  const compact = variant !== "default";
  const contactUsesMonaSans = variant === "sign-up";
  const legalTextSize = compact ? "text-[12px]" : undefined;
  const legalLinkClass = compact ? "text-[12px] hover:text-primary" : "hover:text-primary";

  return (
    <div className="flex flex-col gap-3 border-border border-t py-[18px] text-center text-body text-lg sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <span className="text-[12px]">
          {variant === "sign-in" || variant === "sign-up" ? "2027 freqnt.club" : "2026 freqnt.club"}
        </span>
        <span className="text-[12px]" aria-hidden>·</span>
        <Link to="/about" className={legalLinkClass}>
          Privacy
        </Link>
        <span className={legalTextSize} aria-hidden>·</span>
        <Link to="/about" className={legalLinkClass}>
          Terms
        </Link>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <span className={legalTextSize}>English (US)</span>
        <span className={legalTextSize} aria-hidden>·</span>
        <Link to="/about" className={contactUsesMonaSans ? `${legalLinkClass} font-sans` : legalLinkClass}>
          Contact Us
        </Link>
      </div>
    </div>
  );
}

export type LandingFooterVariant = "default" | "sign-up" | "sign-in";

export function LandingFooter({ variant = "default" }: { variant?: LandingFooterVariant }) {
  const isSignUp = variant === "sign-up";

  return (
    <footer className="bg-white pt-16">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-12 px-6 md:px-[72px]">
        <div className="flex flex-col gap-12 md:flex-row md:gap-20">
          <div className="flex w-full max-w-[420px] flex-col gap-5">
            <BrandLogo />
            <p className={isSignUp ? "font-sans text-base text-body" : "text-base text-body"}>
              {isSignUp
                ? "Create. Gather. Repeat."
                : "People, places, and possibilities. A community marketplace for making things happen."}
            </p>
          </div>
          <FooterColumn title="Discover" links={discover} />
          <FooterColumn title="Participate" links={participate} />
          <FooterColumn title="Get to know us" links={about} />
        </div>
        <LegalBar variant={variant} />
      </div>
    </footer>
  );
}

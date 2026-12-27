import { BrandLogo } from "../brand/BrandLogo";
import { LandingFooter, type LandingFooterVariant } from "../landing/LandingFooter";
import { AudienceToggle } from "../layout/AudienceToggle";
import { HeaderAuthActions } from "../layout/HeaderAuthActions";

type AuthChromeProps = {
  children: React.ReactNode;
  layout?: "centered" | "full" | "sign-in" | "sign-up";
  footerVariant?: LandingFooterVariant;
  showAudienceToggle?: boolean;
  compactJoinLink?: boolean;
};

export function AuthChrome({
  children,
  layout = "centered",
  footerVariant,
  showAudienceToggle = true,
  compactJoinLink,
}: AuthChromeProps) {
  return (
    <div className="flex min-h-dvh flex-col bg-white">
      <header className="border-gray-300 border-b bg-white">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-4 py-3.5 md:px-[60px]">
          <BrandLogo />
          {showAudienceToggle && <AudienceToggle />}
          <HeaderAuthActions compactJoinLink={compactJoinLink} />
        </div>
      </header>

      <main
        style={
          layout === "sign-in"
            ? { alignItems: "center" }
            : { marginLeft: "0px", marginRight: "0px", alignItems: "center" }
        }
        className={
          layout === "sign-in"
            ? "mx-auto flex w-full max-w-[675px] flex-1 flex-col justify-center py-10"
            : layout === "sign-up"
              ? "ml-4 mr-4 flex w-[calc(100%_-_32px)] max-w-lg flex-1 flex-col justify-center self-center py-10 md:ml-[150px] md:mr-[150px] md:w-[calc(100%_-_300px)]"
              : layout === "centered"
                ? "mx-auto flex w-full max-w-lg flex-1 flex-col justify-center px-4 py-10"
                : "mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-10 md:px-6"
        }
      >
        {children}
      </main>

      <LandingFooter variant={footerVariant} />
    </div>
  );
}

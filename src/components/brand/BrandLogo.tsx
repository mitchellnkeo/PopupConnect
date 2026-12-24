import { Link } from "react-router-dom";
import { BrandWordmark } from "./BrandWordmark";

const assetPathPrefix = "/assets";
const mark = `${assetPathPrefix}/14e4c864328fe70c.svg`;

type BrandLogoProps = {
  variant?: "primary" | "onDark";
  to?: string;
  className?: string;
};

export function BrandLogo({ variant = "primary", to = "/", className = "" }: BrandLogoProps) {
  const onDark = variant === "onDark";

  return (
    <Link
      to={to}
      className={`inline-flex min-h-11 shrink-0 items-center gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 ${onDark ? "text-white" : "text-primary"} ${className}`.trim()}
    >
      <img
        src={mark}
        alt=""
        width={40}
        height={40}
        className={`shrink-0 -scale-x-100 ${onDark ? "brightness-0 invert" : ""}`.trim()}
        onError={(event) => { event.currentTarget.hidden = true; }}
      />
      <BrandWordmark />
    </Link>
  );
}

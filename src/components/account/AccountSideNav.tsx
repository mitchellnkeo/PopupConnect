import { useMemo, useState } from "react";
import { Link, NavLink, useLocation, useSearchParams } from "react-router-dom";
import { getAccountSettingsNav, settingsPathIsActive } from "../../lib/accountSettingsNav";
import type { AppRole } from "../../types/database";
import { IconCaret } from "./accountIcons";

type ListingLink = { to: string; label: string };

type AccountSideNavProps = {
  displayName: string;
  email?: string | null;
  isAdmin?: boolean;
  roles: AppRole[];
  listings?: ListingLink[];
  compact?: boolean;
};

function initials(displayName: string, email?: string | null) {
  const parts = displayName.trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  if (parts[0]) return parts[0].slice(0, 2).toUpperCase();
  return (email ?? "?").slice(0, 2).toUpperCase();
}

function childClass(active: boolean) {
  return [
    "flex h-10 items-center rounded px-3 pl-12 text-left text-base transition",
    active ? "font-semibold text-primary" : "text-body/70 hover:bg-surface hover:text-midnight",
  ].join(" ");
}

export function AccountSideNav({
  displayName,
  email,
  isAdmin,
  roles,
  listings = [],
  compact = false,
}: AccountSideNavProps) {
  const { pathname } = useLocation();
  const [params] = useSearchParams();
  const preview = import.meta.env.DEV && params.get("preview") === "1";
  const href = (to: string) => (preview ? `${to}${to.includes("?") ? "&" : "?"}preview=1` : to);
  const sections = useMemo(
    () => getAccountSettingsNav({ roles, isAdmin, listings }),
    [roles, isAdmin, listings],
  );
  const [open, setOpen] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(sections.map((section) => [section.id, true])),
  );

  const headerName = isAdmin ? `${displayName} (admin)` : displayName;

  const nav = (
    <nav aria-label="Account settings" className="flex flex-col gap-1 px-2.5 py-2">
      {sections.map((section) => {
        if (!section.children?.length && section.to) {
          return (
            <NavLink
              key={section.id}
              to={href(section.to)}
              className={({ isActive }) =>
                [
                  "flex min-h-12 items-center rounded px-3 py-1 text-lg transition",
                  isActive ? "font-semibold text-primary" : "text-body hover:bg-surface",
                ].join(" ")
              }
            >
              {section.label}
            </NavLink>
          );
        }

        const expanded = open[section.id] !== false;
        return (
          <div key={section.id}>
            <button
              type="button"
              className="flex min-h-12 w-full items-center gap-2 rounded px-0.5 text-left text-body text-lg font-medium hover:bg-surface"
              aria-expanded={expanded}
              onClick={() => setOpen((current) => ({ ...current, [section.id]: !expanded }))}
            >
              <span className="flex size-10 items-center justify-center text-midnight">
                <IconCaret open={expanded} />
              </span>
              {section.label}
            </button>
            {expanded
              ? section.children?.map((child) => (
                  <NavLink
                    key={child.to}
                    to={href(child.to)}
                    className={childClass(settingsPathIsActive(pathname, child.to))}
                  >
                    {child.label}
                  </NavLink>
                ))
              : null}
          </div>
        );
      })}
    </nav>
  );

  if (compact) {
    return (
      <details className="px-4 py-3">
        <summary className="cursor-pointer font-medium text-midnight text-sm">Account menu</summary>
        <div className="mt-3">{nav}</div>
      </details>
    );
  }

  return (
    <aside className="flex w-[325px] shrink-0 flex-col border-gray-300 border-r bg-white">
      <Link to="/account" className="flex items-center gap-2.5 p-3 hover:bg-surface">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary font-normal text-sm text-white">
          {initials(displayName, email)}
        </span>
        <span className="min-w-0 flex-1 truncate font-semibold text-midnight text-sm">{headerName}</span>
        <IconCaret open className="size-[18px] text-midnight" />
      </Link>
      {nav}
    </aside>
  );
}

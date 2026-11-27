import type { AppRole } from "../types/database";

export type SettingsNavLink = {
  to: string;
  label: string;
  comingSoon?: boolean;
};

export type SettingsNavSection = {
  id: string;
  label: string;
  to?: string;
  children?: SettingsNavLink[];
};

export function getAccountSettingsNav(options: {
  roles: AppRole[];
  isAdmin?: boolean;
  listings?: SettingsNavLink[];
}): SettingsNavSection[] {
  const listings = options.listings?.length
    ? options.listings
    : options.roles.includes("vendor")
      ? [{ to: "/account/settings/vendor", label: "Vendor profile" }]
      : [];

  const sections: SettingsNavSection[] = [];

  if (listings.length) {
    sections.push({
      id: "profiles",
      label: "My Profiles",
      children: listings,
    });
  }

  sections.push({
    id: "events",
    label: "My events",
    children: [
      { to: "/account/settings/quotes", label: "All quotes" },
      { to: "/account/settings/events", label: "Calendar" },
    ],
  });

  sections.push({
    id: "payment",
    label: "Payment",
    children: [
      { to: "/account/settings/pricing", label: "All quotes & pricing", comingSoon: true },
      { to: "/account/settings/linked", label: "Linked accounts", comingSoon: true },
      { to: "/account/settings/transactions", label: "Transaction history", comingSoon: true },
      { to: "/account/settings/docs", label: "Statements & documents" },
    ],
  });

  sections.push({
    id: "team",
    label: "My team",
    to: "/account/settings/team",
  });

  sections.push({
    id: "account",
    label: "Account settings",
    to: "/account/settings/profile",
  });

  return sections;
}

export function settingsPathIsActive(pathname: string, to: string) {
  return pathname === to || pathname.startsWith(`${to}/`);
}

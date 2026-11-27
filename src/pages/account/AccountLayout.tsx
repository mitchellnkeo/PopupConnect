import { useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { AccountSideNav } from "../../components/account/AccountSideNav";
import { AppHeader } from "../../components/layout/AppHeader";
import { useAuth } from "../../features/auth/AuthContext";
import { isAdminUser } from "../../lib/admins";
import { fetchVendorProfileByOwner } from "../../services/vendorService";

export function AccountLayout() {
  const navigate = useNavigate();
  const { user, profile, loading } = useAuth();
  const roles = profile?.roles ?? [];
  const admin = isAdminUser(user);
  const displayName = profile?.display_name?.trim() || user?.email || "Account";
  const [listings, setListings] = useState<{ to: string; label: string }[]>([]);

  useEffect(() => {
    if (!loading && profile && !profile.onboarding_completed) {
      navigate("/welcome", { replace: true });
    }
  }, [loading, profile, navigate]);

  useEffect(() => {
    if (!user) {
      setListings([]);
      return;
    }
    let cancelled = false;
    fetchVendorProfileByOwner(user.id)
      .then((vendor) => {
        if (cancelled || !vendor) {
          if (!cancelled) setListings([]);
          return;
        }
        setListings([{ to: "/account/settings/vendor", label: vendor.title }]);
      })
      .catch(() => {
        if (!cancelled) setListings([]);
      });
    return () => {
      cancelled = true;
    };
  }, [user]);

  return (
    <div className="min-h-dvh bg-white">
      <AppHeader />
      <div className="flex min-h-[calc(100dvh-67px)]">
        <div className="hidden lg:flex">
          <AccountSideNav
            displayName={displayName}
            email={user?.email}
            isAdmin={admin}
            roles={roles}
            listings={listings}
          />
        </div>
        <div className="min-w-0 flex-1">
          <div className="border-gray-300 border-b lg:hidden">
            <AccountSideNav
              compact
              displayName={displayName}
              email={user?.email}
              isAdmin={admin}
              roles={roles}
              listings={listings}
            />
          </div>
          <Outlet />
        </div>
      </div>
    </div>
  );
}

import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { QuoteFilterChips } from "../../components/account/QuoteFilterChips";
import { QuoteRequestCard } from "../../components/account/QuoteRequestCard";
import { QuoteStatusTabs } from "../../components/account/QuoteStatusTabs";
import { SettingsPageHeading } from "../../components/account/SettingsPageHeading";
import { ListingShareDialog } from "../../components/listing/ListingShareDialog";
import { useAuth } from "../../features/auth/AuthContext";
import { btnPrimary } from "../../lib/buttonStyles";
import { demoIncomingReservations, demoReservations } from "../../lib/eventCalendar";
import { listingUrl } from "../../lib/listingContent";
import { notifyInboxChanged } from "../../lib/messageThreads";
import {
  filterQuotes,
  groupQuotesByMonth,
  quotesForTab,
  quoteTabCounts,
  sortQuotes,
  type QuoteChip,
  type QuoteSort,
  type QuoteTab,
} from "../../lib/quoteInbox";
import { useQuoteFlags } from "../../lib/quoteFlags";
import {
  fetchReservationsForGuest,
  fetchReservationsForVendor,
  updateReservationStatus,
} from "../../services/reservationService";
import { fetchVendorProfileByOwner } from "../../services/vendorService";
import type { Reservation } from "../../types/database";

const TAB_TITLES: Record<QuoteTab, string> = {
  all: "All quotes",
  pending: "Pending quotes",
  confirmed: "Confirmed quotes",
};

export function AllQuotesPage() {
  const { user } = useAuth();
  const [params] = useSearchParams();
  const preview = import.meta.env.DEV && params.get("preview") === "1";
  const [mine, setMine] = useState<Reservation[]>([]);
  const [incoming, setIncoming] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [tab, setTab] = useState<QuoteTab>("all");
  const [sort, setSort] = useState<QuoteSort>("soonest");
  const [chips, setChips] = useState<QuoteChip[]>([]);
  const [share, setShare] = useState<Reservation | null>(null);
  const { flagged, toggleFlag } = useQuoteFlags(user?.id);

  useEffect(() => {
    if (!user) {
      if (preview) {
        setMine(demoReservations());
        setIncoming(demoIncomingReservations());
        setLoading(false);
        return;
      }
      setMine([]);
      setIncoming([]);
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);

    (async () => {
      const [guestRows, vendorProfile] = await Promise.all([
        fetchReservationsForGuest(user.id),
        fetchVendorProfileByOwner(user.id),
      ]);
      const vendorRows = vendorProfile ? await fetchReservationsForVendor(vendorProfile.id) : [];
      if (cancelled) return;
      setMine(guestRows);
      setIncoming(vendorRows);
    })()
      .catch((err) => {
        if (!cancelled) setError(err instanceof Error ? err.message : "Could not load quotes.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [user, preview]);

  const incomingIds = useMemo(() => new Set(incoming.map((row) => row.id)), [incoming]);
  const all = useMemo(() => {
    const seen = new Set<string>();
    return [...mine, ...incoming].filter((row) => {
      if (seen.has(row.id)) return false;
      seen.add(row.id);
      return true;
    });
  }, [mine, incoming]);

  const counts = useMemo(() => quoteTabCounts(all), [all]);
  const visible = useMemo(() => {
    const tabbed = quotesForTab(all, tab);
    const filtered = filterQuotes(tabbed, chips, flagged);
    return sortQuotes(filtered, sort);
  }, [all, tab, chips, flagged, sort]);
  const groups = useMemo(() => groupQuotesByMonth(visible, sort), [visible, sort]);

  function toggleChip(chip: QuoteChip) {
    setChips((current) =>
      current.includes(chip) ? current.filter((item) => item !== chip) : [...current, chip],
    );
  }

  async function updateStatus(id: string, status: "confirmed" | "cancelled") {
    if (!user && preview) {
      setIncoming((current) => current.map((row) => (row.id === id ? { ...row, status } : row)));
      setMine((current) => current.map((row) => (row.id === id ? { ...row, status } : row)));
      return;
    }
    setBusyId(id);
    setError(null);
    try {
      const updated = await updateReservationStatus(id, status);
      const patch = (current: Reservation[]) =>
        current.map((row) => (row.id === updated.id ? updated : row));
      setIncoming(patch);
      setMine(patch);
      notifyInboxChanged();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not update this quote.");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div>
      <SettingsPageHeading title={TAB_TITLES[tab]} />
      <div className="px-6 py-6 lg:px-10">
        <QuoteStatusTabs value={tab} counts={counts} onChange={setTab} />
        <div className="mt-6">
          <QuoteFilterChips
            sort={sort}
            chips={chips}
            onSortChange={setSort}
            onToggleChip={toggleChip}
          />
        </div>

        {error ? <p className="mt-4 text-primary text-sm">{error}</p> : null}
        {loading ? <p className="mt-6 text-body/70 text-sm">Loading quotes…</p> : null}

        {!loading && visible.length === 0 ? (
          <div className="mt-8 rounded-lg border border-gray-300 bg-white p-6 shadow-[0_0_6px_rgba(0,0,0,0.12)]">
            <p className="text-midnight text-sm">No quotes match this view yet.</p>
            <Link to="/explore" className={`mt-4 inline-flex ${btnPrimary}`}>
              Find a vendor
            </Link>
          </div>
        ) : null}

        <div className="mt-6 space-y-10">
          {groups.map((group) => (
            <section key={group.key} className="space-y-4">
              <h2 className="font-medium text-body/70 text-sm">{group.label}</h2>
              {group.reservations.map((reservation) => (
                <QuoteRequestCard
                  key={reservation.id}
                  reservation={reservation}
                  incoming={incomingIds.has(reservation.id)}
                  flagged={flagged.has(reservation.id)}
                  busy={busyId === reservation.id}
                  onToggleFlag={toggleFlag}
                  onAccept={(id) => void updateStatus(id, "confirmed")}
                  onDeny={(id) => void updateStatus(id, "cancelled")}
                  onCancel={(id) => void updateStatus(id, "cancelled")}
                  onShare={setShare}
                />
              ))}
            </section>
          ))}
        </div>
      </div>

      {share ? (
        <ListingShareDialog
          title={share.vendor_title}
          url={listingUrl({ id: share.vendor_slug, slug: share.vendor_slug })}
          onClose={() => setShare(null)}
        />
      ) : null}
    </div>
  );
}

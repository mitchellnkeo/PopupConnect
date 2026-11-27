import type { Reservation, ReservationStatus } from "../types/database";
import { reservationIso, todayIso } from "./eventCalendar";

export type QuoteTab = "all" | "pending" | "confirmed";
export type QuoteSort = "soonest" | "latest";
export type QuoteChip = "past" | "rejected" | "next60" | "flagged";

export type QuoteBadgeTone = "new" | "confirmed" | "rejected" | "saved";

export type QuoteMonthGroup = {
  key: string;
  label: string;
  reservations: Reservation[];
};

export function isPendingQuote(status: ReservationStatus) {
  return status === "draft" || status === "submitted" || status === "under_review";
}

export function isConfirmedQuote(status: ReservationStatus) {
  return status === "confirmed" || status === "booked";
}

export function isRejectedQuote(status: ReservationStatus) {
  return status === "cancelled";
}

export function quoteBadge(status: ReservationStatus): { label: string; tone: QuoteBadgeTone } {
  if (status === "cancelled") return { label: "Rejected", tone: "rejected" };
  if (status === "booked") return { label: "Booked", tone: "confirmed" };
  if (status === "confirmed") return { label: "Confirmed booking", tone: "confirmed" };
  if (status === "draft") return { label: "Saved", tone: "saved" };
  return { label: "New request", tone: "new" };
}

export function quotesForTab(reservations: Reservation[], tab: QuoteTab) {
  if (tab === "pending") return reservations.filter((row) => isPendingQuote(row.status));
  if (tab === "confirmed") return reservations.filter((row) => isConfirmedQuote(row.status));
  return reservations;
}

export function quoteTabCounts(reservations: Reservation[]) {
  return {
    all: reservations.length,
    pending: reservations.filter((row) => isPendingQuote(row.status)).length,
    confirmed: reservations.filter((row) => isConfirmedQuote(row.status)).length,
  };
}

function inNextDays(iso: string, days: number, fromIso = todayIso()) {
  const end = new Date(`${fromIso}T00:00:00`);
  end.setDate(end.getDate() + days);
  const until = `${end.getFullYear()}-${String(end.getMonth() + 1).padStart(2, "0")}-${String(end.getDate()).padStart(2, "0")}`;
  return iso >= fromIso && iso <= until;
}

export function filterQuotes(
  reservations: Reservation[],
  chips: QuoteChip[],
  flagged: Set<string>,
  fromIso = todayIso(),
) {
  return reservations.filter((row) => {
    const iso = reservationIso(row);
    if (chips.includes("flagged") && !flagged.has(row.id)) return false;
    if (chips.includes("rejected") && !isRejectedQuote(row.status)) return false;
    if (chips.includes("past")) {
      const past = isRejectedQuote(row.status) || Boolean(iso && iso < fromIso);
      if (!past) return false;
    }
    if (chips.includes("next60") && !(iso && inNextDays(iso, 60, fromIso))) return false;
    return true;
  });
}

function dateStamp(reservation: Reservation) {
  return reservationIso(reservation) ?? "9999-12-31";
}

export function sortQuotes(reservations: Reservation[], sort: QuoteSort) {
  const copy = [...reservations];
  copy.sort((a, b) => {
    const delta = dateStamp(a).localeCompare(dateStamp(b));
    if (delta !== 0) return sort === "soonest" ? delta : -delta;
    return b.created_at.localeCompare(a.created_at);
  });
  return copy;
}

export function groupQuotesByMonth(reservations: Reservation[], sort: QuoteSort): QuoteMonthGroup[] {
  const groups = new Map<string, Reservation[]>();
  const order: string[] = [];

  for (const reservation of reservations) {
    const iso = reservationIso(reservation);
    const key = iso ? iso.slice(0, 7) : "undated";
    if (!groups.has(key)) {
      groups.set(key, []);
      order.push(key);
    }
    groups.get(key)?.push(reservation);
  }

  const sortedKeys = [...order].sort((a, b) => {
    if (a === "undated") return 1;
    if (b === "undated") return -1;
    return sort === "soonest" ? a.localeCompare(b) : b.localeCompare(a);
  });

  return sortedKeys.map((key) => {
    const rows = groups.get(key) ?? [];
    if (key === "undated") {
      return { key, label: "Date to be confirmed", reservations: rows };
    }
    const [year, month] = key.split("-").map(Number);
    const label = new Date(year, month - 1, 1).toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
    });
    return { key, label, reservations: rows };
  });
}

export function quoteDateParts(reservation: Reservation) {
  const iso = reservationIso(reservation);
  if (!iso) return { month: "TBD", day: "—" };
  const date = new Date(`${iso}T00:00:00`);
  return {
    month: date.toLocaleDateString("en-US", { month: "short" }).toUpperCase(),
    day: String(date.getDate()),
  };
}

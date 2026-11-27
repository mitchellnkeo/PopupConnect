import { Link } from "react-router-dom";
import { eventTimes, vendorCanDecide } from "../../lib/eventCalendar";
import { confirmHref, paymentHref } from "../../lib/bookingRoutes";
import { messagesHref } from "../../lib/messageThreads";
import { quoteBadge, quoteDateParts } from "../../lib/quoteInbox";
import type { Reservation } from "../../types/database";
import { IconFlag } from "./accountIcons";

const badgeClass = {
  new: "bg-blue-500 text-white",
  confirmed: "bg-green-400 text-white",
  rejected: "bg-red-500 text-white",
  saved: "bg-gray-400 text-white",
};

function Field({ label, value }: { label: string; value: string | null | undefined }) {
  if (!value || value === "None") return null;
  return (
    <div className="flex flex-col gap-0.5">
      <p className="font-medium text-body/60 text-sm">{label}</p>
      <p className="text-body text-lg">{value}</p>
    </div>
  );
}

type QuoteRequestCardProps = {
  reservation: Reservation;
  incoming?: boolean;
  flagged?: boolean;
  busy?: boolean;
  onToggleFlag?: (id: string) => void;
  onAccept?: (id: string) => void;
  onDeny?: (id: string) => void;
  onCancel?: (id: string) => void;
  onShare?: (reservation: Reservation) => void;
};

export function QuoteRequestCard({
  reservation,
  incoming,
  flagged,
  busy,
  onToggleFlag,
  onAccept,
  onDeny,
  onCancel,
  onShare,
}: QuoteRequestCardProps) {
  const date = quoteDateParts(reservation);
  const badge = quoteBadge(reservation.status);
  const times = eventTimes(reservation);
  const decide = incoming && vendorCanDecide(reservation.status);
  const confirmed = reservation.status === "confirmed" || reservation.status === "booked";
  const addOns =
    reservation.add_ons && reservation.add_ons !== "None" ? reservation.add_ons : null;

  return (
    <article className="flex flex-col rounded-lg border border-gray-300 bg-white shadow-[0_0_6px_rgba(0,0,0,0.12)]">
      <div className="flex items-start gap-[18px] px-6 pt-6 pb-3">
        <div className="flex min-h-16 min-w-[68px] flex-col items-center justify-center rounded border-2 border-border px-[18px] py-1.5 font-semibold text-midnight">
          <span className="text-xs">{date.month}</span>
          <span className="text-[22px] leading-none">{date.day}</span>
        </div>
        <div className="flex min-w-0 flex-1 items-start justify-between gap-3">
          <div className="flex min-w-0 flex-wrap items-center gap-[18px]">
            <h2 className="font-semibold text-[22px] text-midnight">{reservation.vendor_title}</h2>
            <span className={`rounded px-2 py-0.5 font-medium text-base ${badgeClass[badge.tone]}`}>
              {badge.label}
            </span>
          </div>
          <button
            type="button"
            className={`flex size-10 shrink-0 items-center justify-center rounded text-midnight transition hover:bg-surface ${flagged ? "text-primary" : ""}`}
            aria-pressed={flagged}
            aria-label={flagged ? "Remove follow-up flag" : "Flag for follow-up"}
            onClick={() => onToggleFlag?.(reservation.id)}
          >
            <IconFlag filled={flagged} />
          </button>
        </div>
      </div>

      <div className="grid gap-3 pb-[18px] pl-6 pr-[18px] pt-2 sm:grid-cols-2 lg:pl-[110px]">
        <div className="flex flex-col gap-2">
          <Field label="Event location" value={reservation.location} />
          <Field
            label="Number of people"
            value={reservation.guest_count != null ? String(reservation.guest_count) : null}
          />
          <Field label={addOns && addOns.length > 40 ? "Special requests" : "Package"} value={
            addOns && addOns.length > 40 ? addOns : reservation.package_name
          } />
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex flex-col gap-0.5">
            <p className="font-medium text-body/60 text-sm">Scheduled time</p>
            <p className="text-body text-lg">
              {times.range}
              {times.range !== "Time to be confirmed" && times.duration && !/AM|PM/i.test(times.duration) ? (
                <span className="text-body/60"> ({times.duration})</span>
              ) : null}
            </p>
          </div>
          {addOns && addOns.length > 40 ? (
            <Field label="Package" value={reservation.package_name} />
          ) : (
            <Field label="Add-ons" value={addOns} />
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-b-lg bg-surface px-6 py-[18px]">
        {decide ? (
          <>
            <button
              type="button"
              className="min-h-10 rounded px-5 font-semibold text-lg text-red-500 transition hover:bg-white disabled:opacity-60"
              disabled={busy}
              onClick={() => onDeny?.(reservation.id)}
            >
              Deny
            </button>
            <div className="flex flex-wrap items-center gap-6">
              <Link
                to={messagesHref({ reservationId: reservation.id })}
                className="min-h-10 inline-flex items-center px-5 text-lg text-primary transition hover:underline"
              >
                Propose new quote
              </Link>
              <button
                type="button"
                className="min-h-10 rounded bg-primary px-5 text-lg text-white transition hover:bg-primary-hover disabled:opacity-60"
                disabled={busy}
                onClick={() => onAccept?.(reservation.id)}
              >
                {busy ? "Saving…" : "Accept booking"}
              </button>
            </div>
          </>
        ) : confirmed ? (
          <>
            {incoming ? (
              <button
                type="button"
                className="min-h-10 rounded px-5 font-semibold text-lg text-red-500 transition hover:bg-white disabled:opacity-60"
                disabled={busy}
                onClick={() => onCancel?.(reservation.id)}
              >
                Cancel booking
              </button>
            ) : (
              <span />
            )}
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                className="min-h-10 rounded px-5 text-lg text-primary transition hover:underline"
                onClick={() => onShare?.(reservation)}
              >
                Share
              </button>
              <Link
                to={incoming ? confirmHref(reservation.id) : paymentHref(reservation.id)}
                className="inline-flex min-h-10 items-center rounded bg-primary px-5 text-lg text-white transition hover:bg-primary-hover"
              >
                {incoming
                  ? "Update booking"
                  : reservation.status === "booked"
                    ? "View booking"
                    : "View deposit"}
              </Link>
            </div>
          </>
        ) : (
          <>
            <span />
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to={messagesHref({ reservationId: reservation.id })}
                className="min-h-10 inline-flex items-center px-5 text-lg text-primary transition hover:underline"
              >
                Message
              </Link>
              <Link
                to={
                  reservation.status === "draft"
                    ? `/booking/quote?id=${reservation.id}&vendor=${reservation.vendor_slug}`
                    : confirmHref(reservation.id)
                }
                className="inline-flex min-h-10 items-center rounded bg-primary px-5 text-lg text-white transition hover:bg-primary-hover"
              >
                {reservation.status === "draft" ? "Continue building" : "View quote"}
              </Link>
            </div>
          </>
        )}
      </div>
    </article>
  );
}

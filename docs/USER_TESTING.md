# freqnt — user testing guide

Thorough pass over everything that is live today. Use the shared `frqnt-*` accounts. Test on **[https://freqnt.club](https://freqnt.club)**.

**Brand:** sentence copy is **freqnt** (lowercase). Header wordmark is **FREQNT**.

**Password for every test account:** `FreqntTest-2026!`

| Role | Email | What this account is for |
|------|--------|---------------------------|
| **Vendor** | `frqnt-vendor@gmail.com` | Owns **Kaimuki Test Kitchen**. Incoming quotes (dashboard + All quotes), confirm/deny, listing + QR. |
| **Planner** | `frqnt-planner@gmail.com` | Discover, quote, All quotes inbox, message, calendar, deposit → booked. |
| **Host** | `frqnt-host@gmail.com` | Space-owner home. Host listings are not a booking surface yet. |
| **Admin** | `frqnt-admin@gmail.com` | Every role dashboard, once the admin allowlist is on production. |

**Always quote [Kaimuki Test Kitchen](https://freqnt.club/vendor/kaimuki-test-kitchen)** (`/vendor/kaimuki-test-kitchen`). Sample names like Aki Matcha will not land in the vendor inbox.

Use **two browsers** (or a normal window + a private window). One account cannot play both sides of the same quote.

**Do not** change the shared password, email, or unpublish Kaimuki Test Kitchen. You may send messages and move quote statuses; that is the point of the pass.

Card checkout is **not** built. After confirm, arrange the deposit off-platform, then tap **Mark deposit arranged**.

---

## How to run this

| If you have… | Do this |
|--------------|---------|
| ~25 minutes | **A + C + D** (discovery, planner quote, vendor confirm through booked) |
| ~45 minutes | Add **B** (auth), **E** (listing editor + QR), **H** (All quotes + settings rail), **I** (edges) |
| Full pass | Everything below, including host, admin, and stubs so you know what is empty on purpose |

For each fail, note: role, URL, what you tapped, expected, actual, screenshot.

---

## A. Logged out — home, search, listing (~8 min)

Start signed out (private window).

| # | Action | Pass if |
|---|--------|---------|
| A1 | Open freqnt.club | Home loads. Header: **Vendors / Venues** pill, **Login**, **Join Freqnt**. |
| A2 | **Venues** selected (default home `/`) | Headline is about finding a **place to gather**. Highlights **venues**, not vendors. |
| A3 | Click **Vendors** in the pill | Goes to `/vendors` (Find vendors home), **not** a search-results list. Headline is about finding a creator. |
| A4 | Click **Venues** again | Back to venue home, not explore results. |
| A5 | From vendors home, run a search | `/explore` with a **list + map**. |
| A6 | Type a location (e.g. Honolulu) and search | Results sort/filter by that area. Map markers match the list. |
| A7 | Pan the map, tap **Search this area** | Results refresh for the new map center. |
| A8 | Use **Sort** (distance / price / newest) and **Filters** (category, price band) | List updates. **Clear filters** restores a wider set. |
| A9 | On a phone-width window, switch list / map tabs | Each tab shows the matching view. |
| A10 | Click a map marker | Vendor preview opens. |
| A11 | Open **Kaimuki Test Kitchen** (search the name or use the URL) | Listing loads. Empty sections stay **hidden**. Packages open a detail popout. |
| A12 | Tap **Sign in to request quote** | Sign-in, with a path back toward the quote after login. |
| A13 | From the listing, tap **Message** while logged out | Sign-in (or a prompt to save a quote first after login). |
| A14 | Open **Login** and **Join Freqnt** | Auth screens load. Vendors/Venues pill is still in the header. **Continue with Google** is visible. **Forgot password?** is on sign-in. |

---

## B. Auth screens (~5 min)

Stay on the shared accounts. **Do not submit a new password** on Privacy, and **do not** finish Join Freqnt as a new user unless you use your own email (see B5).

| # | Action | Pass if |
|---|--------|---------|
| B1 | Sign in as planner (`frqnt-planner@gmail.com`) | Header swaps Login/Join for **messages**, **calendar**, avatar menu. Pill stays. Avatar menu includes **All quotes**, **Calendar**, **Account settings**. |
| B2 | Sign out (avatar menu or Privacy) | Back to Login / Join Freqnt. |
| B3 | Sign in as vendor | Lands on the **vendor** dashboard (business home), not the planner home. |
| B4 | Open **Forgot password**, enter `frqnt-planner@gmail.com`, submit | Confirmation copy appears (Gmail for that address may not exist — the form should still succeed). |
| B5 | Optional — **your own email**: Join Freqnt → Welcome | Welcome asks vendor vs host, then business details. Completing it sets a role and sends you onward. Do **not** do this on a shared `frqnt-*` inbox. |

---

## C. Planner — quote through booked (~15 min)

Planner window. Vendor window ready for **D** after you submit.

| # | Action | Pass if |
|---|--------|---------|
| C1 | Signed in as planner, open `/account` | Planner home: upcoming quotes, **Explore vendors**, **All quotes**. |
| C2 | Open Kaimuki Test Kitchen → **Request quote** | **Build your quote** is editable: date, location, time, guests, package, add-ons. Deposit and total update. |
| C3 | Fill a **future** date in Honolulu, choose **Pop-up tasting menu**, save as draft | Redirect to **All quotes** (`/account/settings/quotes`). Badge **Saved**. |
| C4 | **Continue building** → change a field → **Request quote** | Confirmation: **Submitted!** Next steps mention vendor review. |
| C5 | Header **calendar** icon | Calendar page. Event is on the date. Switch **Month / Week / List**. **Export CSV** downloads a file with that row. |
| C6 | Header **messages** | A thread for **this quote** (not a blank inbox). Send: “Can we start 30 minutes earlier?” |
| C7 | Planner home | The quote is in upcoming quotes with **View quote** / **Message**. **All quotes** opens the same row in the settings inbox. |
| C8 | Pause for **D4** (vendor confirms) | Status becomes **Confirmed**. Confirmation can read **Confirmed!** Thread shows *This quote was confirmed.* |
| C9 | **View deposit** | Deposit vs total. Copy tells you to message the vendor. **No card form.** |
| C10 | Message from that page, then **Mark deposit arranged** | Heading **Deposit arranged**. Status **Booked**. Thread notes that the deposit was arranged. |
| C11 | Planner home + All quotes + Calendar | **Booked** / **View booking**. Date still on the calendar. |

Unread: after the vendor replies, the header envelope can show a count (refresh if needed). Opening the thread clears it.

---

## D. Vendor — inbox, confirm, listing (~10 min)

Vendor window. Start after **C4** (quote submitted).

| # | Action | Pass if |
|---|--------|---------|
| D1 | Sign in as vendor, `/account` | Vendor dashboard: about, incoming quotes, booking snapshot (Open requests / Deposit due / Booked). |
| D2 | Incoming quotes | Jordan Lee (planner display name) with date, package, total. |
| D3 | **Message** on that row | Same thread. Planner’s note is there. Reply. |
| D4 | **Confirm** on the dashboard row (or **Accept booking** in All quotes) | Status **Confirmed**. Open requests drop; **Deposit due** increments. Planner can now open deposit. |
| D5 | After **C10**, or tap **Mark deposit arranged** yourself | Status **Booked**. **Booked** count increments. |
| D6 | **View public profile** / open `/vendor/kaimuki-test-kitchen` | Listing matches the editor. |
| D7 | **Share listing QR** | Dialog with a QR for the listing URL. |
| D8 | Side rail **All quotes** | Same quote as a card: **New request** until you accept, then **Confirmed booking**. **Propose new quote** opens the thread. |
| D9 | Side rail **Calendar** | Same dates as the header calendar icon. Month / Week / List still work. |

---

## E. Vendor listing editor (~5 min)

Stay vendor. **Do not unpublish. Do not change the slug** (`kaimuki-test-kitchen`).

| # | Action | Pass if |
|---|--------|---------|
| E1 | `/account/settings/vendor` | Editor loads title, city, about, prices, deposit, packages. **Published** is on. |
| E2 | Edit **About** with a short extra sentence → save | “Vendor profile saved.” Public listing shows the new about after refresh. |
| E3 | Confirm packages include **Pop-up tasting menu** at $850 / deposit $200 | Quote form still uses this package. |

Put the about text back if you added junk.

---

## F. Host (~3 min)

| # | Action | Pass if |
|---|--------|---------|
| F1 | Sign in as `frqnt-host@gmail.com` | Account home is planner-style with **host / space** copy (space listings not connected yet). Quotes can still appear if this account ever booked anyone. |
| F2 | `/account/host` | Host dashboard route opens (same family as planner, host framing). |
| F3 | Header messages / calendar | Same messages and calendar surfaces as other signed-in users. |
| F4 | Side rail | **My events → All quotes / Calendar**, Payment stubs, My team, Account settings. **No My Profiles** (host is not a creative vendor). |

Do **not** fail the session if you cannot list or book a space you own. That is not built.

---

## G. Admin (~3 min)

Sign in as `frqnt-admin@gmail.com`.

| # | Action | Pass if |
|---|--------|---------|
| G1 | `/account` | **Admin** home with cards for vendor, planner, and host dashboards. If you only get a vendor home, the allowlist is not on production yet — still sign-in works; note it and skip G2–G5. |
| G2 | Open each dashboard card | Vendor / planner / host pages open without a role error. |
| G3 | `/account/settings` | Rail shows **(admin)** next to the name. **My Profiles** lists Kaimuki Test Kitchen if that listing is on this account. All quotes works the same as vendor. |
| G4 | `/account/settings/vendor` | Vendor editor is available to admin. |
| G5 | `/welcome` | Admin can replay onboarding. Do not finish in a way that overwrites Kaimuki Test Kitchen. Back out if needed. |

---

## H. Account settings — rail + All quotes (~10 min)

Use **planner** for H1–H8, then switch to **vendor** for H9–H13. **Do not change password or email** on these shared accounts.

The old flat settings tabs (Profile / Events / Privacy / Messages / Docs) are gone. Signed-in settings use a **left rail**:

- **My Profiles** — vendor listings only (hidden for planner/host)
- **My events** → **All quotes**, **Calendar**
- **Payment** → All quotes & pricing, Linked accounts, Transaction history, Statements & documents
- **My team**
- **Account settings** → profile (Privacy is linked from that page)

Messages stay in the **header envelope**, not the rail.

| # | Action | Pass if |
|---|--------|---------|
| H1 | `/account/settings` | Lands on **All quotes** (`/account/settings/quotes`), not profile. Left rail is visible on desktop; phone-width uses **Account menu**. |
| H2 | Tabs **All quotes / Pending quotes / Confirmed quotes** | Counts add up. Pending shows **Saved** and **New request**. Confirmed shows **Confirmed booking** and **Booked**. Heading matches the selected tab. |
| H3 | Filter **Date: Latest first** | Months and cards reverse. **Soonest first** restores chronological order. |
| H4 | Filter **Past quotes**, **Rejected quotes**, **Next 60 days** | List shrinks to matching rows. Rejected quotes show a red **Rejected** badge. Toggle the chip off to restore. |
| H5 | Flag icon on a card | Icon fills. **Flagged** chip shows only that row. Flag again to clear. Flags are stored in this browser, not on the server. |
| H6 | Planner card actions | **Saved** → **Continue building**. Submitted → **Message** + **View quote**. Confirmed → **Share** + **View deposit**. Booked → **View booking**. |
| H7 | Rail **Calendar** | Existing calendar (month / week / list + CSV). Header calendar icon opens the same page. |
| H8 | Rail **Account settings** | Profile: display name and roles. Photo upload copy says Storage is not set up. **Privacy and security** link opens `/account/settings/privacy`. Open Privacy only — do not submit new credentials. Saving display name shows **Profile saved.** Revert if you changed it. |
| H9 | Vendor: rail **My Profiles** | **Kaimuki Test Kitchen** (or Vendor profile) opens the listing editor. |
| H10 | Vendor: All quotes on an incoming **New request** | **Deny**, **Propose new quote**, **Accept booking**. Propose opens the quote thread. Accept sets **Confirmed booking**. |
| H11 | Vendor: a **Confirmed booking** card | **Cancel booking**, **Share**, **Update booking**. Share opens the listing QR dialog. |
| H12 | Payment stubs | **All quotes & pricing**, **Linked accounts**, **Transaction history**, **My team** are “coming soon” copy. **Statements & documents** is the docs placeholder. |
| H13 | Header **messages** | Threads are still quote-backed. Listing **Message** without a quote asks you to build a quote first. |

---

## I. Edges and extra quotes (~8 min)

Planner submits a **second** quote to Kaimuki Test Kitchen (different date).

| # | Action | Pass if |
|---|--------|---------|
| I1 | Vendor **Decline** (dashboard) or **Deny** (All quotes) | Status **Cancelled** / **Rejected**. Planner confirmation/deposit copy says no deposit is due. Thread: *This quote was declined.* |
| I2 | Planner opens deposit on a quote still **Under review** | Waiting on the vendor. No **Mark deposit arranged**. |
| I3 | Logged-out quote CTA, then sign in as planner | Return URL continues to the quote form with the vendor. |
| I4 | `/booking/review` while signed in | Redirects into the quote flow (not an empty “review” stub). |
| I5 | Snapshot counts on vendor home | Open / deposit due / booked match the rows you moved. |

---

## J. Known empty pages (1 min)

Open these so testers do not file them as regressions:

| URL | Expected |
|-----|----------|
| `/where`, `/where/results` | Title-only shells |
| `/when`, `/when/results` | Title-only shells |
| `/about`, `/about/contact`, `/about/social` | Title-only shells |
| `/account/settings/pricing` | Placeholder — All quotes & pricing |
| `/account/settings/linked` | Placeholder — Linked accounts |
| `/account/settings/transactions` | Placeholder — Transaction history |
| `/account/settings/team` | Placeholder — My team |
| `/account/settings/docs` | Placeholder — Statements & documents |
| Footer **Contact / Privacy / Terms** if they 404 or stub | Note it; not part of the booking loop |

---

## What should not be treated as a bug

- No Stripe / card fields on deposit
- **My docs** and avatar **upload** not implemented
- Payment rail items and **My team** are designed-as-stub pages
- Follow-up flags are local to the browser, not shared across testers
- **Propose new quote** opens the message thread (there is no second quote editor yet)
- `/where`, `/when`, `/about` empty title pages
- Host cannot publish a bookable space yet
- No email/SMS on confirm — only in-app status, thread notes, header unread
- Sample catalog vendors do not notify `frqnt-vendor@gmail.com`
- Forgot-password mail may not arrive if those Gmail inboxes were never created (login still uses the shared password)
- `frqnt-admin` may not see the admin chooser until the allowlist deploy is live

---

## Happy-path cheat sheet

1. Private window: venues home → vendors home → explore → Kaimuki Test Kitchen.
2. Planner signs in → Request quote → save draft (lands in **All quotes**) → submit → message.
3. Vendor signs in → incoming (dashboard or All quotes) → message → **Confirm** / **Accept booking**.
4. Planner → View deposit → Mark deposit arranged → Booked on All quotes + calendar.
5. Vendor → Share listing QR. Check All quotes tabs, filters, and a flag while you are there.

That is the product loop. Everything else in this doc is coverage around it.

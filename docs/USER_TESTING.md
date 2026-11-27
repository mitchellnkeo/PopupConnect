# freqnt — user testing guide

Thorough pass over everything that is live today. Use the shared `frqnt-*` accounts. Test on **[https://freqnt.club](https://freqnt.club)**.

**Brand:** sentence copy is **freqnt** (lowercase). Header wordmark is **FREQNT**.

**Password for every test account:** `FreqntTest-2026!`

| Role | Email | What this account is for |
|------|--------|---------------------------|
| **Vendor** | `frqnt-vendor@gmail.com` | Owns **Kaimuki Test Kitchen**. Incoming quotes, confirm/decline, listing + QR. |
| **Planner** | `frqnt-planner@gmail.com` | Discover, quote, message, calendar, deposit → booked. |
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
| ~45 minutes | Add **B** (auth screens), **E** (listing editor + QR), **F–G** (host + admin), **I** (edges) |
| Full pass | Everything below, including stubs so you know what is empty on purpose |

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
| B1 | Sign in as planner (`frqnt-planner@gmail.com`) | Header swaps Login/Join for **messages**, **calendar**, avatar menu. Pill stays. |
| B2 | Sign out (avatar menu or Privacy) | Back to Login / Join Freqnt. |
| B3 | Sign in as vendor | Lands on the **vendor** dashboard (business home), not the planner home. |
| B4 | Open **Forgot password**, enter `frqnt-planner@gmail.com`, submit | Confirmation copy appears (Gmail for that address may not exist — the form should still succeed). |
| B5 | Optional — **your own email**: Join Freqnt → Welcome | Welcome asks vendor vs host, then business details. Completing it sets a role and sends you onward. Do **not** do this on a shared `frqnt-*` inbox. |

---

## C. Planner — quote through booked (~15 min)

Planner window. Vendor window ready for **D** after you submit.

| # | Action | Pass if |
|---|--------|---------|
| C1 | Signed in as planner, open `/account` | Planner home: upcoming quotes, **Explore vendors**, **My events**. |
| C2 | Open Kaimuki Test Kitchen → **Request quote** | **Build your quote** is editable: date, location, time, guests, package, add-ons. Deposit and total update. |
| C3 | Fill a **future** date in Honolulu, choose **Pop-up tasting menu**, save as draft | Redirect to **My events**. Status **Saved**. |
| C4 | **Continue building** → change a field → **Request quote** | Confirmation: **Submitted!** Next steps mention vendor review. |
| C5 | Header **calendar** | Event is on the date. Switch **Month / Week / List**. **Export CSV** downloads a file with that row. |
| C6 | Header **messages** | A thread for **this quote** (not a blank inbox). Send: “Can we start 30 minutes earlier?” |
| C7 | Planner home | The quote is in upcoming quotes with **View quote** / **Message**. |
| C8 | Pause for **D4** (vendor confirms) | Status becomes **Confirmed**. Confirmation can read **Confirmed!** Thread shows *This quote was confirmed.* |
| C9 | **View deposit** | Deposit vs total. Copy tells you to message the vendor. **No card form.** |
| C10 | Message from that page, then **Mark deposit arranged** | Heading **Deposit arranged**. Status **Booked**. Thread notes that the deposit was arranged. |
| C11 | Planner home + My events + calendar | **Booked** / **View booking**. Date still on the calendar. |

Unread: after the vendor replies, the header envelope can show a count (refresh if needed). Opening the thread clears it.

---

## D. Vendor — inbox, confirm, listing (~10 min)

Vendor window. Start after **C4** (quote submitted).

| # | Action | Pass if |
|---|--------|---------|
| D1 | Sign in as vendor, `/account` | Vendor dashboard: about, incoming quotes, booking snapshot (Open requests / Deposit due / Booked). |
| D2 | Incoming quotes | Jordan Lee (planner display name) with date, package, total. |
| D3 | **Message** on that row | Same thread. Planner’s note is there. Reply. |
| D4 | **Confirm** | Status **Confirmed**. Open requests drop; **Deposit due** increments. Planner can now open deposit. |
| D5 | After **C10**, or tap **Mark deposit arranged** yourself | Status **Booked**. **Booked** count increments. |
| D6 | **View public profile** / open `/vendor/kaimuki-test-kitchen` | Listing matches the editor. |
| D7 | **Share listing QR** | Dialog with a QR for the listing URL. |
| D8 | My events → **List** → Incoming | Confirmed/booked rows appear. Confirm/decline also work here on a later quote. |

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
| F3 | Header messages / events | Same My events and messages surfaces as other signed-in users. |
| F4 | Settings tabs | Profile, Privacy, Messages, Docs. **No Vendor profile tab** (host is not a creative vendor). |

Do **not** fail the session if you cannot list or book a space you own. That is not built.

---

## G. Admin (~3 min)

Sign in as `frqnt-admin@gmail.com`.

| # | Action | Pass if |
|---|--------|---------|
| G1 | `/account` | **Admin** home with cards for vendor, planner, and host dashboards. If you only get a vendor home, the allowlist is not on production yet — still sign-in works; note it and skip G2–G4. |
| G2 | Open each dashboard card | Vendor / planner / host pages open without a role error. |
| G3 | `/account/settings/vendor` | Vendor editor is available to admin. |
| G4 | `/welcome` | Admin can replay onboarding. Do not finish in a way that overwrites Kaimuki Test Kitchen. Back out if needed. |

---

## H. Account settings (any signed-in role, ~4 min)

Use **planner** unless noted. **Do not change password or email** on these shared accounts.

| # | Action | Pass if |
|---|--------|---------|
| H1 | `/account/settings/profile` | Display name and roles. Photo upload copy says Storage is not set up. Saving display name shows **Profile saved.** Revert if you changed it. |
| H2 | `/account/settings/privacy` | Email, password, sign out everywhere. Open only — do not submit new credentials. |
| H3 | `/account/settings/docs` | Placeholder: docs will live in Storage. |
| H4 | `/account/settings/messages` | Threads are quote-backed. Listing **Message** without a quote asks you to build a quote first. |

---

## I. Edges and extra quotes (~8 min)

Planner submits a **second** quote to Kaimuki Test Kitchen (different date).

| # | Action | Pass if |
|---|--------|---------|
| I1 | Vendor **Decline** | Status **Cancelled**. Planner confirmation/deposit copy says no deposit is due. Thread: *This quote was declined.* |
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
| `/account/settings/docs` | Placeholder |
| Footer **Contact / Privacy / Terms** if they 404 or stub | Note it; not part of the booking loop |

---

## What should not be treated as a bug

- No Stripe / card fields on deposit
- **My docs** and avatar **upload** not implemented
- `/where`, `/when`, `/about` empty title pages
- Host cannot publish a bookable space yet
- No email/SMS on confirm — only in-app status, thread notes, header unread
- Sample catalog vendors do not notify `frqnt-vendor@gmail.com`
- Forgot-password mail may not arrive if those Gmail inboxes were never created (login still uses the shared password)
- `frqnt-admin` may not see the admin chooser until the allowlist deploy is live

---

## Happy-path cheat sheet

1. Private window: venues home → vendors home → explore → Kaimuki Test Kitchen.
2. Planner signs in → Request quote → save draft → submit → message.
3. Vendor signs in → incoming → message → Confirm.
4. Planner → View deposit → Mark deposit arranged → Booked on calendar.
5. Vendor → Share listing QR.

That is the product loop. Everything else in this doc is coverage around it.

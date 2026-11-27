/**
 * Creates shared user-testing accounts (vendor, planner, host, admin).
 * Reads VITE_SUPABASE_URL from .env.local and the service role key from
 * `supabase projects api-keys`. Does not print secrets.
 *
 * Usage: node scripts/create-test-accounts.mjs
 */
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { createClient } from "@supabase/supabase-js";

const ROOT = new URL("..", import.meta.url);
const envPath = new URL("../.env.local", import.meta.url);
const outPath = new URL("../.test-accounts.local", import.meta.url);

function loadEnv(path) {
  const env = {};
  for (const line of readFileSync(path, "utf8").split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#") || !trimmed.includes("=")) continue;
    const eq = trimmed.indexOf("=");
    env[trimmed.slice(0, eq)] = trimmed.slice(eq + 1).replace(/^['"]|['"]$/g, "");
  }
  return env;
}

function projectRefFromUrl(url) {
  const host = new URL(url).hostname;
  return host.split(".")[0];
}

function serviceRoleFromCli(projectRef) {
  const raw = execFileSync(
    "npx",
    ["supabase", "projects", "api-keys", "--project-ref", projectRef, "--output", "json"],
    { encoding: "utf8", cwd: ROOT.pathname },
  );
  const parsed = JSON.parse(raw);
  const rows = Array.isArray(parsed) ? parsed : parsed?.api_keys ?? parsed?.keys ?? [];
  const match = rows.find((row) => {
    const name = String(row.name ?? row.id ?? row.type ?? "").toLowerCase();
    return name.includes("service");
  });
  const key =
    match?.api_key ??
    match?.apiKey ??
    match?.key ??
    match?.secret ??
    (typeof parsed.service_role === "string" ? parsed.service_role : null);
  if (!key) {
    throw new Error(`Could not find service_role in api-keys JSON (keys: ${Object.keys(parsed).join(",")}).`);
  }
  return key;
}

const RETIRED_EMAILS = [
  "mitchellnkeo+vendor@gmail.com",
  "mitchellnkeo+planner@gmail.com",
  "mitchellnkeo+host@gmail.com",
];

const ACCOUNTS = [
  {
    email: "frqnt-vendor@gmail.com",
    displayName: "Kai Mendoza",
    roles: ["vendor"],
    label: "vendor",
  },
  {
    email: "frqnt-planner@gmail.com",
    displayName: "Jordan Lee",
    roles: ["organizer"],
    label: "planner",
  },
  {
    email: "frqnt-host@gmail.com",
    displayName: "Noelani Park",
    roles: ["host"],
    label: "host",
  },
  {
    email: "frqnt-admin@gmail.com",
    displayName: "Freqnt Admin",
    roles: ["vendor", "host", "organizer"],
    label: "admin",
  },
];

const PASSWORD = "FreqntTest-2026!";
const VENDOR_SLUG = "kaimuki-test-kitchen";

async function findUserId(admin, email) {
  let page = 1;
  while (page <= 10) {
    const { data, error } = await admin.auth.admin.listUsers({ page, perPage: 200 });
    if (error) throw error;
    const found = data.users.find((user) => user.email?.toLowerCase() === email.toLowerCase());
    if (found) return found.id;
    if (data.users.length < 200) return null;
    page += 1;
  }
  return null;
}

async function ensureUser(admin, account) {
  const existingId = await findUserId(admin, account.email);
  if (existingId) {
    const { error } = await admin.auth.admin.updateUserById(existingId, {
      password: PASSWORD,
      email_confirm: true,
      user_metadata: { display_name: account.displayName },
    });
    if (error) throw error;
    return { id: existingId, created: false };
  }

  const { data, error } = await admin.auth.admin.createUser({
    email: account.email,
    password: PASSWORD,
    email_confirm: true,
    user_metadata: { display_name: account.displayName },
  });
  if (error) throw error;
  if (!data.user) throw new Error(`No user returned for ${account.email}`);
  return { id: data.user.id, created: true };
}

const env = loadEnv(envPath);
const url = env.VITE_SUPABASE_URL;
if (!url) throw new Error("VITE_SUPABASE_URL missing from .env.local");

const admin = createClient(url, serviceRoleFromCli(projectRefFromUrl(url)), {
  auth: { autoRefreshToken: false, persistSession: false },
});

const results = [];
for (const account of ACCOUNTS) {
  const user = await ensureUser(admin, account);
  const { error: profileError } = await admin
    .from("profiles")
    .update({
      display_name: account.displayName,
      onboarding_completed: true,
    })
    .eq("id", user.id);
  if (profileError) throw profileError;

  const { error: deleteRolesError } = await admin.from("profile_roles").delete().eq("profile_id", user.id);
  if (deleteRolesError) throw deleteRolesError;
  const { error: roleError } = await admin.from("profile_roles").insert(
    account.roles.map((role) => ({
      profile_id: user.id,
      role,
    })),
  );
  if (roleError) throw roleError;

  results.push({ ...account, id: user.id, created: user.created });
}

for (const email of RETIRED_EMAILS) {
  const retiredId = await findUserId(admin, email);
  if (!retiredId) continue;
  const { error } = await admin.auth.admin.deleteUser(retiredId);
  if (error) throw error;
  console.log(`retired\t${email}`);
}

const vendor = results.find((row) => row.label === "vendor");
if (vendor) {
  const { data: existing } = await admin
    .from("vendor_profiles")
    .select("id")
    .eq("profile_id", vendor.id)
    .maybeSingle();

  const listing = {
    profile_id: vendor.id,
    slug: VENDOR_SLUG,
    title: "Kaimuki Test Kitchen",
    city: "Honolulu",
    about:
      "A published test listing for user testing. Quote this page from the planner account so the vendor inbox receives it.",
    ideal_for: "Pop-ups, tastings, and small private dinners.",
    starting_price: 850,
    deposit: 200,
    lead_time: "2 weeks",
    min_party_size: 12,
    response_time: "Within a day",
    hero_image_url:
      "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1600&q=80",
    image_url:
      "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=800&q=80",
    lat: 21.2847,
    lng: -157.7997,
    published: true,
    category_ids: ["catering"],
  };

  let vendorProfileId = existing?.id;
  if (vendorProfileId) {
    const { error } = await admin.from("vendor_profiles").update(listing).eq("id", vendorProfileId);
    if (error) throw error;
  } else {
    const { data, error } = await admin.from("vendor_profiles").insert(listing).select("id").single();
    if (error) throw error;
    vendorProfileId = data.id;
  }

  const { error: clearProductsError } = await admin
    .from("vendor_products")
    .delete()
    .eq("vendor_profile_id", vendorProfileId);
  if (clearProductsError) throw clearProductsError;

  const { error: productError } = await admin.from("vendor_products").insert({
    vendor_profile_id: vendorProfileId,
    name: "Pop-up tasting menu",
    description: "Shared plates for 12–40 guests. Use this package on the test quote.",
    price: 850,
    highlights: ["Includes setup", "Tea and savory bites", "Staffed for 4 hours"],
    sort_order: 0,
  });
  if (productError) throw productError;
}

const lines = [
  "# freqnt test accounts — gitignored. Shared password for local/user testing only.",
  `password=${PASSWORD}`,
  `vendor_listing=https://freqnt.club/vendor/${VENDOR_SLUG}`,
  ...results.map(
    (row) => `${row.label}=${row.email} (${row.created ? "created" : "updated"})`,
  ),
  "",
];
writeFileSync(outPath, lines.join("\n"));

for (const row of results) {
  console.log(`${row.label}\t${row.email}\t${row.created ? "created" : "updated"}`);
}
console.log(`listing\t/vendor/${VENDOR_SLUG}`);
console.log("wrote\t.test-accounts.local");

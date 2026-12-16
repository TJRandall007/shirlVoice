import { services } from "./services";

export const consentKey = "shirlie-analytics-consent-v1";
export const consentLifetime = 180 * 24 * 60 * 60 * 1000;
const cookieLifetime = 90 * 24 * 60 * 60;
const productionId = "G-X5Q3XJFD86";
const siteOrigin = "https://shirlierandall.com";

const pageNames = new Map([
  ["/", "Home"],
  ["/about", "About"],
  ["/audio-samples", "Audio Samples"],
  ["/video-samples", "Video Samples"],
  ["/studio", "Studio"],
  ["/contact", "Contact"],
  ["/privacy", "Privacy Notice"],
  ...services.map(({ to, label }) => [to, label]),
]);

const denied = {
  analytics_storage: "denied",
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
};

// Campaign tags are visitor-controlled. Send only the known source/medium
// labels used for attribution, and never forward the original query string.
const campaignSources = new Set([
  "bing",
  "facebook",
  "google",
  "instagram",
  "linkedin",
  "newsletter",
  "youtube",
]);
const campaignMedia = new Set([
  "email",
  "organic",
  "referral",
  "social",
  "cpc",
]);
const showreelAliases = new Map([
  ["Commercial", "Commercial voice-over"],
  ["Imaging", "Radio imaging"],
  ["Narration and corporate", "Corporate narration"],
  ["IVR, telephone prompts and on-hold", "IVR and on-hold"],
  ["Radio Sponsorship & Promotions", "Smooth Radio Sponsorship & Promotions"],
]);

let measurementId;
let active = false;
let lastPath;
let send;

function analyticsId() {
  if (window.location.origin === siteOrigin) return productionId;
  const testId = process.env.GATSBY_GA_TEST_MEASUREMENT_ID;
  if (testId !== productionId && /^G-[A-Z0-9]+$/.test(testId ?? "")) {
    return testId;
  }
  return null;
}

export function readAnalyticsChoice() {
  try {
    const preference = JSON.parse(window.localStorage.getItem(consentKey));
    if (
      ["accepted", "rejected"].includes(preference?.choice) &&
      preference.expires > Date.now()
    ) {
      return preference;
    }
  } catch {
    // A browser can disallow local storage. The choice can still apply here.
  }
  return null;
}

export function rememberAnalyticsChoice(preference) {
  try {
    window.localStorage.setItem(consentKey, JSON.stringify(preference));
  } catch {
    // Keep the choice in memory for the current visit.
  }
}

function knownPath(pathname) {
  const path = pathname.replace(/\/$/, "") || "/";
  return pageNames.has(path) ? path : "/404";
}

function landingReferrer() {
  try {
    const referrer = new URL(document.referrer);
    if (["http:", "https:"].includes(referrer.protocol)) return referrer.origin;
  } catch {
    // Direct visit.
  }
  return "";
}

let firstCampaign;

export function captureLandingCampaign() {
  const query = new URLSearchParams(window.location.search);
  const source = query.get("utm_source")?.toLowerCase();
  const medium = query.get("utm_medium")?.toLowerCase();
  firstCampaign = {
    ...(campaignSources.has(source) && { campaign_source: source }),
    ...(campaignMedia.has(medium) && { campaign_medium: medium }),
  };
}

export function trackPageView(pathname) {
  if (!active || !send) return;
  const path = knownPath(pathname);
  if (path === lastPath) return;
  send("set", {
    page_title: pageNames.get(path) ?? "Page not found",
    page_location: `${window.location.origin}${path}`,
    page_referrer: lastPath
      ? `${window.location.origin}${lastPath}`
      : landingReferrer(),
  });
  send("event", "page_view", { send_to: measurementId });
  lastPath = path;
}

export function startAnalytics() {
  if (active) return;
  active = true;
  measurementId = analyticsId();
  if (!measurementId) return;

  window[`ga-disable-${measurementId}`] = false;
  window.dataLayer = window.dataLayer || [];
  send = function () {
    window.dataLayer.push(arguments);
  };

  send("consent", "default", denied);
  send("consent", "update", { ...denied, analytics_storage: "granted" });
  lastPath = knownPath(window.location.pathname);
  send("set", {
    ads_data_redaction: true,
    url_passthrough: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_title: pageNames.get(lastPath) ?? "Page not found",
    page_location: `${window.location.origin}${lastPath}`,
    page_referrer: landingReferrer(),
    ...firstCampaign,
  });
  send("js", new Date());
  // The tag measures the first page. Gatsby measures subsequent routes.
  send("config", measurementId, {
    cookie_domain: "none",
    cookie_expires: cookieLifetime,
    cookie_update: false,
  });

  const script = document.createElement("script");
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  script.async = true;
  script.referrerPolicy = "no-referrer";
  document.head.appendChild(script);
}

export function stopAnalytics() {
  const wasActive = active;
  active = false;
  const id = measurementId ?? analyticsId();
  if (id) {
    window[`ga-disable-${id}`] = true;
    send?.("consent", "update", denied);
    for (const name of ["_ga", `_ga_${id.slice(2)}`]) {
      document.cookie = `${name}=; Max-Age=0; Path=/`;
      document.cookie = `${name}=; Max-Age=0; Path=/; Domain=${window.location.hostname}`;
    }
  }
  // End the document so the previously loaded tag can't observe later visits.
  if (wasActive && send) window.location.reload();
}

export function trackEvent(eventName, details = {}) {
  if (!active || !send) return;
  const service = services.find(
    ({ to }) => to === knownPath(window.location.pathname)
  );
  send("event", eventName, {
    send_to: measurementId,
    ...(service && { service_name: service.label }),
    ...details,
  });
}

export function showreelName(title) {
  const name = title.replace(/\s+showreel$/i, "");
  return showreelAliases.get(name) ?? name;
}

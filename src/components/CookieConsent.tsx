"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";

type Choice = "essential" | "analytics" | "advertising" | "all";

const STORAGE_KEY = "maxwell-cookie-consent-v1";
const CHANGE_EVENT = "maxwell-cookie-consent-change";
const GTM_SCRIPT_ID = "google-tag-manager";
const GTM_URL = "https://www.googletagmanager.com/gtm.js?id=GTM-KRKPMTKJ";
const GA_DISABLED = "ga-disable-G-64S1PB4T03";

type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  [GA_DISABLED]?: boolean;
};

function analyticsWindow(): AnalyticsWindow {
  return window;
}

const buttonClass = "min-h-11 rounded-md border border-brand-blue px-3 py-2 text-sm font-semibold text-brand-blue hover:bg-sky-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue";

let sessionChoice: Choice | undefined;

function readChoice(): Choice | null {
  if (sessionChoice !== undefined) return sessionChoice;
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    if (value === "essential" || value === "analytics" || value === "advertising" || value === "all") {
      return value;
    }
  } catch {
    // Some browsers disable storage.
  }
  return null;
}

function saveChoice(choice: Choice) {
  try {
    window.localStorage.setItem(STORAGE_KEY, choice);
    sessionChoice = undefined;
  } catch {
    sessionChoice = choice;
    try {
      // Avoid restoring an older grant if a storage write fails before reload.
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Storage may be unavailable entirely.
    }
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  window.addEventListener("pageshow", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
    window.removeEventListener("pageshow", onChange);
  };
}

function getServerChoice() {
  return undefined;
}

function allowsAnalytics(choice: Choice | null | undefined) {
  return choice === "all" || choice === "analytics";
}

function allowsAdvertising(choice: Choice | null | undefined) {
  return choice === "all" || choice === "advertising";
}

function applyConsent(choice: Choice | null) {
  const analytics = allowsAnalytics(choice) ? "granted" : "denied";
  const advertising = allowsAdvertising(choice) ? "granted" : "denied";
  const browser = analyticsWindow();
  browser[GA_DISABLED] = analytics === "denied";
  const dataLayer = (browser.dataLayer ??= []);

  function queueConsent(..._args: unknown[]) {
    // Google consent commands use an Arguments object in the shared queue.
    dataLayer.push(arguments);
  }

  queueConsent("consent", "update", {
    analytics_storage: analytics,
    ad_storage: advertising,
    ad_user_data: advertising,
    ad_personalization: advertising,
  });

  // The current container has only a GA4 destination. Advertising consent alone
  // must not start it while the published tag can still send cookieless hits.
  if (analytics === "denied") return;
  if (document.getElementById(GTM_SCRIPT_ID)) return;

  dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const script = document.createElement("script");
  script.id = GTM_SCRIPT_ID;
  script.async = true;
  script.src = GTM_URL;
  document.head.append(script);
}

function referrerWithoutQuery() {
  if (!document.referrer) return "";
  const referrer = new URL(document.referrer);
  if (referrer.protocol !== "https:" && referrer.protocol !== "http:") return "";
  return referrer.origin + referrer.pathname;
}

function useRoutePageViews(pathname: string, analyticsAllowed: boolean) {
  const previousPage = useRef("");

  useEffect(() => {
    if (!analyticsAllowed) return;

    const recordPage = () => {
      if (!allowsAnalytics(readChoice()) || window.location.pathname !== pathname) return;
      const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      const title = document.title;
      // A client route can commit before Next has replaced its head metadata.
      if (!canonical || new URL(canonical.href).pathname !== pathname || !title) return;

      const location = window.location.origin + pathname;
      if (previousPage.current === location) return;

      analyticsWindow().dataLayer?.push({
        event: "maxwell_page_view",
        page_location: location,
        page_title: title,
        page_referrer: previousPage.current || referrerWithoutQuery(),
      });
      previousPage.current = location;
      observer.disconnect();
    };

    const observer = new MutationObserver(recordPage);
    observer.observe(document.head, { childList: true, characterData: true, subtree: true, attributes: true, attributeFilter: ["href"] });
    recordPage();
    return () => observer.disconnect();
  }, [analyticsAllowed, pathname]);
}

export default function CookieConsent() {
  const choice = useSyncExternalStore(subscribe, readChoice, getServerChoice);
  const pathname = usePathname();
  const appliedChoice = useRef<Choice | null | undefined>(undefined);
  const dialog = useRef<HTMLDialogElement>(null);
  const [analytics, setAnalytics] = useState(false);
  const [advertising, setAdvertising] = useState(false);

  useEffect(() => {
    if (choice === undefined || choice === appliedChoice.current) return;
    // A loaded third-party script cannot be reliably unloaded from this document.
    if (document.getElementById(GTM_SCRIPT_ID)) {
      if (!allowsAnalytics(choice)) analyticsWindow()[GA_DISABLED] = true;
      window.location.reload();
      return;
    }
    appliedChoice.current = choice;
    if (choice !== null) applyConsent(choice);
  }, [choice]);

  useRoutePageViews(pathname, allowsAnalytics(choice));

  function openPreferences() {
    setAnalytics(allowsAnalytics(choice));
    setAdvertising(allowsAdvertising(choice));
    dialog.current?.showModal();
  }

  function choose(next: Choice) {
    saveChoice(next);
    if (next !== choice && document.getElementById(GTM_SCRIPT_ID)) {
      if (!allowsAnalytics(next)) analyticsWindow()[GA_DISABLED] = true;
      window.location.reload();
      return;
    }
    dialog.current?.close();
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }

  function savePreferences() {
    if (analytics && advertising) choose("all");
    else if (analytics) choose("analytics");
    else if (advertising) choose("advertising");
    else choose("essential");
  }

  return (
    <>
      <button
        type="button"
        onClick={openPreferences}
        aria-haspopup="dialog"
        aria-controls="cookie-settings-dialog"
        className="inline-flex min-h-11 items-center text-sm font-bold text-brand-blue underline underline-offset-4 hover:text-brand-blue-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
      >
        Cookie Settings
      </button>

      {choice === null && (
        <section
          aria-labelledby="cookie-banner-title"
          className="fixed inset-x-3 bottom-24 z-60 mx-auto max-w-xl rounded-xl border border-slate-200 bg-white p-4 text-left text-sm text-slate-700 shadow-xl sm:bottom-5 sm:p-5"
        >
          <h2 id="cookie-banner-title" className="text-lg font-bold text-brand-navy">Cookie choices</h2>
          <p className="mt-1 leading-relaxed">
            Essential features are always available. With your permission, we use analytics to understand site usage and advertising cookies to measure and personalise ads.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" onClick={() => choose("all")} className={buttonClass}>Accept All</button>
            <button type="button" onClick={() => choose("essential")} className={buttonClass}>Reject Non-Essential</button>
            <button type="button" onClick={openPreferences} className={buttonClass}>Manage Preferences</button>
          </div>
        </section>
      )}

      <dialog
        id="cookie-settings-dialog"
        ref={dialog}
        aria-labelledby="cookie-preferences-title"
        className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-xl border border-slate-200 bg-white p-5 text-left text-sm text-slate-700 shadow-xl backdrop:bg-slate-950/50 sm:p-6"
      >
        <h2 id="cookie-preferences-title" className="text-xl font-bold text-brand-navy">Cookie preferences</h2>
        <p className="mt-2">Choose which optional cookies to allow. You can change your choice from the footer.</p>
        <p className="mt-4 border-b border-slate-200 pb-3"><strong>Essential</strong> · Always active</p>
        <label className="flex cursor-pointer items-start gap-3 border-b border-slate-200 py-3">
          <input type="checkbox" checked={analytics} onChange={(event) => setAnalytics(event.target.checked)} className="mt-1 size-4 shrink-0 accent-brand-blue" />
          <span><strong className="block">Analytics</strong> Helps us understand how visitors use the site.</span>
        </label>
        <label className="flex cursor-pointer items-start gap-3 border-b border-slate-200 py-3">
          <input type="checkbox" checked={advertising} onChange={(event) => setAdvertising(event.target.checked)} className="mt-1 size-4 shrink-0 accent-brand-blue" />
          <span><strong className="block">Advertising</strong> Helps measure and personalise ads.</span>
        </label>
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" onClick={() => choose("all")} className={buttonClass}>Accept All</button>
          <button type="button" onClick={() => choose("essential")} className={buttonClass}>Reject Non-Essential</button>
          <button type="button" onClick={savePreferences} className={buttonClass}>Save Preferences</button>
          <button type="button" onClick={() => dialog.current?.close()} className={buttonClass}>Cancel</button>
        </div>
      </dialog>
    </>
  );
}

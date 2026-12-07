/** AdMob units — production IDs. Preview hosts use Google test ads. */
export const ADMOB_APP_ID = "ca-app-pub-9855696182652225~3726378546";
export const ADMOB_INTERSTITIAL_UNIT = "ca-app-pub-9855696182652225/4003736831";
/** Same publisher number as the AdMob app. Needed by the web Ad Placement API. */
export const ADSENSE_CLIENT = "ca-pub-9855696182652225";

export type AdBreakStatus =
  | "viewed"
  | "dismissed"
  | "notReady"
  | "timeout"
  | "error"
  | "noAdPreloaded"
  | "frequencyCapped"
  | "ignored"
  | "other"
  | "unavailable";

type PlacementInfo = { breakStatus?: AdBreakStatus };

declare global {
  interface Window {
    adsbygoogle?: object[];
    adBreak?: (placement: Record<string, unknown>) => void;
    adConfig?: (config: Record<string, unknown>) => void;
  }
}

function previewHost() {
  if (typeof window === "undefined") return true;
  const h = window.location.hostname;
  const p = window.location.port;
  return (
    h === "localhost" ||
    h === "127.0.0.1" ||
    h.endsWith(".local") ||
    h.includes("grok") ||
    p === "8080" ||
    p === "8081"
  );
}

let loadOnce: Promise<void> | null = null;

export function ensureAds(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (loadOnce) return loadOnce;

  loadOnce = new Promise((resolve) => {
    window.adsbygoogle = window.adsbygoogle ?? [];
    if (typeof window.adBreak !== "function") {
      const push = (o: unknown) => {
        window.adsbygoogle!.push(o as object);
      };
      window.adBreak = push;
      window.adConfig = push;
    }

    if (document.getElementById("adsbygoogle-js")) {
      try {
        window.adConfig?.({ preloadAdBreaks: "on", sound: "off" });
      } catch {
        /* ignore */
      }
      resolve();
      return;
    }

    const script = document.createElement("script");
    script.id = "adsbygoogle-js";
    script.async = true;
    script.crossOrigin = "anonymous";
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`;
    script.setAttribute("data-ad-client", ADSENSE_CLIENT);
    script.setAttribute("data-admob-interstitial-slot", ADMOB_INTERSTITIAL_UNIT);
    if (previewHost()) script.setAttribute("data-adbreak-test", "on");

    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      try {
        window.adConfig?.({ preloadAdBreaks: "on", sound: "off" });
      } catch {
        /* ignore */
      }
      resolve();
    };
    script.addEventListener("load", finish);
    script.addEventListener("error", finish);
    document.head.appendChild(script);
    window.setTimeout(finish, 2500);
  });

  return loadOnce;
}

export function showInterstitial(name = "pre-test"): Promise<AdBreakStatus> {
  const showNative = typeof window !== "undefined" ? window.MindAtlasAds?.show : undefined;
  if (showNative) {
    return new Promise((resolve) => {
      let settled = false;
      const done = (status: AdBreakStatus) => {
        if (settled) return;
        settled = true;
        window.clearTimeout(timer);
        resolve(status);
      };
      const timer = window.setTimeout(() => done("timeout"), 2800);
      window.__mindAtlasAdDone = (status) => {
        const known: AdBreakStatus[] = [
          "viewed",
          "dismissed",
          "notReady",
          "timeout",
          "error",
          "noAdPreloaded",
          "frequencyCapped",
          "ignored",
          "other",
          "unavailable",
        ];
        done(known.includes(status as AdBreakStatus) ? (status as AdBreakStatus) : "other");
      };
      try {
        showNative(name);
      } catch {
        done("error");
      }
    });
  }

  return new Promise((resolve) => {
    if (typeof window === "undefined" || typeof window.adBreak !== "function") {
      resolve("unavailable");
      return;
    }

    let settled = false;
    const done = (status: AdBreakStatus) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      resolve(status);
    };
    const timer = window.setTimeout(() => done("timeout"), 2200);

    try {
      window.adBreak({
        type: "next",
        name,
        beforeAd() {},
        afterAd() {
          done("viewed");
        },
        adBreakDone(info: PlacementInfo) {
          done(info?.breakStatus ?? "other");
        },
      });
    } catch {
      done("error");
    }
  });
}

import { createRootRoute, HeadContent, Link, Outlet, Scripts } from "@tanstack/react-router";
import { useAppearanceSync } from "@/lib/appearance";
import { AuthProvider } from "@/lib/auth/provider";
import { copy } from "@/lib/i18n";
import { useLocaleValue } from "@/lib/locale";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { AppShell } from "@/components/app-shell";
import { AppErrorComponent } from "@/lib/error-component";
import appCss from "../styles.css?url";

const APP_NAME = "Mind Atlas";

function NotFound() {
  const t = copy(useLocaleValue()).notFound;
  return (
    <div className="py-16 text-center">
      <p className="text-xs font-medium uppercase tracking-wider text-muted">404</p>
      <h1 className="mt-3 font-serif text-3xl font-medium tracking-tight">{t.title}</h1>
      <p className="mt-3 text-muted">{t.body}</p>
      <Link
        to="/"
        className="mt-6 inline-flex h-11 items-center rounded-md bg-accent px-4 text-sm font-medium text-accent-fg"
      >
        {t.home}
      </Link>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: APP_NAME },
      {
        name: "description",
        content:
          "A field guide to human intelligence — Gardner, CHC, Sternberg, and emotional intelligence, with training tracks to follow.",
      },
      { name: "theme-color", content: "#0c0d10" },
      { name: "google-adsense-account", content: "ca-pub-9855696182652225" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Figtree:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;0,6..72,700;1,6..72,400;1,6..72,500&display=swap",
      },
    ],
  }),
  component: RootComponent,
  errorComponent: AppErrorComponent,
  notFoundComponent: NotFound,
});

function RootComponent() {
  const resolved = useAppearanceSync();

  return (
    <html lang="en" className="antialiased" style={{ colorScheme: resolved }} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var theme="system",step=2,raw=localStorage.getItem("mind-atlas-appearance");if(raw){var s=JSON.parse(raw).state||{};if(s.theme==="light"||s.theme==="dark"||s.theme==="system")theme=s.theme;if(s.step===0||s.step===1||s.step===2||s.step===3||s.step===4)step=s.step;}var resolved=theme==="light"||theme==="dark"?theme:(matchMedia("(prefers-color-scheme: light)").matches?"light":"dark");var root=document.documentElement;root.setAttribute("data-theme",resolved);root.setAttribute("data-text",String(step));root.style.colorScheme=resolved;}catch(e){}`,
          }}
        />
        <HeadContent />
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var k="mind-atlas-locale";if(!localStorage.getItem(k)){var l=(navigator.language||"en").toLowerCase();var loc=l.indexOf("hr")===0?"hr":l.indexOf("de")===0?"de":l.indexOf("es")===0?"es":"en";localStorage.setItem(k,JSON.stringify({state:{locale:loc,chosen:false},version:0}));}}catch(e){}`,
          }}
        />
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <AppShell>
            <Outlet />
          </AppShell>
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  );
}

import * as Sentry from "@sentry/react";

export function initSentry() {
  Sentry.init({
    // Our own GlitchTip (project "mots-dits", shared with Trombone), not Sentry SaaS.
    dsn: "https://f6d93d2f5d32401891fcd548e74a6420@errors.trombonepdf.com/2",
    integrations: [],
    tracesSampleRate: 0,
    defaultIntegrations: false,
    environment: import.meta.env.DEV ? "development" : "production",
  });
}

export { Sentry };

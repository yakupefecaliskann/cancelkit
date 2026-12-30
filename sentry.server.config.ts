import * as Sentry from "@sentry/nextjs";
import { sentryPrivacyOptions } from "./lib/sentry-options";

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  tracesSampleRate: 0.1,
  ...sentryPrivacyOptions,
  enabled: !!process.env.SENTRY_DSN,
});

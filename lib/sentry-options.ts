/**
 * Sentry v11 collects cookies, headers, bodies, query params, database values
 * and local variables unless told otherwise. Requests here can carry customers'
 * Stripe keys, auth codes and exit-survey text, so all of that stays off.
 */
export const sentryPrivacyOptions = {
  dataCollection: {
    userInfo: false,
    cookies: false,
    httpHeaders: false,
    httpBodies: [],
    urlQueryParams: false,
    graphQL: { document: false, variables: false },
    genAI: { inputs: false, outputs: false },
    mcp: { inputs: false, outputs: false },
    databaseQueryData: false,
    queues: false,
    stackFrameVariables: false,
  },
  // Next.js writes the full request URL (e.g. /auth/callback?code=…) into its own
  // span attributes, which `urlQueryParams` does not cover.
  beforeSendSpan<T extends { name: string; attributes: Record<string, unknown> }>(span: T): T {
    span.name = stripQuery(span.name);
    for (const [key, value] of Object.entries(span.attributes)) {
      if (typeof value === "string") {
        (span.attributes as Record<string, unknown>)[key] = stripQuery(value);
      }
    }
    return span;
  },
};

function stripQuery(value: string): string {
  return value.replace(/\?\S*/g, "");
}

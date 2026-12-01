"use client";

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

function omitUrlDetails<T extends { url: string }>(event: T): T {
  return { ...event, url: event.url.split(/[?#]/, 1)[0] };
}

export function SiteTelemetry() {
  return (
    <>
      <Analytics beforeSend={omitUrlDetails} />
      <SpeedInsights beforeSend={omitUrlDetails} />
    </>
  );
}

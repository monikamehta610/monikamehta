import Script from "next/script";

// Cookieless Cloudflare Web Analytics. Renders only when the build has a token:
//   NEXT_PUBLIC_CF_WEB_ANALYTICS_TOKEN=<token from the Cloudflare dashboard>
// Without the token nothing is loaded, so no tracking happens by default.
export default function WebAnalytics() {
  const token = process.env.NEXT_PUBLIC_CF_WEB_ANALYTICS_TOKEN;
  if (!token) return null;
  return (
    <Script
      src="https://static.cloudflareinsights.com/beacon.min.js"
      strategy="afterInteractive"
      data-cf-beacon={JSON.stringify({ token })}
    />
  );
}

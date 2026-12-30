import { NextResponse, type NextRequest } from "next/server";
import { isLanguage, localizedPath, parsePublicPath } from "./lib/localized-routing";

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const publicRoute = parsePublicPath(url.pathname);
  const requestHeaders = new Headers(request.headers);
  // Overwrite the internal header rather than trusting caller-supplied values.
  requestHeaders.delete("x-formora-language");
  if (publicRoute) {
    const requested = url.searchParams.get("lang");
    const legacy = requested === "no" ? "nb" : requested;
    // Explicit locale prefixes take precedence over obsolete query parameters.
    const language = /^\/(en|no|ro|nb)(?:\/|$)/.test(url.pathname)
      ? publicRoute.language
      : isLanguage(legacy) ? legacy : publicRoute.language;
    const canonical = localizedPath(publicRoute.page, language);
    if (url.pathname !== canonical || url.searchParams.has("lang")) {
      url.pathname = canonical;
      url.searchParams.delete("lang");
      return NextResponse.redirect(url, 308);
    }
    requestHeaders.set("x-formora-language", language);
  } else if (url.pathname.startsWith("/showcase/")) {
    requestHeaders.set("x-formora-language", "en");
  } else {
    const language = url.searchParams.get("lang");
    requestHeaders.set("x-formora-language", isLanguage(language) ? language : "ro");
  }
  const response = NextResponse.next({ request: { headers: requestHeaders } });
  if (/^\/(admin|client|auth)(?:\/|$)/.test(url.pathname) ||
      /^\/showcase\/norva\/checkout(?:\/|$)/.test(url.pathname)) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }
  return response;
}
export const config = {
  matcher: ["/", "/3d", "/subcontracting", "/en/:path*", "/no/:path*", "/ro/:path*", "/nb/:path*", "/admin/:path*", "/client/:path*", "/auth/:path*", "/showcase/:path*"],
};

/**
 * Analytics Utility for BEST Financial Technologies
 * Supports Google Analytics 4 (GA4) with fail-safe guards and strict PII prevention.
 */

declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
    dataLayer?: any[];
  }
}

/**
 * Checks whether GA4 measurement ID is present and window.gtag is available.
 */
export function isAnalyticsAvailable(): boolean {
  if (typeof window === "undefined") return false;
  if (!process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID) return false;
  return typeof window.gtag === "function";
}

/**
 * Strips potential PII key/value pairs from parameter objects.
 */
function sanitizeParams(params: Record<string, any> = {}): Record<string, any> {
  const sanitized: Record<string, any> = {};
  const forbiddenKeys = [
    "email",
    "phone",
    "name",
    "firstname",
    "lastname",
    "first_name",
    "last_name",
    "message",
    "password",
    "card",
    "ssn",
    "address"
  ];

  for (const [key, value] of Object.entries(params)) {
    const lowerKey = key.toLowerCase();
    if (forbiddenKeys.some((fKey) => lowerKey.includes(fKey))) {
      continue; // Omit potential PII
    }
    // Also guard against string values that look like email addresses
    if (typeof value === "string" && value.includes("@") && value.includes(".")) {
      continue;
    }
    sanitized[key] = value;
  }

  return sanitized;
}

/**
 * Core event tracking function. Fails safely if GA4 is disabled or unconfigured.
 */
export function trackEvent(eventName: string, params: Record<string, any> = {}): void {
  try {
    if (!isAnalyticsAvailable()) return;
    const cleanParams = sanitizeParams(params);
    window.gtag!("event", eventName, cleanParams);
  } catch (err) {
    // Fail silently in production to avoid affecting user experience
    if (process.env.NODE_ENV === "development") {
      console.warn("[Analytics Error]", err);
    }
  }
}

/**
 * Track client-side page view.
 */
export function trackPageView(pagePath: string, pageTitle?: string): void {
  const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  if (!isAnalyticsAvailable() || !measurementId) return;

  trackEvent("page_view", {
    page_path: pagePath,
    page_title: pageTitle || (typeof document !== "undefined" ? document.title : ""),
    send_to: measurementId
  });
}

/**
 * Track contact button clicks.
 */
export function trackContactClick(buttonLocation: string = "general"): void {
  trackEvent("contact_button_click", {
    button_location: buttonLocation,
    page_path: typeof window !== "undefined" ? window.location.pathname : ""
  });
}

/**
 * Track phone link (tel:) clicks without sending raw phone number.
 */
export function trackPhoneClick(buttonLocation: string = "general"): void {
  trackEvent("phone_click", {
    button_location: buttonLocation,
    page_path: typeof window !== "undefined" ? window.location.pathname : ""
  });
}

/**
 * Track email link (mailto:) clicks without sending raw email address.
 */
export function trackEmailClick(buttonLocation: string = "general"): void {
  trackEvent("email_click", {
    button_location: buttonLocation,
    page_path: typeof window !== "undefined" ? window.location.pathname : ""
  });
}

/**
 * Track successful form submission. Only call after validation and request success.
 */
export function trackFormSubmission(
  formName: string,
  isSuccess: boolean = true,
  extraParams: Record<string, any> = {}
): void {
  if (!isSuccess) return; // Do not track failed form attempts

  trackEvent("contact_form_submit", {
    form_name: formName,
    submission_status: "success",
    page_path: typeof window !== "undefined" ? window.location.pathname : "",
    ...extraParams
  });
}

/**
 * Track viewing a specific product or service detail.
 */
export function trackServiceView(serviceName: string, extraParams: Record<string, any> = {}): void {
  trackEvent("service_view", {
    service_name: serviceName,
    page_path: typeof window !== "undefined" ? window.location.pathname : "",
    ...extraParams
  });
}

/**
 * Track outbound external link clicks.
 */
export function trackOutboundLink(linkUrl: string, linkText?: string): void {
  trackEvent("outbound_link_click", {
    link_url: linkUrl,
    link_text: linkText || "",
    page_path: typeof window !== "undefined" ? window.location.pathname : ""
  });
}

/**
 * Track file / document download clicks.
 */
export function trackDownload(documentName: string, linkUrl?: string): void {
  trackEvent("download_click", {
    document_name: documentName,
    link_url: linkUrl || "",
    page_path: typeof window !== "undefined" ? window.location.pathname : ""
  });
}

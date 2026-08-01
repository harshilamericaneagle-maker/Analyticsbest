import { BetaAnalyticsDataClient } from "@google-analytics/data";

// Simple in-memory server cache
type CacheEntry = { data: any; timestamp: number };
const apiCache = new Map<string, CacheEntry>();

const REALTIME_CACHE_TTL_MS = 60 * 1000; // 60 seconds
const HISTORICAL_CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes

/**
 * Returns an initialized BetaAnalyticsDataClient or null if credentials are missing.
 */
function getAnalyticsDataClient(): BetaAnalyticsDataClient | null {
  const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  let privateKey = process.env.GOOGLE_PRIVATE_KEY;

  if (!clientEmail || !privateKey) {
    return null;
  }

  // Handle escaped newline characters in GOOGLE_PRIVATE_KEY on server
  privateKey = privateKey.replace(/\\n/g, "\n");

  return new BetaAnalyticsDataClient({
    credentials: {
      client_email: clientEmail,
      private_key: privateKey
    }
  });
}

export type GA4ConfigState = {
  isConfigured: boolean;
  missingVars: string[];
};

export function checkGA4Configuration(): GA4ConfigState {
  const missingVars: string[] = [];
  if (!process.env.GA4_PROPERTY_ID) missingVars.push("GA4_PROPERTY_ID");
  if (!process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL) missingVars.push("GOOGLE_SERVICE_ACCOUNT_EMAIL");
  if (!process.env.GOOGLE_PRIVATE_KEY) missingVars.push("GOOGLE_PRIVATE_KEY");

  return {
    isConfigured: missingVars.length === 0,
    missingVars
  };
}

/**
 * Calculate percentage change safely handling division by zero.
 */
export function calculatePercentageChange(current: number, previous: number): number {
  if (previous === 0) {
    return current > 0 ? 100 : 0;
  }
  const diff = current - previous;
  return Number(((diff / previous) * 100).toFixed(1));
}

/**
 * Runs a GA4 Realtime report with server-side 60s caching.
 */
export async function fetchRealtimeMetrics() {
  const cacheKey = "ga4_realtime";
  const cached = apiCache.get(cacheKey);
  if (cached && Date.now() - cached.timestamp < REALTIME_CACHE_TTL_MS) {
    return cached.data;
  }

  const config = checkGA4Configuration();
  if (!config.isConfigured) {
    return {
      error: "CONFIGURATION_ERROR",
      message: "Google Analytics credentials are not fully configured.",
      missingVars: config.missingVars
    };
  }

  const client = getAnalyticsDataClient();
  if (!client) {
    return {
      error: "CONFIGURATION_ERROR",
      message: "Failed to initialize Google Analytics client."
    };
  }

  const propertyId = process.env.GA4_PROPERTY_ID;

  try {
    const [response] = await client.runRealtimeReport({
      property: `properties/${propertyId}`,
      dimensions: [{ name: "country" }, { name: "deviceCategory" }, { name: "unifiedScreenName" }],
      metrics: [{ name: "activeUsers" }]
    });

    let totalActiveUsers = 0;
    const pagesMap = new Map<string, number>();
    const countryMap = new Map<string, number>();
    const deviceMap = new Map<string, number>();

    if (response.rows) {
      for (const row of response.rows) {
        const country = row.dimensionValues?.[0]?.value || "Unknown";
        const device = row.dimensionValues?.[1]?.value || "desktop";
        const page = row.dimensionValues?.[2]?.value || "/";
        const activeUsers = parseInt(row.metricValues?.[0]?.value || "0", 10);

        totalActiveUsers += activeUsers;
        pagesMap.set(page, (pagesMap.get(page) || 0) + activeUsers);
        countryMap.set(country, (countryMap.get(country) || 0) + activeUsers);
        deviceMap.set(device, (deviceMap.get(device) || 0) + activeUsers);
      }
    }

    const topPages = Array.from(pagesMap.entries())
      .map(([page, users]) => ({ page, users }))
      .sort((a, b) => b.users - a.users)
      .slice(0, 5);

    const countries = Array.from(countryMap.entries())
      .map(([country, users]) => ({ country, users }))
      .sort((a, b) => b.users - a.users)
      .slice(0, 5);

    const devices = Array.from(deviceMap.entries()).map(([device, users]) => ({ device, users }));

    const result = {
      activeUsers: totalActiveUsers,
      topPages,
      countries,
      devices,
      updatedAt: new Date().toISOString()
    };

    apiCache.set(cacheKey, { data: result, timestamp: Date.now() });
    return result;
  } catch (err: any) {
    return {
      error: "API_ERROR",
      message: err.message || "Failed to fetch realtime data from Google Analytics API."
    };
  }
}

/**
 * Runs historical GA4 reports with server-side 10-minute caching.
 */
export async function fetchHistoricalMetrics(startDate: string = "30daysAgo", endDate: string = "today") {
  const cacheKey = `ga4_historical_${startDate}_${endDate}`;
  const cached = apiCache.get(cacheKey);
  if (cached && Date.now() - cached.timestamp < HISTORICAL_CACHE_TTL_MS) {
    return cached.data;
  }

  const config = checkGA4Configuration();
  if (!config.isConfigured) {
    return {
      error: "CONFIGURATION_ERROR",
      message: "Google Analytics credentials are not fully configured.",
      missingVars: config.missingVars
    };
  }

  const client = getAnalyticsDataClient();
  if (!client) {
    return {
      error: "CONFIGURATION_ERROR",
      message: "Failed to initialize Google Analytics client."
    };
  }

  const propertyId = process.env.GA4_PROPERTY_ID;

  try {
    // Calculate previous period for metrics comparison
    // Default 30daysAgo -> prior period is 60daysAgo to 31daysAgo
    const [overviewResponse] = await client.runReport({
      property: `properties/${propertyId}`,
      dateRanges: [
        { startDate, endDate },
        { startDate: getPreviousPeriodStartDate(startDate), endDate: getPreviousPeriodEndDate(startDate) }
      ],
      metrics: [
        { name: "activeUsers" },
        { name: "newUsers" },
        { name: "sessions" },
        { name: "screenPageViews" },
        { name: "engagementRate" },
        { name: "userEngagementDuration" },
        { name: "engagedSessions" },
        { name: "eventCount" }
      ]
    });

    const currRow = overviewResponse.rows?.[0]?.metricValues || [];
    const prevRow = overviewResponse.rows?.[1]?.metricValues || [];

    const getVal = (row: any[], index: number) => parseFloat(row[index]?.value || "0");

    const currUsers = getVal(currRow, 0);
    const prevUsers = getVal(prevRow, 0);

    const currNewUsers = getVal(currRow, 1);
    const prevNewUsers = getVal(prevRow, 1);

    const currSessions = getVal(currRow, 2);
    const prevSessions = getVal(prevRow, 2);

    const currPageViews = getVal(currRow, 3);
    const prevPageViews = getVal(prevRow, 3);

    const currEngagementRate = Number((getVal(currRow, 4) * 100).toFixed(1));
    const prevEngagementRate = Number((getVal(prevRow, 4) * 100).toFixed(1));

    const currEngagementDuration = getVal(currRow, 5); // seconds
    const prevEngagementDuration = getVal(prevRow, 5);

    const currAvgEngagementTime = currUsers > 0 ? Number((currEngagementDuration / currUsers).toFixed(0)) : 0;
    const prevAvgEngagementTime = prevUsers > 0 ? Number((prevEngagementDuration / prevUsers).toFixed(0)) : 0;

    const currEngagedSessions = getVal(currRow, 6);
    const prevEngagedSessions = getVal(prevRow, 6);

    const currKeyEvents = getVal(currRow, 7);
    const prevKeyEvents = getVal(prevRow, 7);

    const overview = {
      users: { current: currUsers, change: calculatePercentageChange(currUsers, prevUsers) },
      newUsers: { current: currNewUsers, change: calculatePercentageChange(currNewUsers, prevNewUsers) },
      sessions: { current: currSessions, change: calculatePercentageChange(currSessions, prevSessions) },
      pageViews: { current: currPageViews, change: calculatePercentageChange(currPageViews, prevPageViews) },
      engagementRate: {
        current: currEngagementRate,
        change: calculatePercentageChange(currEngagementRate, prevEngagementRate)
      },
      avgEngagementTime: {
        current: currAvgEngagementTime,
        change: calculatePercentageChange(currAvgEngagementTime, prevAvgEngagementTime)
      },
      engagedSessions: {
        current: currEngagedSessions,
        change: calculatePercentageChange(currEngagedSessions, prevEngagedSessions)
      },
      keyEvents: { current: currKeyEvents, change: calculatePercentageChange(currKeyEvents, prevKeyEvents) }
    };

    // 2. Fetch daily traffic trends
    const [trendResponse] = await client.runReport({
      property: `properties/${propertyId}`,
      dateRanges: [{ startDate, endDate }],
      dimensions: [{ name: "date" }],
      metrics: [{ name: "activeUsers" }, { name: "sessions" }],
      orderBys: [{ dimension: { dimensionName: "date" } }]
    });

    const trafficTrend = (trendResponse.rows || []).map((row) => {
      const rawDate = row.dimensionValues?.[0]?.value || "";
      const formattedDate =
        rawDate.length === 8
          ? `${rawDate.substring(4, 6)}/${rawDate.substring(6, 8)}`
          : rawDate;
      return {
        date: formattedDate,
        users: parseInt(row.metricValues?.[0]?.value || "0", 10),
        sessions: parseInt(row.metricValues?.[1]?.value || "0", 10)
      };
    });

    // 3. Fetch traffic acquisition channels
    const [acquisitionResponse] = await client.runReport({
      property: `properties/${propertyId}`,
      dateRanges: [{ startDate, endDate }],
      dimensions: [{ name: "sessionPrimaryChannelGroup" }],
      metrics: [{ name: "activeUsers" }, { name: "sessions" }],
      orderBys: [{ metric: { metricName: "sessions" }, desc: true }]
    });

    const trafficAcquisition = (acquisitionResponse.rows || []).map((row) => ({
      channel: row.dimensionValues?.[0]?.value || "Unassigned",
      users: parseInt(row.metricValues?.[0]?.value || "0", 10),
      sessions: parseInt(row.metricValues?.[1]?.value || "0", 10)
    }));

    // 4. Fetch top pages
    const [topPagesResponse] = await client.runReport({
      property: `properties/${propertyId}`,
      dateRanges: [{ startDate, endDate }],
      dimensions: [{ name: "pageTitle" }, { name: "pagePath" }],
      metrics: [{ name: "screenPageViews" }, { name: "activeUsers" }, { name: "userEngagementDuration" }],
      orderBys: [{ metric: { metricName: "screenPageViews" }, desc: true }],
      limit: 10
    });

    const topPages = (topPagesResponse.rows || []).map((row) => {
      const views = parseInt(row.metricValues?.[0]?.value || "0", 10);
      const users = parseInt(row.metricValues?.[1]?.value || "0", 10);
      const duration = parseFloat(row.metricValues?.[2]?.value || "0");
      const avgTime = users > 0 ? Number((duration / users).toFixed(0)) : 0;
      return {
        title: row.dimensionValues?.[0]?.value || "Untitled",
        path: row.dimensionValues?.[1]?.value || "/",
        views,
        users,
        avgTime
      };
    });

    // 5. Fetch device categories
    const [devicesResponse] = await client.runReport({
      property: `properties/${propertyId}`,
      dateRanges: [{ startDate, endDate }],
      dimensions: [{ name: "deviceCategory" }],
      metrics: [{ name: "activeUsers" }]
    });

    let totalDeviceUsers = 0;
    const deviceRaw = (devicesResponse.rows || []).map((row) => {
      const users = parseInt(row.metricValues?.[0]?.value || "0", 10);
      totalDeviceUsers += users;
      return {
        category: row.dimensionValues?.[0]?.value || "desktop",
        users
      };
    });

    const deviceBreakdown = deviceRaw.map((item) => ({
      ...item,
      percentage: totalDeviceUsers > 0 ? Number(((item.users / totalDeviceUsers) * 100).toFixed(1)) : 0
    }));

    // 6. Fetch geographic distribution
    const [locationsResponse] = await client.runReport({
      property: `properties/${propertyId}`,
      dateRanges: [{ startDate, endDate }],
      dimensions: [{ name: "country" }, { name: "city" }],
      metrics: [{ name: "activeUsers" }, { name: "sessions" }],
      orderBys: [{ metric: { metricName: "activeUsers" }, desc: true }],
      limit: 10
    });

    const locations = (locationsResponse.rows || []).map((row) => ({
      country: row.dimensionValues?.[0]?.value || "Unknown",
      city: row.dimensionValues?.[1]?.value || "(not set)",
      users: parseInt(row.metricValues?.[0]?.value || "0", 10),
      sessions: parseInt(row.metricValues?.[1]?.value || "0", 10)
    }));

    // 7. Fetch key events / conversions
    const [keyEventsResponse] = await client.runReport({
      property: `properties/${propertyId}`,
      dateRanges: [{ startDate, endDate }],
      dimensions: [{ name: "eventName" }],
      metrics: [{ name: "eventCount" }, { name: "activeUsers" }],
      orderBys: [{ metric: { metricName: "eventCount" }, desc: true }],
      limit: 10
    });

    const keyEvents = (keyEventsResponse.rows || []).map((row) => ({
      eventName: row.dimensionValues?.[0]?.value || "event",
      count: parseInt(row.metricValues?.[0]?.value || "0", 10),
      users: parseInt(row.metricValues?.[1]?.value || "0", 10)
    }));

    const result = {
      startDate,
      endDate,
      overview,
      trafficTrend,
      trafficAcquisition,
      topPages,
      deviceBreakdown,
      locations,
      keyEvents,
      updatedAt: new Date().toISOString()
    };

    apiCache.set(cacheKey, { data: result, timestamp: Date.now() });
    return result;
  } catch (err: any) {
    return {
      error: "API_ERROR",
      message: err.message || "Failed to fetch historical analytics data from Google Analytics API."
    };
  }
}

/**
 * Helper to compute previous period date range string.
 */
function getPreviousPeriodStartDate(startDate: string): string {
  if (startDate === "7daysAgo") return "14daysAgo";
  if (startDate === "90daysAgo") return "180daysAgo";
  return "60daysAgo"; // default for 30daysAgo
}

function getPreviousPeriodEndDate(startDate: string): string {
  if (startDate === "7daysAgo") return "8daysAgo";
  if (startDate === "90daysAgo") return "91daysAgo";
  return "31daysAgo"; // default for 30daysAgo
}

# Analytics and SEO Setup Guide for BEST Financial Technologies

This comprehensive guide details the analytics, technical SEO, and reporting infrastructure implemented for **BEST Financial Technologies** (`https://bestfinancialtechnologies.com`).

---

## 1. What Was Installed & Changed

### Installed Packages
- `@vercel/analytics`: Official Vercel Web Analytics for zero-config, privacy-friendly visitor and pageview metrics.
- `@vercel/speed-insights`: Real-time Web Vitals performance tracking.

### New Components & Utilities Created
1. `lib/analytics.ts`: Central fail-safe tracking library for Google Analytics 4 events. Includes automatic PII scrubbing.
2. `components/analytics/GoogleAnalytics.tsx`: Client-side script loader that only renders when `NEXT_PUBLIC_GA_MEASUREMENT_ID` is present. Handles SPA route transitions.
3. `components/seo/JsonLd.tsx`: Structured data component serving schema.org `Organization` and `WebSite` JSON-LD schemas.
4. `app/sitemap.ts`: Dynamic Next.js sitemap generator yielding `https://bestfinancialtechnologies.com/sitemap.xml`.
5. `app/robots.ts`: Dynamic robots.txt generator yielding `https://bestfinancialtechnologies.com/robots.txt`.

### Modified Existing Files
- `data/site.ts`: Updated canonical production domain to `https://bestfinancialtechnologies.com`.
- `app/layout.tsx`: Integrated GA4 script, Vercel Analytics, JsonLd, enhanced Open Graph, Twitter cards, and Google Search Console verification meta.
- `components/sections/ContactForm.tsx`: Attached `contact_form_submit` event (triggers strictly on HTTP 200 success).
- `components/contact/ContactHeroMiniForm.tsx`: Attached `contact_form_submit` event for hero intake.
- `app/contact/page.tsx`: Attached `contact_form_submit` event for full contact page form.
- `components/layout/Navbar.tsx` & `MobileMenu.tsx`: Attached `contact_button_click` event to "Let's Connect" links.
- `components/contact/ContactFormSection.tsx`: Attached `email_click` event to `mailto:` links.
- `app/who-we-are/insights/[slug]/page.tsx`: Attached `download_click` event to PDF whitepaper downloads.
- `app/*/layout.tsx` & `app/*/page.tsx`: Added page-specific metadata, canonical URLs, and Open Graph directives.

---

## 2. Required Environment Variables

Add the following environment variables to your deployment environment (e.g., Vercel Project Settings -> Environment Variables):

```env
# Google Analytics 4 Measurement ID
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX

# Google Search Console HTML Verification Code (Optional if DNS verification is used)
NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=verification_code_here
```

> [!NOTE]
> When `NEXT_PUBLIC_GA_MEASUREMENT_ID` is missing or empty, Google Analytics scripts will not be loaded into the DOM.

---

## 3. Google Analytics 4 (GA4) Setup

### Step 1: Create a GA4 Property
1. Go to [Google Analytics](https://analytics.google.com/) and log in with your Google Admin account.
2. Navigate to **Admin** (gear icon in lower left).
3. Click **+ Create** -> **Property**.
4. Property Name: `BEST Financial Technologies`
5. Reporting time zone & Currency: Set to your operational time zone (e.g., United States / USD).
6. Click **Next**, fill in business details, and click **Create**.

### Step 2: Create a Web Data Stream
1. In the new property, select **Web** as the platform.
2. Website URL: `bestfinancialtechnologies.com`
3. Stream Name: `BEST Financial Technologies Web`
4. Leave **Enhanced Measurement** enabled.
5. Click **Create stream**.

### Step 3: Retrieve Measurement ID
1. Under **Web stream details**, locate the **MEASUREMENT ID** (format: `G-XXXXXXXXXX`).
2. Copy this ID.

### Step 4: Add Measurement ID in Vercel & Redeploy
1. Go to the [Vercel Dashboard](https://vercel.com/) -> Select project `bestfintechsoln`.
2. Go to **Settings** -> **Environment Variables**.
3. Add Key: `NEXT_PUBLIC_GA_MEASUREMENT_ID`, Value: `G-XXXXXXXXXX` (select Production, Preview, Development as desired).
4. Save and trigger a new deployment (**Deployments** -> **...** -> **Redeploy**).

### Step 5: Test Realtime Reports & Event Verification
1. Open `https://bestfinancialtechnologies.com` in a desktop or mobile browser.
2. In Google Analytics, navigate to **Reports** -> **Realtime**.
3. Verify that your active visit appears on the real-time map/card.
4. Submit a test inquiry on the `/contact` form.
5. Check **Realtime** -> **Event count by Event name**. You will see:
   - `page_view`
   - `contact_button_click`
   - `contact_form_submit` (only after successful form submission)

### Step 6: Mark Key Events (Conversions)
1. In GA4, go to **Admin** -> **Data display** -> **Events**.
2. Locate `contact_form_submit`, `phone_click`, `email_click`, and `schedule_consultation_click`.
3. Toggle the switch **Mark as key event** for each lead event.

---

## 4. Enabling Vercel Web Analytics

1. Go to the [Vercel Dashboard](https://vercel.com/) -> Project `bestfintechsoln`.
2. Click the **Analytics** tab at the top.
3. Click **Enable Web Analytics**.
4. Select the **Free / Included** tier.
5. Since `@vercel/analytics` is already included in `app/layout.tsx`, analytics metrics will begin populating automatically upon deployment.

---

## 5. Google Search Console Setup

### Step 1: Create a Domain Property
1. Go to [Google Search Console](https://search.google.com/search-console).
2. Click **Add Property**.
3. Select **Domain** (Recommended) and enter `bestfinancialtechnologies.com`.

### Step 2: Verify Domain Ownership via DNS
1. Copy the `TXT` record provided by Google Search Console.
2. Log in to your domain registrar / DNS provider (e.g., GoDaddy, Cloudflare, Namecheap, Vercel DNS).
3. Add a TXT record for `@` with the copied value.
4. Click **Verify** in Search Console.

### Step 3: Alternative HTML Verification (Env Var Option)
If DNS access is delayed:
1. Select **HTML Tag** verification in Search Console.
2. Copy the token inside `content="..."` (e.g. `google-site-verification=XYZ123`).
3. Set `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=XYZ123` in Vercel environment variables and redeploy.

### Step 4: Submit Sitemap
1. In Search Console, select `bestfinancialtechnologies.com`.
2. Click **Sitemaps** under Indexing in the left sidebar.
3. Under **Add a new sitemap**, enter `sitemap.xml`.
4. Click **Submit**. Verify status changes to **Success**.

### Step 5: Link Search Console with GA4
1. In Google Analytics, go to **Admin** -> **Product Links** -> **Search Console Links**.
2. Click **Link**.
3. Choose your Google Search Console property and select your Web Data Stream.
4. Click **Submit**.

---

## 6. Looker Studio Dashboard Setup Guide

You can create a free, client-ready dashboard in [Google Looker Studio](https://lookerstudio.google.com/).

### Step 1: Connect Data Sources
1. Log in to Looker Studio.
2. Click **Create** -> **Report**.
3. Select **Google Analytics** -> Choose `BEST Financial Technologies` GA4 property -> Click **Add**.
4. To add Search Console: Click **Add data** -> Select **Google Search Console** -> Choose `bestfinancialtechnologies.com` -> Select **Site Impression** -> Click **Add**.

### Recommended Dashboard Structure

#### Section 1: Executive Overview
- **Scorecards**:
  - Total Users (`Users`)
  - Total Sessions (`Sessions`)
  - Page Views (`Views`)
  - Organic Search Clicks (from Search Console)
  - Lead Submissions (`Event count` filtered by `Event name = contact_form_submit`)
  - Phone Clicks (`Event count` filtered by `Event name = phone_click`)
  - Email Clicks (`Event count` filtered by `Event name = email_click`)
  - Conversion Rate (`User key event rate`)
- **Comparison**: Enable **Comparison date range** -> *Previous Period* on scorecards.

#### Section 2: Traffic Acquisition
- **Donut Chart / Table**:
  - Dimension: `Session primary channel group` (Organic Search, Direct, Referral, Social, Paid, Email).
  - Metric: `Sessions`, `Users`, `Key events`.

#### Section 3: SEO Performance (Google Search Console Data)
- **Time Series Line Chart**:
  - Metrics: `Impressions` & `Clicks` over time.
- **Table 1 (Top Queries)**:
  - Dimension: `Query`
  - Metrics: `Impressions`, `Clicks`, `CTR`, `Average Position`
- **Table 2 (Top Landing Pages)**:
  - Dimension: `Landing Page`
  - Metrics: `Impressions`, `Clicks`, `CTR`

#### Section 4: Website Behavior & Content
- **Table**:
  - Dimension: `Page path`
  - Metrics: `Views`, `Average engagement time`, `Bounce rate`
- **Bar Charts**:
  - Device Categories (`Device category`)
  - Visitor Geographic Distribution (`Country`)
  - New vs Returning Visitors (`New / established`)

#### Section 5: Lead Activity & Attribution
- **Table**:
  - Dimension: `Event name` (`contact_form_submit`, `contact_button_click`, `phone_click`, `email_click`, `download_click`)
  - Breakdown Dimension: `Page path` & `Session source / medium`
  - Metric: `Event count`

### Date Range Controls & Controls
- Add a **Date Range Control** at the top right of the dashboard.
- Set Default Date Range to **Last 30 Days (Include Today)** or **Last 28 Days**.

---

## 7. Client Ownership & Access Control (Without Sharing Passwords)

To grant your client full administrative ownership securely:

### Google Analytics 4
1. Go to GA4 **Admin** -> **Property Access Management**.
2. Click **+** -> **Add users**.
3. Enter client email address.
4. Role: Select **Administrator**.

### Google Search Console
1. Go to Search Console -> **Settings** -> **Users and permissions**.
2. Click **Add User**.
3. Enter client email address.
4. Permission: Select **Owner** or **Full**.

### Looker Studio
1. In your Looker Studio report, click **Share** (top right).
2. Enter client email address.
3. Permission: Select **Can view** or **Can edit** / **Owner**.

---

## 8. Privacy & Consent Guidelines

- No Personally Identifiable Information (PII) such as form entry values, names, email addresses, phone numbers, or credit card info is passed to Google Analytics event parameters.
- All event parameters are sanitized before transmission in `lib/analytics.ts`.
- Ensure your organization reviews relevant local and international data privacy regulations (e.g. GDPR, CCPA) depending on user jurisdiction.

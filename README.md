# BEST Financial Technologies — Website & Client Analytics Portal

Official production repository for **Best Financial Technologies** ([bestfinancialtechnologies.com](https://bestfinancialtechnologies.com/)), featuring payment infrastructure solutions, custom card program presentations, and a secure client analytics portal at `/analytics`.

---

## Client Analytics Portal Setup Guide (`/analytics`)

The client analytics portal allows clients and stakeholders to log in securely at `/analytics/login` and view real-time & historical Google Analytics 4 performance metrics without receiving direct access to the Google Analytics admin console.

> [!WARNING]
> **SECURITY NOTICE**: Never commit actual Google Service Account JSON files, private keys, or secret environment variables to Git. All secrets must be stored securely in Vercel Environment Variables.

---

### Step-by-Step Google Cloud & GA4 Configuration

#### Step 1: Open Google Cloud Console
1. Log in to [Google Cloud Console](https://console.cloud.google.com/).
2. Select an existing project or click **New Project** (e.g. `best-analytics-service`).

#### Step 2: Enable Google Analytics Data API
1. In Google Cloud Console, navigate to **APIs & Services** -> **Library**.
2. Search for **Google Analytics Data API**.
3. Click on **Google Analytics Data API** and click **Enable**.

#### Step 3: Create Service Account
1. Go to **APIs & Services** -> **Credentials**.
2. Click **+ Create Credentials** -> **Service Account**.
3. Service Account Name: `best-analytics-viewer`
4. Click **Create and Continue**, then click **Done**.

#### Step 4: Generate Service Account Key
1. Under **Service Accounts**, click on the newly created service account email.
2. Go to the **Keys** tab -> Click **Add Key** -> **Create new key**.
3. Select **JSON** and click **Create**. The key file will download to your computer.
4. Open the downloaded `.json` file and copy:
   - `client_email` (e.g. `best-analytics-viewer@your-project.iam.gserviceaccount.com`)
   - `private_key` (begins with `-----BEGIN PRIVATE KEY-----\n...`)

#### Step 5: Grant Service Account Access in GA4 Admin
1. Open [Google Analytics](https://analytics.google.com/).
2. Go to **Admin** (gear icon) -> Select your **BEST Financial Technologies** Property.
3. Under *Property*, click **Property Access Management**.
4. Click **+** -> **Add users**.
5. Paste the service account `client_email`.
6. Assign Role: **Viewer**.
7. Click **Add**.

#### Step 6: Locate Numeric GA4 Property ID
1. In GA4 **Admin** -> **Property Details**.
2. Copy the numeric **PROPERTY ID** (e.g. `123456789`). Note: This is different from the public `G-XXXXXXXXXX` measurement ID.

---

### Environment Variables Configuration

Add the following 6 environment variables to Vercel (**Project Settings** -> **Environment Variables**) or `.env.local`:

```env
# 1. Numeric GA4 Property ID (e.g., 423984920)
GA4_PROPERTY_ID=your_numeric_property_id

# 2. Google Service Account Email
GOOGLE_SERVICE_ACCOUNT_EMAIL=best-analytics-viewer@your-project.iam.gserviceaccount.com

# 3. Google Service Account Private Key (keep full multiline key or replace newlines with \n)
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n... Your Key Here ...\n-----END PRIVATE KEY-----\n"

# 4. Client Analytics Portal Username
ANALYTICS_CLIENT_USERNAME=clientadmin

# 5. Client Analytics Portal Password Hash (generated via script)
ANALYTICS_CLIENT_PASSWORD_HASH=best_analytics_salt:2d48c08182fdbfa75c8ebca891501b88e17dbacb7cf6bc3409191d84e1b5f7e7

# 6. Auth Session Secret (Random 32+ character string)
ANALYTICS_AUTH_SECRET=a_very_secret_32_character_random_string_here_2026
```

> [!NOTE]
> **Private Key Formatting**: The server code automatically formats escaped newline characters using `GOOGLE_PRIVATE_KEY.replace(/\\n/g, "\n")`.

---

### Generating Client Passwords & Auth Secret

To set a custom client password:
1. Run the password generator script:
   ```bash
   node scripts/generate-password-hash.js "YourClientSecretPassword"
   ```
2. Copy the resulting `salt:hash` value into `ANALYTICS_CLIENT_PASSWORD_HASH`.

To generate a secure `ANALYTICS_AUTH_SECRET`:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

---

### Deployment & Verification Instructions

1. **Deploy to Vercel**:
   Add the environment variables in Vercel and trigger a redeployment.

2. **Test Portal Login**:
   - Navigate to `https://bestfinancialtechnologies.com/analytics` (Redirects to `/analytics/login`).
   - Log in with your configured username and password.

3. **Verify Realtime & Historical Metrics**:
   - Confirm active users and live 60s activity appear under **Realtime activity — previous 30 minutes**.
   - Test date range filters (7 Days, 30 Days, 90 Days, Custom Range).
   - Test responsive layout on Desktop, Tablet, and Mobile.
   - Click **Sign Out** to verify session cookie invalidation.

---

### Local Development Commands

- `npm run dev`: Launch local development server (`http://localhost:3000`)
- `npm run lint`: Run ESLint checks
- `node scripts/test-analytics-auth.js`: Run automated analytics portal unit tests
- `npm run build`: Test production build

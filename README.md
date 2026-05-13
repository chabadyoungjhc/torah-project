# Community Torah for Jonathan "Johnny" Ellis A"H 

A donation page with Stripe Checkout integration for the community Sefer Torah project.

## What's in this folder

```
torah-project/
├── api/
│   └── create-checkout.js    ← Serverless function that talks to Stripe
├── index.html                 ← The main donation page
├── thank-you.html             ← Shown after successful payment
├── package.json               ← Tells Vercel to install Stripe
└── README.md                  ← This file
```

---

## Step-by-step deployment (about 30 minutes)

### 1. Create a Stripe account
1. Go to https://dashboard.stripe.com/register
2. Sign up (use the chabadyounghjc.com email)
3. Complete the business activation — Stripe needs your org's EIN, address, and a bank account for payouts. Approval usually takes minutes.

### 2. Grab your Stripe secret key
1. In the Stripe dashboard, go to **Developers → API keys**
2. Copy the **Secret key** (it starts with `sk_live_...` once you activate, or `sk_test_...` while testing)
3. **Don't paste this anywhere public.** You'll only enter it once, in Vercel.

### 3. Create a Vercel account
1. Go to https://vercel.com/signup
2. Sign up with GitHub, GitLab, or email (GitHub is easiest)

### 4. Upload the project
**Option A — drag and drop (easiest):**
1. Zip this entire `torah-project` folder
2. In Vercel, click **Add New → Project → Import**
3. Drag your zip into the upload area

**Option B — via GitHub:**
1. Create a new repository on GitHub
2. Upload all the files in this folder to it
3. In Vercel, click **Add New → Project**, pick the repo, hit **Import**

### 5. Add your Stripe key to Vercel
Before clicking "Deploy", expand the **Environment Variables** section and add:

| Name                 | Value                                 |
|----------------------|---------------------------------------|
| `STRIPE_SECRET_KEY`  | `sk_live_...` (paste from step 2)     |
| `SITE_URL`           | leave blank for now, fill in step 6   |

Click **Deploy**. Vercel will install Stripe and put your site live in about a minute.

### 6. Set your site URL
1. After deploy, Vercel shows you a URL like `johnny-ellis-torah.vercel.app`
2. Go to **Project Settings → Environment Variables**
3. Edit `SITE_URL` and set it to your full URL: `https://johnny-ellis-torah.vercel.app`
4. Hit **Redeploy** so the change takes effect

### 7. (Optional) Use your own domain
If you want something like `torah.chabadyounghjc.com`:
1. **Project Settings → Domains** in Vercel
2. Add the domain, follow Vercel's DNS instructions
3. Update `SITE_URL` to match

### 8. Test it
1. **Before going live**, use Stripe's test mode. Switch your dashboard to **Test mode** (toggle top-right), grab the test secret key (`sk_test_...`), use that in Vercel instead.
2. Open your site, pick a small dedication, fill out the form.
3. On Stripe's checkout page use card number `4242 4242 4242 4242`, any future expiration, any CVC.
4. Confirm the payment lands in your Stripe dashboard with all the dedication info under **Metadata**.
5. Once everything works, swap the test key for the live key (`sk_live_...`) and you're live.

---

## Where the dedication info goes

Every payment lands in your Stripe dashboard with these details attached as **Metadata**:

- `dedicationFor` — "In loving memory of..."
- `donorName` — Full name
- `phone`, `address`, `notes`
- `dedicationSummary` — e.g., "Silver Crown, Letter × 5"

You'll see everything you need to produce the personalized certificates. You can also export all donations as a CSV from the Stripe dashboard.

---

## Customizing the page

The story about Johnny in `index.html` (the section starting "Our community has lost a dear soul...") is a respectful placeholder. **You'll want to personalize it** with real details about Johnny once you've talked with the family — his age, where he was from, what made him special. Search the file for `Johnny Ellis was a son` to find that paragraph.

Also update the line in the footer: `Yonatan ben [____]` — fill in his father's Hebrew name.

---

## Stripe processing fees

Stripe takes **2.9% + $0.30** per US card transaction. For nonprofits, Stripe offers a discounted rate — apply at https://stripe.com/nonprofits. You may also want to set up Stripe to auto-issue tax-deductible donation receipts via their **Stripe Tax** product, but a manual workflow works fine for low-volume projects.

---

## Questions?

If anything in this setup doesn't work, common issues:

- **"Stripe error: No such payment_intent"** → You're mixing test mode keys with live mode, or vice versa. Pick one.
- **Form submits but nothing happens** → Open your browser's Developer Tools → Console tab. Look for red errors. Usually it's a missing environment variable.
- **Vercel deploy fails** → Check that `package.json` and the `api/` folder are at the root, not nested inside another folder.

Good luck with the Torah project. May it be a great merit and source of comfort.

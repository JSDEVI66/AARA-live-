# Anonymous stats + teacher form: one-time Cloudflare setup (free)

The app sends anonymous counts to `/api/stat` (a Cloudflare Pages Function in `functions/`). Nothing is stored until you do this:

1. Cloudflare dashboard, Storage & Databases, KV, **Create a namespace** named `aara-stats`.
2. Workers & Pages, your `aaralive` Pages project, Settings, Bindings (Functions), **Add, KV namespace**: variable name `STATS`, pick `aara-stats`. Do this for Production.
3. Same project, Settings, Variables and Secrets: add a secret `STATS_TOKEN` with a long random value (this is your password for the stats page).
4. Redeploy (push any commit, or Deployments, Retry).
5. Open `https://aaralive.pages.dev/stats.html` and enter the token.

What is stored per device: random code, country + region (from Cloudflare; the IP address is never read or stored), age range, source tag, and counts per episode (started, finished, stopped, high-fives). No names. Teacher form entries (teacher name, email, school area, grade) go to the same KV.

## Optional parent email signup (MailerLite, free plan)

The last setup screen can offer an optional parent email box. It stays hidden until this is set up.

1. Make a free MailerLite account (mailerlite.com). Turn on double opt-in (Settings, Subscribe settings).
2. Forms, Embedded forms, Create. Name it "Aara Live parents". One field only: Email. Save and publish.
3. In the embed code find the address that looks like `https://assets.mailerlite.com/jsonp/ACCOUNT_ID/forms/FORM_ID/subscribe`. Copy the two numbers.
4. Cloudflare, Pages, aaralive, Settings, Variables and Secrets: add plain variables `ML_ACCOUNT` (the first number) and `ML_FORM` (the second). Redeploy.
5. Open the app setup: the "Optional: a note when new games come out" box now appears.

The app never stores the email; it goes straight to MailerLite, which sends the confirmation and unsubscribe links.

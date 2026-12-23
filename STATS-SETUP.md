# Anonymous stats + teacher form: one-time Cloudflare setup (free)

The app sends anonymous counts to `/api/stat` (a Cloudflare Pages Function in `functions/`). Nothing is stored until you do this:

1. Cloudflare dashboard, Storage & Databases, KV, **Create a namespace** named `aara-stats`.
2. Workers & Pages, your `aaralive` Pages project, Settings, Bindings (Functions), **Add, KV namespace**: variable name `STATS`, pick `aara-stats`. Do this for Production.
3. Same project, Settings, Variables and Secrets: add a secret `STATS_TOKEN` with a long random value (this is your password for the stats page).
4. Redeploy (push any commit, or Deployments, Retry).
5. Open `https://aaralive.pages.dev/stats.html` and enter the token.

What is stored per device: random code, country + region (from Cloudflare; the IP address is never read or stored), age range, source tag, and counts per episode (started, finished, stopped, high-fives). No names. Teacher form entries (teacher name, email, school area, grade) go to the same KV.

## Optional parent email list (stored by us, private)

The last setup screen offers an optional parent email box. It needs nothing extra: it uses the same KV namespace (`STATS`) and secret (`STATS_TOKEN`) as the stats. It switches on by itself once those are set.

How it is kept safe:
- Write-only: the app can add an email, but nothing public can read, list or search the list.
- Only you can read it, with the secret `STATS_TOKEN`: on the stats page press "Download list (CSV)". The file has each email, the date added, and a ready unsubscribe link for every row. Put that link at the bottom of every message you send.
- Stored per email: the email, the date and a consent flag. No child data, no IP address, no device code.
- Protection: input checks, a hidden trap field for bots, max 5 signups per connection per hour and 300 per day, same-site only.
- Unsubscribe: the link opens a page with one button; pressing it deletes the email.
- Turn on two-step login (2FA) for your Cloudflare and GitHub accounts. That is where the real risk is.
- You send the notes yourself (for example from Gmail, with the addresses in BCC). If the list grows, move it to an email service then.

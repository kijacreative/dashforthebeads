# Sponsor nurture emails (2027)

Four emails to the businesses and sponsors list, ending on the Jan 15 shirt logo deadline. Each file is paste-ready HTML for your email tool's "custom HTML" / "code your own" editor.

| Send | File | Subject | Preview text |
|---|---|---|---|
| Thu, Dec 10 | `email-1-put-your-name-on-the-dash.html` | Put your name on the 2027 Dash | Every sponsor goes on the Dash shirt. Levels start at $750, and logos are due January 15. |
| Thu, Dec 17 | `email-2-your-logo-on-every-medal.html` | Your logo on every finisher's medal | The Race Medal & Awards level is still open. Every runner takes one home. |
| Tue, Jan 5 | `email-3-450000-to-oak-cliff-kids.html` | $450,000 to Oak Cliff kids, and counting | Where your Dash sponsorship goes: Oak Cliff schools and youth non-profits. |
| Tue, Jan 12 | `email-4-last-call-for-the-shirt.html` | 3 days left to make the shirt | Sponsor logos are due Friday, January 15. After that, the Dash shirt goes to the printer. |

`png/` has a full-length preview of each email.

## Before sending

1. **Deploy the site.** Images load from `https://www.dashforthebeads.org/assets/email/` (the `sponsor-*.jpg` files in `public/assets/email/`).
2. **Remove businesses that have signed up** from the list before each send. They get a thank-you and a logo request instead.
3. **Update the open levels.** When a level is claimed, delete its row from `LEVELS` in `build.mjs` and rebuild.
4. **Send yourself a test** and open it on a phone.

## Editing

All copy lives in `build.mjs`. Edit it there, then run:

```bash
node marketing/2027-campaigns/sponsor-emails/build.mjs
```

Add `--local` to write a copy to `preview/` that loads images from the repo, for checking in a browser before the site is deployed.

Links carry `utm_campaign=sponsors2027` and `utm_content=e1-button`, `e2-hero`, and so on, so each email and button shows up separately in Google Analytics.

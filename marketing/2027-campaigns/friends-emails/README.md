# Friends of the Dash nurture emails (2027)

Three emails to the full list asking people to become a Friend of the Dash ($250: 2 race entries and your name on the website).

| Send | File | Subject | Preview text |
|---|---|---|---|
| Thu, Dec 10 | `../../friends-of-the-dash/email.html` (the invite, already built) | Become a Friend of the Dash for $250 | Two race entries, your name on our website, and Oak Cliff kids who thrive. |
| Tue, Dec 29 | `email-2-year-end-gift.html` | 2 race entries + Oak Cliff kids who thrive | One more way to give before 2026 ends: become a Friend of the Dash for $250. |
| Tue, Jan 12 | `email-3-last-call.html` | Get your name on the site by race day | Race day is Sunday, February 7. Join as a Friend of the Dash for $250 and lock in 2 race entries. |

`png/` has a full-length preview of all three.

## Before sending

1. **Deploy the site.** Images load from `https://www.dashforthebeads.org/assets/email/` (`friends-laugh.jpg` and `friends-masks.jpg` are new).
2. **Remove people who already joined** before each send.
3. **Send yourself a test** and open it on a phone.

The year-end email doesn't say the $250 is tax-deductible. Friends get 2 race entries in return, so only part of it may be. Add a line only if the committee confirms the wording.

## Editing

All copy lives in `build.mjs`. Edit it there, then run:

```bash
node marketing/2027-campaigns/friends-emails/build.mjs
```

Add `--local` to write a copy to `preview/` that loads images from the repo. Links carry `utm_campaign=friends2027`, matching the invite.

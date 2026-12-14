# Usage evidence

Record aggregate usage from the admin dashboard. Keep individual account details, masked emails and feedback messages out of the repository.

## Sources

| Source | Where to read it | What it shows |
|---|---|---|
| Admin page (main source) | Sign in as an admin and open `/admin` on your deployment | Outside accounts, daily visitors and sign-ups, conversion funnel, 7×24 activity heatmap, TripMap & product interactions, Travel & INR budget intelligence, retention cohorts, countries, devices, the masked user list, recent Events, the feedback log, the most viewed Share links, plus one-click CSV/JSON/Markdown export |
| Vercel Analytics | Vercel project > Analytics | Page views and unique visitors, with no cookies; a second source next to our own Events |
| Stats API (admin only) | `GET /api/stats`, `/api/stats/users`, `/api/stats/activity?days=30`, `/api/stats/trips?days=30`, `/api/stats/feedback`, `/api/stats/retention?weeks=8` | The same data as the admin page, as JSON |

Admin accounts are left out of every number. Use an admin account for demos to keep them out of the totals.

## Snapshots

Add one row each time you check, and save a screenshot of the aggregate overview in `docs/evidence/` with the date in the file name.

| Date | Visitors, 7 days | Outside accounts | Planned Trips | Feedback (count / avg) | Top countries | Screenshot |
|---|---|---|---|---|---|---|
| 2026-12-06 | 17 | 20 | 20 | 2 / 3 out of 5 | India (48), United States (11), Canada (3) | [Admin overview](docs/evidence/2026-12-06-admin.png) |

The dashboard synced at 4:08 p.m. IST. The 30-day view showed 62 unique visitors and 284 page views. The country counts use the same 30-day view. Account, planned trip, and feedback totals are cumulative.

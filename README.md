# Freefall practice

A tiny Queenstown weather API and dashboard for the end of Freefall. The data is made up.

```sh
npm start   # http://localhost:3000
npm test    # end-to-end tests, the same ones CI runs
```

No dependencies to install. You need Node 22 or newer.

## How we work here

- Everyone pushes straight to `main`. No branches, no pull requests.
- Every change needs an end-to-end test that fails without it. The tests start the real server and talk to it over HTTP.
- If CI goes red, fixing it is your team's only job.
- If `git push` is rejected because someone else pushed first: `git pull --rebase`, `npm test`, push again.

## Two teams, one repo

The teams work in different files, so you can both push to `main` without tripping over each other.

### Team 2009: no AI

Google, docs and each other only. No ChatGPT, Claude, Copilot or Codex.

You own `page.js` and `test/page.test.js`.

1. Clone the repo and get it running. Open the dashboard in your browser.
2. Run the tests. Then break the page on purpose and watch a test fail.
3. Show wind in knots as well as km/h on every card. Add a test. Push.
4. Mark any reading older than 15 minutes as stale. Add a test. Push.

### Team 2026: AI allowed

Any AI tool you like. Get it to explain each change before you push.

You own `api.js` and `test/api.test.js`.

1. Clone the repo and get it running.
2. Add `GET /api/sites/:id`, with a `404` for a site that doesn't exist. Add a test. Push.
3. Add `GET /api/summary` that returns one plain sentence, like "Windiest right now: Nevis, gusting 52 km/h." Add a test. Push.
4. Accept new readings at `POST /api/readings`. Reject a reading with no site or no wind with a `400`. Add a test. Push.
5. Finished? Help Team 2009. You can use AI, they can't.

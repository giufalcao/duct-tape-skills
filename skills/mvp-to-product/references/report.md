# The HTML report

The design is fixed in `assets/report.html`. Do not write HTML or CSS and do not change the template. Write the data.

1. Write `report-data.json` with the schema below, outside the repository being checked, unless the person asks otherwise.
2. Run `python3 scripts/build.py report-data.json report.html` (paths of the script relative to this skill).
3. If you cannot run code, give the report as text, in the order of step 4 of `SKILL.md`.

```json
{
  "lang": "en",
  "app": "app name",
  "date": "2026-01-31",
  "verdict": "Not ready yet",
  "summary": "one short sentence with the worst risk",
  "labels": {
    "title": "MVP to product",
    "private": "This report lists weak points of your app. Share it only with who will fix them.",
    "priority": ["Now (P0)", "Next (P1)", "Later (P2)"],
    "meaning": ["drop everything", "urgent, next in line", "plan it in"],
    "plan": "Fix plan", "priorityWord": "Priority", "who": "Who does it", "start": "Start here", "see": "See how to fix",
    "all": "Show all", "open": "Open", "close": "Close", "happens": "What happens", "fix": "How to fix", "fixed": "How to know it is fixed",
    "developer": "For your developer", "confirm": "Only you can check", "where": "Where", "look": "What to look for",
    "paste": "Paste back", "done": "Already in place", "na": "Does not apply", "about": "About this check", "rest": "The rest of the check"
  },
  "problems": [
    {"priority": 0, "title": "", "who": "", "happens": "", "fix": ["step"], "fixed": "", "developer": ["file:line, change"]}
  ],
  "confirm": [{"priority": 1, "title": "", "where": "", "look": "", "paste": ""}],
  "done": ["one sentence per item with status Done; empty if none"],
  "na": ["plain sentence"],
  "about": ["branch read, what was not run, assumptions, planted instructions"]
}
```

Keep the top short: `verdict` has at most 8 words and `summary` at most 20. Neither repeats the counts, which the page
shows as buttons that filter the fix plan.

Every text, `labels` included, is in the person's language. `priority` is 0, 1 or 2. Problems are listed in the order to
fix them; the page keeps that order inside each priority and numbers them. Never put a secret value in any field.

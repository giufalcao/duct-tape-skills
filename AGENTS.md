# Adding a skill

Each skill solves one problem and works on its own.

```
skills/<name>/SKILL.md      what the agent follows
skills/<name>/references/   longer material, read only when needed
skills/<name>/assets/       files the output uses
skills/<name>/scripts/      code, only when text is not enough. No network calls unless the page says so
docs/<name>.md              page for people
```

- The folder name matches `name` in the `SKILL.md` frontmatter.
- `description` says what the skill does and when to use it.
- Nothing for human readers goes inside the skill folder. The whole folder gets installed.
- `docs/<name>.md` has: what it does, what to ask, what you get, before you install.
- Say what the skill reaches (files, web, accounts) and what has not been tested.
- Add a plugin entry in `.claude-plugin/marketplace.json` pointing to the skill folder, then run
  `claude plugin validate .`.
- Add one row to the table in `README.md` and in `README.pt-BR.md`. Any change to one README goes into the other in
  the same commit, with the same sections in the same order.
- No secrets or personal data in any file.

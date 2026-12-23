# duct-tape-skills

[Português](README.pt-BR.md)

Small, readable agent skills by Giulia Falcão, for Claude and Antigravity.

| Skill | What it does |
|---|---|
| [`funding-radar`](skills/funding-radar/SKILL.md) | Finds Brazilian funding calls and startup credits that fit your project, with the official source for each one. Optional HTML dashboard. Answers in Portuguese |

## Install

**Claude Desktop:** zip the skill folder (for example `skills/funding-radar/`) and upload it in Customize > Skills, with code execution turned on.

**Antigravity:** copy the skill folder into `.agents/skills/` inside your project.

## Use

Ask: "Que editais e grants servem para o meu projeto?"

For the dashboard: "Me mostra em um dashboard."

## Before you install

- There is no code to run: only text files and a logo. Read them first.
- The skill tells the agent not to send your code, project name or personal data in searches.
- Results depend on the agent's web search, so a call can be missed. Always open the official link.
- Not yet tested inside Claude Desktop or Antigravity.

## License

MIT for the text. The logo (`skills/funding-radar/assets/logo.svg`) and the Giulia Falcão name are not covered.

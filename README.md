<p align="center"><img src="assets/header.svg" width="100%" alt="Giulia Falcão"></p>

**English** · [Português](README.pt-BR.md)

# duct-tape-skills

Small agent skills, each one fixing one concrete problem. Mostly text files, plus a short script when a skill needs
one, so you can read everything before you install it.

- [Skills](#skills)
- [Install](#install)
- [Before you install](#before-you-install)
- [Add a skill](#add-a-skill)
- [License](#license)

## Skills

| Skill | What it does |
|---|---|
| [`funding-radar`](docs/funding-radar.md) | Finds Brazilian funding calls and startup credits that fit your project, with the official source for each one |
| [`demo-video`](docs/demo-video.md) | Makes a short demo video of your product in motion design, from real screens of it |
| [`mvp-to-product`](docs/mvp-to-product.md) | Checks what your app is missing as it goes from MVP to product, with evidence for each item |

## Install

**Claude Code** (terminal, and the Code tab of the desktop app):

```sh
claude plugin marketplace add giufalcao/duct-tape-skills
claude plugin install funding-radar@duct-tape
claude plugin install demo-video@duct-tape
claude plugin install mvp-to-product@duct-tape
```

Then open a new session. To update later:

```sh
claude plugin marketplace update duct-tape
claude plugin update funding-radar@duct-tape
claude plugin update demo-video@duct-tape
claude plugin update mvp-to-product@duct-tape
```

**Antigravity** and other coding agents, with Node.js installed:

```sh
npx skills add giufalcao/duct-tape-skills
```

The [`skills`](https://github.com/vercel-labs/skills) installer is from Vercel Labs and sends anonymous usage data
unless you set `DISABLE_TELEMETRY=1`. This second path has not been tested yet.

## Before you install

A skill is a set of instructions your agent will follow, so read it first. Each skill's page says what it reaches
and what is still untested.

## Add a skill

Follow [`AGENTS.md`](AGENTS.md).

## License

[MIT](LICENSE) for the text. The logo, the header image and the Giulia Falcão name are not covered.

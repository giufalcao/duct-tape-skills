<p align="center"><img src="assets/header.svg" width="100%" alt="Giulia Falcão"></p>

# duct-tape-skills

Small agent skills for Claude and Antigravity, each one fixing one concrete problem. They are plain text files,
short enough to read before you install them.

[Português](#em-português)

| Skill | What it does |
|---|---|
| [`funding-radar`](docs/funding-radar.md) | Finds Brazilian funding calls and startup credits that fit your project, with the official source for each one |

## Install

**Claude Code** (terminal and desktop app):

```sh
claude plugin marketplace add giufalcao/duct-tape-skills
claude plugin install funding-radar@duct-tape
```

Then open a new session. To update later:

```sh
claude plugin marketplace update duct-tape
claude plugin update funding-radar@duct-tape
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

## Em português

Skills pequenas para Claude e Antigravity, cada uma resolve um problema concreto. São arquivos de texto, curtos o
bastante para ler antes de instalar.

**Instalar** no Claude Code (terminal e app):

```sh
claude plugin marketplace add giufalcao/duct-tape-skills
claude plugin install funding-radar@duct-tape
```

No Antigravity e em outros agentes de código, com Node.js: `npx skills add giufalcao/duct-tape-skills` (ainda não
testado).

**`funding-radar`:** encontra editais brasileiros de fomento e créditos para startups que combinam com o seu
projeto. Pergunte "Que editais e grants servem para o meu projeto?". Para ver em painel, "Me mostra em um
dashboard". O agente não deve enviar seu código, nome do projeto ou dados pessoais nas buscas. Ele pode deixar um
edital passar, então abra sempre o link oficial.

## Add a skill

Follow [`AGENTS.md`](AGENTS.md).

## License

[MIT](LICENSE) for the text. The logo, the header image and the Giulia Falcão name are not covered.

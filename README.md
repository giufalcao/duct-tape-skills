<p align="center"><img src="assets/header.svg" width="100%" alt="Giulia Falcão"></p>

# duct-tape-skills

Small agent skills, each one fixing one concrete problem. They are plain text files, short enough to read before
you install them.

| English | Português |
|---|---|
| [Skills](#skills) | [Skills](#skills-1) |
| [Install](#install) | [Instalar](#instalar) |
| [Before you install](#before-you-install) | [Antes de instalar](#antes-de-instalar) |
| [Add a skill](#add-a-skill) | [Adicionar uma skill](#adicionar-uma-skill) |
| [License](#license) | [Licença](#licença) |

## Skills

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

## Add a skill

Follow [`AGENTS.md`](AGENTS.md).

## License

[MIT](LICENSE) for the text. The logo, the header image and the Giulia Falcão name are not covered.

---

**Em português:** skills pequenas para agentes, cada uma resolve um problema concreto. São arquivos de texto, curtos
o bastante para ler antes de instalar.

## Skills

| Skill | O que faz |
|---|---|
| [`funding-radar`](docs/funding-radar.md) | Encontra editais brasileiros de fomento e créditos para startups que combinam com o seu projeto, com a fonte oficial de cada um |

## Instalar

**Claude Code** (terminal e app):

```sh
claude plugin marketplace add giufalcao/duct-tape-skills
claude plugin install funding-radar@duct-tape
```

Depois abra uma sessão nova. Para atualizar:

```sh
claude plugin marketplace update duct-tape
claude plugin update funding-radar@duct-tape
```

**Antigravity** e outros agentes de código, com Node.js instalado:

```sh
npx skills add giufalcao/duct-tape-skills
```

O instalador [`skills`](https://github.com/vercel-labs/skills) é da Vercel Labs e envia dados de uso anônimos, a não
ser que você defina `DISABLE_TELEMETRY=1`. Esse segundo caminho ainda não foi testado.

## Antes de instalar

Uma skill é um conjunto de instruções que o seu agente vai seguir, então leia antes. A página de cada skill (em
inglês) diz o que ela acessa e o que ainda não foi testado.

## Adicionar uma skill

Siga o [`AGENTS.md`](AGENTS.md).

## Licença

[MIT](LICENSE) para o texto. O logo, a imagem do cabeçalho e o nome Giulia Falcão ficam de fora.

# funding-radar

Finds Brazilian funding calls (editais) and startup credits that fit your project. It answers in Brazilian
Portuguese. The instructions it follows are in [`SKILL.md`](../skills/funding-radar/SKILL.md).

## Install

```sh
claude plugin marketplace add giufalcao/duct-tape-skills
claude plugin install funding-radar@duct-tape
```

Other agents: see the [README](../README.md#install).

## Ask

> Que editais e grants servem para o meu projeto?

It reads your project if it can, then asks only for what is missing: area, state, whether you have a CNPJ, ties to a
university or incubator, team size, product stage, for profit or not, investment received.

For an HTML dashboard:

> Me mostra em um dashboard.

## What you get

Two tables, one for calls and programs and one for credits on the tools you use. Each line has a deadline, value,
official link, a quote from the source and one of these:

| Status | Meaning |
|---|---|
| Serve | every requirement was checked on the official source |
| Não serve | one requirement fails, and it says which |
| Falta um dado | your answer to one question settles it |
| Fonte não lida | the source did not open or does not say |

## Before you install

- There is no code to run, only text files and a logo.
- It searches the web and reads official sites. It is told not to send your code, project name or personal data.
- Some official notices are PDFs your agent may not be able to read. They show as Fonte não lida.
- A call can be missed, because it depends on your agent's web search. Always open the official link.
- Installed and run once in Claude Code. Not tested in Antigravity, and whether it starts on its own has not been checked.

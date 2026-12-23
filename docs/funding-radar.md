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

It reads your README, agent notes and dependency files if it can, then asks everything else before searching: state and
city, product stage, founders, team size, CNPJ, for profit or not, investment, university or incubator ties, and
whether you want money, training, incubation or credits. The more you answer, the fewer lines stay open.

Every search ends with an HTML report. You do not need to ask for it.

## What you get

First the short answer and the next deadline. Then calls and programs, and credits for the tools you pay for. Each
line has, when the source gives it, a deadline, value, official link, a quote and one of these:

| Status | Meaning |
|---|---|
| Serve | every requirement was checked on the official source |
| Não serve | one requirement fails, and it says which |
| Falta um dado | one question settles it, and it says which |
| Não confirmado | the official page was not read, does not say, or contradicts itself |

The report uses a fixed template: `scripts/build.py` fills it with a data file written by your agent. You get both
files, `radar-data.json` and `radar-de-fomento.html`.

It ends by listing the official pages it used and the sources it did not visit, and asks whether to search any of them
or one you know.

## Before you install

- It reads files of your project, searches the web and reads official sites. It is told not to send your code, project
  name or personal data.
- The only code is `scripts/build.py` (Python 3). It makes no network calls.
- **It is not complete.** In tests, some official sites did not open and some local incubators were never checked. A
  call can be missed. Always open the official link.
- Some official notices are PDFs your agent may not be able to read.
- The report template was built in several full runs and came out with the same design. Which sources get opened
  varies from one run to the next.

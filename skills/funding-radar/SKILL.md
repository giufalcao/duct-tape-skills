---
name: funding-radar
description: Finds Brazilian funding calls and startup credits that fit a project. Use when someone asks about editais, grants, subvenção, fomento, incubation programs or startup credits in Brazil.
---

# Funding radar

By Giulia Falcão. The person wants to know whether there is support their project can get, and what to do now. Answer
in Brazilian Portuguese, short and direct.

Work through the steps in order.

## 1. Ask

If you can read the code, first read the README, the agent notes (CLAUDE.md, AGENTS.md) and the dependency files. Take
product, area, stack and who bills each tool from them.

Then ask everything that is still missing, **in one message and before searching** (use the question tool if there is
one, with answer choices). State the area you found so the person can correct it.

- Product, area and the problem it solves
- State and city
- Stage: idea, validation, running with users, earning revenue
- Founders: how many, how many can commit full time or to a program, training in the area
- Team size
- CNPJ: has one, since when, approximate revenue
- For profit or not
- Investment: none, angel, venture capital fund (which)
- Ties to a university, research institute (ICT) or incubator, and which one
- Looking for: money, training, incubation, service credits

If the person skips a question or tells you to go ahead, go on, and mark Falta um dado on what depends on it.

## 2. Make one checklist

Write down every source you have to open, before opening any:

1. **National and state:** Finep, CNPq, the state research foundation, Centelha, Sebrae, InovAtiva.
2. **Local:** every incubator, tech park, innovation hub and university incubator of the person's city and state. Search
   to find them.
3. **Area:** the funders of the project's area (health, education etc.).
4. **Credits:** every tool the person pays for. Only a tool they pay counts.

A missing CNPJ or ICT tie never removes a source: a call may admit individuals, or a startup through an ICT
partnership. The person's answers matter in step 4, not here.

## 3. Open each item

**Find the official page by searching.** Never guess or build an address. Open only an address from a search result,
from a link on a page you opened, or from the person. Start on the page of whoever runs the call. News and listing sites
only tell you a call exists and what it is called: search that name to reach the official page.

On the official page, look for what is open today and read its rules.

- **Page does not open:** search for it again and try once more.
- **PDF comes as binary:** if the file was saved, extract it (`pdftotext -layout file.pdf -`).
- **Call in phases:** find the phase that admits new applicants. A later date only for projects already approved is not
  an open call.
- **Dates:** check the closing date, not the status label, and look for an errata or extension. The latest one wins.

Each item ends in one of three states:

| State | When |
|---|---|
| `consultada` | you opened the official page |
| `falhou` | you searched and tried, and no official page opened. Give the link if you have one |
| `nao_consultada` | you did not try. Say why |

Seeing a name in a search result leaves the item open. Keep going until every item has a state.

**Do the searches yourself.** Do not hand them to subagents: a subagent does not see these instructions.

## 4. Classify

Check each call: open today, who can apply, state, CNPJ, company age and revenue, stage, founders, theme, incubator or
ICT tie.

| Status | When |
|---|---|
| Serve | every requirement checked on the official page, with a quote |
| Não serve | a requirement on the official page fails. Name it |
| Falta um dado | the official page was read and one answer settles it. Name the question |
| Não confirmado | the official page was not read, does not say, or contradicts itself. Say where you saw it |

Never invent a deadline, value or requirement. If only an ICT can submit, say whether a partnership is a possible path.

A credit for a service that arrives through a middleman (Lovable, Vercel etc.) gets two entries: who bills today, and
what applies after migrating.

## 5. Answer

Plain words, no symbols or emoji, in this order:

1. One sentence: how many serve and how many depend on an answer.
2. **Primeiro prazo:** name, date, days left, what they pay, official link.
3. **Editais e programas** and **Grants para a stack**, one table each: name, type, deadline, value, status, reason,
   quote with the date read, official link. Say which part of the stack each credit covers.
4. **O que não serve** and **o que não consegui confirmar.**
5. **Como a busca foi feita:** what the person said and what you read in the code.
6. **Referências usadas:** every official page you opened, one per line, with its link.
7. **Não visitadas:** every source that failed or that you did not try, by name, with the reason and the link if you
   have one. Say plainly that the search is not complete.
8. End with one question: **quer que eu pesquise alguma das não visitadas, ou falta alguma fonte que você conhece?**

The list in 7 comes from the checklist of step 2. An item never leaves the list because you did not open it.

## 6. Report, always

Every search ends with the report, without the person asking. Build it before you write the answer of step 5, then
say where it is. Read `references/design.md`, write the data file and build the report from the template. Do not design your own page.
In Claude, create the result as an artifact. In other agents, save `radar-de-fomento.html` and say how to open it. The
numbers in your answer must match the data file.

## 7. Search what was left

When the person picks sources or names a new one, add new names to the checklist and open them as in step 3. Classify
what you find, update the data file and the report if there is one, and answer with what changed. End with the same
question while something is still unvisited.

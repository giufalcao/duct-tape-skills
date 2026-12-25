# mvp-to-product

For the moment an MVP starts turning into a product. It reads your app and says what is missing, with the evidence for
what is there. It answers in your language. The instructions it follows are in
[`SKILL.md`](../skills/mvp-to-product/SKILL.md).

## Install

```sh
claude plugin marketplace add giufalcao/duct-tape-skills
claude plugin install mvp-to-product@duct-tape
```

Other agents: see the [README](../README.md#install).

## Ask

> Is my app ready to launch?

It reads your code first, then asks which level you want, where your users are and what personal data you keep.

| Level | For | Checks |
|---|---|---|
| MVP | anything with a public link | [the MVP floor](../skills/mvp-to-product/references/mvp.md): secrets, access between users, payments, spend |
| Product | real users, charging or sensitive data | the MVP floor plus [the product list](../skills/mvp-to-product/references/product.md) |

## What you get

An HTML page you can read without being a developer (it needs Python 3 to be built):

- a short verdict, what the check did not see, and what is already in place;
- the first thing to fix;
- a fix plan in priority order: now (P0), next (P1), later (P2), with boxes that filter it;
- for each problem, what happens in plain words, how to fix it, how to know it is fixed, and a technical note to hand to
  a developer;
- what only you can check, with where to click.

A capable agent already finds many of these problems on its own. What the skill adds is the same list every time,
evidence and a plan in order.

## Before you install

- The only code is `scripts/build.py` (Python 3). It makes no network calls. The report lists weak points of your app, so
  share it with care.

- It reads your code and git history. It is told not to print secret values and not to change anything without your ok.
- If you give it your published address, it opens those pages. It runs your tests and dependency audit only if you say
  yes.
- For the data protection items it searches the web for the official rules.
- **It is not a security audit or legal advice.** It can miss things, and it never says an app is secure or compliant.
- It was compared with the same agent without it on a small made-up app, one run each: both found the main flaws.

The list started from [vibe-coders-checklist](https://github.com/pepperworks/vibe-coders-checklist) by pepperworks.

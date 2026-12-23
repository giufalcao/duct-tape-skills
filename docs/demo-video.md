# demo-video

Makes a short motion design video of your web product from real screens of it: MP4, 1920×1080, 45 seconds unless you ask for another length.
It answers in your language. The instructions it follows are in [`SKILL.md`](../skills/demo-video/SKILL.md).

## Install

```sh
claude plugin marketplace add giufalcao/duct-tape-skills
claude plugin install demo-video@duct-tape
```

Other agents: see the [README](../README.md#install).

## Ask

> Faz um vídeo demo do meu produto mostrando como funciona o fluxo principal.

It first asks which demo you want (experience, launch or institutional pitch), who will watch, how long and where it
plays. Then the address, your
brand files, a test account if there is a login, and music you have the right to use.

It shows you the script and waits for your yes before rendering. You can also send your own brief: audience, what they
should understand, and scene by scene text with timings.

## What you get

`demo.mp4`, a contact sheet with one frame every 3 seconds, the screenshots it used, a list of where each came from
and the script.

## Before you install

- It opens your product in a browser and takes screenshots. It can sign in with a test account, or wait for you to
  sign in. It is told not to change data without asking and not to use screens with real people's data. Those are
  instructions to the agent, not a technical lock, so use a test account.
- The only code is `scripts/render.cjs` (Node). It needs ffmpeg and Playwright with Chromium, which you install. The
  page it renders gets no network access, except Google Fonts when run with `--web-fonts`. It runs that page's JavaScript.
- Screenshots and the video stay on the machine where your agent runs. Your agent's provider sees what the agent
  reads.
- **What was tested:** the render script with and without `--web-fonts`, the length limit and the network block, and
  several 45 s videos of a real product behind a sign in, with real screens, quoted lines, a recorded panel and a
  synthesized track. **Not tested:** music chosen for a real video, and agents other than Claude Code.
- The result is interface and typography in motion. It does not film people or narrate.

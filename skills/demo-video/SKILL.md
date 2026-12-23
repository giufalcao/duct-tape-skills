---
name: demo-video
description: Makes a short motion design demo video (MP4, 16:9, 45 seconds by default) of a web product from real screens of it. Use when someone asks for a demo video, product video, launch video, pitch video, feature walkthrough, sales pitch to institutions or "vídeo demo" of their product or startup.
---

# Demo video

By Giulia Falcão. The result is an MP4 that shows a real product. Talk to the person in their language and write the
on screen text in the language they ask for.

Work through the steps in order. **Start from the story, not from the screens:** the audience, what they must
understand at the end and what each scene says decide what to capture. `references/brief.md` has the shape.

## 1. Ask

**First, four questions that shape everything else.** Ask them before the others, together, unless the request or a
brief already answers them:

1. **Which demo?** *experience* (what the user lives through, `references/walkthrough.md`), *launch* (the problem and
   the product, `references/launch.md`) or *institutional pitch* (why an organisation should adopt it,
   `references/pitch.md`)
2. **Who watches** and who decides to buy
3. **How long?** 45 s unless they say otherwise
4. **Where will it play?** A pitch deck, a site, a message. In a room or muted, the text must carry the story alone

Read what you already have (request, README, brand files in the project). Then ask for what is missing **in one
message** (a brief that already answers these is the answer; do not ask again):

- Product address and the page to start on
- What a viewer who never saw the product must understand after watching (the success criterion)
- What the viewer should do or believe after
- Stage of the product (validation or sales). It sets the opening problem and the closing invitation
- Contact for the last scene
- Brand: logo, colors, fonts, brandbook
- Login: whether it needs one, and whether there is a test account
- What must appear, and what must never appear
- Music: a file they have the right to use, a simple track you synthesize, or no sound

## 2. Explore and capture

Use the browser you have (browser tool or Playwright). If you cannot open the product, say why and ask for
screenshots or a screen recording. Do not go on without real screens.

- **Login:** let the person sign in themselves in a browser window when there is one. Otherwise use a test account
  passed in environment variables. Never write a password or session file into the project, and delete any session
  file when you finish.
- **Window:** when the person is there, open a browser window that follows its real size (no fixed viewport), let them
  frame it on their screen, and wait for their yes. Show that framing whole, never cropped by guessing pixels (for a
  detail, capture the panel's element). For content below the fold, scroll and capture again.
- **Screens ready to show:** no placeholder words on screen ("QA", "test", "demo", "fake") and no missing data or empty
  state where there should be content. Check every capture, list what you find and ask how to fix it.
- **Read what is in the captures:** typos in the content, and figures that are true but read badly to a buyer (a zero
  count, "0 of 4", a failed or pending row). List them and ask. Frame around them or pick another record; never edit
  the text.
- **Recorded interaction:** to show the product moving (a list scrolling, a chart filling), take 60 to 90 frames of one
  panel while a script drives it, and play them by `t` in the film. Only read-only actions, unless the person agreed.
- **Real lines:** a conversation or record that already exists can feed the film, so nothing new has to be run.
- **Do not change data.** Before an action that saves, sends, deletes, pays or spends credits (running an AI session
  counts), say what it will do and wait for a yes.
- **Personal data:** use test or fictional records. If a screen shows a real person's name, face, contact or health
  data, do not use it.
- Capture into `shots/` in high resolution. Without the person at the window, use 1920×1080 with device scale factor 2.
- Write `shots/list.md`: one line per file with what it shows and how you got there.

## 3. Script, then stop

Read `references/brief.md`, then the reference for the kind of demo. Its times are for 45 s: scale them to the length asked
for, and drop a scene before squeezing one. Write `script.md` with, for each scene: seconds, on screen
text, the file from `shots/` it uses, and the motion.

Every claim in the text must be something you saw in the product or the person told you. No invented feature, screen,
score, number, testimonial or partner. A scene with nothing real to show is cut or rewritten.

End on what the viewer should do next, with the contact.

Show the script and wait for a yes, for every new version whose text or scenes change. Rendering is slow and this is
the cheap moment to change it. When the person wrote the script, follow it and show only what you added or could not
do as written.

## 4. Build

Work in a folder of its own, outside the product's code. Copy `assets/film.html` there and edit it. It is a starting
point: change layout and add scenes as the story needs.

The page sets `window.DURATION` in seconds and `window.seek(t)`, which draws the frame at time `t`. Everything that
moves depends only on `t`: no timers, no `Math.random()`. It loads local files only, fonts included: the renderer
blocks the network. Put the font files in the working folder (ask before downloading them), or link Google Fonts and
render with `--web-fonts`, which lets only the two font hosts through.

**Explain, do not slide through screens.** A film made only of screenshots under titles reads like a slide deck. Mix the
real screens with graphics that carry the idea: real lines as speech bubbles, a diagram for the problem, numbered steps
joined by a line, a chart that draws itself, a ring on the button being used.

Motion rules:

- One main transition for the whole video
- At most 8 words per text block (a quoted line may be longer and stays long enough to read), on screen for at least 1.5 s and at least 0.35 s per word
- Ease out to enter, ease in to leave, 0.3 to 0.8 s
- One thing to look at per moment
- Push into the real screen to show a detail. A zoom never cuts through text: capture or crop that panel on its own
  instead. Never redraw the interface or type text into it. A speech bubble or label is a graphic beside the screen,
  and a quote in it is copied word for word
- A demo or mockup on a landing page is not the product in use. Label it as an example on screen.
  The real product running with test data gets no label
- Brand colors and fonts only. Without brand files, take them from the product and say so

## 5. Render

```sh
node <skill folder>/scripts/render.cjs film.html demo.mp4            # --audio track.mp3, --web-fonts
```

The renderer stops at 45 s. For a longer video the person asked for, add `--max <seconds>`.

With no music file and a yes to a synthesized track, write a short script that generates a WAV (a soft chord pad, a light
pulse, a small sound on each entrance), so there is no rights question. Say that it is simple and that you did not hear
it.

It needs Node, ffmpeg and Playwright with Chromium. If one is missing, say which and ask before installing.

It writes `demo.mp4` and `demo.sheet.png`, one frame every 3 seconds.

## 6. Check

Open the sheet, then single frames of the busiest scenes. Look for cut or overlapping text, blurry screens, a wrong
screen for the text, empty frames and personal data. Fix and render again. Do not hand over a video whose frames you
did not look at.

Then give: the MP4, the length and size printed by the script, what is shown in each scene, and what you could not
check (you cannot hear the audio).

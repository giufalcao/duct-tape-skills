# Dashboard design

Light version of the Giulia Falcão identity: cotton and wine, white cards, color only for action and state. Screen text is in Brazilian Portuguese.

## CSS

Paste it in `<style>`. Colors come only from the variables, plus white text on the active button.

```css
:root{--surface:#FDF8F4;--raised:#FFFFFF;--border:#E6DCD6;--text:#26252A;--muted:#555E65;--primary:#663040;
--ok:#DDF0E4;--on-ok:#14532D;--warn:#FBEFC9;--on-warn:#6B3D0A;--off:#ECECEF;--on-off:#45454F;
--sans:Inter,system-ui,sans-serif;--mono:"Intel One Mono",ui-monospace,Menlo,monospace}
*{box-sizing:border-box}body{margin:0;background:var(--surface);color:var(--text);font:400 15px/1.45 var(--sans);padding:24px}
main{max-width:880px;margin:auto}header svg{display:block;margin-bottom:24px}
h1{font-weight:600;font-size:28px;margin:0 0 4px}h2{font-weight:600;font-size:17px;margin:8px 0 4px}
h1+div{color:var(--muted)}
.r{font-weight:600;font-size:11px;text-transform:uppercase;letter-spacing:.07em;color:var(--muted)}
.top,article{background:var(--raised);border:1px solid var(--border);border-radius:12px;box-shadow:0 1px 2px rgb(0 0 0/.05);padding:16px}
.top{margin:16px 0;display:flex;flex-wrap:wrap;gap:8px 32px}.top .r{display:block}
.f{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}
button,select{height:36px;padding:0 14px;border:1px solid var(--border);border-radius:8px;background:var(--raised);color:var(--text);font:500 13px var(--sans);cursor:pointer}
button[aria-pressed=true]{background:var(--primary);border-color:var(--primary);color:#fff}
:focus-visible{outline:2px solid var(--primary);outline-offset:2px}
article{margin-bottom:12px;display:grid;grid-template-columns:1fr 210px;gap:16px}
.s{display:inline-block;padding:2px 10px;border-radius:999px;font-weight:600;font-size:12px}
.serve{background:var(--ok);color:var(--on-ok)}.confirmar{background:var(--warn);color:var(--on-warn)}.nao{background:var(--off);color:var(--on-off)}.fonte{background:var(--off);color:var(--on-off)}
blockquote{margin:8px 0 0;padding-left:12px;border-left:2px solid var(--border);color:var(--muted);font-size:13px}
article>div:last-child{border-left:1px solid var(--border);padding-left:16px}
.m{font:500 13px var(--mono);margin-top:8px}.top .m{margin:0;font-size:14px}a{color:var(--primary);display:inline-block;padding:8px 0 0;font-weight:500}
footer{margin-top:24px}
.box{background:var(--raised);border:1px solid var(--border);border-radius:12px;padding:16px;margin-bottom:16px}.box>h2{margin:0;font-size:20px}.box>p{margin:4px 0 16px;color:var(--muted)}.box article{box-shadow:none;background:var(--surface)}.box article:last-child{margin-bottom:0}
@media(max-width:640px){article{grid-template-columns:1fr}article>div:last-child{border:0;padding:0}button,select{height:40px}}
```

## Structure

`header` (logo), `h1`, a `section.box` named Informações usadas na busca, `div.top`, two labelled `select` side by side in one `div.f` (Situação: Todas; Tipo: Todos), two `section.box` (Editais e programas, Grants para a sua stack) with one `article` per item, a `section.box` for Fontes, `footer.r`.

- `div.top`: three blocks, each a `span.r` label and a value: Consulta, Próximo prazo, Fontes.
- `article`: first `div` with `span.s.serve|confirmar|fonte|nao`, `h2`, reason, `blockquote` with the evidence, link.
- Second `div`: type in `.r`, deadline and value in `.m`.

- Fontes: one block per state (Consultadas, Falharam, Só por busca, Não consultadas), each with its count in a `span.s` and one source per line: name as a link, then a short note. Leave out empty states. Never write them as a paragraph.

- Informações usadas na busca: three blocks, Você informou, Lido no código, Não informado, one item per line. In Não informado, say which result each answer would change. Never present something read or guessed as something the person said.

## Length

The first screen answers what is open and by when. Everything else opens on click, with native `details` and `summary`, closed by default: each block in Informações usadas na busca and in Fontes (the summary is the state pill with its count), and in each `article` the reason and the evidence quote. Status, name, deadline, value and official link stay visible.

## Filters

The field name stays above the value, so the value is short. Draw the arrow yourself so it sits in the same place in every browser.

```css
.f label{display:flex;flex-direction:column;gap:4px;font-size:11px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:#555E65}.f select{appearance:none;-webkit-appearance:none;height:36px;min-width:180px;padding:0 36px 0 12px;font-weight:400;letter-spacing:0;text-transform:none;background:var(--raised) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none' stroke='%2326252A' stroke-width='1.5'%3E%3Cpath d='M1 1.5l5 5 5-5'/%3E%3C/svg%3E") no-repeat right 12px center}@media(max-width:640px){.f label{flex:1}.f select{height:40px;min-width:0;width:100%}}
```

## Color and state

- Wine only on links and focus.
- Color never signals alone: the pill always has the word Serve, Falta um dado, Fonte não lida or Não serve.
- No gradients and no large color blocks.

## Screen text

- Direct, concrete, everyday Portuguese. At most one emoji, preferably none.
- One line per block, up to 90 characters.
- A warning says the consequence. An error says what happened and what to do.
- A button names the action, never "Sim" or "Não".

## Signature

- Header: paste the content of `assets/logo.svg` straight into the HTML, with `height="48"`.
- Keep 16px clear around it, on a light background only.
- Do not redraw, distort, rotate, recolor or add shadow or outline.
- If you cannot read the file, write only the footer. Never draw a logo.
- Footer: `radar de fomento / skill de giulia falcão`, in label style.

## Do not use

Robots, circuits, brains or other AI clichés.

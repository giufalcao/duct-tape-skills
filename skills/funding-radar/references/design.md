# The report

The design is fixed in `assets/report.html`. Do not write HTML or CSS and do not change the template. Write the data.

## Build

1. Write `radar-data.json` with the schema below.
2. Run `python3 scripts/build.py radar-data.json radar-de-fomento.html` (paths of the script relative to this skill).
3. If you cannot run code, copy `assets/report.html` exactly, replace `__DATA__` with the JSON (write `</` as `<\/`)
   and `<!--HEADER-->` with the content of `assets/header.svg` without its `width` and `height`.

## Data

```json
{
  "date": "2026-01-31",
  "said": ["one short line per thing the person told you"],
  "code": ["product, area and stack read in the code"],
  "searched": ["what went into the searches"],
  "billing": ["who bills each tool today and what changes after migrating"],
  "items": [
    {
      "group": "editais",
      "status": "falta",
      "name": "Name of the call",
      "type": "Capacitação",
      "deadline": "2026-03-10",
      "deadline_text": "only when there is no date, e.g. Sem prazo",
      "value": "what they give, short",
      "pay": "what the person pays, only if anything",
      "covers": "credits only: the part of the stack",
      "reason": "one or two short sentences",
      "question": "only for falta: the question that settles it",
      "quote": "copied from the official source",
      "url": "https://official-page"
    }
  ],
  "sources": [{"name": "Name", "state": "consultada", "note": "", "url": "https://page"}]
}
```

- `group`: `editais` or `creditos`.
- `status`: `serve`, `falta`, `nao` or `nao_li`.
- `state`: `consultada`, `falhou` or `nao_consultada`. List every item of the checklist, opened or not, with its `url` when
  you have one. The report shows the unvisited ones open, asks the person about them, and lists the references.

The page works out the counts, the order, the days left, the first deadline and what starts open. Do not write them.

## Screen text

Direct, everyday Brazilian Portuguese. No emoji and no symbols. One or two short sentences per field.

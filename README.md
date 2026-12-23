<p align="center"><img src="assets/header.svg" width="100%" alt="Giulia Falcão"></p>

# duct-tape-skills

Small agent skills for Claude and Antigravity, each one fixing one concrete problem. They are plain text files,
short enough to read before you install them.

[Português](#em-português)

| Skill | What it does |
|---|---|
| [`funding-radar`](docs/funding-radar.md) | Finds Brazilian funding calls and startup credits that fit your project, with the official source for each one |

## Install

Download this repository (**Code > Download ZIP**) and pick a folder inside `skills/`.

**Claude Desktop:** zip that one folder and upload it in Customize > Skills, with code execution turned on.

**Antigravity:** copy the folder into `.agents/skills/` inside your project.

Neither path has been tested yet.

## Before you install

A skill is a set of instructions your agent will follow, so read it first. Each skill's page says what it reaches
and what is still untested.

## Em português

Skills pequenas para Claude e Antigravity, cada uma resolve um problema concreto. São arquivos de texto, curtos o
bastante para ler antes de instalar.

**Instalar:** baixe o repositório (**Code > Download ZIP**) e escolha uma pasta dentro de `skills/`. No Claude
Desktop, compacte essa pasta e suba em Customize > Skills, com a execução de código ligada. No Antigravity, copie a
pasta para `.agents/skills/` dentro do seu projeto. Nenhum dos dois caminhos foi testado ainda.

**`funding-radar`:** encontra editais brasileiros de fomento e créditos para startups que combinam com o seu
projeto. Pergunte "Que editais e grants servem para o meu projeto?". Para ver em painel, "Me mostra em um
dashboard". O agente não deve enviar seu código, nome do projeto ou dados pessoais nas buscas. Ele pode deixar um
edital passar, então abra sempre o link oficial.

## Add a skill

Follow [`AGENTS.md`](AGENTS.md).

## License

[MIT](LICENSE) for the text. The logo, the header image and the Giulia Falcão name are not covered.

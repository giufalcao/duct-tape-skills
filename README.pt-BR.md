<p align="center"><img src="assets/header.svg" width="100%" alt="Giulia Falcão"></p>

[English](README.md) · **Português**

# duct-tape-skills

Skills pequenas para agentes, cada uma resolve um problema concreto. São principalmente arquivos de texto, com um
script curto quando a skill precisa, então dá para ler tudo antes de instalar.

- [Skills](#skills)
- [Instalar](#instalar)
- [Antes de instalar](#antes-de-instalar)
- [Adicionar uma skill](#adicionar-uma-skill)
- [Licença](#licença)

## Skills

| Skill | O que faz |
|---|---|
| [`funding-radar`](docs/funding-radar.md) | Encontra editais brasileiros de fomento e créditos para startups que combinam com o seu projeto, com a fonte oficial de cada um |
| [`demo-video`](docs/demo-video.md) | Faz um vídeo demo curto do seu produto em motion design, a partir de telas reais dele |
| [`mvp-to-product`](docs/mvp-to-product.md) | Confere o que falta no seu app quando o MVP vira produto, com evidência para cada item |

## Instalar

**Claude Code** (terminal e aba Code do app):

```sh
claude plugin marketplace add giufalcao/duct-tape-skills
claude plugin install funding-radar@duct-tape
claude plugin install demo-video@duct-tape
claude plugin install mvp-to-product@duct-tape
```

Depois abra uma sessão nova. Para atualizar:

```sh
claude plugin marketplace update duct-tape
claude plugin update funding-radar@duct-tape
claude plugin update demo-video@duct-tape
claude plugin update mvp-to-product@duct-tape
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

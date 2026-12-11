# Lâmina Marcenaria

Site de uma marcenaria arquitetônica, com portfólio filtrável, processo em quatro etapas e reunião técnica.

**[Abrir a demo](https://encryptedx00x.github.io/ascension-demos/demos/lamina-lab/)** &nbsp;·&nbsp; feita pela [Ascension Tecnologias](https://ascn.codes)

![Tour pela demo](docs/tour.gif)

> Conceito demonstrativo. Marca, endereço, telefones e pessoas são fictícios.

## O que testar

- Filtre o portfólio por cozinhas, área social ou closets.
- Clique nas quatro etapas do processo: a foto e o texto mudam.
- Escolha escopo e cidade e gere o briefing técnico (simulação local, nada é enviado).

## Telas

| Desktop | Celular |
|---|---|
| <img src="docs/desktop.jpg" alt="Lâmina Marcenaria no desktop" width="560"> | <img src="docs/mobile.jpg" alt="Lâmina Marcenaria no celular" width="220"> |

## Como foi feito

- HTML, CSS e JavaScript puro, sem framework e sem dependência de CDN.
- Fotografias Unsplash em WebP e fontes OFL servidas do próprio repositório.

## Rodar localmente

```bash
python -m http.server 8000
```

Na pasta `demos/lamina-lab/`, depois abra http://localhost:8000.

## Licenças

Código sob licença MIT ([LICENSE](LICENSE)). Fotos e fontes: [ASSETS-AND-LICENSES.md](ASSETS-AND-LICENSES.md).

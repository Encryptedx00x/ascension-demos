# Fase Mecânica

Oficina que explica o diagnóstico antes de trocar a peça: uma planta técnica mostra onde cada medição acontece.

**[Abrir a demo](https://encryptedx00x.github.io/ascension-demos/demos/fase-mecanica/)** &nbsp;·&nbsp; feita pela [Ascension Tecnologias](https://ascn.codes)

![Tour pela demo](docs/tour.gif)

> Conceito demonstrativo. Marca, endereço, telefones e pessoas são fictícios.

## O que testar

- Troque entre Freio, Suspensão e Elétrica e veja a planta técnica mudar de peça.
- Leia a matriz de escopo: o que é medido, quando manter e quando trocar.
- Preencha a ficha de pré-diagnóstico e copie a pauta técnica.

## Telas

| Desktop | Celular |
|---|---|
| <img src="docs/desktop.jpg" alt="Fase Mecânica no desktop" width="560"> | <img src="docs/mobile.jpg" alt="Fase Mecânica no celular" width="220"> |

## Como foi feito

- HTML, CSS e JavaScript puro, sem framework e sem dependência de CDN.
- Diagrama SVG autoral animado, com botão para desligar o movimento.
- Ficha gerada no navegador, nada é enviado.

## Rodar localmente

```bash
python -m http.server 8000
```

Na pasta `demos/fase-mecanica/`, depois abra http://localhost:8000.

## Licença

Código sob licença MIT ([LICENSE](LICENSE)).

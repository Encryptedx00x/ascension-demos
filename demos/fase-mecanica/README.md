# Fase Mecânica

Site de uma oficina mecânica que mostra o diagnóstico antes de trocar a peça.

**[Abrir a demo](https://encryptedx00x.github.io/ascension-demos/demos/fase-mecanica/)** &nbsp;·&nbsp; feita pela [Ascension Tecnologias](https://ascn.codes)

![Tour pela demo](docs/tour.gif)

> Conceito demonstrativo. Marca, endereço, telefones e pessoas são fictícios.

## O que testar

- Veja os quatro serviços, cada um com foto, e escolha um para pré-selecionar o agendamento.
- No diagnóstico explicado, troque entre Freios, Suspensão e Elétrica e toque em cada ponto.
- Leia quando a peça pode ser mantida, preencha o pré-agendamento e copie a mensagem (simulação local).

## Telas

| Desktop | Celular |
|---|---|
| <img src="docs/desktop.jpg" alt="Fase Mecânica no desktop" width="560"> | <img src="docs/mobile.jpg" alt="Fase Mecânica no celular" width="220"> |

## Como foi feito

- HTML, CSS e JavaScript puro, sem framework e sem dependência de CDN.
- Fotografias Unsplash em WebP e diagrama SVG autoral.
- Nada é enviado.

## Rodar localmente

```bash
python -m http.server 8000
```

Na pasta `demos/fase-mecanica/`, depois abra http://localhost:8000.

## Licenças

Código sob licença MIT ([LICENSE](LICENSE)). Fotos e fontes: [ASSETS-AND-LICENSES.md](ASSETS-AND-LICENSES.md).

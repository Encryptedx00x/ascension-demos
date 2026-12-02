# Lâmina Marcenaria

Marcenaria apresentada num palco 3D: o cliente gira o módulo, abre o corte explodido e acompanha a obra em quatro etapas.

**[Abrir a demo](https://encryptedx00x.github.io/ascension-demos/demos/lamina-lab/)** &nbsp;·&nbsp; feita pela [Ascension Tecnologias](https://ascn.codes)

![Tour pela demo](docs/tour.gif)

> Conceito demonstrativo. Marca, endereço, telefones e pessoas são fictícios.

## O que testar

- Arraste o módulo e alterne entre sólido, raio-x e explodido.
- Role pelas quatro etapas: imagem e texto mudam a cada capítulo.
- Escolha ambiente e cidade e gere o resumo do projeto.

## Telas

| Desktop | Celular |
|---|---|
| <img src="docs/desktop.jpg" alt="Lâmina Marcenaria no desktop" width="560"> | <img src="docs/mobile.jpg" alt="Lâmina Marcenaria no celular" width="220"> |

## Como foi feito

- HTML, CSS e JavaScript puro, sem framework e sem dependência de CDN.
- Cena 3D desenhada em canvas 2D, sem biblioteca.
- Fotografia Unsplash e fontes OFL servidas do próprio repositório.

## Rodar localmente

```bash
python -m http.server 8000
```

Na pasta `demos/lamina-lab/`, depois abra http://localhost:8000.

## Licença

Código sob licença MIT ([LICENSE](LICENSE)).

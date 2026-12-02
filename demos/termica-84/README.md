# Térmica 84

Oficina de arrefecimento em que um mapa térmico em tempo real mostra o que o motor tenta avisar antes de ferver.

**[Abrir a demo](https://encryptedx00x.github.io/ascension-demos/demos/termica-84/)** &nbsp;·&nbsp; feita pela [Ascension Tecnologias](https://ascn.codes)

![Tour pela demo](docs/tour.gif)

> Conceito demonstrativo. Marca, endereço, telefones e pessoas são fictícios.

## O que testar

- Mova o cursor sobre o topo da página: o mapa térmico responde ao movimento.
- Alterne entre 42 °C, 90 °C e 112 °C e veja o diagnóstico de cada faixa.
- Descreva o sintoma na triagem rápida e copie o resumo com a prioridade.

## Telas

| Desktop | Celular |
|---|---|
| <img src="docs/desktop.jpg" alt="Térmica 84 no desktop" width="560"> | <img src="docs/mobile.jpg" alt="Térmica 84 no celular" width="220"> |

## Como foi feito

- HTML, CSS e JavaScript puro, sem framework.
- Shader GLSL em WebGL puro, sem biblioteca 3D.
- Fontes carregadas do Google Fonts.

## Rodar localmente

```bash
python -m http.server 8000
```

Na pasta `demos/termica-84/`, depois abra http://localhost:8000.

## Licença

Código sob licença MIT ([LICENSE](LICENSE)).

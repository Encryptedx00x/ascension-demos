# Clínica Noctis

Clínica de urologia em tom escuro, com uma escultura 3D renderizada no navegador que acompanha a leitura.

**[Abrir a demo](https://encryptedx00x.github.io/ascension-demos/demos/clinica-noctis-3d/)** &nbsp;·&nbsp; feita pela [Ascension Tecnologias](https://ascn.codes)

![Tour pela demo](docs/tour.gif)

> Conceito demonstrativo. Marca, endereço, telefones e pessoas são fictícios.

## O que testar

- Role a página e mova o mouse: a escultura 3D responde ao movimento.
- Escolha uma especialidade e veja o painel de diagnóstico mudar.
- Monte o pedido em três etapas e copie o texto para a recepção.

## Telas

| Desktop | Celular |
|---|---|
| <img src="docs/desktop.jpg" alt="Clínica Noctis no desktop" width="560"> | <img src="docs/mobile.jpg" alt="Clínica Noctis no celular" width="220"> |

## Como foi feito

- HTML, CSS e JavaScript puro, sem framework e sem dependência de CDN.
- three.js servido localmente, sem CDN.
- Modo de movimento reduzido desativa a animação 3D.

## Rodar localmente

```bash
python -m http.server 8000
```

Na pasta `demos/clinica-noctis-3d/`, depois abra http://localhost:8000.

## Licenças

Código sob licença MIT ([LICENSE](LICENSE)). Fontes e imagens: [ASSETS-AND-LICENSES.md](ASSETS-AND-LICENSES.md).

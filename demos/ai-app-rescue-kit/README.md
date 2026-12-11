# AI App Rescue Kit

Site de um serviço que prepara, em 7 dias, um app criado com Lovable, Bolt, v0 ou Cursor para cobrar em produção.

**[Abrir a demo](https://encryptedx00x.github.io/ascension-demos/demos/ai-app-rescue-kit/)** &nbsp;·&nbsp; feita pela [Ascension Tecnologias](https://ascn.codes)

![Tour pela demo](docs/tour.gif)

> Conceito demonstrativo. Marca, endereço, telefones e pessoas são fictícios.

## O que testar

- Alterne entre "Na chegada" e "Na alta" no raio-X de produção e compare os dois trechos de checkout.
- Percorra as quatro falhas, o cronograma de 7 dias, o escopo e o preço (R$ 997).
- Monte o pedido de diagnóstico e copie a mensagem gerada (simulação local, nada é enviado).

## Telas

| Desktop | Celular |
|---|---|
| <img src="docs/desktop.jpg" alt="AI App Rescue Kit no desktop" width="560"> | <img src="docs/mobile.jpg" alt="AI App Rescue Kit no celular" width="220"> |

## Como foi feito

- HTML, CSS e JavaScript puro, sem framework e sem dependência de CDN.
- IBM Plex Sans auto-hospedada, página única, sem fotografias.

## Rodar localmente

```bash
python -m http.server 8000
```

Na pasta `demos/ai-app-rescue-kit/`, depois abra http://localhost:8000.

## Licenças

Código sob licença MIT ([LICENSE](LICENSE)). Fontes e imagens: [ASSETS-AND-LICENSES.md](ASSETS-AND-LICENSES.md).

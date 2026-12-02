# AI App Rescue Kit

Página de oferta para estabilizar, em 7 dias, um app criado com Lovable, Bolt, v0 ou Cursor que travou na hora de cobrar.

**[Abrir a demo](https://encryptedx00x.github.io/ascension-demos/demos/ai-app-rescue-kit/)** &nbsp;·&nbsp; feita pela [Ascension Tecnologias](https://ascn.codes)

![Tour pela demo](docs/tour.gif)

> Conceito demonstrativo. Marca, endereço, telefones e pessoas são fictícios.

## O que testar

- Alterne entre "Na chegada" e "Na alta" no prontuário: a nota de saúde, o ECG e os cinco sinais vitais mudam.
- Compare o trecho de checkout inseguro com a versão que roda no servidor.
- Siga a linha do tempo dos 7 dias e veja o que entra e o que fica de fora do escopo.

## Telas

| Desktop | Celular |
|---|---|
| <img src="docs/desktop.jpg" alt="AI App Rescue Kit no desktop" width="560"> | <img src="docs/mobile.jpg" alt="AI App Rescue Kit no celular" width="220"> |

## Como foi feito

- HTML, CSS e JavaScript puro, sem framework e sem dependência de CDN.
- Prontuário interativo em JavaScript puro; a contagem da nota respeita prefers-reduced-motion.
- IBM Plex Sans auto-hospedada, página única.

## Rodar localmente

```bash
python -m http.server 8000
```

Na pasta `demos/ai-app-rescue-kit/`, depois abra http://localhost:8000.

## Licenças

Código sob licença MIT ([LICENSE](LICENSE)). Fontes e imagens: [ASSETS-AND-LICENSES.md](ASSETS-AND-LICENSES.md).

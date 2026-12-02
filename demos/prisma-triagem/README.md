# Dr. Caio Ventura

Página curta de urologia com triagem guiada em três passos e orientação de preparo antes da consulta.

**[Abrir a demo](https://encryptedx00x.github.io/ascension-demos/demos/prisma-triagem/)** &nbsp;·&nbsp; feita pela [Ascension Tecnologias](https://ascn.codes)

![Tour pela demo](docs/tour.gif)

> Conceito demonstrativo. Marca, endereço, telefones e pessoas são fictícios.

## O que testar

- Escolha o motivo principal: a orientação de preparo muda na hora.
- Informe exames recentes e a janela desejada.
- Copie o resumo pronto para a recepção.

## Telas

| Desktop | Celular |
|---|---|
| <img src="docs/desktop.jpg" alt="Dr. Caio Ventura no desktop" width="560"> | <img src="docs/mobile.jpg" alt="Dr. Caio Ventura no celular" width="220"> |

## Como foi feito

- HTML, CSS e JavaScript puro, sem framework e sem dependência de CDN.
- Página única, sem arquivos externos além da foto.
- Triagem calculada no navegador, nada é enviado.

## Rodar localmente

```bash
python -m http.server 8000
```

Na pasta `demos/prisma-triagem/`, depois abra http://localhost:8000.

## Licença

Código sob licença MIT ([LICENSE](LICENSE)).

# Deu Pedido

Social commerce para quem vende pelo vídeo: o comentário vira conversa no WhatsApp e a conversa termina em Pix.

**[Abrir a demo](https://encryptedx00x.github.io/ascension-demos/demos/deu-match-commerce/)** &nbsp;·&nbsp; feita pela [Ascension Tecnologias](https://ascn.codes)

![Tour pela demo](docs/tour.gif)

> Conceito demonstrativo. Marca, endereço, telefones e pessoas são fictícios.

## O que testar

- Use a calculadora para estimar quantas vendas se perdem entre o comentário e a resposta.
- Troque as abas do simulador e acompanhe a conversa passo a passo até o código Pix.
- Compare os planos e abra as perguntas frequentes.

## Telas

| Desktop | Celular |
|---|---|
| <img src="docs/desktop.jpg" alt="Deu Pedido no desktop" width="560"> | <img src="docs/mobile.jpg" alt="Deu Pedido no celular" width="220"> |

## Como foi feito

- HTML, CSS e JavaScript puro, sem framework e sem dependência de CDN.
- Simulador de conversa com estados e passos navegáveis por teclado.
- Cálculo em tempo real, sem envio de dados.

## Rodar localmente

```bash
python -m http.server 8000
```

Na pasta `demos/deu-match-commerce/`, depois abra http://localhost:8000.

## Licenças

Código sob licença MIT ([LICENSE](LICENSE)). Fontes e imagens: [ASSETS-AND-LICENSES.md](ASSETS-AND-LICENSES.md).

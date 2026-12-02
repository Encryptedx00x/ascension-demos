# Garagem 47

Oficina mecânica apresentada em capítulos, com fotografia escura e agendamento direto pelo serviço escolhido.

**[Abrir a demo](https://encryptedx00x.github.io/ascension-demos/demos/garagem-47/)** &nbsp;·&nbsp; feita pela [Ascension Tecnologias](https://ascn.codes)

![Tour pela demo](docs/tour.gif)

> Conceito demonstrativo. Marca, endereço, telefones e pessoas são fictícios.

## O que testar

- Role a página: o cabeçalho se adapta e cada capítulo entra em cena.
- Escolha um dos 8 serviços e veja o detalhe no painel ao lado.
- Clique em "Reservar box para este serviço": o formulário de agendamento já vem preenchido.

## Telas

| Desktop | Celular |
|---|---|
| <img src="docs/desktop.jpg" alt="Garagem 47 no desktop" width="560"> | <img src="docs/mobile.jpg" alt="Garagem 47 no celular" width="220"> |

## Como foi feito

- HTML, CSS e JavaScript puro, sem framework e sem dependência de CDN.
- Animações com IntersectionObserver e respeito a prefers-reduced-motion.
- Imagens e fontes servidas do próprio repositório.

## Rodar localmente

```bash
python -m http.server 8000
```

Na pasta `demos/garagem-47/`, depois abra http://localhost:8000.

## Licenças

Código sob licença MIT ([LICENSE](LICENSE)). Fontes e imagens: [ASSETS-AND-LICENSES.md](ASSETS-AND-LICENSES.md).

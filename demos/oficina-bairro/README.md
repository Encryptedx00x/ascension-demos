# Oficina Bairro Direta

Site de oficina mecânica de bairro: serviços com faixa de preço e prazo, orçamento por prioridade, endereço e agendamento.

**[Abrir a demo](https://encryptedx00x.github.io/ascension-demos/demos/oficina-bairro/)** &nbsp;·&nbsp; feita pela [Ascension Tecnologias](https://ascn.codes)

![Tour pela demo](docs/tour.gif)

> Conceito demonstrativo. Marca, endereço, telefones e pessoas são fictícios.

## O que testar

- Compare preço de mão de obra e tempo no box de cada serviço.
- Clique em "Agendar" em um cartão: o serviço já vem marcado.
- Copie a mensagem pronta para o WhatsApp.

## Telas

| Desktop | Celular |
|---|---|
| <img src="docs/desktop.jpg" alt="Oficina Bairro Direta no desktop" width="560"> | <img src="docs/mobile.jpg" alt="Oficina Bairro Direta no celular" width="220"> |

## Como foi feito

- HTML, CSS e JavaScript puro, sem framework e sem dependência de CDN.
- Fontes locais (SIL OFL) e imagens ilustrativas geradas por IA, exibidas no arquivo original.
- Carregamento mascarado, revelação ao rolar e respeito a `prefers-reduced-motion`.
- Nada digitado é enviado: a página só monta a mensagem para copiar.

## Rodar localmente

```bash
python -m http.server 8000
```

Na pasta `demos/oficina-bairro/`, depois abra http://localhost:8000.

## Licenças

Código sob licença MIT ([LICENSE](LICENSE)). Fontes e imagens: [ASSETS-AND-LICENSES.md](ASSETS-AND-LICENSES.md).

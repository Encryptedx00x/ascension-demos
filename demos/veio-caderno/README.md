# Veio Marcenaria

Site de marcenaria sob medida: ambientes em foto, acabamento, etapas do projeto e pedido de orçamento.

**[Abrir a demo](https://encryptedx00x.github.io/ascension-demos/demos/veio-caderno/)** &nbsp;·&nbsp; feita pela [Ascension Tecnologias](https://ascn.codes)

![Tour pela demo](docs/tour.gif)

> Conceito demonstrativo. Marca, endereço, telefones e pessoas são fictícios.

## O que testar

- Veja cozinha e sala em destaque e os demais ambientes.
- Clique em "Orçar": o ambiente já vem marcado.
- Copie a mensagem pronta para o WhatsApp.

## Telas

| Desktop | Celular |
|---|---|
| <img src="docs/desktop.jpg" alt="Veio Marcenaria no desktop" width="560"> | <img src="docs/mobile.jpg" alt="Veio Marcenaria no celular" width="220"> |

## Como foi feito

- HTML, CSS e JavaScript puro, sem framework e sem dependência de CDN.
- Fontes locais (SIL OFL) e imagens ilustrativas geradas por IA, exibidas no arquivo original.
- Carregamento mascarado, revelação ao rolar e respeito a `prefers-reduced-motion`.
- Nada digitado é enviado: a página só monta a mensagem para copiar.

## Rodar localmente

```bash
python -m http.server 8000
```

Na pasta `demos/veio-caderno/`, depois abra http://localhost:8000.

## Licença

Código sob licença MIT ([LICENSE](LICENSE)).

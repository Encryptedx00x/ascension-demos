# Térmica 84

Site de oficina especializada em radiador e arrefecimento: serviços, sinais de alerta, frotas e agendamento do diagnóstico.

**[Abrir a demo](https://encryptedx00x.github.io/ascension-demos/demos/termica-84/)** &nbsp;·&nbsp; feita pela [Ascension Tecnologias](https://ascn.codes)

![Tour pela demo](docs/tour.gif)

> Conceito demonstrativo. Marca, endereço, telefones e pessoas são fictícios.

## O que testar

- Alterne entre 42 °C, 90 °C e 112 °C para entender o ponteiro.
- Clique em um serviço: o assunto já vem marcado.
- Copie a mensagem pronta para o WhatsApp.

## Telas

| Desktop | Celular |
|---|---|
| <img src="docs/desktop.jpg" alt="Térmica 84 no desktop" width="560"> | <img src="docs/mobile.jpg" alt="Térmica 84 no celular" width="220"> |

## Como foi feito

- HTML, CSS e JavaScript puro, sem framework e sem dependência de CDN.
- Fontes locais (SIL OFL) e imagens ilustrativas geradas por IA, exibidas no arquivo original.
- Carregamento mascarado, revelação ao rolar e respeito a `prefers-reduced-motion`.
- Nada digitado é enviado: a página só monta a mensagem para copiar.

## Rodar localmente

```bash
python -m http.server 8000
```

Na pasta `demos/termica-84/`, depois abra http://localhost:8000.

## Licença

Código sob licença MIT ([LICENSE](LICENSE)).

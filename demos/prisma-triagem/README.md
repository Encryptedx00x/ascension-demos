# Dr. Caio Ventura

Site de clínica de urologia: especialidades, ambiente e equipe, primeira consulta, preparo e agendamento.

**[Abrir a demo](https://encryptedx00x.github.io/ascension-demos/demos/prisma-triagem/)** &nbsp;·&nbsp; feita pela [Ascension Tecnologias](https://ascn.codes)

![Tour pela demo](docs/tour.gif)

> Conceito demonstrativo. Marca, endereço, telefones e pessoas são fictícios.

## O que testar

- Escolha uma especialidade: o assunto já vem marcado no agendamento.
- Abra as orientações de preparo por tipo de consulta.
- Copie a mensagem pronta para a recepção.

## Telas

| Desktop | Celular |
|---|---|
| <img src="docs/desktop.jpg" alt="Dr. Caio Ventura no desktop" width="560"> | <img src="docs/mobile.jpg" alt="Dr. Caio Ventura no celular" width="220"> |

## Como foi feito

- HTML, CSS e JavaScript puro, sem framework e sem dependência de CDN.
- Fontes locais (SIL OFL) e imagens ilustrativas geradas por IA, exibidas no arquivo original.
- Carregamento mascarado, revelação ao rolar e respeito a `prefers-reduced-motion`.
- Nada digitado é enviado: a página só monta a mensagem para copiar.

## Rodar localmente

```bash
python -m http.server 8000
```

Na pasta `demos/prisma-triagem/`, depois abra http://localhost:8000.

## Licença

Código sob licença MIT ([LICENSE](LICENSE)).

# Dr. Marcelo Vidal

Consultório de urologia em tom claro e sereno, com um assistente que prepara o pedido de horário em menos de um minuto.

**[Abrir a demo](https://encryptedx00x.github.io/ascension-demos/demos/sereno-urologia/)** &nbsp;·&nbsp; feita pela [Ascension Tecnologias](https://ascn.codes)

![Tour pela demo](docs/tour.gif)

> Conceito demonstrativo. Marca, endereço, telefones e pessoas são fictícios.

## O que testar

- Escolha uma das cinco frentes de cuidado e leia o que acontece na consulta.
- Monte o pedido: motivo, tipo de atendimento e período.
- Copie a mensagem pronta para a recepção.

## Telas

| Desktop | Celular |
|---|---|
| <img src="docs/desktop.jpg" alt="Dr. Marcelo Vidal no desktop" width="560"> | <img src="docs/mobile.jpg" alt="Dr. Marcelo Vidal no celular" width="220"> |

## Como foi feito

- HTML, CSS e JavaScript puro, sem framework e sem dependência de CDN.
- Animação de entrada que respeita prefers-reduced-motion.
- Mensagem montada no navegador, nada é enviado.

## Rodar localmente

```bash
python -m http.server 8000
```

Na pasta `demos/sereno-urologia/`, depois abra http://localhost:8000.

## Licença

Código sob licença MIT ([LICENSE](LICENSE)).

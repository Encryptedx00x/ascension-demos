# Oficina Bairro Direta

Oficina de bairro pensada para o celular: o cliente descobre prazo e faixa de preço antes de sair de casa.

**[Abrir a demo](https://encryptedx00x.github.io/ascension-demos/demos/oficina-bairro/)** &nbsp;·&nbsp; feita pela [Ascension Tecnologias](https://ascn.codes)

![Tour pela demo](docs/tour.gif)

> Conceito demonstrativo. Marca, endereço, telefones e pessoas são fictícios.

## O que testar

- Escolha um serviço: a ordem de serviço em papel carbono mostra prazo, garantia e faixa de mão de obra.
- Use o botão "Simular" na tabela dos cinco serviços.
- Copie o resumo pronto para mandar no WhatsApp ou no balcão.

## Telas

| Desktop | Celular |
|---|---|
| <img src="docs/desktop.jpg" alt="Oficina Bairro Direta no desktop" width="560"> | <img src="docs/mobile.jpg" alt="Oficina Bairro Direta no celular" width="220"> |

## Como foi feito

- HTML, CSS e JavaScript puro, sem framework e sem dependência de CDN.
- Funciona sem JavaScript: a tabela de prazos continua acessível.
- Botões e campos com área de toque de 44 px.

## Rodar localmente

```bash
python -m http.server 8000
```

Na pasta `demos/oficina-bairro/`, depois abra http://localhost:8000.

## Licenças

Código sob licença MIT ([LICENSE](LICENSE)). Fontes e imagens: [ASSETS-AND-LICENSES.md](ASSETS-AND-LICENSES.md).

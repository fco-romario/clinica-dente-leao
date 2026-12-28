# Clínica Dente-de-Leão

Site de demonstração para clínicas odontológicas, com agendamento pelo WhatsApp e mapa.

**Ver o site:** <https://clinica-dente-leao.marinn.workers.dev>

> **Clínica fictícia.** O nome, os contatos, o CRO e os horários são inventados. O endereço é um ponto público de São Paulo, usado apenas para ilustrar o mapa.

![Página inicial no computador](imagens/computador.png)

<img src="imagens/celular.png" alt="Página inicial no celular" width="300">

## Motivação

O projeto foi criado como portfólio, para mostrar a dentistas como pode ser o site de uma clínica: simples, rápido e com um caminho curto até o agendamento pelo WhatsApp.

## Funcionalidades

- Botões que abrem o WhatsApp com a mensagem já escrita
- Formulário que monta o pedido de agendamento com nome, motivo e período, sem guardar dados no site
- Mapa do Google e link para traçar a rota
- Lista de tratamentos, etapas da primeira consulta e horários de atendimento
- Dúvidas comuns em perguntas que abrem e fecham
- Layout adaptado para computador e celular
- Ilustração animada, que respeita a preferência do sistema por menos movimento

## Tecnologias

- **HTML5:** estrutura e conteúdo
- **CSS3:** visual, layout responsivo e animação
- **JavaScript:** links do WhatsApp, formulário e desenho da ilustração em SVG

Não usa frameworks nem exige instalação. As fontes Gabarito e Figtree vêm do Google Fonts, e o mapa, do Google Maps.

## Como abrir

Baixe o repositório e abra o arquivo `index.html` no navegador. É preciso ter internet para carregar o mapa e as fontes.

```bash
git clone https://github.com/fco-romario/clinica-dente-leao.git
```

## Como adaptar para outra clínica

| O que mudar | Onde |
|---|---|
| Número do WhatsApp | `WHATSAPP`, no início de `script.js` |
| Textos, telefone, horários e CRO | `index.html` |
| Endereço, mapa e rota | seção `onde-fica` de `index.html` |
| Cores | variáveis no início de `style.css` |

Na demonstração, o número do WhatsApp está vazio, então o aplicativo pede para escolher um contato.

Em um site real, remova também a faixa de aviso do topo e a linha `noindex` de `index.html`, que pede aos buscadores para não listar a página.

## Estrutura

```text
├── index.html   Conteúdo da página
├── style.css    Cores, fontes e layout
├── script.js    WhatsApp, formulário e ilustração
├── imagens/     Capturas usadas neste README
└── README.md
```

## Publicação

O site está publicado na [Cloudflare Workers](https://workers.cloudflare.com/), conectada a este repositório. Cada push na branch `main` atualiza o site.

**Endereço:** <https://clinica-dente-leao.marinn.workers.dev>

## Autor

Desenvolvido por [fco-romario](https://github.com/fco-romario).

## Direitos

Todos os direitos reservados. O código e o conteúdo não podem ser copiados, modificados ou distribuídos sem autorização do autor.

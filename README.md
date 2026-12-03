<p align="center">
  <img src="img/Logo.png" height="150" alt="Logo da Galeria de Fotos" />
</p>

<h1 align="center">📷 Galeria de Fotos</h1>

<p align="center">
  Uma galeria de fotos de viagens em estilo <strong>mosaico</strong> (parecido com o Pinterest),<br>
  feita com <strong>HTML, CSS e JavaScript puro</strong> — sem instalar nada.
</p>

<p align="center">
  <img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white">
  <img alt="CSS3" src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white">
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black">
  <img alt="Licença MIT" src="https://img.shields.io/badge/licen%C3%A7a-MIT-green?style=for-the-badge">
</p>

<p align="center">
  <img src="docs/screenshots/home.jpg" alt="Página inicial da galeria com o mosaico de fotos" width="100%">
</p>

---

## 📑 Sumário

- [Sobre](#-sobre)
- [Funcionalidades](#-funcionalidades)
- [Capturas de tela](#-capturas-de-tela)
- [Como executar](#-como-executar)
- [Como adicionar suas fotos](#-como-adicionar-suas-fotos)
- [Estrutura do projeto](#-estrutura-do-projeto)
- [Tecnologias](#-tecnologias)
- [Histórico](#-histórico)
- [Licença](#-licença)

## 💡 Sobre

O projeto nasceu no curso **Web Moderno Completo com JavaScript** (Cod3r), em 2021, como uma galeria de fotos das minhas viagens.

A versão original usava Webpack 4, `node-sass`, Bootstrap 4 e jQuery. Com o passar do tempo essas ferramentas ficaram desatualizadas e o projeto **parou de abrir** (o `node-sass` não compila mais nas versões atuais do Node.js). Por isso ele foi **reescrito do zero sem nenhuma dependência**: basta abrir o `index.html`.

## ✨ Funcionalidades

- 🧱 **Mosaico estilo Pinterest** com cards de alturas diferentes
- 🏙️ **Filtro por cidade** — os botões são criados automaticamente a partir das fotos
- 🔎 **Busca** por título ou cidade (ignora acentos: `pao de acucar` encontra *Pão de Açúcar*)
- ❤️ **Salvar favoritas** — ficam guardadas no navegador e podem ser filtradas pelo coração no topo
- 🖼️ **Visualizador em tela cheia**, com navegação pelas setas do teclado e `Esc` para fechar
- 📱 **Responsivo**: 4 colunas no computador, 2 no celular
- ♿ Acessível pelo teclado (`Tab` + `Enter` abre a foto) e respeita a opção de “reduzir animações” do sistema

## 🖼️ Capturas de tela

| Filtro por cidade | Visualizador |
| :---: | :---: |
| <img src="docs/screenshots/filtro.jpg" alt="Galeria filtrada por New York" width="420"> | <img src="docs/screenshots/visualizador.jpg" alt="Foto aberta em tela cheia" width="420"> |

<p align="center">
  <strong>No celular</strong><br>
  <img src="docs/screenshots/celular.jpg" alt="Galeria no celular" width="280">
</p>

## 🚀 Como executar

**Pré-requisito:** só um navegador. Não precisa de Node.js nem de `npm install`.

```bash
# 1. Clone o repositório
git clone https://github.com/Taunt-byte/PROJETO-Galeria-de-fotos.git

# 2. Entre na pasta
cd PROJETO-Galeria-de-fotos
```

3. Dê dois cliques no arquivo **`index.html`** — pronto!

> **Opcional:** para testar como se fosse um site de verdade, rode um servidor local na pasta:
> ```bash
> npx serve .          # ou
> python -m http.server 8000
> ```
> e acesse `http://localhost:8000`.

### Publicar no GitHub Pages

Como o `index.html` está na raiz, dá para publicar de graça: no repositório, vá em
**Settings → Pages**, escolha a branch `main` e a pasta `/ (root)`. O site fica em
`https://taunt-byte.github.io/PROJETO-Galeria-de-fotos/`.

## 🗂️ Como adicionar suas fotos

1. Coloque a imagem na pasta `imgs/`.
2. Abra `js/photos.js` e adicione uma linha na lista:

```js
{ src: 'imgs/minha-foto.jpg', title: 'Pôr do sol', city: 'Salvador', shape: 'tall' },
```

| Campo   | O que é |
| ------- | ------- |
| `src`   | Caminho da imagem |
| `title` | Legenda que aparece embaixo da foto |
| `city`  | Cidade — se for nova, o botão de filtro aparece sozinho |
| `shape` | Formato no mosaico: `tall` (alta), `wide` (baixa) ou `square` (quadrada) |

## 📁 Estrutura do projeto

```
PROJETO-Galeria-de-fotos/
├── index.html            # página principal
├── css/
│   └── style.css         # todo o visual (mosaico, filtros, visualizador)
├── js/
│   ├── photos.js         # lista de fotos  ← edite aqui
│   └── app.js            # filtros, busca, favoritos e visualizador
├── imgs/                 # fotos da galeria
├── img/
│   └── Logo.png          # logo do README
└── docs/screenshots/     # imagens usadas neste README
```

## 🛠️ Tecnologias

| Tecnologia | Uso |
| --- | --- |
| **HTML5** | Estrutura da página e acessibilidade (`aria-*`, `role="dialog"`) |
| **CSS3** | Mosaico com `columns`, `aspect-ratio`, variáveis CSS, animações e media queries |
| **JavaScript (ES6+)** | Renderização das fotos, filtros, busca, `localStorage` e eventos de teclado |

## 🕰️ Histórico

| Versão | O que mudou |
| --- | --- |
| **2.0** (2026) | Reescrito sem dependências; novo visual em mosaico, busca, favoritos, visualizador e versão mobile |
| **1.0** (2021) | Versão do curso: Webpack 4 + SCSS + Bootstrap 4 + jQuery |

## 📄 Licença

Distribuído sob a licença **MIT**. Veja o arquivo [LICENSE](LICENSE).

<p align="center">Feito com ❤️ por <a href="https://github.com/Taunt-byte">Taunt-byte</a></p>

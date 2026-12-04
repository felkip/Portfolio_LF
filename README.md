# Portfólio — Luís Felipe

Portfólio pessoal de uma página, feito com HTML, CSS e JavaScript puros. O site apresenta meu perfil, tecnologias e projetos por meio de uma grade interativa, com layout responsivo para celular e desktop.

## Recursos

- Interface em português e inglês, com preferência salva no navegador.
- Tela de entrada com transição; pode ser ignorada com o modo simples ou com a preferência de movimento reduzido do sistema.
- Seções de apresentação, status, projetos e contato.
- Grade de projetos que pode ser usada com mouse, toque ou teclado.
- Mini-mapa de seções compacto, que abre sob demanda e acompanha a seção ativa.
- Projeto extra desbloqueado após ativar os quatro projetos ou inserir o código Konami.
- Conquistas com notificações e progresso salvo no navegador.
- Prévia e links para demonstração e repositório, quando disponíveis.
- Rank de estilo que muda conforme a rolagem da página.
- Modo simples que reduz efeitos visuais e salva a escolha no navegador.
- Efeitos sonoros sintetizados opcionais, desligados por padrão e desativados no modo simples ou com movimento reduzido.

## Tecnologias

- HTML5
- CSS3
- JavaScript

Não é necessário instalar dependências nem executar um processo de build. Bebas Neue é carregada do Google Fonts; o texto usa Tahoma, com fallback para Verdana e Arial.

## Estrutura

```text
Portfólio_LF/
├── assets/
│   ├── foto.png
│   ├── preview-album-dragonball.png
│   ├── preview-cs-start.png
│   ├── preview-eat-easy.png
│   └── preview-netlook.png
├── css/
│   └── style.css
├── js/
│   └── main.js
├── design-system.md
├── index.html
└── README.md
```

## Como executar localmente

### Opção 1: VS Code com Live Server

1. Abra esta pasta no VS Code.
2. Instale a extensão **Live Server**, caso ainda não esteja instalada.
3. Abra `index.html`.
4. Clique em **Go Live** na barra inferior do VS Code.

O navegador abrirá o site em um endereço local, normalmente parecido com `http://127.0.0.1:5500`.

### Opção 2: servidor HTTP do Python

Com Python instalado, abra um terminal nesta pasta e execute:

```powershell
py -m http.server 5500
```

Se o comando `py` não estiver disponível, tente:

```powershell
python -m http.server 5500
```

Depois, abra [http://localhost:5500](http://localhost:5500) no navegador. Para encerrar o servidor, volte ao terminal e pressione `Ctrl+C`.

> É recomendável usar um servidor local em vez de abrir `index.html` diretamente. Assim, os caminhos dos arquivos e a preferência de idioma/modo funcionam de forma mais parecida com a publicação real.

## Onde atualizar o conteúdo

- **Projetos, descrições, demonstrações, repositórios e prévias:** array `projects` em `js/main.js`.
- **Traduções da interface:** objeto `translations` em `js/main.js`; textos HTML usam atributos `data-i18n*` em `index.html`.
- **Conteúdo e estrutura das seções:** `index.html`.
- **Cores, fontes, espaçamento e responsividade:** variáveis e regras em `css/style.css`.
- **Foto de perfil:** substitua `assets/foto.png` ou ajuste o caminho no HTML.
- **Orientações visuais:** consulte [`design-system.md`](./design-system.md).

## Publicação

Quando estiver pronto para publicar, o site pode ser hospedado no GitHub Pages. Para o repositório pessoal `felkip.github.io`, mantenha `index.html` na raiz e configure o Pages para publicar a partir da branch e pasta corretas. Antes de publicar, teste os caminhos das imagens e as URLs de demonstração usando um servidor local.



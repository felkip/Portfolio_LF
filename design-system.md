# Design system — Portfólio Luís Felipe

Guia para ajustar a identidade visual sem perder legibilidade, acessibilidade ou a distinção entre inspiração conceitual e material oficial.

## Direção visual e referências

As referências abaixo descrevem ideias gerais; a composição, os elementos gráficos e o código deste site são próprios:

| Referência | Ideia aproveitada | Limite de implementação |
| --- | --- | --- |
| Menus de *Persona 3* e *Persona 4* | Azul noturno e diagonais; na grade, um mostrador lunar abstrato ao fundo e uma moldura de monitor com scanlines no extra bloqueado | Não reproduzir telas, layouts exatos, ícones, personagens, logos ou fontes dos jogos |
| Sphere Grid de *Final Fantasy X* | Projetos conectados como nós em um mapa | Geometria SVG e disposição dos nós desenhadas para este portfólio; não copiar diagramas ou artes |
| Codec de *Metal Gear* | Janela de comunicação verde, scanlines e forma de onda decorativa | Painel e sinal próprios; não usar capturas, retratos, sons, frases ou logos oficiais |
| Rank de estilo de *Devil May Cry 3* | Nota fixa D–SSS acompanhada de um medidor segmentado | Indicador, posicionamento e regra de progressão implementados para este site; sem reproduzir arte ou animações do jogo |

Os títulos e nomes das séries são citados somente para identificar as inspirações. O portfólio é independente e não afiliado, patrocinado ou endossado pelos titulares. A atribuição e a ausência de assets oficiais não garantem, por si só, a inexistência de qualquer questão jurídica; para uso comercial ou dúvidas específicas, procure orientação jurídica. Esta observação pertence à documentação do projeto; no site, o rodapé mantém apenas a lista breve de referências.

## Princípios

- **Moldura expressiva, conteúdo claro:** diagonais, recortes angulares, cor e movimento ficam na composição; textos e descrições continuam legíveis.
- **Uma ação dominante por área:** amarelo identifica ações, foco e seleção; controles utilitários têm menos peso visual que o conteúdo principal.
- **Contraste funcional:** azul organiza, amarelo convida à ação, vermelho é reservado ao rank, à faixa da tela de título e ao nó central, e verde pertence ao painel de comunicação. Texto normal deve manter contraste mínimo AA; no rank, o vermelho fica no destaque grande e a legenda pequena usa texto claro.
- **Agrupamento e figura-fundo:** use proximidade e superfícies para mostrar relações; controles fixos não devem cobrir conteúdo nem competir com a seção ativa.
- **Mobile first:** manter conteúdo e controles utilizáveis em telas estreitas, com áreas seguras e foco visível.
- **Movimento opcional:** respeitar `prefers-reduced-motion` e o controle “Modo simples”. O modo simples pula a tela de título, remove a faixa diagonal, órbitas, mostrador lunar e scanlines, interrompe pulsos e reduz gradientes e sombras.

## Tokens CSS

As variáveis ficam no início de [`css/style.css`](./css/style.css), em `:root`.

### Cores

| Token | Valor atual | Uso |
| --- | --- | --- |
| `--blue-deep` | `#04112b` | Fundo principal |
| `--blue-panel` | `#0a2a63` | Superfícies e nós de tecnologia |
| `--blue-line` | `#3fc1ff` | Títulos de apoio, linhas e estrutura |
| `--blue-shadow` | `#0b5cff` | Sombras gráficas azuis |
| `--yellow-action` | `#ffd400` | Ações, foco e seleção |
| `--red-energy` | `#e8141e` | Rank, faixa da tela de título e nó LF |
| `--text-primary` | `#e8f4ff` | Texto principal |
| `--text-secondary` | `#8fb2d6` | Texto secundário |
| `--codec-green` | `#6dffa0` | Texto, bordas e scanlines do contato |
| `--codec-black` | `#031a0c` | Fundo do painel de contato |

Ao alterar uma cor, confira o contraste em todos os estados: normal, hover, foco e selecionado. Evite introduzir vermelho em texto corrido ou usar verde fora do painel de comunicação sem atualizar esta regra.

### Tipografia

- Títulos: `--font-display` — Bebas Neue; fallback Impact/sans-serif.
- Texto e controles: `--font-body` — Tahoma, com fallback Verdana/Arial, para uma leitura familiar às interfaces de desktop da época.
- Apenas Bebas Neue é carregada do Google Fonts; os fallbacks locais preservam o funcionamento sem rede.
- Ajuste os tamanhos fluidos (`clamp`) nos componentes, preservando leitura em celular.

### Espaçamento e áreas seguras

`--space-1` a `--space-5` formam a escala base. `--safe-top`, `--safe-right`, `--safe-bottom` e `--safe-left` usam `env(safe-area-inset-*, 0px)` para dispositivos com recortes.

No desktop, aumente o intervalo entre títulos, instruções e conteúdo principal; no mobile, preserve o ritmo mais compacto das regras base.

## Componentes e comportamentos

- **Tela de título:** com JavaScript, fundo azul, faixa diagonal vermelha e entrada por tecla/toque; movimento reduzido e modo simples permitem pular a transição. Sem JavaScript, a tela é omitida e o conteúdo estático permanece disponível.
- **Início:** identidade e apresentação dentro de uma janela de perfil, com título inclinado e composição diagonal ao fundo; o rótulo “Portfólio · 2026” fica centralizado e legível na barra. O mini-mapa fica recolhido para não cobrir o conteúdo.
- **Idioma:** o controle PT/EN alterna as traduções da interface e dos dados dos projetos; português é o padrão. O idioma escolhido fica em `localStorage`, com leitura e gravação protegidas por `try/catch`.
- **Status:** quadro de atributos com moldura interna, linhas alternadas e etiquetas encaixadas, em azul e cinza-azulado.
- **Moldura geral:** cabeçalho opaco e retangular, etiquetas encaixadas, linhas de seção e painéis com relevo discreto substituem a aparência de superfícies translúcidas de um dashboard atual.
- **Mini-mapa:** botão compacto fixo que abre a navegação de seções sob demanda; a seção ativa recebe marcador amarelo, e o mapa fecha após escolher uma seção, ao clicar fora ou ao pressionar Escape.
- **Conquistas e som:** conquistas exibem progresso persistido e uma notificação por vez para não empilhar sobre o conteúdo; sons sintetizados são opcionais, desligados por padrão e silenciados no modo simples ou com movimento reduzido.
- **Mapa de projetos:** malha hexagonal SVG original com rotas ramificadas, sockets internos e mostrador lunar azul discreto ao fundo. Os quatro projetos ocupam nós externos, ligados ao hub LF e às tecnologias; Python recebe um nó próprio ligado ao CS_start. A seleção ilumina a rota correspondente. O extra começa como monitor âmbar bloqueado e vira um nó circular quando liberado. Cada projeto conta uma vez por sessão.
- **Janela de projeto:** o painel de detalhes usa uma barra de título azul e um relevo interno sutil, inspirado em interfaces de desktop do início dos anos 2000. Não adicionar botões de janela decorativos nem reproduzir ícones ou controles exatos do Windows.
- **Fallback sem JavaScript:** a página explica que a grade interativa depende de JavaScript; o restante do conteúdo e os links estáticos continuam acessíveis.
- **Rank:** fixo na tela; percorre D, C, B, A, S, SS e SSS de acordo com o progresso de rolagem, preenchendo um medidor segmentado vermelho.
- **Painel de projeto:** nomes longos reduzem a escala e podem quebrar linha; projetos com demo exibem tipo, prévia local, ação de abrir a demo e link do código. As prévias ficam em `assets/preview-*` e podem ser capturas ou ilustrações originais; em larguras intermediárias, a área de conteúdo reserva espaço para o rank fixo.
- **Contato:** janela verde responsiva, com scanlines removíveis e fallback “LF” se `assets/foto.png` falhar.
- **Foco:** preserve `:focus-visible`, nomes acessíveis e navegação por teclado ao alterar controles; o foco do título inicial usa sublinhado para não criar uma moldura dominante.
- **Responsividade:** a faixa diagonal do início deve permanecer contida na seção hero, sem gerar rolagem horizontal no documento.

## Onde fazer alterações

- Cores, fontes, espaçamento e aparência: `css/style.css`, começando pelos tokens de `:root`.
- Textos estruturais e chaves de tradução: `index.html` (`data-i18n*`) e objeto `translations` em `js/main.js`.
- Projetos, tecnologias, descrições, links, rótulos e imagens de prévia: array `projects` em `js/main.js`; ao incluir um projeto, acrescente também os textos `descriptionEn` e, quando aplicável, `demoStatusEn`/`previewAltEn`. Mantenha as prévias em `assets/`.
- Foto: substitua `assets/foto.png` mantendo esse nome, ou atualize o `src` no HTML e mantenha o fallback.
- Grid: ajuste o SVG e a posição dos nós juntos; confira teclado, telas pequenas e linhas de conexão após qualquer mudança.

Antes de publicar uma alteração visual, valide em celular e desktop, com teclado, com o modo simples ligado e com `prefers-reduced-motion` ativo.

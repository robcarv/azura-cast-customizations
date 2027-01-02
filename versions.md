# Histórico de Versões

## v5.5 - Dec 2026
### Alterado
- Backdrop visível: capa em tela cheia quase nítida (`blur(1px)`, brightness .85, scale 1.03) no lugar do
  `blur(58px)`; scrim virou vinheta leve (topo/base) e `#bg-tint` caiu de opacity .55 para .22 — a arte
  da música agora aparece de verdade em vez de um borrão azul
- Faixas sem capa (o AzuraCast devolve o placeholder `generic_song/album` azul) passam a usar um gradiente
  vivo derivado de `artista|titulo` (hash FNV → 2 radiais HSL + base escura), e o `--accent` acompanha o matiz
  gerado; o fundo muda a cada música mesmo sem arte embarcada

## v5.4 - Dec 2026
### Adicionado
- "Support Us": icones oficiais do Pix (Simple Icons) e Revolut no cartao, abas, badge do QR e FAB
- Botao "How to pay? See the 3 steps" nos dois cartoes (sidebar e sheet mobile) abrindo um modal
  com abas PIX / Revolut, passos 1-2-3 e acao direta ("Copy PIX key" ou "Open Revolut")
- Nudge discreto quando a pagina fica parada/sem tocar por 30s: o cartao PIX pulsa (borda e
  badge) e mostra o chip "Support us · PIX or Revolut"; no mobile o FAB pulsa; some ao
  interagir ou ao dar play

## v5.3 - Dec 2026
### Alterado
- "Now playing" do artista virou um BANNER acima do player (861px de largura, alinhado com o
  card do player), no lugar do cartao fixo na lateral esquerda
- Banner: foto (150px), eyebrow, nome grande, descricao, bio 3 linhas, chips de fatos +
  integrantes (nomes via P527), linha de links (Last.fm, Wikipedia, site oficial P856) e
  coluna de estatisticas a direita ("Xx plays 24h" e "Yk wiki views 30d")
- "Wiki views 30d" vem da API de metricas da Wikimedia; `main#main` passou a ser coluna
  (banner + player) e `.public-page`/`.dc-banner` compartilham a largura de 860px

## v5.2 - Dec 2026
### Alterado
- Cartao do artista maior e mais informativo: 300px de largura, foto do artista (Wikipedia),
  descricao em uma linha, bio de ate 10 linhas, chips de fatos (tipo, desde o ano, pais,
  gravadora, generos, numero de integrantes) e "Xx em 24h" (estatistica do JSON publico
  radio_artists.json do portfolio)
- Dados estruturados via Wikidata (P31/P571/P495/P136/P264/P527) com resolucao de labels
  por wbgetentities; cache 24h em localStorage (chave dc_wiki_v4_*)
- Foto/avatar: usa thumbnail da Wikipedia e cai para a inicial do artista

## v5.1 - Dec 2026
### Adicionado
- Cartao do artista na lateral esquerda (>=1280px): nome do artista tocando + biografia
  curta da Wikipedia (CORS, REST summary com fallback de busca musical) + linha de links
  fina para Last.fm (sempre) e Wikipedia (quando ha pagina)
- Cache de 24h em localStorage por artista; filtro de paginas nao musicais (so aceita
  titulo que bate com o artista e descricao/extrato com termo musical)
- `main#main` com padding esquerdo reservado (236px + 52px) para o cartao

### Notas
- A API do Last.fm esta respondendo 403 (exige assinatura Pro) — o enriquecimento por
  Last.fm no portfolio/Telegram esta desligado por flag; por isso a pagina usa Wikipedia
  para dados e o site do Last.fm apenas como link.

## v5.0 - Dec 2026
### Adicionado
- Redesign completo da página pública (modelo de rádio moderna): topbar fixa (marca,
  ON AIR, ouvintes, clima, relógio de Dublin), hero em vidro com capa 264px, título/artista
  grandes, barra de progresso fina em gradiente, play circular em gradiente, links em pill
- Backdrop dinâmico: capa atual desfocada (blur 58px) em crossfade (#bg-a/#bg-b) + camada
  de cor por hora do dia (nascer/pôr do sol do Open-Meteo) + vinheta
- Tema por fase do dia: `body[data-tod]` (dawn/day/dusk/night) com paletas próprias
- Cor de destaque pela capa da música (canvas 24x24; cinza/branco ignorado)
- Cartão PIX novo: abas PIX/Revolut, QR 188px com badge circular do PIX, botão copiar
  e sheet no mobile (FAB -> PIX)
- QR codes embutidos no JS como PNG base64 (gerados localmente), sem api.qrserver.com
- Dados de now-playing pelo evento `now-playing` do player (fim do polling de 15s) com
  watchdog de 60s
- Ticker de notícias com cache de 10 min, timeout de 6s e fallback
- Toast no lugar de `alert()`; `aria-label` nos botões só-ícone
- `scripts/radio_branding.py` (pull/push/diff/backup/restore via API) + docs/UPDATE.md

### Alterado
- `css/main.css` e `js/main.js` passam a ser a versão atual (cópias em `v5.*`)
- Layout full-bleed: reset do `#page-wrapper` (margem de 60px do AzuraCast)
- Rodapé de produto do AzuraCast oculto; foto de fundo antiga neutralizada
- Metadados da página (changelog, README, docs) atualizados para o processo atual

### Removido
- Botão de troca de tema (4 temas) — substituído pelo fundo automático por hora do dia
- Dependência do QR dinâmico externo (api.qrserver.com)

## v4.0 - Jun 2026
### Adicionado
- Telegram Bot v2: mensagens interativas com inline keyboard
- Metadados do Last.fm (tags, playcount, bio do artista)
- Metadados do MusicBrainz (ano, país, link)
- Graceful degradation (sem API key = omite seções)
- Cache local (/tmp/azura_cache_v2.json) anti-duplicatas
- Preview da capa do álbum no Telegram
- Modo daemon (polling 10s) + one-shot (cron)

### Alterado
- Substitui o webhook básico + script antigo por uma única mensagem rica
- Formatação mais compacta e informativa
- Inline keyboard com botões: Listen Live, Request, Last.fm, MusicBrainz

## v3.0 - Jun 2026
### Adicionado
- Glassmorphism completo (blur, bordas sutis, cards translúcidos)
- Player centralizado com arte do álbum 180px
- PIX e Revolut com QR code dinâmico e alternância visual
- Ticker de notícias de música (Pitchfork, NME, Billboard)
- Equalizador animado (8 barras com delays)
- Clima por geolocalização (temperatura, vento, umidade)
- "Playing Next" no sidebar
- FAB flutuante mobile com 6 botões de ação
- Guia de doação em 3 passos com overlay
- Animações: gradiente, partículas de fundo, reações flutuantes
- Botão de troca de tema (4 temas)

### Alterado
- Refatoração completa do CSS para usar variáveis CSS
- Design system unificado (accent: #00d2d3, accent2: #ff6b6b)
- Sidebar reposicionada (centralizada verticalmente)
- Footer ticker com largura máxima e glassmorphism
- Melhor responsividade mobile

### Corrigido
- Compatibilidade com AzuraCast v0.23.1

## v2.0 - Abr 2025
### Adicionado
- Sistema modular de features
- Integração com API de clima
- Estrutura para futura integração com Twitter
- Novos estilos CSS para diferentes tipos de conteúdo

### Alterado
- Refatoração completa da estrutura do código
- Melhor tratamento de erros
- Sistema de configuração centralizado

## v1.0 - Abr 2025
- Versão inicial com ticker de notícias da Pitchfork

## v5.6 - Dec 2026
### Adicionado
- Card `#dc-extras` abaixo do player com 3 abas: Lyrics (song.lyrics + LRCLIB, letra sincronizada
  com linha atual destacada), Agenda · IE (radio_gigs.json: Eventbrite + 9 venues de Dublin +
  lista curada) e Cultura (palavra irlandesa do dia, "on this day" Wikimedia, dica cultural de Dublin)
- radio_culture.json / radio_gigs.json gerados por radio_gigs.py e radio_culture.py no cron
- Abas de `#dc-extras` em coluna a esquerda (desktop; linha no mobile) e labels em ingles: Lyrics, Gigs · IE, Culture
- Empty/loading states em `.dc-empty` (icone accent + titulo + dica); titulo de gig com clamp de 2 linhas; tag "Your artist" 9px
- Redesign do card: header "Dublin Calling · Extra" com dot accent, tabs em segmented control com icones SVG (Lyrics/Gigs/Culture), painel de altura fixa (330px, scroll interno) no modo coluna, cards de show com chip de data e seta no hover, blocos de cultura em cards; grid 2 col de gigs e 3 col de cultura no modo inline

## v5.8 - Dec 2026
- Card `#dc-extras` de volta ABAIXO do player em todas as larguras (removido o grid/coluna sticky >=1600px); cultura 3 colunas e gigs 2 colunas >=761px
- Empty/loading states em `.dc-empty`, tag "Your artist" 9px, titulo de gig com clamp de 2 linhas

## v5.9 - Dec 2026
- Pagina publica abre com a aba **Gigs** selecionada por padrao (antes era Lyrics); Lyrics e Culture continuam no clique

## v5.10 - Jan 2027
- Aba Gigs filtra `date >= hoje` no client (dcRenderGigs) — eventos de dias passados nunca aparecem mesmo com JSON publicado defasado

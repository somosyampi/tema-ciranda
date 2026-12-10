# tema-ciranda

O Ciranda é o tema de moda infantil e bebê da vitrine nova da Yampi. A plataforma da Yampi monta o modelo de cada
página com o núcleo (`@yampi/storefront-core`), e o tema só devolve o HTML. O [README](README.md) explica o uso;
este arquivo, como trabalhar no tema.

## Onde fica cada coisa

- `theme.json`: nome, versão (semver), os hosts externos que as seções usam e o `catalog`, com o que o catálogo de
  temas mostra: descrição, destaques, novidades da versão, segmentos, recursos, imagens de `public/catalogo/` e a
  loja de demonstração.
- `config/`: as configurações globais (`settings_schema.json`) e os presets.
- `sections/<nome>/`: o `schema.json`, que é o que o editor mostra, e o `index.tsx`, com o HTML da seção, que
  recebe as `SectionProps` do núcleo. Toda seção tem o seu `index.tsx`.
  As do kit de conversão da landing page (`kit-*`) levam só o `index.tsx`: o schema delas vem do núcleo.
- `templates/` e `groups/`: as seções iniciais de cada página, o cabeçalho e o rodapé.
- `src/`: o Worker (`index.tsx`), a montagem da página (`page.tsx`), o card e as grades de produto (`card.tsx`), a
  vitrine que a categoria, a coleção e a busca dividem (`listing.tsx`), o que mais de uma seção usa (`shared.tsx`:
  ícones, desenhos, o céu desenhado, o destaque do título e o link que leva ao bloco de compra), os traçados dos
  ícones (`icons.ts`), o código do navegador e as ilhas (`client.tsx`) e os substitutos de `next/*` (`shims/`).
- `styles/`: as fontes (`fonts.css`) e um CSS só (`theme.css`), com os tokens em `:root`.
- `public/`: fontes, ícones, as miniaturas do editor (`editor/`) e as imagens do catálogo, servidos em
  `/_yampi/tema/`.

## Regras

1. **O tema só desenha.** Recebe o modelo pronto e devolve HTML; não busca dados nem chama API. Os valores
   de cada loja vêm do editor, pela API, e nunca moram no tema.
2. **O HTML de cada seção mora na pasta dela.** Do `@yampi/store-components`, use só as peças de comportamento
   (preço, selos, nota, carrinho, compra rápida, variação, filtros, `https`), não seções inteiras.
3. **Só quatro pacotes:** `react`, `react-dom`, `@yampi/store-components` e `@yampi/storefront-core`, além dos
   arquivos do tema. O build roda sem rede, com as versões que a plataforma escolhe, e recusa qualquer outro
   import.
4. **JavaScript no navegador só onde HTML e CSS não chegam.** Menu, busca, filtros, ordenação e tabela de
   tamanhos são popover; as abas da vitrine e das informações do produto são rádios; carrosséis são
   scroll-snap, com setas e marcadores do próprio CSS (`::scroll-button`, `::scroll-marker`) onde o navegador
   tem; a barra de compra fixa aparece por uma animação ligada à rolagem. Uma ilha é um componente
   `'use client'`, exportado pelo nome, com duas pontas que usam o mesmo nome:
   - no servidor, ele é desenhado dentro do `island()` do `src/island.tsx`, que põe o marcador `yampi-island`
     com o nome e as props;
   - no navegador, o `src/client.tsx` o registra no `ISLANDS`.

   Sem uma das pontas, o componente fica sem comportamento. O que vai como filho de uma ilha (as garantias e a
   tabela de tamanhos dentro da `ProductView`) fica dentro de um `yampi-slot`: o CSS que ordena o bloco de
   compra mira `.product-info > yampi-slot > *`.
5. **Cor só pelos tokens.** As configurações globais escrevem `--c-*` em `:root`; as seções usam os tokens de
   contexto (`--bg`, `--fg`, `--fg-2`, `--line`, `--tint`, `--raise`, `--btn`), que o esquema de cores
   (`data-scheme`) de cada seção troca. As quatro cores alegres (`--c-sky`, `--c-sun`, `--c-coral`, `--c-leaf`)
   entram por `data-tile` e pelos esquemas de mesmo nome, sempre com o texto em `--c-on-play`. O que muda entre
   preset claro e escuro sem configuração própria (o céu desenhado, os blocos suaves `--soft-*`) usa
   `light-dark()`, que segue o `color-scheme`. Cor fixa no CSS, só no que fica sobre foto ou sobre o céu.
6. **O `schema.json` é o contrato com o editor e com a API.** Patch e minor só acrescentam campos, com valor
   padrão. Renomear, trocar o tipo ou tirar um campo ou uma seção é versão major e pede migração da configuração
   das lojas.
7. **Os presets trazem todas as cores e todos os estilos.** Uma configuração que um preset muda e outro não
   deixaria a loja com a do preset anterior ao trocar. Por isso os estilos (cabeçalho, banner principal,
   categorias, carrinho, rodapé, card, layout e fotos do produto, filtros e o grupo "Landing page") moram nas
   configurações globais, e não nas seções: preset só muda o que é global. Ficam fora dos presets só os textos e
   os links (o nome e os textos do carrinho e as garantias do bloco de compra da landing page), que são conteúdo
   do lojista.
8. **Ícone novo** entra com o traçado em `src/icons.ts`, o SVG com o mesmo traçado em `public/icons/` (é o que o
   editor mostra) e a opção nos `schema.json` que escolhem ícone. **Desenho novo** (nuvem, sol, estrela...) entra
   como máscara `.doodle-<nome>` no CSS, com a miniatura em `public/editor/desenho-<nome>.svg`.
9. **Fonte nova** entra em `woff2`, só latin e latin-ext, em `public/fonts/`, com o `@font-face`, a fonte de
   reserva com as métricas ajustadas em `styles/fonts.css` e a opção em `font_heading` e `font_body`. O
   `src/index.tsx` pré-carrega a fonte do texto.
10. **Host externo** (imagem, iframe) que uma seção usa é declarado em `hosts`, no `theme.json`, e o build
    confere o formato.
11. **Um CSS só,** sem framework: cada regra pesa em todas as páginas. O `src/index.tsx` o serve sem comentários
    nem espaços; o que passa disso é regra a tirar, não a esconder.
12. **Número do lojista leva aviso.** Seção com prazo, contagem ou número que o lojista digita leva o `manual` no
    schema, como o banner de datas, e nada disso aparece por padrão como se fosse dado da loja. Depoimentos de
    exemplo só aparecem no editor.

## Landing pages

A landing page é a página de venda de um produto, em `/pages/{slug}`. O documento dela é da loja, e o tema só a
desenha.

- `templates/landing.json`: a composição com que uma landing page nova começa (compra, benefícios, kit com peças
  e economia, tabela de tamanhos, depoimentos, garantia de troca, avaliações, perguntas e barra de compra fixa),
  sem seção fixa. Contagem regressiva e pessoas na loja ficam de fora do modelo: o lojista as acrescenta com um
  prazo e um número verdadeiros.
- `sections/kit-*/`: as 8 seções do kit de conversão. Cada uma desenha só com `model.page === 'landing'` e leva
  só o `index.tsx`: o schema vem do núcleo, e o build recusa o tema se faltar alguma. A personalização delas vem
  do grupo "Landing page" das configurações globais: o bloco de compra num cartão sobre o céu ou lado a lado
  (`lp_offer`), as seções em cartões ou em faixas (`lp_sections`, no `data-lp` do `<main>`), a contagem em
  bolhas ou numa faixa, as garantias em cartões ou em selos, as avaliações em balões ou em lista, a cor do
  botão de compra e as garantias embaixo dele (`lp_trust`).
- A compra (`LandingOffer`), a contagem regressiva (`LandingCountdown`) e as pessoas na loja (`LandingVisitors`)
  são ilhas registradas no `src/client.tsx`. A compra aproveita o invólucro, os textos e o tamanho das fotos da
  página de produto (`sections/product-main/`). O botão do kit diz "Adicionar kit à sacola".
- Seções do tema que valem na landing page: `benefits`, `bundle` (só nela), `buy-bar`, `care`, `size-guide`,
  `testimonials`, `guarantee`, `faq`, `image-text`, `rich-text`, `video` e `banners`. As outras listam outros
  produtos ou levam a outras páginas da loja.
- Sem link, o botão das seções `benefits` e `guarantee` leva ao bloco de compra (`#comprar`), na landing page e
  no produto (`ctaHref`, em `src/shared.tsx`).

## Busca e filtros

- A categoria, a coleção, a promoção e a busca dividem a vitrine de `src/listing.tsx`. Filtros, ordenação e
  paginação são links e funcionam sem JavaScript.
- A raiz da vitrine leva `data-yampi-listing`, e tudo o que muda fica dentro dela: grade, filtros, contagem,
  ordenação e paginação. Quando um link ou um formulário `GET` de dentro dela aponta para o mesmo caminho com
  outra busca, o script da plataforma troca só essa área, sem recarregar a página.
- O painel de filtros é o `aside#filtros` do store-components; pelo `id`, ele volta aberto depois da troca.
  No celular ele sobe de baixo; no computador fica num painel ou na lateral.
- Enquanto a página nova não chega, a área ganha `data-yampi-loading` e `aria-busy`: os cards viram o esqueleto,
  só em CSS, com a animação sob `prefers-reduced-motion: no-preference`.
- Depois da troca, o `src/client.tsx` monta as ilhas da área nova (evento `yampi:listing`) e solta as que saíram
  da página.

## Largura e página de produto

- A configuração global "Largura da página" (`page_layout`) escolhe entre a página contida e a tela cheia. Na
  tela cheia, o `<main>` leva `data-width="full"` e a `--max` vira `100vw`.
- O layout do produto (`product_layout`: lado a lado, cartão central ou foto larga) e as fotos
  (`product_gallery`: bolinhas embaixo, miniaturas ao lado ou todas em grade) são globais e combinam entre si.
- A descrição e os detalhes têm dois layouts, no campo "Descrição e detalhes" (`info_layout`) da seção do
  produto: sanfonas mínimas, todas fechadas, e acordeão ou abas, como na configuração global
  "Descrição, detalhes e entrega".
- O link "Qual tamanho escolher?" abre, num popover, a tabela da seção `size-guide` da mesma página; sem a
  seção, o link não aparece. A composição da seção `care` vem das especificações do produto (uma linha como
  "Composição: 100% algodão"); o tema não inventa campos de produto.

## Estilo do tema

- **Segmento:** moda infantil e bebê (roupas, pijamas, calçados e acessórios), para mães e pais.
- **Tom:** alegre e acolhedor, sem infantilizar: "você", frases curtas e o vocabulário da família ("sacola",
  "roupinhas", "troca de tamanho", "do RN aos 12 anos"). Nada de personagens nem marcas.
- **Tipografia:** Fredoka nos títulos, redonda, no peso 600, com as letras um pouco mais juntas (-0,01em); Mulish
  no texto, no peso 500. A Baloo 2 é a alternativa mais gordinha dos títulos (preset Pomar).
- **Cores:** creme de fundo (`--c-bg`), texto azul-tinta (`--c-text`) e as quatro cores alegres: azul-céu,
  amarelo-manteiga, coral e verde-folha, que se alternam em abas, círculos, cartões e no fundo das fotos. O
  botão principal é coral com texto escuro; o selo de desconto é uma estrela amarela.
- **Formas e ritmo:** cantos de 24px (`--radius`), botões em pílula com uma sombra firme embaixo que afunda ao
  clicar (`--button-depth`), seções coloridas recortadas em nuvem ou em onda (`edges`) e desenhos de nuvem, sol,
  estrela, balão e presente em máscaras de SVG, que flutuam devagar. Na rolagem, os blocos sobem de leve.
- **Variações:** cabeçalho com abas de idade, com o logo numa nuvem ou compacto; banner em arco, num balão ou
  só a arte, com o céu desenhado quando não há imagem; card com sombra, adesivo com contorno ou foto colorida
  sem cartão; produto lado a lado, em cartão central ou com a foto larga; rodapé com nuvens, com faixa de
  vantagens ou centralizado; carrinho em gaveta, janela ou sob o ícone; filtros num painel ou na lateral;
  categorias em círculos ou em cartões.
- **Presets:** Algodão (o padrão: creme e as quatro cores alegres, Fredoka, abas de idade, banner em arco, card
  com sombra, produto lado a lado com bolinhas), Pomar (menta e laranja, Baloo 2, logo na nuvem, banner num
  balão, card colorido, produto em cartão central com miniaturas ao lado, categorias em cartões, bordas em onda)
  e Noite de estrelas (azul-noite e amarelo, cabeçalho compacto, só a arte com o céu de noite, card adesivo,
  foto larga em grade, filtros na lateral, botões de brinquedo).
- **Fotos:** produto em fundo branco ou transparente: o tema mistura o branco com a cor alegre atrás dele
  (`mix-blend-mode: multiply`). Banners claros, com espaço para o texto, sem rostos de crianças sem autorização.
- **Evite:** personagens, licenciados e cores saturadas em áreas grandes; texto claro sobre as cores alegres
  (o texto sobre elas é sempre `--c-on-play`).

## Antes de dar por pronto

- `npm run build`: valida o contrato e compila.
- Confira no navegador as páginas que a mudança toca, pelo conteúdo, na prévia de uma loja de teste (o
  `yampi theme push` devolve o link), em 390, 768 e 1440 px de largura e nos três presets.
- Numa migração de seção, o HTML tem de sair igual ao de antes, página por página.

## Publicação

- A versão é a do `theme.json`, a mesma do catálogo, e cada uma tem a tag `vX.Y.Z` neste repositório: o
  `yampi theme init` começa um tema novo a partir dela.
- Versão publicada não muda: uma correção é uma versão nova. O que pede migração é major; seção ou campo novo,
  minor; o resto, patch. Mudança só no README, no AGENTS.md ou na licença não leva versão.
- Toda mudança que chega às lojas sobe a versão do `theme.json` no mesmo pull request e troca o
  `catalog.changes` pelo que mudou nela, em frases para o lojista.
- Depois do merge, a Yampi marca o commit da `main` com a tag `vX.Y.Z`, cria a release
  (`gh release create vX.Y.Z`) com as notas do `catalog.changes`, em **Mudanças incompatíveis** (com a
  migração), **Novidades** e **Correções**, e publica essa versão no catálogo a partir da tag.

## Código, comentários e commits

- Identificadores e commits em inglês; textos e comentários em português.
- O padrão é não comentar. Ficam só o `ponytail:` (atalho deliberado, com o limite e o caminho para ampliar) e,
  em uma linha, o comportamento do navegador que faria alguém "consertar" o código e quebrá-lo. Nada de
  docblock, cabeçalho, divisória ou legenda.
- Um assunto por commit. A primeira linha é curta e no imperativo; o corpo diz o que mudou e por quê.

## Pull requests

- Toda mudança entra por branch e pull request. O merge fica com quem revisa.
- A descrição é curta, em português: o que muda, por quê, o que quem usa precisa trocar e como foi conferido.

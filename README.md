# Ciranda

Tema de moda infantil e bebê da vitrine nova da Yampi: alegre e confiável, com formas arredondadas, cores suaves
e desenhos simples de nuvem, sol e estrela. São as seções, os modelos de página e os componentes que desenham as
páginas da loja.

## Usar numa loja

Instale o Ciranda pela página Temas do painel da Yampi. O código do tema instalado se edita no editor de código
do painel ou pela [Yampi CLI](https://github.com/somosyampi/yampi-cli):

```console
$ yampi theme pull --store minhaloja --installation <id>
$ yampi theme push -m "Troca o título do banner"
```

## O que o tema traz

- **Página inicial:** banner com céu desenhado (ou a arte da loja), compra por idade em círculos coloridos,
  compra por tamanho em etiquetas, vitrine com abas, kits que economizam, benefícios, banner de datas com
  contagem regressiva opcional, depoimentos de pais com foto, selo de garantia de troca, perguntas frequentes
  e chamada para o clube.
- **Página de produto:** fotos em bolinhas, ao lado ou em grade; preço com Pix, parcelas e cashback; tabela de
  tamanhos que abre ao lado do botão; garantias em cartões coloridos; kits e compre junto; composição e
  cuidados com ícones; barra de compra fixa; avaliações com resumo e dúvidas.
- **Landing page:** as oito seções do kit de conversão com a cara do tema e as seções "Kit com peças e
  economia", "Qual tamanho escolher?", "Depoimentos de pais", "Garantia de troca", "Benefícios com ícones",
  "Composição e cuidados" e "Barra de compra fixa".
- **Estilos para escolher:** cabeçalho com abas de idade, com o logo numa nuvem ou compacto; banner em arco,
  num balão ou só a arte; card com sombra, adesivo ou colorido; produto lado a lado, em cartão central ou com
  a foto larga; rodapé com nuvens, com faixa de vantagens ou centralizado; carrinho em gaveta, janela ou sob o
  ícone; filtros num painel, na lateral ou em etiquetas; categorias em círculos, cartões ou etiquetas; e o
  grupo "Landing page", com o bloco de compra, as seções, a contagem, as garantias, as avaliações, o botão e a
  barra fixa.
- **Presets:** Algodão (o padrão: creme, azul-céu, amarelo-manteiga e coral), Pomar (verde-menta e laranja) e
  Noite de estrelas (azul-noite e amarelo).

## Estrutura

- `theme.json`: nome, versão, os hosts externos que as seções usam e o catálogo.
- `config/`: as configurações globais e os presets.
- `sections/<nome>/`: o `schema.json`, que o editor mostra, e o `index.tsx`, com o HTML da seção.
  As do kit da landing page (`kit-*`) levam só o `index.tsx`, porque o schema delas vem do núcleo.
- `templates/` e `groups/`: as seções iniciais de cada página, o cabeçalho e o rodapé.
- `src/`, `styles/` e `public/`: o código que as seções dividem, o CSS, as fontes, os ícones e as miniaturas
  do editor.

O build é o do núcleo, [`@useyampi/storefront-core`](https://github.com/somosyampi/storefront-core):
`npm install` e `npm run build`. Os componentes de compra vêm do
[store-components](https://github.com/somosyampi/store-components). O [AGENTS.md](AGENTS.md) diz como
trabalhar no tema.

## Fontes

As três vêm do Google Fonts e são servidas pelo próprio tema, em `public/fonts/`, só nos subconjuntos
latin e latin-ext. Todas usam a [SIL Open Font License 1.1](https://openfontlicense.org).

- [Fredoka](https://fonts.google.com/specimen/Fredoka), de Milena Brandão e Hafontia.
- [Mulish](https://fonts.google.com/specimen/Mulish), de Vernon Adams, Cyreal e Jacques Le Bailly.
- [Baloo 2](https://fonts.google.com/specimen/Baloo+2), da Ek Type.

## Versões e licença

Cada versão do catálogo tem uma tag `vX.Y.Z` e uma release neste repositório. A licença do código é a MIT
([`LICENSE`](LICENSE)).

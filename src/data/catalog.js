/* =====================================================================
   VIVRA VERRA — CATÁLOGO CENTRAL
   ---------------------------------------------------------------------
   Todo o conteúdo editável da loja está aqui: cápsulas, edições
   especiais, artistas, produtos, preços, estoque e imagens.

   IMAGENS DAS PEÇAS
   Cada cor de cada produto aceita:
     profile  → PNG transparente da peça de perfil (opcional; se vazio,
                o perchero gira a imagem de frente em 3D)
     front    → PNG transparente, frente
     back     → PNG transparente, costas
     details  → [PNG/JPG de detalhes]
   Deixe `null` para usar o placeholder desenhado automaticamente.
   Coloque os arquivos em /public/pecas/ e use caminhos como
   '/pecas/altinha-roda-frente.png'.
   Proporção recomendada para PNGs: 300 × 340 (≈ 0,88), peça centrada,
   ombros a ~10% do topo — assim o alinhamento no cabide se mantém.

   FOTOS EDITORIAIS (galerias, artistas, sobre): campo `src` — null
   mostra um espaço reservado com a legenda.
   ===================================================================== */

export const SITE = {
  name: 'VIVRA VERRA',
  logoSrc: null, // ex.: '/marca/logotipo.svg' — substitui o logotipo manuscrito provisório
  instagram: '@vivra_verra',
  instagramUrl: 'https://www.instagram.com/vivra_verra',
  freeShippingFrom: 400, // R$
  shippingPrice: 25, // R$
  currency: 'BRL',
}

export const SIZES = ['P', 'M', 'G', 'GG']

export const SIZE_GUIDE = {
  fit: 'Modelagem oversized. Se preferir mais justa, escolha um tamanho abaixo.',
  columns: ['Tamanho', 'Largura (cm)', 'Comprimento (cm)', 'Manga (cm)'],
  rows: [
    ['P', 52, 70, 22],
    ['M', 55, 72, 23],
    ['G', 58, 74, 24],
    ['GG', 61, 76, 25],
  ],
}

/* Cores disponíveis — por enquanto, apenas brancas / cru */
export const COLORS = {
  branco: { name: 'Branco', hex: '#FFFDF6' },
  cru: { name: 'Cru', hex: '#F1E6C6' },
}

/* -------------------------------- ARTISTAS -------------------------------- */
export const ARTISTS = {
  tute: {
    name: 'Tute Design',
    handle: null, // ex.: '@tute.design'
    url: null,
    portrait: null,
    bio: 'Ilustrador e designer. Desenha o corpo em movimento com poucas linhas, como quem anota um lance antes que ele termine. Texto provisório — substituir pela bio oficial.',
  },
  cataclism0: {
    name: 'cataclism0',
    handle: '@cataclism0',
    url: 'https://www.instagram.com/cataclism0',
    portrait: null,
    bio: 'Artista visual. Investiga raízes, território e natureza a partir de formas orgânicas e símbolos latino-americanos. Texto provisório — substituir pela bio oficial.',
  },
  tbd: {
    name: 'Artista a definir',
    handle: null,
    url: null,
    portrait: null,
    bio: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  },
}

/* -------------------------------- CÁPSULAS -------------------------------- */
export const CAPSULES = [
  {
    id: 'altinha',
    number: '001',
    name: 'Altinha',
    filterLabel: 'Altinha',
    artist: 'tute',
    accent: '#275687',
    place: 'Praia de Pipa, RN',
    tagline: 'Movimento, conexão e comunidade.',
    editionSize: 120,
    status: 'Disponível',
    concept: [
      'Na beira do mar de Pipa, no fim da tarde, uma roda se forma. Ninguém marca horário, ninguém pergunta de onde você é. A bola não pode cair — e, enquanto ela sobe, todo mundo está conectado.',
      'A cápsula Altinha nasce dessa roda: do toque curto, do pé descalço na areia, do jeito brasileiro de transformar um jogo em encontro. Cada peça carrega um gesto desse movimento.',
    ],
    hero: { src: null, caption: 'Roda de altinha na praia — foto principal da cápsula' },
    process: [
      { src: null, caption: 'Primeiros esboços na areia', ratio: '4/5' },
      { src: null, caption: 'Estudos de movimento', ratio: '1/1' },
      { src: null, caption: 'Prova de estampa', ratio: '3/4' },
      { src: null, caption: 'A roda, às 17h', ratio: '16/10' },
    ],
  },
  {
    id: 'raiz',
    number: '002',
    name: 'Latinoamérica Raíz',
    filterLabel: 'Latinoamérica Raíz',
    artist: 'cataclism0',
    accent: '#025951',
    place: 'América Latina',
    tagline: 'De onde viemos, o que nos sustenta.',
    editionSize: 100,
    status: 'Disponível',
    concept: [
      'Uma exploração artística das nossas raízes latino-americanas e da nossa conexão com a natureza. Sementes, cordilheiras, rios e pássaros como um mapa afetivo do continente.',
      'A cápsula propõe olhar para baixo — para a terra — antes de olhar para frente. Texto provisório: complementar com o conceito final do artista.',
    ],
    hero: { src: null, caption: 'Ilustração principal de @cataclism0' },
    process: [
      { src: null, caption: 'Caderno de campo', ratio: '3/4' },
      { src: null, caption: 'Paleta de terra', ratio: '1/1' },
      { src: null, caption: 'Traço original em nanquim', ratio: '4/5' },
      { src: null, caption: 'Detalhe da raiz', ratio: '16/10' },
    ],
  },
  {
    id: 'rincoes',
    number: '003',
    name: 'Rincões de Pipa',
    filterLabel: 'Surfing',
    artist: 'tbd',
    accent: '#8BABBF',
    place: 'Pipa, RN',
    tagline: 'Lorem ipsum dolor sit amet.',
    editionSize: 80,
    status: 'Em desenvolvimento',
    concept: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus posuere velit aliquet.',
      'Texto em desenvolvimento — substituir pelo conceito da cápsula.',
    ],
    hero: { src: null, caption: 'Imagem principal — a definir' },
    process: [
      { src: null, caption: 'Processo — a definir', ratio: '4/5' },
      { src: null, caption: 'Processo — a definir', ratio: '1/1' },
      { src: null, caption: 'Processo — a definir', ratio: '3/4' },
    ],
  },
]

/* --------------------------- EDIÇÕES ESPECIAIS --------------------------- */
/* Projetos fictícios para teste — substituir pelas colaborações reais */
export const EDITIONS = [
  {
    id: 'casa-mare',
    number: 'EE·01',
    name: 'Casa Maré',
    partner: 'Casa Maré',
    partnerDescription: 'Projeto parceiro fictício — substituir pela marca ou projeto real da colaboração.',
    artist: 'cataclism0',
    accent: '#275687',
    tagline: 'Uma peça para quem mora perto do mar.',
    editionSize: 50,
    status: 'Disponível',
    concept: [
      'Edição especial desenvolvida junto a um projeto parceiro e a um artista convidado. Texto provisório para apresentar a colaboração, o porquê do encontro e o destino social da edição.',
    ],
    hero: { src: null, caption: 'Foto da colaboração' },
    process: [
      { src: null, caption: 'Encontro entre as marcas', ratio: '4/5' },
      { src: null, caption: 'Rascunhos', ratio: '1/1' },
      { src: null, caption: 'Etiqueta especial', ratio: '3/4' },
    ],
  },
  {
    id: 'onda-viva',
    number: 'EE·02',
    name: 'Onda Viva',
    partner: 'Projeto Onda Viva',
    partnerDescription: 'Projeto social fictício de surf para crianças — substituir pelo parceiro real.',
    artist: 'tute',
    accent: '#025951',
    tagline: 'Todo mundo merece a primeira onda.',
    editionSize: 40,
    status: 'Disponível',
    concept: [
      'Edição especial cuja venda é destinada integralmente a um projeto social. Texto provisório para descrever o projeto, o artista e o impacto esperado.',
    ],
    hero: { src: null, caption: 'Foto do projeto parceiro' },
    process: [
      { src: null, caption: 'Aula na praia', ratio: '16/10' },
      { src: null, caption: 'Desenho das crianças', ratio: '1/1' },
      { src: null, caption: 'Prova final', ratio: '4/5' },
    ],
  },
]

/* -------------------------------- PRODUTOS -------------------------------- */
/* collection: { type: 'capsula' | 'edicao', id }
   stock: unidades por cor e tamanho (0 = esgotado)
   images: por cor — null usa o placeholder */
const img = () => ({ profile: null, front: null, back: null, details: [null, null] })
const s = (P, M, G, GG) => ({ P, M, G, GG })

export const PRODUCTS = [
  // #001 — Altinha
  { id: 'roda-na-areia', name: 'Roda na Areia', collection: { type: 'capsula', id: 'altinha' }, price: 219,
    description: 'Uma roda desenhada em linha contínua nas costas, como se a bola nunca tivesse caído. Frente limpa com o isotipo bordado.',
    colors: { branco: { stock: s(3, 6, 4, 1), images: img() }, cru: { stock: s(2, 0, 3, 2), images: img() } } },
  { id: 'pe-de-pipa', name: 'Pé de Pipa', collection: { type: 'capsula', id: 'altinha' }, price: 199,
    description: 'O pé descalço, a areia e o toque. Estampa pequena no peito e grande nas costas.',
    colors: { branco: { stock: s(4, 5, 5, 3), images: img() } } },
  { id: 'toque-curto', name: 'Toque Curto', collection: { type: 'capsula', id: 'altinha' }, price: 219,
    description: 'Três toques, três traços. Ilustração mínima sobre algodão pesado.',
    colors: { branco: { stock: s(0, 2, 3, 0), images: img() }, cru: { stock: s(1, 3, 2, 1), images: img() } } },
  { id: 'fim-de-tarde', name: 'Fim de Tarde', collection: { type: 'capsula', id: 'altinha' }, price: 239,
    description: 'O sol baixo de Pipa e as sombras compridas da roda na areia.',
    colors: { branco: { stock: s(2, 4, 4, 2), images: img() } } },
  { id: 'seis-toques', name: 'Seis Toques', collection: { type: 'capsula', id: 'altinha' }, price: 199,
    description: 'Contagem manuscrita dos toques de uma rodada perfeita.',
    colors: { branco: { stock: s(5, 5, 2, 1), images: img() } } },

  // #002 — Latinoamérica Raíz
  { id: 'raiz-aerea', name: 'Raiz Aérea', collection: { type: 'capsula', id: 'raiz' }, price: 249,
    description: 'Raízes que crescem para o alto. Ilustração em nanquim de @cataclism0.',
    colors: { branco: { stock: s(2, 3, 3, 1), images: img() }, cru: { stock: s(2, 2, 1, 0), images: img() } } },
  { id: 'semente', name: 'Semente', collection: { type: 'capsula', id: 'raiz' }, price: 219,
    description: 'Tudo começa pequeno. Estampa central no peito.',
    colors: { branco: { stock: s(4, 4, 4, 2), images: img() } } },
  { id: 'cordilheira', name: 'Cordilheira', collection: { type: 'capsula', id: 'raiz' }, price: 259,
    description: 'A espinha dorsal do continente desenhada como uma linha de horizonte.',
    colors: { branco: { stock: s(1, 2, 0, 1), images: img() } } },
  { id: 'mae-terra', name: 'Mãe Terra', collection: { type: 'capsula', id: 'raiz' }, price: 249,
    description: 'Formas orgânicas que lembram mapas, folhas e mãos.',
    colors: { branco: { stock: s(3, 3, 3, 3), images: img() }, cru: { stock: s(1, 1, 2, 1), images: img() } } },
  { id: 'beija-flor', name: 'Beija-flor', collection: { type: 'capsula', id: 'raiz' }, price: 229,
    description: 'Pequeno, rápido e insistente. Estampa nas costas.',
    colors: { branco: { stock: s(2, 5, 4, 2), images: img() } } },

  // #003 — Rincões de Pipa
  { id: 'ponta-do-madeiro', name: 'Ponta do Madeiro', collection: { type: 'capsula', id: 'rincoes' }, price: 229,
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    colors: { branco: { stock: s(3, 3, 3, 2), images: img() } } },
  { id: 'baia-dos-golfinhos', name: 'Baía dos Golfinhos', collection: { type: 'capsula', id: 'rincoes' }, price: 229,
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    colors: { branco: { stock: s(2, 4, 4, 1), images: img() } } },
  { id: 'chapadao', name: 'Chapadão', collection: { type: 'capsula', id: 'rincoes' }, price: 239,
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    colors: { branco: { stock: s(0, 2, 2, 1), images: img() } } },
  { id: 'mare-alta', name: 'Maré Alta', collection: { type: 'capsula', id: 'rincoes' }, price: 219,
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    colors: { branco: { stock: s(4, 4, 3, 2), images: img() } } },

  // Edições especiais
  { id: 'mare-mansa', name: 'Maré Mansa', collection: { type: 'edicao', id: 'casa-mare' }, price: 269,
    description: 'Peça da edição especial Casa Maré. Texto provisório.',
    colors: { branco: { stock: s(2, 3, 2, 1), images: img() } } },
  { id: 'rede', name: 'Rede', collection: { type: 'edicao', id: 'casa-mare' }, price: 259,
    description: 'Peça da edição especial Casa Maré. Texto provisório.',
    colors: { branco: { stock: s(1, 2, 2, 0), images: img() }, cru: { stock: s(1, 1, 1, 1), images: img() } } },
  { id: 'primeira-onda', name: 'Primeira Onda', collection: { type: 'edicao', id: 'onda-viva' }, price: 239,
    description: 'Peça da edição especial Onda Viva. 100% da venda é destinada ao projeto.',
    colors: { branco: { stock: s(3, 3, 3, 2), images: img() } } },
  { id: 'prancha-coletiva', name: 'Prancha Coletiva', collection: { type: 'edicao', id: 'onda-viva' }, price: 239,
    description: 'Peça da edição especial Onda Viva. 100% da venda é destinada ao projeto.',
    colors: { branco: { stock: s(2, 2, 1, 1), images: img() } } },
]

/* Ficha técnica comum (pode ser sobrescrita por produto com `specs`) */
export const DEFAULT_SPECS = [
  ['Composição', '100% algodão'],
  ['Gramatura', '220 g/m²'],
  ['Modelagem', 'Oversized'],
  ['Estampa', 'Serigrafia artesanal'],
  ['Cuidados', 'Lavar do avesso, água fria. Não usar secadora.'],
  ['Origem', 'Made in Pipa'],
]

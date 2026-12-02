/* =====================================================================
   VIVRA VERRA — FONTE ÚNICA DE DADOS
   ---------------------------------------------------------------------
   Perchero, polaroids, painel do produto e sacola leem daqui.
   Hierarquia: Cápsula → Modelo → Variante de cor → Tamanho → Estoque.

   Para adicionar:
   • uma cápsula  → um item em CAPSULES (a página é criada sozinha)
   • um artista   → um item em ARTISTS
   • um modelo    → um item em MODELS com capsuleId
   • uma cor      → um item em variants do modelo
   • edição especial → um item em CAPSULES com type: 'edicao-especial'
                       e partner: { name, url }

   IMAGENS DAS PEÇAS (por variante de cor), em /public/prendas/
     profile  PNG/WebP transparente, peça de perfil no cabide
     back     PNG/WebP transparente, costas no cabide
     front    imagem de frente (opcional)
     details  [imagens de detalhe]
   Formato: 624 × 822 px, gancho do cabide no mesmo ponto (ver IMAGE_FORMAT).
   placeholder: true → a imagem é provisória (recolorida a partir da
   peça lavanda) e deve ser trocada pela foto real.
   ===================================================================== */

export const SITE = {
  name: 'Vivra Verra',
  logoSrc: null, // ex.: '/marca/logotipo.svg'
  instagram: { handle: '@vivra_verra', url: 'https://www.instagram.com/vivra_verra' },
  email: 'contato@vivraverra.com',
  place: 'Pipa, Rio Grande do Norte',
  shipping: { price: 25, freeFrom: 400 }, // checkout simulado
}

/* Ponto de apoio do gancho nas imagens das peças */
export const IMAGE_FORMAT = { width: 624, height: 822, anchor: { x: 0.5, y: 0.0235 } }

export const SIZES = ['P', 'M', 'G', 'GG']

export const SIZE_GUIDES = {
  oversized: {
    note: 'Modelagem oversized. Para um caimento mais justo, escolha um tamanho abaixo.',
    columns: ['Tamanho', 'Largura', 'Comprimento', 'Manga'],
    rows: [
      ['P', '54 cm', '70 cm', '23 cm'],
      ['M', '57 cm', '72 cm', '24 cm'],
      ['G', '60 cm', '74 cm', '25 cm'],
      ['GG', '63 cm', '76 cm', '26 cm'],
    ],
  },
}

/* ------------------------------- ARTISTAS ------------------------------- */
export const ARTISTS = [
  {
    id: 'tute',
    name: 'Tute Design',
    photo: null,
    instagram: null, // ex.: { handle: '@tute.design', url: 'https://instagram.com/tute.design' }
    bio: 'Ilustrador e designer. Texto provisório: substituir pela biografia oficial.',
    universe:
      'Desenha o corpo em movimento com poucas linhas, como quem anota um lance antes que ele termine. Texto provisório.',
  },
  {
    id: 'cataclism0',
    name: 'cataclism0',
    photo: null,
    instagram: { handle: '@cataclism0', url: 'https://www.instagram.com/cataclism0' },
    bio: 'Artista visual. Texto provisório: substituir pela biografia oficial.',
    universe:
      'Investiga raízes, território e natureza a partir de formas orgânicas e símbolos latino-americanos. Texto provisório.',
  },
  {
    id: 'a-definir',
    name: 'Artista a definir',
    photo: null,
    instagram: null,
    bio: 'Texto provisório.',
    universe: 'Texto provisório.',
  },
]

/* ------------------------------- CÁPSULAS ------------------------------- */
/* theme: universo visual de cada cápsula
   landscape: fundo provisório das polaroids ('praia' | 'montanha' | 'mar')
   polaroidBackground: foto real de fundo (substitui o provisório) */
export const CAPSULES = [
  {
    id: 'altinha',
    type: 'capsula',
    number: '001',
    name: 'Altinha',
    artistId: 'tute',
    status: 'disponivel', // 'disponivel' | 'esgotada'
    concept: 'Movimento, conexão e comunidade.',
    story: [
      'No fim da tarde, na beira do mar de Pipa, uma roda se forma. Ninguém marca horário, ninguém pergunta de onde você é. A bola não pode cair — e, enquanto ela sobe, todo mundo está conectado.',
      'A cápsula nasce dessa roda: do toque curto, do pé descalço na areia, do jeito brasileiro de transformar um jogo em encontro.',
    ],
    images: [
      { src: null, caption: 'A roda, às 17h' },
      { src: null, caption: 'Esboços na areia' },
    ],
    cover: null,
    polaroidBackground: null,
    theme: { sky: '#E7DCC4', ground: '#D3BE93', accent: '#275687', landscape: 'praia' },
  },
  {
    id: 'latinoamerica-raiz',
    type: 'capsula',
    number: '002',
    name: 'Latinoamérica Raíz',
    artistId: 'cataclism0',
    status: 'disponivel',
    concept: 'De onde viemos, o que nos sustenta.',
    story: [
      'Uma exploração artística das nossas raízes latino-americanas e da nossa conexão com a natureza.',
      'Sementes, cordilheiras, rios e pássaros como um mapa afetivo do continente. Texto provisório: complementar com o conceito final do artista.',
    ],
    images: [
      { src: null, caption: 'Caderno de campo' },
      { src: null, caption: 'Traço original em nanquim' },
    ],
    cover: null,
    polaroidBackground: null,
    theme: { sky: '#DCE0D2', ground: '#4E6B57', accent: '#025951', landscape: 'montanha' },
  },
  {
    id: 'surfing',
    type: 'capsula',
    number: '003',
    name: 'Surfing',
    artistId: 'a-definir',
    status: 'disponivel',
    concept: 'Texto provisório.',
    story: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Texto provisório: a história desta cápsula ainda está em desenvolvimento.',
    ],
    images: [
      { src: null, caption: 'Imagem da cápsula' },
      { src: null, caption: 'Processo' },
    ],
    cover: null,
    polaroidBackground: null,
    theme: { sky: '#D5E0E4', ground: '#7E9DB0', accent: '#275687', landscape: 'mar' },
  },
]

/* -------------------------------- MODELOS -------------------------------- */
const p = (name, opts = {}) => ({
  profile: `/prendas/${name}-perfil.webp`,
  back: `/prendas/${name}-costas.webp`,
  front: null,
  details: [`/prendas/${name}-detalhe-estampa.webp`, `/prendas/${name}-detalhe-gola.webp`],
  ...opts,
})
const stock = (P, M, G, GG) => ({ P, M, G, GG })

const COLOR = {
  lavanda: { name: 'Lavanda', hex: '#8E7BA6' },
  areia: { name: 'Areia', hex: '#D6C39B' },
  cru: { name: 'Cru', hex: '#ECE4D0' },
  verde: { name: 'Verde mata', hex: '#2D5A4F' },
  oceano: { name: 'Oceano', hex: '#3A5D8A' },
  celeste: { name: 'Celeste', hex: '#9DB3C2' },
}
const variant = (color, st, placeholder = true) => ({
  id: color,
  ...COLOR[color],
  images: p(color),
  placeholder,
  stock: st,
})

export const MODELS = [
  // #001 — Altinha
  {
    id: 'roda-na-areia',
    capsuleId: 'altinha',
    name: 'Roda na Areia',
    description: 'Uma roda desenhada em linha contínua, como se a bola nunca tivesse caído.',
    price: 219,
    sizeGuide: 'oversized',
    editionSize: 60,
    variants: [variant('areia', stock(3, 5, 4, 1)), variant('cru', stock(2, 0, 3, 2))],
  },
  {
    id: 'toque-curto',
    capsuleId: 'altinha',
    name: 'Toque Curto',
    description: 'Três toques, três traços. Ilustração mínima sobre algodão pesado.',
    price: 199,
    sizeGuide: 'oversized',
    editionSize: 50,
    variants: [variant('oceano', stock(0, 2, 3, 0)), variant('cru', stock(1, 3, 2, 1))],
  },

  // #002 — Latinoamérica Raíz
  {
    id: 'raiz-aerea',
    capsuleId: 'latinoamerica-raiz',
    name: 'Raiz Aérea',
    description: 'Raízes que crescem para o alto. Ilustração em nanquim de @cataclism0.',
    price: 249,
    sizeGuide: 'oversized',
    editionSize: 50,
    variants: [variant('verde', stock(2, 3, 3, 1)), variant('areia', stock(2, 2, 1, 0))],
  },
  {
    id: 'semente',
    capsuleId: 'latinoamerica-raiz',
    name: 'Semente',
    description: 'Tudo começa pequeno. Estampa central nas costas.',
    price: 219,
    sizeGuide: 'oversized',
    editionSize: 50,
    variants: [variant('cru', stock(4, 4, 4, 2)), variant('verde', stock(0, 1, 2, 0))],
  },
  {
    id: 'cordilheira',
    capsuleId: 'latinoamerica-raiz',
    name: 'Cordilheira',
    description: 'A espinha dorsal do continente desenhada como uma linha de horizonte.',
    price: 259,
    sizeGuide: 'oversized',
    editionSize: 30,
    variants: [variant('celeste', stock(0, 0, 0, 0))], // esgotado (exemplo)
  },

  // #003 — Surfing
  {
    id: 'coqueiros-madeiro',
    capsuleId: 'surfing',
    name: 'Coqueiros — Madeiro',
    description: 'Ondas e coqueiros da praia do Madeiro. Estampa grande nas costas e logotipo no peito.',
    price: 229,
    sizeGuide: 'oversized',
    editionSize: 80,
    variants: [variant('lavanda', stock(3, 4, 4, 2), false), variant('areia', stock(2, 3, 2, 1))],
  },
  {
    id: 'primeira-onda',
    capsuleId: 'surfing',
    name: 'Primeira Onda',
    description: 'Texto provisório.',
    price: 239,
    sizeGuide: 'oversized',
    editionSize: 40,
    variants: [variant('oceano', stock(2, 3, 3, 1)), variant('celeste', stock(1, 2, 2, 1))],
  },
]

// Fotos: Unsplash (licença livre) e Wikimedia Commons (ver crédito no item).
// Para o site final, troque pelas fotos das peças reais em estoque.
const unsplash = (id, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

export const watches = [
  {
    id: 'omega-speedmaster',
    brand: 'Omega',
    model: 'Speedmaster Moonwatch',
    short: 'Cronógrafo, aço, corda manual',
    description:
      'O cronógrafo que foi à Lua. Mostrador preto, escala taquimétrica na luneta e o movimento manual que mantém o ritual de dar corda todas as manhãs.',
    specs: [
      ['Caixa', '42 mm, aço'],
      ['Movimento', 'Corda manual'],
      ['Resistência', '50 m'],
      ['Pulseira', 'Aço'],
    ],
    hero: unsplash('1625391382883-ec8ec1032552', 2000),
    img: unsplash('1588524789663-e6163803c589', 900),
  },
  {
    id: 'cartier-santos-dumont',
    brand: 'Cartier',
    model: 'Santos-Dumont',
    short: 'Caixa quadrada, aço, pulseira de couro',
    description:
      'Desenhado em 1904 para o aviador Alberto Santos-Dumont. Caixa quadrada fina, algarismos romanos e ponteiros de aço azulado.',
    specs: [
      ['Caixa', 'Aço, formato quadrado'],
      ['Mostrador', 'Prata, algarismos romanos'],
      ['Ponteiros', 'Aço azulado'],
      ['Pulseira', 'Couro'],
    ],
    hero: unsplash('1773414686135-cffd9fbe3590', 2000),
    img: unsplash('1773414686135-cffd9fbe3590', 900),
  },
  {
    id: 'rolex-submariner-azul',
    brand: 'Rolex',
    model: 'Submariner Date',
    short: 'Mostrador e luneta azuis',
    description:
      'A referência dos relógios de mergulho desde 1953. Luneta giratória em cerâmica, lupa sobre a data e 300 metros de estanqueidade.',
    specs: [
      ['Mostrador', 'Azul'],
      ['Luneta', 'Cerâmica, giratória'],
      ['Resistência', '300 m'],
      ['Pulseira', 'Oyster'],
    ],
    hero: unsplash('1662384205880-2c7a9879cc0c', 2000),
    img: unsplash('1662384205880-2c7a9879cc0c', 900),
  },
  {
    id: 'omega-seamaster',
    brand: 'Omega',
    model: 'Seamaster Professional 300M',
    short: 'Mergulho, mostrador azul, aço',
    img: unsplash('1774744287122-4a0c96786dbd', 900),
  },
  {
    id: 'omega-aquaterra',
    brand: 'Omega',
    model: 'Seamaster Aqua Terra',
    short: 'Mostrador com linhas horizontais, aço',
    img: unsplash('1769472564136-b73481c3b8a4', 900),
  },
  {
    id: 'cartier-roadster',
    brand: 'Cartier',
    model: 'Roadster Cronógrafo',
    short: 'Caixa tonneau, aço',
    img: unsplash('1747995525955-92010650c3ae', 900),
  },
  {
    id: 'cartier-tank',
    brand: 'Cartier',
    model: 'Tank',
    short: 'Caixa retangular dourada, couro preto',
    img: unsplash('1581063683670-6df2247f1d8e', 900),
  },
  {
    id: 'rolex-submariner-preto',
    brand: 'Rolex',
    model: 'Submariner Date',
    short: 'Mostrador e luneta pretos, Oystersteel',
    img: unsplash('1662384197911-e82189f4dc60', 900),
  },
  {
    id: 'rolex-datejust',
    brand: 'Rolex',
    model: 'Datejust',
    short: 'Bicolor, luneta canelada, pulseira Jubilee',
    img: unsplash('1773414685933-bfc3ccf89a3c', 900),
  },
  {
    id: 'bvlgari-serpenti',
    brand: 'Bvlgari',
    model: 'Serpenti Tubogas',
    short: 'Ouro rosa, mostrador preto, cravejado',
    img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/BVLGARI_watch.jpg/960px-BVLGARI_watch.jpg',
    light: true,
    credit: 'Foto: Antonio Barella, CC BY-SA 4.0, via Wikimedia Commons',
  },
]

export const featured = ['omega-speedmaster', 'cartier-santos-dumont', 'rolex-submariner-azul'].map((id) =>
  watches.find((w) => w.id === id),
)

export const brands = [
  {
    name: 'Omega',
    origin: 'Bienne, Suíça, desde 1848',
    text: 'Cronometragem oficial dos Jogos Olímpicos e o relógio que acompanhou a Apollo 11.',
  },
  {
    name: 'Cartier',
    origin: 'Paris, França, desde 1847',
    text: 'A joalheria dos reis que transformou o relógio de pulso em objeto de desenho.',
  },
  {
    name: 'Rolex',
    origin: 'Genebra, Suíça, desde 1905',
    text: 'Caixa Oyster, rotor Perpetual e modelos que mantêm valor ao longo das décadas.',
  },
  {
    name: 'Bvlgari',
    origin: 'Roma, Itália, desde 1884',
    text: 'Desenho italiano, da serpente Serpenti aos recordes de relojoaria ultrafina.',
  },
]

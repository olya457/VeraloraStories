export type GlossaryTerm = {
  id: string;
  term: string;
  category: 'Chocolate' | 'Coffee' | 'Baking' | 'Science';
  definition: string;
};

export const glossary: readonly GlossaryTerm[] = [
  {
    id: 'conching',
    term: 'Conching',
    category: 'Chocolate',
    definition:
      'Extended mixing and aeration of chocolate that reduces harsh flavours and turns a coarse mass into a smooth, glossy product. Developed by Rodolphe Lindt in 1879.',
  },
  {
    id: 'tempering',
    term: 'Tempering',
    category: 'Chocolate',
    definition:
      'Carefully heating and cooling chocolate so cocoa butter sets into stable crystals. Well-tempered chocolate is glossy, snaps cleanly, and resists pale bloom.',
  },
  {
    id: 'cocoa-butter',
    term: 'Cocoa butter',
    category: 'Chocolate',
    definition:
      'The pale fat pressed from cacao beans. It melts near body temperature, which is why chocolate melts smoothly in the mouth.',
  },
  {
    id: 'cocoa-solids',
    term: 'Cocoa solids',
    category: 'Chocolate',
    definition:
      'The dark, nonfat particles of the cacao bean that carry most of chocolate’s colour and flavour. White chocolate contains none of them.',
  },
  {
    id: 'bloom',
    term: 'Bloom',
    category: 'Chocolate',
    definition:
      'Pale grey streaks on chocolate caused by unstable cocoa-butter crystals or by sugar drawing moisture. A sign of poor tempering or storage.',
  },
  {
    id: 'theobromine',
    term: 'Theobromine',
    category: 'Chocolate',
    definition:
      'The main natural stimulant in cacao, chemically related to caffeine but usually present at a much higher concentration.',
  },
  {
    id: 'ganache',
    term: 'Ganache',
    category: 'Chocolate',
    definition:
      'A smooth emulsion of chocolate and warm cream, used as a filling, glaze, or truffle base.',
  },
  {
    id: 'praline',
    term: 'Praline',
    category: 'Chocolate',
    definition:
      'A filled chocolate — in the Belgian sense a moulded shell with a soft centre; elsewhere a caramelised nut-and-sugar confection.',
  },
  {
    id: 'gianduia',
    term: 'Gianduia',
    category: 'Chocolate',
    definition:
      'A blend of chocolate and finely ground hazelnuts, born in Turin. The single-portion version is the gianduiotto.',
  },
  {
    id: 'fermentation',
    term: 'Fermentation',
    category: 'Science',
    definition:
      'A microbial process that, in freshly harvested cacao and coffee, creates the chemical precursors needed for their familiar aromas during roasting.',
  },
  {
    id: 'roasting',
    term: 'Roasting',
    category: 'Coffee',
    definition:
      'Heating green coffee (or cacao) beans to develop colour, aroma, and flavour through browning reactions.',
  },
  {
    id: 'espresso',
    term: 'Espresso',
    category: 'Coffee',
    definition:
      'A concentrated coffee made by forcing hot water through finely ground, compacted coffee under pressure.',
  },
  {
    id: 'moka',
    term: 'Moka pot',
    category: 'Coffee',
    definition:
      'A stovetop brewer that uses steam pressure to push hot water up through ground coffee. Introduced by Bialetti in 1933.',
  },
  {
    id: 'pour-over',
    term: 'Pour-over',
    category: 'Coffee',
    definition:
      'A brewing method in which hot water is poured through ground coffee held in a paper or metal filter, popularised by Melitta Bentz’s 1908 filter.',
  },
  {
    id: 'maillard',
    term: 'Maillard reaction',
    category: 'Science',
    definition:
      'A reaction between sugars and amino compounds that produces the brown colours and roasted aromas of baked, seared, and roasted foods.',
  },
  {
    id: 'caramelization',
    term: 'Caramelization',
    category: 'Science',
    definition:
      'The browning that happens when sugars alone are heated — distinct from the Maillard reaction, which also needs amino compounds.',
  },
  {
    id: 'emulsion',
    term: 'Emulsion',
    category: 'Science',
    definition:
      'A stable mixture of two liquids that normally separate, such as fat and water. Mayonnaise and ganache are emulsions.',
  },
  {
    id: 'bromelain',
    term: 'Bromelain',
    category: 'Science',
    definition:
      'A protein-splitting enzyme in fresh pineapple. It stops gelatin (a protein) from setting until heat deactivates it.',
  },
  {
    id: 'retrogradation',
    term: 'Retrogradation',
    category: 'Baking',
    definition:
      'The gradual re-ordering of starch molecules during storage that makes bread firm and stale even without drying out.',
  },
  {
    id: 'cream-of-tartar',
    term: 'Cream of tartar',
    category: 'Baking',
    definition:
      'Potassium hydrogen tartrate, a by-product of winemaking. Combined with baking soda it helps baked goods rise predictably.',
  },
  {
    id: 'custard',
    term: 'Custard',
    category: 'Baking',
    definition:
      'A mixture thickened by eggs and milk or cream — the filling of Boston cream pie and the base of crème brûlée.',
  },
  {
    id: 'sponge-cake',
    term: 'Sponge cake',
    category: 'Baking',
    definition:
      'A light cake leavened largely by air whipped into eggs, giving an open, springy crumb.',
  },
  {
    id: 'hygroscopic',
    term: 'Hygroscopic',
    category: 'Science',
    definition:
      'Describing an ingredient that readily absorbs moisture from the air — honey and sugar are hygroscopic.',
  },
  {
    id: 'confection',
    term: 'Confection',
    category: 'Chocolate',
    definition:
      'A sweet food prepared with sugar or syrup — chocolates, candies, and many pastries are confections.',
  },
];

export const glossaryCategories = [
  'All',
  'Chocolate',
  'Coffee',
  'Baking',
  'Science',
] as const;

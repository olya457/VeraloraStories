export type LandmarkTheme =
  | 'Cafés'
  | 'Chocolate'
  | 'Coffee'
  | 'Pastry'
  | 'Sweets';

export type Landmark = {
  id: string;
  title: string;
  theme: LandmarkTheme;
  location: string;
  year: number;
  summary: string;
  address: string;
  legacy: string;
};

export const landmarkThemes = [
  'All',
  'Cafés',
  'Chocolate',
  'Coffee',
  'Pastry',
  'Sweets',
] as const;

export const landmarks: readonly Landmark[] = [
  {
    id: 'cafe-central',
    title: 'Café Central',
    theme: 'Cafés',
    location: 'Vienna, Austria',
    year: 1876,
    summary:
      'Opened in 1876, this grand Viennese coffeehouse became a gathering place for writers, artists, chess players, and political thinkers. A table, a newspaper, and one cup of coffee could support hours of discussion.',
    address: 'Herrengasse 14, inside Vienna’s historic Palais Ferstel.',
    legacy:
      'Café Central reflects the Viennese tradition of treating coffeehouses as public living rooms—places for reading, debate, creativity, and unhurried conversation.',
  },
  {
    id: 'sacher-torte',
    title: 'The Original Sacher-Torte',
    theme: 'Pastry',
    location: 'Vienna, Austria',
    year: 1832,
    summary:
      'In 1832, sixteen-year-old apprentice Franz Sacher was asked to prepare a special dessert when the head chef became unavailable. His chocolate cake with apricot jam became one of Austria’s most recognizable culinary creations.',
    address:
      'Hotel Sacher, Philharmoniker Strasse 4, opposite the Vienna State Opera.',
    legacy:
      'The cake is still associated with its original combination of chocolate, apricot jam, and unsweetened whipped cream, turning a last-minute kitchen task into a lasting tradition.',
  },
  {
    id: 'caffe-florian',
    title: 'Caffè Florian',
    theme: 'Cafés',
    location: 'Venice, Italy',
    year: 1720,
    summary:
      'Opened in 1720 under the name Alla Venezia Trionfante, this coffeehouse welcomed visitors in the arcades of St. Mark’s Square. It later became known by the first name of its founder, Floriano Francesconi.',
    address: 'Procuratie Nuove, Piazza San Marco, Venice.',
    legacy:
      'Its long history connects Venetian coffee culture with art, travel, commerce, and the social life of one of Europe’s most influential port cities.',
  },
  {
    id: 'conching-breakthrough',
    title: 'The Conching Breakthrough',
    theme: 'Chocolate',
    location: 'Bern, Switzerland',
    year: 1879,
    summary:
      'In 1879, chocolatier Rodolphe Lindt developed the conching process. Extended mixing transformed coarse chocolate into a smoother, more aromatic product that melted pleasantly in the mouth.',
    address: 'The breakthrough took place during Lindt’s early work in Bern.',
    legacy:
      'Conching changed both chocolate texture and industrial production, helping establish the smooth style now associated with Swiss chocolate.',
  },
  {
    id: 'milk-chocolate',
    title: 'The Birth of Milk Chocolate',
    theme: 'Chocolate',
    location: 'Vevey, Switzerland',
    year: 1875,
    summary:
      'After years of experimentation, Daniel Peter successfully combined chocolate with processed milk in 1875. The solution produced a stable, smooth confection unlike the darker chocolate products common at the time.',
    address:
      'Vevey, on the shore of Lake Geneva, where Peter worked near Henri Nestlé.',
    legacy:
      'Nestlé’s condensed-milk expertise helped solve the difficult problem of adding milk without spoiling the chocolate, opening a new chapter in confectionery.',
  },
  {
    id: 'moka-express',
    title: 'The Moka Express',
    theme: 'Coffee',
    location: 'Omegna, Italy',
    year: 1933,
    summary:
      'Introduced in 1933, the compact octagonal Moka Express used steam pressure to push hot water through ground coffee. It brought strong, café-style coffee preparation into ordinary homes.',
    address:
      'Crusinallo, a district of Omegna in northern Italy, where the Bialetti workshop operated.',
    legacy:
      'The brewer’s simple construction and distinctive aluminium shape made it an icon of twentieth-century Italian domestic design.',
  },
  {
    id: 'la-pavoni',
    title: 'La Pavoni Ideale',
    theme: 'Coffee',
    location: 'Milan, Italy',
    year: 1905,
    summary:
      'Founded in 1905, La Pavoni introduced the Ideale espresso machine and helped move rapid coffee preparation from experimental machinery into professional cafés.',
    address:
      'The company began in a small Milanese workshop run by Desiderio Pavoni.',
    legacy:
      'The Ideale helped shape the modern café bar, where a machine on the counter could serve a fresh cup within moments.',
  },
  {
    id: 'palmer-house-brownie',
    title: 'The Palmer House Brownie',
    theme: 'Pastry',
    location: 'Chicago, Illinois, USA',
    year: 1893,
    summary:
      'In 1893, Bertha Palmer requested a compact chocolate dessert suitable for guests attending the World’s Columbian Exposition. The Palmer House kitchen created a dense cake-like square topped with walnuts.',
    address: 'Palmer House, 17 East Monroe Street, Chicago.',
    legacy:
      'The original hotel recipe includes an apricot glaze and remains noticeably different from many modern brownies.',
  },
  {
    id: 'bournville-village',
    title: 'Bournville Model Village',
    theme: 'Chocolate',
    location: 'Birmingham, England',
    year: 1879,
    summary:
      'The Cadbury family did more than build a chocolate factory. They developed housing, gardens, and community spaces intended to improve living conditions for workers and their families.',
    address:
      'Bournville lies southwest of central Birmingham, close to the historic Cadbury factory.',
    legacy:
      'The factory development began in 1879, while plans for the larger model village expanded after George Cadbury purchased additional land in 1893.',
  },
  {
    id: 'maison-cailler',
    title: 'Maison Cailler',
    theme: 'Chocolate',
    location: 'Broc, Switzerland',
    year: 1898,
    summary:
      'This historic factory presents the ingredients, machinery, techniques, and craftsmanship behind Swiss chocolate. Visitors can observe production and explore how cocoa becomes a finished confection.',
    address: 'Rue Jules-Bellet 7, Broc, in Switzerland’s Gruyère region.',
    legacy:
      'Cailler describes itself as Switzerland’s oldest surviving chocolate brand, while its Broc factory traces its history to 1898.',
  },
  {
    id: 'first-gianduiotto',
    title: 'The First Gianduiotto',
    theme: 'Chocolate',
    location: 'Turin, Italy',
    year: 1865,
    summary:
      'During the 1865 Turin Carnival, chocolatiers presented a small boat-shaped confection made from cocoa and finely ground Piedmont hazelnuts. Wrapped individually, it became known as the gianduiotto.',
    address:
      'The confection is closely connected to Turin and the hazelnut-growing region of Piedmont.',
    legacy:
      'The name refers to Gianduja, a traditional Piedmontese carnival character. The combination helped establish gianduia as one of Turin’s signature chocolate styles.',
  },
  {
    id: 'first-nutella-jar',
    title: 'The First Nutella Jar',
    theme: 'Chocolate',
    location: 'Alba, Italy',
    year: 1964,
    summary:
      'Ferrero gradually transformed its earlier hazelnut-and-cocoa creations into a smooth spread. In 1964, the first jar carrying the Nutella name appeared.',
    address:
      'The story began in Alba, a town in Piedmont surrounded by an important hazelnut-growing region.',
    legacy:
      'Earlier versions were produced as solid loaves that could be sliced. The recipe evolved into a spreadable cream combining local hazelnuts with a smaller amount of cocoa.',
  },
  {
    id: 'chocolate-secret-note',
    title: 'The Chocolate with a Secret Note',
    theme: 'Chocolate',
    location: 'Perugia, Italy',
    year: 1922,
    summary:
      'In 1922, Luisa Spagnoli combined hazelnut pieces with a whole hazelnut and covered the creation in dark chocolate. Its original name, Cazzotto, meant “punch,” because its shape resembled a clenched fist.',
    address: 'The confection was developed by Perugina in the Umbrian city of Perugia.',
    legacy:
      'The chocolate was renamed Bacio, meaning “kiss.” It later became famous for the small romantic messages placed inside its silver-and-blue wrapper.',
  },
  {
    id: 'pasteis-de-belem',
    title: 'Pastéis de Belém',
    theme: 'Pastry',
    location: 'Lisbon, Portugal',
    year: 1837,
    summary:
      'In 1837, a bakery beside a sugar refinery began producing crisp custard pastries using a recipe associated with the nearby Jerónimos Monastery.',
    address:
      'The bakery operates in Lisbon’s historic Belém district, close to the monastery from which the recipe tradition originated.',
    legacy:
      'The custard and pastry are still prepared according to a protected method in a workspace known as the “Secret Room.” Only pastries made there carry the Pastéis de Belém name.',
  },
  {
    id: 'belgian-praline',
    title: 'The Belgian Praline',
    theme: 'Chocolate',
    location: 'Brussels, Belgium',
    year: 1912,
    summary:
      'In 1912, Jean Neuhaus Jr. replaced the medicine once enclosed in chocolate shells at his family’s shop with a soft, flavorful filling. The result became known as the Belgian praline.',
    address: 'The invention emerged from the Neuhaus family business in Brussels.',
    legacy:
      'In 1915, Louise Agostini developed the ballotin, a protective rectangular gift box designed to keep delicate pralines from being crushed in paper bags.',
  },
  {
    id: 'triangular-toblerone',
    title: 'The Triangular Toblerone',
    theme: 'Chocolate',
    location: 'Bern, Switzerland',
    year: 1908,
    summary:
      'In 1908, Theodor Tobler and Emil Baumann created a milk chocolate bar containing honey and almond nougat, distinguished by its connected triangular pieces.',
    address:
      'The chocolate was developed in Bern, where the Tobler family had established its confectionery business.',
    legacy:
      'Its name combines Tobler with torrone, the Italian word for honey-and-almond nougat. The famous Matterhorn appeared on the packaging later, in 1970.',
  },
  {
    id: 'hersheys-milk-bar',
    title: 'Hershey’s First Milk Chocolate Bar',
    theme: 'Chocolate',
    location: 'Hershey, Pennsylvania, USA',
    year: 1900,
    summary:
      'Milton Hershey established his chocolate company in 1894 and sold the first Hershey milk chocolate bar in 1900.',
    address:
      'The company built its major factory in central Pennsylvania, close to dairy farms that could supply fresh milk.',
    legacy:
      'The large-scale production system helped make milk chocolate more widely available in the United States instead of limiting it to expensive specialty shops.',
  },
  {
    id: 'paper-coffee-filter',
    title: 'The Paper Coffee Filter',
    theme: 'Coffee',
    location: 'Dresden, Germany',
    year: 1908,
    summary:
      'Tired of coffee grounds entering her cup, Melitta Bentz experimented with a perforated container and absorbent paper taken from her son’s school supplies.',
    address:
      'She developed the idea in Dresden and registered her coffee-filter design on June 20, 1908.',
    legacy:
      'The simple filter produced a cleaner drink than many metal strainers of the period and became the foundation of modern pour-over coffee preparation.',
  },
  {
    id: 'boston-cream-pie',
    title: 'Boston Cream Pie',
    theme: 'Pastry',
    location: 'Boston, Massachusetts, USA',
    year: 1856,
    summary:
      'Despite its name, Boston Cream Pie is a layered sponge cake filled with custard and finished with chocolate. It was created at the Parker House in 1856.',
    address:
      'The original dessert is associated with the historic Parker House hotel in downtown Boston.',
    legacy:
      'Cakes and pies were sometimes baked in similar pans during the nineteenth century, helping explain the unusual name. In 1996, it became the official state dessert of Massachusetts.',
  },
  {
    id: 'bananas-foster',
    title: 'Bananas Foster',
    theme: 'Pastry',
    location: 'New Orleans, Louisiana, USA',
    year: 1951,
    summary:
      'In 1951, restaurateur Owen Brennan asked chef Paul Blangé to develop a dessert featuring bananas. The result combined bananas, butter, brown sugar, rum, and ice cream in a dramatic flambéed presentation.',
    address: 'The dish was created for Brennan’s restaurant in New Orleans.',
    legacy:
      'New Orleans was an important entry point for imported bananas. The dessert was named after Richard Foster, a friend of Brennan.',
  },
  {
    id: 'trinity-burnt-cream',
    title: 'Trinity Burnt Cream',
    theme: 'Pastry',
    location: 'Cambridge, England',
    year: 1890,
    summary:
      'A rich custard topped with caramelized sugar has been served at Trinity College since the late nineteenth century. Some versions were marked with the college crest using a heated branding iron.',
    address:
      'The dessert remains associated with the kitchens of Trinity College at the University of Cambridge.',
    legacy:
      'The college does not claim to have invented crème brûlée. Instead, its documented connection is to a distinctive local version known as Cambridge Burnt Cream or Trinity Cream.',
  },
  {
    id: 'toll-house-cookie',
    title: 'The Toll House Cookie',
    theme: 'Pastry',
    location: 'Whitman, Massachusetts, USA',
    year: 1938,
    summary:
      'Ruth Wakefield developed a cookie containing pieces of chopped chocolate while running the Toll House restaurant. Instead of disappearing into the dough, the chocolate remained as distinct rich pieces.',
    address:
      'The original Toll House restaurant stood in Whitman, south of Boston.',
    legacy:
      'Wakefield published her Chocolate Crunch Cookie recipe in 1938, and food historians regard it as the earliest published chocolate-chip cookie recipe.',
  },
  {
    id: 'frozen-pop',
    title: 'The Frozen Pop Discovery',
    theme: 'Sweets',
    location: 'Oakland, California, USA',
    year: 1905,
    summary:
      'In 1905, eleven-year-old Frank Epperson left a mixture of powdered drink, water, and a stirring stick outside overnight. Cold weather froze the mixture around the stick and inspired a new portable treat.',
    address:
      'The accidental experiment took place at Epperson’s childhood home in the San Francisco Bay Area.',
    legacy:
      'Epperson later developed the idea commercially and patented a frozen confection on a stick before the product became widely known.',
  },
];

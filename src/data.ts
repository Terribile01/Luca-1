import { Pizza } from './types';

export const PIZZAS: Pizza[] = [
  // ROSSE
  {
    id: "r1",
    name: "Margherita",
    ingredients: "Salsa di pomodoro biologico, mozzarella fior di latte, basilico fresco, olio EVO",
    price: 6.00,
    category: "rosse",
    tags: ["Classica", "Vegetariana"],
    vegetarian: true
  },
  {
    id: "r2",
    name: "Mediterranea",
    ingredients: "Salsa di pomodoro, olive leccino dolci, pomodorini ciliegino confit marinati, origano selvatico",
    price: 6.00,
    category: "rosse",
    tags: ["Leggera", "Vegana"],
    vegetarian: true
  },
  {
    id: "r3",
    name: "Wurstel",
    ingredients: "Salsa di pomodoro, fior di latte, würstel artigianali di pollo e tacchino",
    price: 6.50,
    category: "rosse",
    tags: ["Bambini"]
  },
  {
    id: "r4",
    name: "Salsiccia",
    ingredients: "Salsa di pomodoro, fior di latte, salsiccia fresca marchigiana sgranata a mano",
    price: 6.50,
    category: "rosse",
    tags: ["Saporita"]
  },
  {
    id: "r5",
    name: "Champignon",
    ingredients: "Salsa di pomodoro, mozzarella fior di latte, funghi champignon freschi trifolati",
    price: 6.50,
    category: "rosse",
    tags: ["Vegetariana"],
    vegetarian: true
  },
  {
    id: "r6",
    name: "Carciofini",
    ingredients: "Salsa di pomodoro, fior di latte, carciofini italiani spaccati sott'olio",
    price: 6.50,
    category: "rosse",
    tags: ["Vegetariana"],
    vegetarian: true
  },
  {
    id: "r7",
    name: "Cardinale",
    ingredients: "Salsa di pomodoro, fior di latte, prosciutto cotto alta qualità senza polifosfati aggiunto",
    price: 6.50,
    category: "rosse"
  },
  {
    id: "r8",
    name: "Diavola",
    ingredients: "Salsa di pomodoro, fior di latte, salame ventricina piccante calabrese",
    price: 6.50,
    category: "rosse",
    tags: ["Piccante"],
    spicy: true
  },
  {
    id: "r9",
    name: "Bufalita",
    ingredients: "Salsa di pomodoro, mozzarella di bufala campana DOP spezzata a mano all'uscita",
    price: 7.00,
    category: "rosse",
    tags: ["Gourmet", "Vegetariana"],
    vegetarian: true
  },
  {
    id: "r10",
    name: "Boscaiola Rossa",
    ingredients: "Salsa di pomodoro, fior di latte, funghi champignon e salsiccia nostrana sgranata",
    price: 7.00,
    category: "rosse",
    tags: ["Tradizionale"]
  },
  {
    id: "r11",
    name: "Nduja",
    ingredients: "Salsa di pomodoro, fior di latte, spinaci freschi, nduja di Spilinga, ricotta vaccina",
    price: 8.00,
    category: "rosse",
    tags: ["Piccante", "Gourmet"],
    spicy: true
  },
  {
    id: "r12",
    name: "Bruzia",
    ingredients: "Salsa di pomodoro, mozzarella di bufala campana DOP, acciughe del Mar Cantabrico, capperi di Salina",
    price: 8.00,
    category: "rosse",
    tags: ["Sapida", "Specialità"]
  },
  {
    id: "r13",
    name: "Napoletana",
    ingredients: "Salsa di pomodoro, fior di latte, filetti di acciughe dell'Adriatico, origano di Sicilia",
    price: 7.00,
    category: "rosse"
  },
  {
    id: "r14",
    name: "Cavolata",
    ingredients: "Salsa di pomodoro, fior di latte, crema di cavolo viola fatta in casa, speck tirolese, scamorza affumicata",
    price: 7.00,
    category: "rosse",
    tags: ["Accostamento Unico"]
  },
  {
    id: "r15",
    name: "Bieta e Salsiccia",
    ingredients: "Salsa di pomodoro, mozzarella, bieta campestre saltata all'aglio, salsiccia marchigiana",
    price: 7.00,
    category: "rosse"
  },
  {
    id: "r16",
    name: "Americana Rossa",
    ingredients: "Salsa di pomodoro, mozzarella, würstel di pollo, patate al forno profumate al rosmarino",
    price: 7.00,
    category: "rosse"
  },
  {
    id: "r17",
    name: "Bomba",
    ingredients: "Salsa di pomodoro, mozzarella, salsiccia fresca, peperoni dolci grigliati, cipolla rossa caramellata",
    price: 7.00,
    category: "rosse",
    tags: ["Intensa"]
  },
  {
    id: "r18",
    name: "Capricciosa",
    ingredients: "Salsa di pomodoro, fior di latte, carciofini, funghi freschi, prosciutto cotto, olive nere",
    price: 8.00,
    category: "rosse",
    tags: ["Completa"]
  },
  {
    id: "r19",
    name: "Montanara",
    ingredients: "Salsa di pomodoro, fior di latte, funghi di bosco, prosciutto crudo di Parma 18 mesi, scaglie di Grana",
    price: 8.00,
    category: "rosse",
    tags: ["Sapori d'Alpe"]
  },
  {
    id: "r20",
    name: "Cavolata Special",
    ingredients: "Pomodoro, fior di latte, cavolo viola saltato, pancetta tesa croccante, zola DOP e noci",
    price: 8.00,
    category: "rosse",
    tags: ["Premium"]
  },

  // BIANCHE
  {
    id: "b1",
    name: "Rosmarino",
    ingredients: "Focaccia dorata con emulsione di olio extravergine, sale grosso di Cervia, rosmarino selvatico",
    price: 4.00,
    category: "bianche",
    tags: ["Leggera", "Semplice"],
    vegetarian: true
  },
  {
    id: "b2",
    name: "Cipolla",
    ingredients: "Focaccia dorata con emulsione di olio EVO, cipolla bionda di Suasa affettata finemente, origano",
    price: 4.00,
    category: "bianche",
    tags: ["Tradizione", "Intensa"],
    vegetarian: true
  },
  {
    id: "b3",
    name: "Salsiccia e Patate",
    ingredients: "Mozzarella fior di latte, salsiccia marchigiana sgranata, fettine di patate novelle al forno",
    price: 7.00,
    category: "bianche",
    tags: ["Best Seller", "Confortevole"]
  },
  {
    id: "b4",
    name: "Americana",
    ingredients: "Mozzarella fior di latte, würstel artigianale, patate rustiche al forno con erbe aromatiche",
    price: 7.00,
    category: "bianche"
  },
  {
    id: "b5",
    name: "Ortolana",
    ingredients: "Mozzarella, zucchine grigliate, melanzane striate, pomodorini confit caramellati, basilico",
    price: 7.00,
    category: "bianche",
    tags: ["Vegetariana", "Fresca"],
    vegetarian: true
  },
  {
    id: "b6",
    name: "4 Formaggi",
    ingredients: "Mozzarella di bufala, fontina valdostana, edamer dolce, zola piccante DOP, Grana grattugiato",
    price: 7.00,
    category: "bianche",
    tags: ["Cremosa", "Vegetariana"],
    vegetarian: true
  },
  {
    id: "b7",
    name: "Regina",
    ingredients: "Mozzarella di bufala campana DOP all'uscita, pomodorini ciliegino confit dolci, emulsione al basilico",
    price: 7.00,
    category: "bianche",
    tags: ["Fresca", "Vegetariana"],
    vegetarian: true
  },
  {
    id: "b8",
    name: "Emiliana",
    ingredients: "Mozzarella fior di latte, mortadella di Bologna IGP, stracciatella, pesto di basilico genovese DOP, granella di pistacchi tostati",
    price: 7.00,
    category: "bianche",
    tags: ["Gourmet", "Irresistibile"]
  },
  {
    id: "b9",
    name: "Cotto e Carciofini",
    ingredients: "Mozzarella, prosciutto cotto d'alta qualità, carciofini grigliati, provola affumicata campana",
    price: 7.00,
    category: "bianche"
  },
  {
    id: "b10",
    name: "Broccoli e Patate",
    ingredients: "Mozzarella fior di latte, patate a fette salate, broccoli saltati in padella con peperoncino, provola affumicata",
    price: 7.00,
    category: "bianche",
    tags: ["Rustica"]
  },
  {
    id: "b11",
    name: "Vegetariana",
    ingredients: "Crema di radicchio nostrano, spinaci novelli, bietolina, patate schiacciate, fiocchi di ricotta vaccina fresca",
    price: 7.00,
    category: "bianche",
    tags: ["Ricca", "Vegetariana"],
    vegetarian: true
  },
  {
    id: "b12",
    name: "Saporita",
    ingredients: "Mozzarella, spinaci freschi saltati, pancetta tesa stagionata croccante, fontina, pinoli del golfo",
    price: 7.00,
    category: "bianche"
  },
  {
    id: "b13",
    name: "SPQR",
    ingredients: "Mozzarella fior di latte, pancetta pepata, fave fresche sgusciate novelle, pecorino romano DOP grattugiato",
    price: 7.00,
    category: "bianche",
    tags: ["Tradizionale Laziale"]
  },
  {
    id: "b14",
    name: "Specktacolare",
    ingredients: "Mozzarella fior di latte, rucola selvatica fresca, speck dell'Alto Adige IGP, crema di formaggio Taleggio caldo",
    price: 8.00,
    category: "bianche",
    tags: ["Gourmet", "Sapori Decisi"]
  },
  {
    id: "b15",
    name: "Stracca",
    ingredients: "Mozzarella, zucchine saltate a velo, pancetta dolce arrotolata, fiocchi di stracchino fresco cremoso",
    price: 7.00,
    category: "bianche"
  },
  {
    id: "b16",
    name: "DOC",
    ingredients: "Mozzarella fior di latte, pomodoro datterino marinato, mozzarella di bufala all'uscita, prosciutto crudo di Parma 18 mesi, scaglie di padano",
    price: 8.00,
    category: "bianche",
    tags: ["Sontuosa", "Qualità Cruda"]
  },
  {
    id: "b17",
    name: "Zola",
    ingredients: "Mozzarella fior di latte, radicchio trevigiano fresco croccante, gorgonzola piccante DOP, gherigli di noce piemontesi",
    price: 7.00,
    category: "bianche",
    tags: ["Contrasto Perfetto", "Vegetariana"],
    vegetarian: true
  },
  {
    id: "b18",
    name: "Crostino",
    ingredients: "Mozzarella fior di latte, funghi prataioli marinati, prosciutto cotto arrostito alle erbe",
    price: 7.00,
    category: "bianche"
  },
  {
    id: "b19",
    name: "Funghi e Patate",
    ingredients: "Mozzarella, funghi champignon trifolati, patate saltate alla piastra, burro chiarificato e cipolla rossa caramellata",
    price: 7.00,
    category: "bianche",
    tags: ["Abbondante", "Vegetariana"],
    vegetarian: true
  },
  {
    id: "b20",
    name: "Tirolese",
    ingredients: "Mozzarella fior di latte, speck affumicato stiriano, spinaci cotti al vapore, pecorino sardo semistagionato",
    price: 8.00,
    category: "bianche",
    tags: ["Montanara"]
  },
  {
    id: "b21",
    name: "Tonno e Cipolla",
    ingredients: "Mozzarella, filetti di tonno pinna gialla sott'olio d'oliva, cipolla rossa di Tropea IGP caramellata",
    price: 7.50,
    category: "bianche",
    tags: ["Classico Intramontabile"]
  },
  {
    id: "b22",
    name: "Violetta",
    ingredients: "Mozzarella fior di latte, crema di cavolo rosso, uova sode sbriciolate, prosciutto cotto, scaglie di Grana",
    price: 7.00,
    category: "bianche",
    tags: ["Scenografica"]
  },
  {
    id: "b23",
    name: "Faber",
    ingredients: "Mozzarella fior di latte, pomodorini ciliegini confit, ciliegine di bufala DOP all'uscita, generosa cucchiaiata di pesto fatto in casa",
    price: 7.00,
    category: "bianche",
    tags: ["Fiammante", "Vegetariana"],
    vegetarian: true
  },
  {
    id: "b24",
    name: "Primavera",
    ingredients: "Mozzarella, datterini freschi, rucola fresca piccante, prosciutto crudo di Parma dolce, scaglie stagionate di parmigiano",
    price: 7.00,
    category: "bianche",
    tags: ["Estiva"]
  },
  {
    id: "b25",
    name: "Boscaiola",
    ingredients: "Mozzarella fior di latte, salsiccia saporita sbriciolata, funghi misti di bosco trifolati",
    price: 7.00,
    category: "bianche",
    tags: ["Amatissima"]
  }
];

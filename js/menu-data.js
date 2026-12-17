// ============================================
//  RICH DIAMOND LOUNGE – MENU DATA
//  To change a price, just edit the number.
//  price2 = glass / tot / shot price (optional)
// ============================================

const MENU = [
  {
    id: "signature",
    title: "Signature Cocktails",
    items: [
      { name: "The Rich Diamond", desc: "Whiskey shaken with fresh lime, warm and smooth.", price: 90 },
      { name: "Monkey Gland", desc: "Vodka with sweet orange juice.", price: 90 },
      { name: "Sidecar", desc: "Premium cognac with a bright twist of lemon.", price: 130 }
    ]
  },
  {
    id: "cocktails",
    title: "Cocktails",
    items: [
      { name: "Mojito", desc: "White rum, lime and fresh mint.", price: 75 },
      { name: "Margarita", desc: "Tequila and fresh lime, served with a salted rim.", price: 90 },
      { name: "Long Island Iced Tea", desc: "A mix of five spirits, topped with cola.", price: 110 },
      { name: "Strawberry Daiquiri", desc: "Rum, lime and blended strawberries.", price: 80 },
      { name: "Cosmopolitan", desc: "Vodka, lime and cranberry.", price: 80 },
      { name: "Black Collins", desc: "Gin, fresh lemon and a smooth syrup.", price: 90 },
      { name: "Martini", desc: "Vodka and dry vermouth with a citrus twist.", price: 90 },
      { name: "Whiskey Sour", desc: "Whiskey with a sharp citrus finish.", price: 75 }
    ]
  },
  {
    id: "jugs",
    title: "Jugs",
    items: [
      { name: "Mojito Jug", desc: "Passion fruit and blueberry.", price: 165 },
      { name: "Diamond Pick-Me-Up", desc: "House jug to get the night going.", price: 165 }
    ]
  },
  {
    id: "champagne",
    title: "Champagne",
    items: [
      { name: "Moët & Chandon Nectar", size: "750ml", price: 2000 },
      { name: "Veuve Clicquot Yellow Label", size: "750ml", price: 2000 },
      { name: "Veuve Clicquot Rich", size: "750ml", price: 2300 },
      { name: "Laurent-Perrier", size: "750ml", price: 2000 },
      { name: "Dom Pérignon", size: "750ml", price: 9000 }
    ]
  },
  {
    id: "sparkling",
    title: "Sparkling & Rosé",
    items: [
      { name: "Krone Rosé Cuvée Brut", size: "750ml", price: 455 },
      { name: "Krone Night Nectar", size: "750ml", price: 455 },
      { name: "Krone Blanc de Blancs", size: "750ml", price: 1200 },
      { name: "Whispering Angel Rosé", size: "750ml", price: 750 }
    ]
  },
  {
    id: "white-wine",
    title: "White Wine",
    columns: ["Bottle", "Glass"],
    items: [
      { name: "Spier 21 Gables Chenin Blanc", size: "750ml", price: 640, price2: 145 },
      { name: "Spier Seaward Chardonnay", size: "750ml", price: 290, price2: 75 },
      { name: "Spier Seaward Sauvignon Blanc", size: "750ml", price: 310, price2: 80 },
      { name: "Spier Signature Chenin Blanc", size: "750ml", price: 160, price2: 75 },
      { name: "Spier Signature Sauvignon Blanc", size: "750ml", price: 165, price2: 50 }
    ]
  },
  {
    id: "red-wine",
    title: "Red Wine",
    columns: ["Bottle", "Glass"],
    items: [
      { name: "Fat Bastard Cabernet Sauvignon", size: "750ml", price: 330 },
      { name: "Spier Merlot", size: "750ml", price: 200 },
      { name: "Spier Signature Pinot Noir", size: "750ml", price: 175, price2: 50 },
      { name: "Vilafonté", size: "750ml", price: 590 }
    ]
  },
  {
    id: "cognac",
    title: "Cognac",
    columns: ["Bottle", "Tot"],
    items: [
      { name: "Hennessy VS", size: "750ml", price: 1500, price2: 55 },
      { name: "Hennessy VSOP Privilège", size: "750ml", price: 2200 },
      { name: "Hennessy XO", size: "750ml", price: 7500 },
      { name: "Rémy Martin VS", size: "750ml", price: 1500 },
      { name: "Rémy Martin VSOP", size: "750ml", price: 2100 },
      { name: "Rémy Martin 1738", size: "750ml", price: 3000 },
      { name: "Courvoisier VS", size: "750ml", price: 1400 },
      { name: "Courvoisier VSOP", size: "750ml", price: 2200 },
      { name: "Martell", size: "750ml", price: 1250 },
      { name: "Martell Blue Swift", size: "750ml", price: 2250 }
    ]
  },
  {
    id: "liqueurs",
    title: "Liqueurs",
    columns: ["Bottle", "Shot"],
    items: [
      { name: "Amarula Cream", size: "750ml", price: 350, price2: 15 },
      { name: "Jägermeister", size: "750ml", price: 900, price2: 35 },
      { name: "Shanky's Whip", size: "750ml", price: 780, price2: 25 }
    ]
  },
  {
    id: "beers",
    title: "Beers",
    items: [
      { name: "Carling Black Label", size: "330ml", price: 37 },
      { name: "Castle Lite", size: "330ml", price: 35 },
      { name: "Corona", size: "355ml", price: 43 },
      { name: "Flying Fish Dry Apple", size: "330ml", price: 35 },
      { name: "Flying Fish Lemon", size: "330ml", price: 35 },
      { name: "Heineken", size: "330ml", price: 39 },
      { name: "Stella Artois", size: "330ml", price: 42 }
    ]
  },
  {
    id: "ciders",
    title: "Ciders & Coolers",
    items: [
      { name: "Belgravia Gin & Dry Lemon", price: 42 },
      { name: "Bernini Classic", size: "275ml", price: 38 },
      { name: "Bernini Dry Blush", size: "275ml", price: 38 },
      { name: "Brutal Fruit Ruby Apple", size: "275ml", price: 39 },
      { name: "Brutal Fruit Strawberry", size: "275ml", price: 39 },
      { name: "Brutal Fruit Orange", size: "275ml", price: 40 },
      { name: "Savanna Angry Lemon", size: "330ml", price: 42 },
      { name: "Savanna Dry", size: "330ml", price: 42 },
      { name: "Extreme", size: "275ml", price: 38 },
      { name: "Ice Tropez", size: "275ml", price: 140 },
      { name: "Chillas Punch", price: 50 }
    ]
  },
  {
    id: "soft-drinks",
    title: "Soft Drinks & Water",
    items: [
      { name: "Coca-Cola Original", size: "330ml", price: 28 },
      { name: "Coca-Cola No Sugar", size: "330ml", price: 26 },
      { name: "Sprite", size: "330ml", price: 28 },
      { name: "Stoney Ginger Beer", size: "330ml", price: 28 },
      { name: "Lipton Ice Tea", size: "330ml", desc: "Lemon or peach.", price: 30 },
      { name: "Schweppes", size: "200ml", desc: "Lemonade, soda water or tonic.", price: 25 },
      { name: "Red Bull", size: "250ml", price: 40 },
      { name: "Sparkling Water", size: "500ml", price: 30 },
      { name: "Still Water", size: "500ml", price: 26 }
    ]
  }
];

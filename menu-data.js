// =============================================================
// MEZZANINE — Menu data
// =============================================================

const menuData = {
  septimiches: {
    title: "Les Septimiches",
    categories: [
      {
        name: "Les Septimiches",
        note: "Minimum 2 pers. (230g/pers) — Fondue servie dans un pain de campagne croustillant et chaud, avec charcuteries et salade ou assiette végétarienne 100% bio",
        items: [
          { name: "Classique", description: "La fondue savoyarde à notre façon", price: "29,00 €/pers" },
          { name: "Morilles", description: "L'incontournable !", price: "33,00 €/pers" },
          { name: "Truffe Noire", description: "La Classe !", price: "36,00 €/pers" },
          { name: "Népalaise", description: "Un doux mélange curry piment — le coup de cœur de la Team", price: "29,00 €/pers" },
          { name: "Bleu", description: "La classique avec un excellent Bleu, c'est que du bonheur", price: "29,00 €/pers" }
        ]
      }
    ]
  },
  partager: {
    title: "Spécialités à Partager",
    categories: [
      {
        name: "Spécialités « à partager »",
        note: "Minimum 2 pers. — Prix par personne",
        items: [
          { name: "La Pierrade de Samoëns", description: "Cuisson sur pierre, 250g/pers — bœuf et veau, pommes de terre dorées, salade et sauces. Aussi en 100% bœuf", price: "31,00 €/pers" },
          { name: "La Chouette Raclette", description: "Fromage au lait cru, 300g/pers — pommes de terre, salade, charcuteries (ou assiette végétarienne), appareil traditionnel", price: "29,00 €/pers" }
        ]
      }
    ]
  },
  plats: {
    title: "Les Plats",
    categories: [
      {
        name: "Les autres plats de cet hiver",
        items: [
          { name: "Le Reblochon qui fond", description: "Demi reblochon rôti au miel et thym, vin blanc, pommes de terre dorées — charcuteries ou assiette végétarienne", price: "26,00 €" },
          { name: "Les Ravioles Népalaises", description: "Ravioles faites maison, bouillon miso et champignons, riz curry — végétarien, porc ou les deux", price: "24,00 €" },
          { name: "Truite façon Meunière", description: "Beurre, citron, persil, câpres, légumes rôtis, riz curry", price: "24,00 €" },
          { name: "Chou-fleur rôti, velouté de panais", description: "Rôti au miel et douces épices, velouté panais-pomme de terre, lard fumé — version VG disponible", price: "23,00 €" },
          { name: "Faux-filet de bœuf sauce maison", description: "Pièce 290-310g « made in 74 » — pour les viandards", price: "33,00 €" }
        ]
      }
    ]
  },
  desserts: {
    title: "Desserts",
    categories: [
      {
        name: "Instant Dessert",
        note: "La carte des desserts valant le coup d'œil — voici les incontournables",
        items: [
          { name: "Pavlova à la crème de citron", description: "Meringue fondante, crème de citron et chantilly vanillée", price: "9,00 €" },
          { name: "Les Profiteroles de la Mezza", description: "Beau chou, 2 boules vanille, chantilly et chocolat maison — l'incontournable", price: "9,00 €" },
          { name: "Crème brûlée", description: "Vanille et fève de tonka", price: "8,00 €" },
          { name: "Glaces", description: "By « La Jaysinia Samoëns »", price: "" }
        ]
      }
    ]
  },
  aperos: {
    title: "Mezz'Apéros",
    categories: [
      {
        name: "Les Mezz'Apéros à partager",
        items: [
          { name: "Le Garlic", description: "Pain de campagne, beurre à l'ail et au persil", price: "4,00 €" },
          { name: "Le Sashimi de truite", description: "", price: "11,00 €" },
          { name: "Toasts de canard confit maison", description: "Zestes d'agrumes et cornichons", price: "7,00 €" },
          { name: "Escargots farcis maison", description: "Recette de Mamie Gilberte", price: "9,00 €" }
        ]
      }
    ]
  },
  drinks: {
    title: "Drinks",
    categories: [
      {
        name: "Nos suggestions drinks",
        items: [
          { name: "La Coupette pour être pompette", description: "Pétillant de Haute-Savoie, gin, liqueur de sureau, citron vert", price: "9,00 €" },
          { name: "Le Pink", description: "Rosé pétillant bio de Haute-Savoie, liqueur de sureau et menthe fraîche", price: "9,00 €" },
          { name: "Sobre, Chic et Élégant", description: "Vodka Vertical, jus de pomme, ginger beer, miel, citron, menthe fraîche", price: "10,00 €" },
          { name: "Gin'to du Mont-Blanc", description: "Gin du Mont-Blanc (distillerie Mont-Blanc), tonic London Essence, citron vert", price: "10,00 €" }
        ]
      }
    ]
  }
};

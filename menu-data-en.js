// =============================================================
// MEZZANINE — English menu fallback
// =============================================================

const menuData = {
  septimiches: {
    title: "The Septimiches",
    categories: [
      {
        name: "The Septimiches",
        note: "Min. 2 people (230g/pers) — Fondue served in a warm, crusty country bread loaf, with charcuterie & salad or 100% organic vegetarian platter",
        items: [
          { name: "Classic", description: "Our signature Savoyard fondue", price: "€29.00/pers" },
          { name: "Morels", description: "The must-have!", price: "€33.00/pers" },
          { name: "Black Truffle", description: "Pure class!", price: "€36.00/pers" },
          { name: "Nepalese", description: "A gentle curry-chili blend — the Team's favourite", price: "€29.00/pers" },
          { name: "Blue Cheese", description: "The classic with an excellent blue cheese — pure bliss", price: "€29.00/pers" }
        ]
      }
    ]
  },
  partager: {
    title: "To Share",
    categories: [
      {
        name: "Specialties to share",
        note: "Min. 2 people — Price per person",
        items: [
          { name: "The Samoëns Pierrade", description: "Stone-grilled, 250g/pers — beef & veal, golden potatoes, salad & sauces. Also available 100% beef", price: "€31.00/pers" },
          { name: "The Gorgeous Raclette", description: "Raw milk cheese, 300g/pers — potatoes, salad, charcuterie (or vegetarian platter), traditional raclette grill", price: "€29.00/pers" }
        ]
      }
    ]
  },
  plats: {
    title: "Mains",
    categories: [
      {
        name: "This winter's dishes",
        items: [
          { name: "The Melting Reblochon", description: "Half reblochon roasted with honey & thyme, white wine, golden potatoes — charcuterie or vegetarian platter", price: "€26.00" },
          { name: "Nepalese Ravioli", description: "Homemade ravioli, miso & mushroom broth, curry rice — vegetarian, pork or both", price: "€24.00" },
          { name: "Trout Meunière", description: "Butter, lemon, parsley, capers, roasted vegetables, curry rice", price: "€24.00" },
          { name: "Roasted Cauliflower & Parsnip Velouté", description: "Roasted with honey & gentle spices, parsnip-potato velouté, smoked bacon — VG version available", price: "€23.00" },
          { name: "Sirloin Steak, house sauce", description: "290-310g cut, locally sourced — for the carnivores", price: "€33.00" }
        ]
      }
    ]
  },
  desserts: {
    title: "Desserts",
    categories: [
      {
        name: "Dessert time",
        note: "Our dessert menu is worth a look — here are the essentials",
        items: [
          { name: "Lemon Curd Pavlova", description: "Soft meringue, lemon curd & vanilla whipped cream", price: "€9.00" },
          { name: "Mezza's Profiteroles", description: "Choux bun, 2 scoops vanilla, whipped cream & homemade chocolate sauce — the signature", price: "€9.00" },
          { name: "Crème Brûlée", description: "Vanilla & tonka bean", price: "€8.00" },
          { name: "Ice Cream", description: "By La Jaysinia Samoëns", price: "" }
        ]
      }
    ]
  },
  aperos: {
    title: "Starters",
    categories: [
      {
        name: "Mezz'Apéros to share",
        items: [
          { name: "The Garlic", description: "Country bread, garlic & parsley butter", price: "€4.00" },
          { name: "Trout Sashimi", description: "", price: "€11.00" },
          { name: "Homemade Duck Confit Toasts", description: "Citrus zest & gherkins", price: "€7.00" },
          { name: "Homemade Stuffed Snails", description: "Grandma Gilberte's recipe", price: "€9.00" }
        ]
      }
    ]
  },
  drinks: {
    title: "Drinks",
    categories: [
      {
        name: "Our drink suggestions",
        items: [
          { name: "La Coupette", description: "Haute-Savoie sparkling wine, gin, elderflower liqueur, lime", price: "€9.00" },
          { name: "Le Pink", description: "Organic sparkling rosé from Haute-Savoie, elderflower liqueur & fresh mint", price: "€9.00" },
          { name: "Sober, Chic & Elegant", description: "Vertical vodka, apple juice, ginger beer, honey, lemon, fresh mint", price: "€10.00" },
          { name: "Mont-Blanc Gin'Tonic", description: "Mont-Blanc gin (Mont-Blanc distillery), London Essence tonic, lime", price: "€10.00" }
        ]
      }
    ]
  }
};

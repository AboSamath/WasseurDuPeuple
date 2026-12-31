/* LE MENU : modifiez ici les noms, les prix et les descriptions.
   - options : une ligne par taille ou variante, avec son prix en F CFA.
     prix: null = « Prix au comptoir » (non commandable en ligne).
   - verre : "chaud" (gobelet) ou "froid" (verre avec paille).
   - couleurs : du haut vers le bas du verre.
   - id : ne pas changer une fois en ligne. */
window.MENU = [
  { id: "wass", titre: "Wass chaud", produits: [
    { id: "wass-simple", nom: "Wass simple", verre: "chaud", couleurs: ["#C8741A"],
      options: [{ nom: "Nature", prix: 350 }, { nom: "Gingembre", prix: 500 }] },
    { id: "wass-bouye", nom: "Wass bouye", verre: "chaud", couleurs: ["#E3C79B"],
      options: [{ prix: 500 }] },
    { id: "wass-ananas", nom: "Wass ananas", verre: "chaud", couleurs: ["#F7C52B"],
      options: [{ nom: "Petit", prix: 300 }, { nom: "Grand", prix: 600 }] },
    { id: "wass-menthe", nom: "Wass menthe & tropical", verre: "chaud", couleurs: ["#4DAF5B"],
      options: [{ nom: "Petit", prix: 300 }, { nom: "Grand", prix: 600 }] }
  ]},
  { id: "chaud", titre: "Glacés simples", produits: [
    { id: "grenadine", nom: "Grenadine", verre: "froid", couleurs: ["#E5324B", "#B80F31"], options: [{ prix: 1000 }] },
    { id: "degrade", nom: "Dégradé de grenadine", verre: "froid", couleurs: ["#FFC24A", "#F4753A", "#C4122F"], options: [{ prix: 1000 }] },
    { id: "ananas", nom: "Ananas", verre: "froid", couleurs: ["#FFE071", "#F5B81C"], options: [{ prix: 1000 }] },
    { id: "mojito", nom: "Mojito wass menthe", verre: "froid", menthe: true, couleurs: ["#C3E28A", "#5FAE4B"], options: [{ prix: 1000 }] }
  ]},
  { id: "composes", titre: "Glacés composés", produits: [
    { id: "passion-ananas", nom: "Passion ananas", verre: "froid", couleurs: ["#FFE071", "#F39A12"], options: [{ prix: 2000 }] },
    { id: "passion-fraise", nom: "Passion fraise", verre: "froid", couleurs: ["#F7A823", "#E23A4E"], options: [{ prix: 2000 }] },
    { id: "maad-passion", nom: "Maad passion", verre: "froid", couleurs: ["#F9C440", "#D96A12"], options: [{ prix: 2000 }] },
    { id: "mangue-passion", nom: "Mangue passion", verre: "froid", couleurs: ["#FFB52E", "#F27A0C"], options: [{ prix: 2000 }] },
    { id: "fraise-mandarine", nom: "Fraise mandarine", verre: "froid", couleurs: ["#F0525F", "#FF9A2B"], options: [{ prix: 2000 }] }
  ]},
  { id: "smoothies", titre: "Smoothies", produits: [
    { id: "smoothie", nom: "Smoothie à base de wass", verre: "froid", onctueux: true, couleurs: ["#F6B3A0", "#E9806F"], options: [{ prix: 2000 }] }
  ]},
  { id: "coffee", titre: "Café et chocolat", produits: [
    { id: "cafe-touba", nom: "Café Touba", verre: "chaud", couleurs: ["#4A2413"], options: [{ prix: 100 }] },
    { id: "cafe-bourgeois", nom: "Café bourgeois", verre: "chaud", couleurs: ["#8A5A3A"], options: [{ prix: null }] },
    { id: "chocolat", nom: "Chocolat chaud", verre: "chaud", couleurs: ["#6B3420"], options: [{ prix: null }] }
  ]}
];


  // 1. مصفوفة البيانات (Array of Objects) شامل الـ Emojis
  const products = [
    {
      id: 1,
      title: "Walnut Lounge Chair",
      price: "$899",
      category: "living",
      roomLabel: "Living Room",
      emoji: "",
      stock: "Only 3 left",
      image: "images/chair.png",
      desc: "A low-slung walnut frame with tailored cushions and generous pitch for long evening reading."
    },
    {
      id: 2,
      title: "Tambour Dining Credenza",
      price: "$1,299",
      category: "living",
      roomLabel: "Living Room",
      emoji: "",
      stock: "Only 2 left",
      image: "images/living2.webp",
      desc: "Curved tambour doors, sculpted pulls, and generous storage for linens, glassware, and table pieces."
    },
    {
      id: 3,
      title: "Arc Ottoman",
      price: "$349",
      category: "living",
      roomLabel: "Living Room",
      emoji: "",
      stock: null, // مفيش بادج مخزون قليل
      image: "images/living1.png",
      desc: "A compact companion piece with softened corners, tapered legs, and an easy-to-move scale."
    },
    {
      id: 4,
      title: "Tapered Walnut Dresser",
      price: "$1,150",
      category: "bedroom",
      roomLabel: "Bedroom",
      emoji: "",
      stock: null,
      image: "images/bedroom1.png",
      desc: "Six soft-close drawers with recessed joinery and warm satin oil finish for quiet bedroom storage."
    },
    {
      id: 5,
      title: "Sculpted Dining Table",
      price: "$1,480",
      category: "dining",
      roomLabel: "Dining",
      emoji: "",
      stock: null,
      image: "images/dinning.webp",
      desc: "Beveled solid walnut tabletop resting on architectural splayed legs; seats six comfortably."
    },
    {
      id: 6,
      title: "Floating Bedside Table",
      price: "$420",
      category: "bedroom",
      roomLabel: "Bedroom",
      emoji: "",
      stock: "Only 4 left",
      image: "images/bedroom2.jpg",
      desc: "Compact nightstand with open shelf for books and concealed drawer for everyday essentials."
    },
    {
      id: 7,
      title: "Velvet Chaise Lounge",
      price: "$2,100",
      category: "living",
      roomLabel: "Living Room",
      emoji: "",
      stock: null,
      image: "images/chaise.jpg",
      desc: "Olive velvet upholstery on a carved mahogany frame with scrolled arms and a matching bolster pillow."
    },
    {
      id: 8,
      title: "Navy Wing Armchair",
      price: "$780",
      category: "living",
      roomLabel: "Living Room",
      emoji: "",
      stock: null,
      image: "images/navy-armchair.jpg",
      desc: "A sculpted wing silhouette in deep navy fabric, resting on four tapered black legs."
    },
    {
      id: 9,
      title: "Bouclé Flower Armchair",
      price: "$640",
      category: "living",
      roomLabel: "Living Room",
      emoji: "",
      stock: "Only 3 left",
      image: "images/boucle-armchair.jpg",
      desc: "Soft cream bouclé petals wrap around a deep round seat made for curling up with a book."
    },
    {
      id: 10,
      title: "Curved Oak Bookshelf",
      price: "$420",
      category: "living",
      roomLabel: "Living Room",
      emoji: "",
      stock: null,
      image: "images/curved-bookshelf.jpg",
      desc: "A tall oak tower with a flowing S-curve cut through its side panels and five open shelves."
    },
    {
      id: 11,
      title: "Walnut Floor Lamp",
      price: "$290",
      category: "living",
      roomLabel: "Living Room",
      emoji: "",
      stock: null,
      image: "images/floor-lamp.jpg",
      desc: "A hand-turned walnut stand topped with a soft linen dome shade for warm evening light."
    },
    {
      id: 12,
      title: "Burgundy Glass Cabinet",
      price: "$3,200",
      category: "dining",
      roomLabel: "Dining",
      emoji: "",
      stock: "Only 1 left",
      image: "images/cabinet.jpg",
      desc: "A carved burgundy display cabinet with arched glass doors for fine china and glassware."
    },
    {
      id: 13,
      title: "Rotating Bedside Bookshelf",
      price: "$260",
      category: "bedroom",
      roomLabel: "Bedroom",
      emoji: "",
      stock: null,
      image: "images/rotating-bookshelf.jpg",
      desc: "A round two-tier nightstand that spins to keep your favourite books within reach."
    },
    {
      id: 14,
      title: "Carved Cherry Armoire",
      price: "$2,850",
      category: "bedroom",
      roomLabel: "Bedroom",
      emoji: "",
      stock: "Only 2 left",
      image: "images/armoire.jpg",
      desc: "A grand cherry wardrobe with carved crown detail, two doors and two deep drawers."
    },
    {
      id: 15,
      title: "Calla Lily Vase",
      price: "$150",
      category: "decor",
      roomLabel: "Décor",
      emoji: "",
      stock: null,
      image: "images/vase.jpg",
      desc: "A glossy plum ceramic vase with hand-sculpted calla lilies climbing around its body."
    },
    {
      id: 16,
      title: "Burgundy Mushroom Lamp",
      price: "$210",
      category: "decor",
      roomLabel: "Décor",
      emoji: "",
      stock: null,
      image: "images/mushroom-lamp.jpg",
      desc: "A high-gloss burgundy table lamp with a rounded mushroom shade and soft downward glow."
    },
    {
      id: 17,
      title: "Red Wave Lamp",
      price: "$185",
      category: "decor",
      roomLabel: "Décor",
      emoji: "",
      stock: null,
      image: "images/wave-lamp.jpg",
      desc: "A playful red metal lamp with a wavy stem, a dome shade and a brass socket."
    },
    {
      id: 18,
      title: "Melting Wall Clock",
      price: "$75",
      category: "decor",
      roomLabel: "Décor",
      emoji: "",
      stock: null,
      image: "images/melting-clock.jpg",
      desc: "A surreal wall clock with a melting silver frame and bold Roman numerals."
    },
    {
      id: 19,
      title: "Retro Radio",
      price: "$160",
      category: "decor",
      roomLabel: "Décor",
      emoji: "",
      stock: null,
      image: "images/radio.jpg",
      desc: "A bright orange tabletop radio with brass dials, a fabric speaker grill and a working antenna."
    },
    {
      id: 20,
      title: "Golden Music Box",
      price: "$240",
      category: "antiques",
      roomLabel: "Antiques",
      emoji: "",
      stock: null,
      image: "images/musicbox.jpg",
      desc: "A gilded jewellery music box set with crystals that plays a soft melody when opened."
    },
    {
      id: 21,
      title: "Brass Gramophone",
      price: "$520",
      category: "antiques",
      roomLabel: "Antiques",
      emoji: "",
      stock: "Only 2 left",
      image: "images/gramophone.jpg",
      desc: "A hand-cranked gramophone with an engraved brass horn on a dark wooden base."
    },
    {
      id: 22,
      title: "Rosewood Grand Piano",
      price: "$18,900",
      category: "antiques",
      roomLabel: "Antiques",
      emoji: "",
      stock: "Only 1 left",
      image: "images/rosewood-piano.jpg",
      desc: "A restored rosewood grand piano with floral marquetry panels and gilded feet."
    },
    {
      id: 23,
      title: "Royal Blue Grand Piano",
      price: "$14,200",
      category: "antiques",
      roomLabel: "Antiques",
      emoji: "",
      stock: null,
      image: "images/blue-piano.jpg",
      desc: "A glossy royal blue grand piano with gold details and a matching padded bench."
    },
    {
      id: 24,
      title: "Sage Upright Piano",
      price: "$4,900",
      category: "antiques",
      roomLabel: "Antiques",
      emoji: "",
      stock: null,
      image: "images/green-piano.jpg",
      desc: "A sage green upright piano with gold trim and hand-painted blossom panels."
    },
    {
      id: 25,
      title: "Rose Gossip Bench",
      price: "$890",
      category: "antiques",
      roomLabel: "Antiques",
      emoji: "",
      stock: null,
      image: "images/gossip-bench.jpg",
      desc: "A carved telephone bench with a rose-print tufted seat and a side table with a drawer."
    },
    {
      id: 26,
      title: "Embroidered Folding Screen",
      price: "$1,350",
      category: "antiques",
      roomLabel: "Antiques",
      emoji: "",
      stock: "Only 1 left",
      image: "images/folding-screen.jpg",
      desc: "Three carved wooden panels filled with hand-embroidered silk for dividing a room in style."
    },
    {
      id: 27,
      title: "Brass Candelabra",
      price: "$210",
      category: "antiques",
      roomLabel: "Antiques",
      emoji: "",
      stock: null,
      image: "images/candelabra.jpg",
      desc: "A five-arm solid brass candelabra with scrolled arms and a turned base."
    },
    {
      id: 28,
      title: "Classic Brass Telephone",
      price: "$280",
      category: "antiques",
      roomLabel: "Antiques",
      emoji: "",
      stock: null,
      image: "images/telephone.jpg",
      desc: "A rotary telephone in black and brass with a coiled cord and a side crank."
    },
    {
      id: 29,
      title: "Walnut Grandfather Clock",
      price: "$3,400",
      category: "antiques",
      roomLabel: "Antiques",
      emoji: "",
      stock: "Only 2 left",
      image: "images/grandfather-clock.jpg",
      desc: "A tall walnut longcase clock with a moon-phase dial and a brass pendulum."
    },
    {
      id: 30,
      title: "Antique Desk Globe",
      price: "$390",
      category: "antiques",
      roomLabel: "Antiques",
      emoji: "",
      stock: null,
      image: "images/globe.jpg",
      desc: "An old-world map globe in a brass meridian ring with a compass set into its wooden base."
    }
  ];

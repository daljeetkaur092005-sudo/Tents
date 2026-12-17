
const rawCategories = [
  {
    id: "shamiyana",
    title: "Shamiyana / Ceiling Mandap Designs",
    image: "/categories/imgone.webp",
  },
  {
    id: "fancy-ceiling",
    title: "Fancy Ceiling / Zalar Ceiling Designs",
    image: "/categories/imgtwo.webp",
  },
  {
    id: "digital-ceiling",
    title: "Digital Printed Ceiling Designs",
    image: "/categories/imgthree.webp",
  },
  {
    id: "parda-curtain",
    title: "Parda / Curtain Designs",
    image: "/categories/imgfour.webp",
  },
  {
    id: "scroll",
    title: "Scroll Designs",
    image: "/categories/imgfive.webp",
  },
  {
    id: "spandex-backdrops",
    title: "Spandex Backdrops",
    image: "/categories/imgsix.webp",
  },
  {
    id: "entry-scroll",
    title: "Entry Scroll Set",
    image: "/categories/imgseven.webp",
  },
  {
    id: "entry-gate",
    title: "Entry Gate / Entry Kamaan Designs",
    image: "/categories/imgeight.webp",
  },
  {
    id: "zalar",
    title: "Zalar / Scallop Zalar Designs",
    image: "/categories/imgone.webp",
  },
  {
    id: "counter-jul",
    title: "Counter Jul / Table Frill Designs",
    image: "/categories/imgtwo.webp",
  },
  {
    id: "table-cover",
    title: "Table Cover Designs",
    image: "/categories/imgthree.webp",
  },
  {
    id: "chair-cover",
    title: "Chair Cover Designs",
    image: "/categories/imgfour.webp",
  },
  {
    id: "chair-bow",
    title: "Chair Bow / Cap Designs",
    image: "/categories/imgthirteen.webp",
  },
  {
    id: "cushion-cover",
    title: "Cushion Cover Designs",
    image: "/categories/imgfourteen.webp",
  },
  {
    id: "fancy-items",
    title: "Fancy Items",
    image: "/categories/imgfifteen.webp",
  },
  {
    id: "gadla-cover",
    title: "Gadla Cover Prints",
    image: "/categories/imgsixteen.webp",
  },
  {
    id: "flooring-net",
    title: "Flooring Net",
    image: "/categories/imgone.webp",
  },
  {
    id: "flower-panel",
    title: "Flower Panel Designs",
    image: "/categories/imgtwo.webp",
  },
  {
    id: "velvet-panel",
    title: "Velvet Panel Designs",
    image: "/categories/imgthree.webp",
  },
  {
    id: "taiwan-5ft",
    title: "5ft. Taiwan Prints",
    image: "/categories/imgfour.webp",
  },
  {
    id: "taiwan-6ft",
    title: "6 ft. Taiwan Prints",
    image: "/categories/imgfive.webp",
  },
  {
    id: "digital-parda",
    title: "3D Digital Parda Prints",
    image: "/categories/imgsix.webp",
  },

  // Categories with subcategories
  {
    id: "mandap-fabric",
    title: "Regular Mandap Decoration Fabric",
    image: "/categories/imgseven.webp",
    subcategories: [
      { title: "Chandani", image: "/categories/imgone.webp" },
      { title: "Galaxy", image: "/categories/imgtwo.webp" },
      { title: "Georgette", image: "/categories/imgthree.webp" },
      { title: "Micro/Rotto", image: "/categories/imgone.webp" },
      { title: "Plain Bright Lycra", image: "/categories/imgtwo.webp" },
      { title: "Talwan Plain", image: "/categories/imgthree.webp" },
      { title: "Velvet", image: "/categories/imgthree.webp" },
    ],
  },
  {
    id: "printed-fabrics",
    title: "Printed Fabrics",
    image: "/categories/imgeight.webp",
    subcategories: [
      { title: "Printed American", image: "/categories/imgone.webp" },
      { title: "Printed Bright Lycra", image: "/categories/imgtwo.webp" },
      { title: "Printed Micro/Rotto", image: "/categories/imgthree.webp" },
      { title: "Printed Knitting", image: "/categories/imgthree.webp" },
    ],
  },
  {
    id: "fancy-fabrics",
    title: "Fancy Fabrics",
    image: "/categories/imgone.webp",
    subcategories: [
      { title: "Foil", image: "/categories/imgone.webp" },
      { title: "All Over Sequence", image: "/categories/imgtwo.webp" },
      { title: "Khichdi-velvet", image: "/categories/imgthree.webp" },
      { title: "Plain Fur", image: "/categories/imgone.webp" },
      { title: "Fur with Sequence Work", image: "/categories/imgtwo.webp" },
      { title: "Plastic Mosaic", image: "/categories/imgthree.webp" },
      { title: "Velvet Emboss", image: "/categories/imgone.webp" },
      { title: "Velvet Embriodery", image: "/categories/imgtwo.webp" },
      { title: "Misc Fabrics", image: "/categories/imgthree.webp" },
      { title: "Tikli", image: "/categories/imgone.webp" },
      { title: "Butterfly", image: "/categories/imgtwo.webp" },
      { title: "Russel Net", image: "/categories/imgthree.webp" },
    ],
  },
  {
    id: "carpets",
    title: "Plain & Printed Carpets",
    image: "/categories/imgtwo.webp",
    subcategories: [
      { title: "Plain Carpets", image: "/categories/imgone.webp" },
      { title: "Printed Carpets", image: "/categories/imgtwo.webp" },
      { title: "Designer Carpets", image: "/categories/imgthree.webp" },
    ],
  },
];

// --------------------------------------------------
// PRODUCT DATA
// Har category aur subcategory ke products yahan add karo.
// --------------------------------------------------

const productData = {
  // Direct category products

  shamiyana: [
    {
      id: "shamiyana-1",
      title: "KCK 2025 F-01 B (Pink)",
        image: "/categories/imgone.webp",
      price: "Price on Request",
    },
    {
      id: "shamiyana-2",
      title: "KCK 2025 F-01 A (Pigeon)",
        image: "/categories/imgone.webp",
      price: "Price on Request",
    },
    {
      id: "shamiyana-3",
      title: "KCK 2025 F-02 B (Peach)",
        image: "/categories/imgone.webp",
      price: "Price on Request",
    },
    {
      id: "shamiyana-4",
      title: "KCK 2025 F-02 A (Pink)",
        image: "/categories/imgone.webp",
      price: "Price on Request",
    },
    {
      id: "shamiyana-5",
      title: "KCK 2025 F-03",
        image: "/categories/imgone.webp",
      price: "Price on Request",
    },
    {
      id: "shamiyana-6",
      title: "KCK 2025 F-12",
      image: "/categories/imgone.webp",
      price: "Price on Request",
    },
       {
      id: "shamiyana-7",
      title: "KCK 2025 F-01 B (Pink)",
        image: "/categories/imgone.webp",
      price: "Price on Request",
    },
    {
      id: "shamiyana-8",
      title: "KCK 2025 F-01 A (Pigeon)",
        image: "/categories/imgone.webp",
      price: "Price on Request",
    },
    {
      id: "shamiyana-9",
      title: "KCK 2025 F-02 B (Peach)",
        image: "/categories/imgone.webp",
      price: "Price on Request",
    },
    {
      id: "shamiyana-10",
      title: "KCK 2025 F-02 A (Pink)",
        image: "/categories/imgone.webp",
      price: "Price on Request",
    },
    {
      id: "shamiyana-11",
      title: "KCK 2025 F-03",
        image: "/categories/imgone.webp",
      price: "Price on Request",
    },
    {
      id: "shamiyana-12",
      title: "KCK 2025 F-12",
        image: "/categories/imgone.webp",
      price: "Price on Request",
    },
  ],

  "fancy-ceiling": [
    {
      id: "fancy-1",
      title: "Royal Fancy Ceiling Design",
       image: "/categories/imgtwo.webp",
      price: "Price on Request",
    },
    {
      id: "fancy-2",
      title: "Premium Zalar Ceiling",
          image: "/categories/imgtwo.webp",
      price: "Price on Request",
    },
    {
      id: "fancy-3",
      title: "Royal Fancy Ceiling Design",
        image: "/categories/imgtwo.webp",
      price: "Price on Request",
    },
    {
      id: "fancy-4",
      title: "Premium Zalar Ceiling",
        image: "/categories/imgtwo.webp",
      price: "Price on Request",
    },
    {
      id: "fancy-5",
      title: "Royal Fancy Ceiling Design",
          image: "/categories/imgtwo.webp",
      price: "Price on Request",
    },
    {
      id: "fancy-6",
      title: "Premium Zalar Ceiling",
          image: "/categories/imgtwo.webp",
      price: "Price on Request",
    },
  ],

  "digital-ceiling": [
        {
      id: "digital-1",
      title: "Fancy Cushion Cover",
          image: "/categories/imgthree.webp",
      price: "Price on Request",
    },
    {
      id: "digital-2",
      title: "Printed_01",
          image: "/categories/imgthree.webp",
      price: "Price on Request",
    },
        {
      id: "digital-3",
      title: "Printed_02",
          image: "/categories/imgthree.webp",
      price: "Price on Request",
    },
    {
      id: "digital-4",
      title: "Printed_03",
          image: "/categories/imgthree.webp",
      price: "Price on Request",
    },
      {
      id: "digital-5",
      title: "Printed_04",
          image: "/categories/imgthree.webp",
      price: "Price on Request",
    },
       {
      id: "digital-6",
      title: "Printed_05",
          image: "/categories/imgthree.webp",
      price: "Price on Request",
    },
  ],
  "parda-curtain": [   {
      id: "parda-curtain-01",
      title: "2026_Backdrop_1301",
          image: "/categories/imgfour.webp",
      price: "Price on Request",
    },
    {
        id: "parda-curtain-02",
      title: "2026_Backdrop_1309",
           image: "/categories/imgfour.webp",
      price: "Price on Request",
    },
        {
      id: "parda-curtain-03",
       title: "2026_Backdrop_1308",
             image: "/categories/imgfour.webp",
      price: "Price on Request",
    },
    {
       id: "parda-curtain-04",
       title: "2026_Backdrop_1305",
             image: "/categories/imgfour.webp",
      price: "Price on Request",
    },
      {
        id: "parda-curtain-05",
       title: "2026_Backdrop_1306",
             image: "/categories/imgfour.webp",
      price: "Price on Request",
    },
       {
        id: "parda-curtain-06",
       title: "2026_Backdrop_1305",
          image: "/categories/imgfour.webp",
      price: "Price on Request",
    },],
  scroll: [],
  "spandex-backdrops": [],
  "entry-scroll": [],
  "entry-gate": [],
  zalar: [],
  "counter-jul": [],
  "table-cover": [],
  "chair-cover": [],
  "chair-bow": [],
  "cushion-cover": [],
  "fancy-items": [],
  "gadla-cover": [],
  "flooring-net": [],
  "flower-panel": [],
  "velvet-panel": [],
  "taiwan-5ft": [],
  "taiwan-6ft": [],
  "digital-parda": [],

  // Mandap Fabric subcategory products

  "mandap-fabric/chandani": [
    {
      id: "chandani-1",
      title: "Premium Chandani Fabric",
      image: "/products/chandani-01.webp",
      price: "Price on Request",
    },
    {
      id: "chandani-2",
      title: "Designer Chandani Fabric",
      image: "/products/chandani-02.webp",
      price: "Price on Request",
    },
  ],

  "mandap-fabric/galaxy": [
    {
      id: "galaxy-1",
      title: "Galaxy Fabric Design 01",
      image: "/products/galaxy-01.webp",
      price: "Price on Request",
    },
    {
      id: "galaxy-2",
      title: "Galaxy Fabric Design 02",
      image: "/products/galaxy-02.webp",
      price: "Price on Request",
    },
  ],

  "mandap-fabric/georgette": [],
  "mandap-fabric/micro-rotto": [],
  "mandap-fabric/plain-bright-lycra": [],
  "mandap-fabric/talwan-plain": [],
  "mandap-fabric/velvet": [],

  // Printed Fabrics subcategory products

  "printed-fabrics/printed-american": [
    {
      id: "american-1",
      title: "American Print Floral",
      image: "/category/imgsix.webp",
      price: "Price on Request",
    },
    {
      id: "american-2",
      title: "American Print Designer",
      image: "/category/imgsix.webp",
      price: "Price on Request",
    },
  ],

  "printed-fabrics/printed-bright-lycra": [  {
      id: "printed-fabrics-1",
      title: "American Print Floral",
       image: "/categories/imgeight.webp",
      price: "Price on Request",
    },
    {
        id: "printed-fabrics-2",
      title: "American Print Designer",
       image: "/categories/imgthree.webp",
      price: "Price on Request",
    },],
  "printed-fabrics/printed-micro-rotto": [],
  "printed-fabrics/printed-knitting": [],

  // Fancy Fabrics subcategory products

  "fancy-fabrics/foil": [
    {
       id: "foil-01",
      title: "American Print Floral",
        image: "/categories/imgeight.webp",
      price: "Price on Request",
    },
    {
        id: "foil-02",
      title: "American Print Designer",
        image: "/categories/imgeight.webp",
      price: "Price on Request",
    },
      {
       id: "foil-03",
      title: "American Print Floral",
        image: "/categories/imgeight.webp",
      price: "Price on Request",
    },
    {
        id: "foil-04",
      title: "American Print Designer",
        image: "/categories/imgeight.webp",
      price: "Price on Request",
    },
  ],
  "fancy-fabrics/all-over-sequence": [

     {
       id: "all-over-sequence-01",
      title: "American Print Floral",
        image: "/categories/imgseven.webp",
      price: "Price on Request",
    },
    {
        id: "all-over-sequence02",
      title: "American Print Designer",
        image: "/categories/imgseven.webp",
      price: "Price on Request",
    },
      {
       id: "all-over-sequence-03",
      title: "American Print Floral",
        image: "/categories/imgseven.webp",
      price: "Price on Request",
    },
    {
        id: "all-over-sequence-04",
      title: "American Print Designer",
        image: "/categories/imgseven.webp",
      price: "Price on Request",
    },
  ],
  "fancy-fabrics/khichdi-velvet": [],
  "fancy-fabrics/plain-fur": [],
  "fancy-fabrics/fur-with-sequence-work": [],
  "fancy-fabrics/plastic-mosaic": [],
  "fancy-fabrics/velvet-emboss": [],
  "fancy-fabrics/velvet-embriodery": [],
  "fancy-fabrics/misc-fabrics": [],
  "fancy-fabrics/tikli": [],
  "fancy-fabrics/butterfly": [],
  "fancy-fabrics/russel-net": [],

  // Carpets subcategory products

  "carpets/plain-carpets": [],
  "carpets/printed-carpets": [],
  "carpets/designer-carpets": [],
};

// --------------------------------------------------
// SLUG GENERATOR
// --------------------------------------------------

const makeSlug = (title) =>
  title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

// --------------------------------------------------
// FINAL CATEGORIES EXPORT
// --------------------------------------------------

export const categories = rawCategories.map((category) => {
  // Category has subcategories
  if (category.subcategories?.length > 0) {
    return {
      ...category,

      subcategories: category.subcategories.map((sub) => {
        const subId = makeSlug(sub.title);
        const productKey = `${category.id}/${subId}`;

        return {
          ...sub,
          id: subId,
          products: productData[productKey] || [],
        };
      }),
    };
  }

  // Category has direct products
  return {
    ...category,
    products: productData[category.id] || [],
  };
});

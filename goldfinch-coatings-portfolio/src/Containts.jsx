export const COMPANY_DETAILS = {
  name: 'Goldfinch Coatings',
  tagline: 'Specialty Industrial Coatings for Performance & Protection',
  established: '2024',
  location: 'Pune – Gat no.90, jadhav wasti chimbali, tal, dist, Khed, Maharashtra 412105',
  email: 'info@goldfinchcoatings.com',
  phone: '+91 902 156 6322',
  // GST_No: '27AWHPD3176B1ZV'
}

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/applications", label: "Applications" },

];

export const SOCIAL_LINKS = {
  linkedin: "http://linkedin.com/",
  Facebook: "",
  instagram: "",

}

export const LEADERSHIP = {
  name: 'Prashant R. Dalvi',
  qualification: 'Specialized in Surface Coating Technology (Chemical Technology)',
  experience: '13+ years',
  previousCompanies: ['Nippon Paints', 'Kansai Nerolac'],
  bio: 'With over 13 years of expertise in surface coating technology and a specialized in Chemical Technology, Prashant brings deep technical knowledge and industry experience from leading paint manufacturers to Goldfinch Coatings.',
};

export const APPLICATIONS = [
  {
    id: 'heavy-machinery',
    title: 'Heavy Machinery & Structural Steel',
    description: 'High-performance coatings designed to withstand harsh industrial environments, providing superior corrosion protection and durability for heavy equipment and structural applications.',
    image: [
      '/images/Applications/Heavy_Machinery_Structural_Steel.png',
      '/images/Applications/Heavy_Machinery_Structural_Steel_2.png'
    ],
    products: ['PU Primer', 'Epoxy Primer', 'PU Topcoats', 'Quick Drying Enamel'],
  },
  {
    id: 'general-industrial',
    title: 'Industrial Fabrication',
    description: 'Versatile coating solutions for diverse industrial manufacturing needs, from small components to large fabricated structures, ensuring lasting protection and professional finish.',

    image: ['/images/Applications/General_Industrial_Fabrication_3.png',
      '/images/Applications/General_Industrial_Fabrication_2.png',
      '/images/Applications/carPaints.png'
    ],
    products: ['PU Systems', 'Quick Drying Enamel', 'Solid Colors'],
  },
  {
    id: 'furniture-wood',
    title: 'Furniture & Wood Finishes',
    description: 'Premium wood coatings delivering exceptional aesthetic appeal and protection for residential, commercial, and hospitality furniture applications.',
    image: [
      '/images/Applications/furniture-wood.png',
      '/images/Applications/furniture_wood.jpeg',
    ],
    products: ['PU Topcoats (Matt/Satin/Gloss)', 'Custom Colors', 'Special Effects'],
  },
  {
    id: 'glass-decorative',
    title: 'Decorative & Functional Glass Panels',
    description:
      'Decorative and functional coating solutions for glass substrates, including resin-based systems and specialty finishes, enhancing visual appeal and protective performance.',
    image: ['/images/Applications/FunctionalPanels.png', '/images/Applications/FunctionalPanels2.png', '/images/Applications/backPaintedGlass.jpg', '/images/Applications/ArtResin.jpg'],
    products: [
      'Glass Coatings',
      'Art Resin 2:1',
      'Art Resin 3:1',
      'Aluminum & Pearl Pigments',
      'Custom Color Development',
    ],
  },

  // Toys Paints
  {
    id: "toys-paint",
    title: "Toy Paints & Child-Safe Coatings",
    description:
      "Specialized coating solutions developed for toy and play equipment applications, focusing on smooth finish, vibrant colors, and suitability for child-safe manufacturing requirements.",
    image: [
      "/images/Applications/toysPaint.png"

    ],
    products: [
      "PU Basecoat",
      "PU Topcoat",
      "Solid Colors",
      "Custom Color Development",
    ],
  },


];

export const WHY_CHOOSE_US = [
  {
    title: 'Proximity Advantage',
    description: 'Based in Pune\'s industrial belt, we provide rapid response, local technical support, and reduced logistics costs for our customers.',
    icon: 'MapPin',
  },
  {
    title: 'Quality Assurance',
    description: 'Every product undergoes rigorous quality control to ensure consistent performance and reliability in demanding applications.',
    icon: 'Shield',
  },
  {
    title: 'Technical Support',
    description: 'Expert guidance from our experienced team, from product selection to application techniques and troubleshooting.',
    icon: 'Users',
  },
  {
    title: 'Customization & Agility',
    description: 'Flexible approach to meet unique project requirements with custom color matching and product formulation capabilities.',
    icon: 'Zap',
  },
];

export const CATEGORIES = [
  "All Products",
  "Polyurethane (PU) Systems",
  "1K System",
  "Epoxy Systems",
  "Fast Drying",
  "Color & Special Effects",
  "Art Resins",
  "Polyester Putty",
  "Thinners"
  // "Spray Products"
]

export const PRODUCTS = [
  // Polyurethane (PU) Systems
  {
    id: 'pu-primer',
    category: 'Polyurethane (PU) Systems',
    name: 'PU Primer',
    description: 'High-performance polyurethane primer for superior adhesion and corrosion protection on metal substrates.',
    applications: ['Metal substance', 'Plastic Substance', 'Wood Substance', 'Glass Substance', 'Industrial equipment', 'Structural steel'],
    features: ['Excellent adhesion', 'Corrosion resistance', 'Fast drying', 'Easy sanding'],
    images: ['']
  },
  {
    id: 'pu-topcoat-gloss',
    category: 'Polyurethane (PU) Systems',
    name: 'PU Topcoat - High Gloss',
    description: 'Premium polyurethane topcoat delivering exceptional gloss retention and weather resistance.',
    applications: ['Machinery', 'Automotive Parts', 'FRP Substance', 'Plastic Substance', 'Wood Substance', 'Glass Substance', 'Industrial equipment'],
    features: ['High gloss finish', 'UV resistance', 'Chemical resistance', 'Long-lasting durability'],
    images: ['']
  },
  {
    id: 'pu-topcoat-matt',
    category: 'Polyurethane (PU) Systems',
    name: 'PU Topcoat - Matt',
    description: 'Sophisticated matt finish polyurethane coating for modern industrial aesthetics.',
    applications: ['Contemporary furniture', 'Industrial design', 'Architectural elements', 'Plastic Substance', 'Wood Substance', 'Glass Substance'],
    features: ['Smooth matt finish', 'Fingerprint resistant', 'Easy to clean', 'Durable protection'],
    images: ['']

  },
  {
    id: 'pu-topcoat-satin',
    category: 'Polyurethane (PU) Systems',
    name: 'PU Topcoat - Satin',
    description: 'Balanced satin finish combining elegance with practical performance.',
    applications: ['Wood furniture', 'Metal fabrication', 'General industrial use', 'Glass Substance', 'Plastic Substance'],
    features: ['Elegant satin finish', 'Good scratch resistance', 'Easy maintenance', 'Versatile application'],
    images: ['']

  },
  {
    id: 'pu-base-coat',
    category: 'Polyurethane (PU) Systems',
    name: 'PU Basecoat',
    description: 'High-performance polyurethane base coat formulated to provide excellent adhesion and uniform color foundation.',
    applications: ['Metal substrates', 'Wood surfaces', 'Industrial components', 'Glass Substance', 'Plastic Substance'],
    features: ['Strong adhesion', 'Smooth base layer', 'Compatible with PU topcoats'],
    images: ['']

  },
  {
    id: 'pu-clear-coat',
    category: 'Polyurethane (PU) Systems',
    name: 'PU Clear Coat',
    description: 'Transparent polyurethane clear coat delivering superior gloss, protection, and weather resistance.',
    applications: ['Automotive parts', 'Decorative finishes', 'Plastic Substance', 'Wood Substance', 'Glass Substance'],
    features: ['High transparency', 'UV resistance', 'Scratch resistance', 'Long-lasting protection'],
    images: ['']

  },
  {
    id: 'pu-metallic-shade',
    category: 'Polyurethane (PU) Systems',
    name: 'PU Metallic Shades',
    description: 'Polyurethane-based metallic shades designed to achieve premium metallic visual effects.',
    applications: ['Decorative furniture', 'Architectural elements', 'Special effect coatings', 'Plastic Substance', 'Glass Substance'],
    features: ['Rich metallic finish', 'Uniform appearance', 'Custom shade availability'],
    images: ['']

  },


  // Epoxy Systems
  {
    id: '2k-epoxy-primer',
    category: 'Epoxy Systems',
    name: '2K Epoxy Primer',
    description: 'Two-component epoxy primer providing outstanding adhesion and anti-corrosive properties.',
    applications: ['Heavy machinery', 'Marine equipment', 'Structural steel', 'Industrial tanks'],
    features: ['Superior adhesion', 'Excellent corrosion protection', 'Chemical resistance', 'High build'],
    images: ['']

  },
  
  {
    id: 'pigment-paste',
    category: 'Epoxy Systems',
    name: 'Pigment Pastes',
    description: 'Concentrated pigment pastes for custom color development in epoxy and polyurethane systems.',
    applications: ['Custom color matching', 'Special effects', 'Industrial color systems', 'epoxy flooring pigment paste'],
    features: ['High concentration', 'Excellent dispersion', 'Wide color range', 'Compatible with PU/Epoxy'],
    images: ['']

  },

  // 1k primer
  {
    id: '1K system',
    category: '1K System',
    name: '1K Primer ',
    description: '1K Plastic Primer is a fast-drying, ready-to-use adhesion promoter designed to provide excellent bonding on automotive and industrial plastic surfaces, ensuring a smooth and durable base for subsequent paint coatings.',
    applications: ['Automotive plastic bumpers',
      'ABS plastic components',
      'PP and PP/EPDM plastic parts',
      'PVC plastic components',
      'Automotive interior and exterior plastic parts',
      'Industrial plastic mouldings'],
    features: ['Excellent adhesion to plastic surfaces',
      'Fast drying properties',
      'Ready-to-use, single-component formulation',
      'Smooth and uniform film formation',
      'Excellent adhesion with subsequent paint coatings',
      'Easy spray application',
      'Improves topcoat bonding and durability'],
    images: ['']

  },
  {
    id: '1k epoxy primer',
    category: '1K System',
    name: '1K Epoxy Primer',
    description: 'Single-component epoxy primer offering reliable adhesion and corrosion protection for industrial applications.',
    applications: ['Heavy machinery', 'Structural steel', 'Industrial tanks', 'Alloy Wheel', 'Metal Substract'],
    features: ['Superior adhesion', 'Corrosion protection', 'High build'],
    images: ['']

  },

  // Fast Drying Products
  {
    id: 'fast-acrylic',
    category: 'Fast Drying',
    name: 'Fast Drying Acrylic',
    description: 'Fast-curing acrylic coating designed for quick turnaround industrial and maintenance applications.',
    applications: ['Maintenance painting', 'Quick repairs', 'Industrial components', 'Aerosol paints'],
    features: ['Rapid curing', 'Good gloss retention', 'Weather resistance'],
    images: ['']

  },
  {
    id: 'quick-dry-enamel',
    category: 'Fast Drying',
    name: 'Quick Drying Enamel',
    description: 'Rapid-drying synthetic enamel for quick turnaround projects.',
    applications: ['Maintenance painting', 'Quick repairs', 'Touch-ups', 'General industrial', 'Metal Structure'],
    features: ['Rapid drying', 'Good coverage', 'Brush/spray application', 'Cost-effective'],
    images: ['']

  },

  // Color & Special Effects
  {
    id: 'solid-colors',
    category: 'Color & Special Effects',
    name: 'Solid Colors',
    description: 'Comprehensive range of solid color options for industrial and decorative applications.',
    applications: ['Industrial equipment', 'Furniture', 'Architectural elements'],
    features: ['Wide color palette', 'Consistent quality', 'Color matching available', 'Standard and custom'],
    images: ['']

  },
  {
    id: 'metallic-finishes',
    category: 'Color & Special Effects',
    name: 'Metallic Finishes',
    description: 'Premium metallic effect coatings for distinctive visual appeal.',
    applications: ['Decorative furniture', 'Architectural features', 'Automotive components'],
    features: ['Rich metallic effect', 'Uniform appearance', 'Multiple metal tones', 'Durable finish'],
    images: ['']

  },
  {
    id: 'aluminum-pearl',
    category: 'Color & Special Effects',
    name: 'Aluminum & Pearl Pigments',
    description: 'Specialized aluminum and pearl effect pigments for unique finishes.',
    applications: ['Decorative glass', 'Premium furniture', 'Architectural coatings', 'Special effects'],
    features: ['Brilliant effects', 'High quality pigments', 'Weather resistant', 'Versatile application'],
    images: ['']

  },
  {
    id: 'custom-color-dev',
    category: 'Color & Special Effects',
    name: 'Custom Color Development',
    description: 'Bespoke color matching and development service for unique project requirements.',
    applications: ['Brand matching', 'Architectural specification', 'Special projects'],
    features: ['Precise color matching', 'Technical support', 'Sample development', 'Quality assurance'],
    images: ['']

  },

  //Art Resins

  {
    id: 'art-resin-2-1',
    category: 'Art Resins',
    name: 'Art Resin 2:1',
    description: 'Two-component art resin system with a 2:1 mixing ratio, designed for high clarity, smooth flow, and durable decorative finishes.',
    applications: ['Decorative surfaces', 'Art panels', 'Table tops'],
    features: ['High clarity', 'UV resistance', 'Smooth leveling', 'Easy mixing ratio'],
    images: ['']

  },
  {
    id: 'art-resin-3-1',
    category: 'Art Resins',
    name: 'Art Resin 3:1',
    description: 'Three-component art resin system with a 3:1 mixing ratio, offering enhanced hardness and long-lasting surface protection.',
    applications: ['Premium art applications', 'Decorative furniture', 'Protective coatings'],
    features: ['Excellent hardness', 'Gloss retention', 'Low yellowing', 'Durable finish'],
    images: ['']

  },

  // Polyster Putty

  {
    id: 'lightweight-body-filler',
    category: 'Polyester Putty',
    name: 'Lightweight Body Filler',
    description: 'Lightweight polyester body filler formulated for easy application, smooth sanding, and efficient surface leveling.',
    applications: ['Automotive repair', 'Surface leveling', 'Dent filling'],
    features: ['Low density', 'Easy sanding', 'Strong adhesion', 'Smooth finish'],
    images: ['']

  },
  {
    id: 'polisher-putty',
    category: 'Polyester Putty',
    name: 'Polisher Putty',
    description: 'Fine finishing putty designed to eliminate minor surface imperfections before topcoat application.',
    applications: ['Final surface preparation', 'Automotive refinishing', 'Industrial finishing'],
    features: ['Ultra-smooth finish', 'Easy application', 'Quick curing'],
    images: ['']

  },

  // Spray Products [Removed this product as per client requirement]
  // {
  //   id: 'aerofast-aerosol',
  //   category: 'Spray Products',
  //   name: 'AEROFAST Aerosol Spray',
  //   description: 'Ready-to-use aerosol spray coating offering convenience, consistent spray pattern, and fast drying performance.',
  //   applications: ['Touch-ups', 'Maintenance work', 'Small components'],
  //   features: ['Easy application', 'Uniform spray', 'Fast drying', 'Portable solution'],
  //   images: ['/images/Products/aerofast_spray.png']
  // },

  {
    id: 'nc-thinner',
    category: 'Thinners',
    name: 'NC Thinner',
    description: 'Fast-evaporating thinner formulated for nitrocellulose paints, providing excellent dilution, flow and smooth finish.',
    applications: ['NC Paints', 'NC Primers', 'NC Lacquers', 'Wood Coatings', 'Industrial Coatings'],
    features: ['Fast drying', 'Excellent solvency', 'Smooth flow and levelling'],
    images: ['']
  },
  {
    id: 'pu-thinner',
    category: 'Thinners',
    name: 'PU Thinner',
    description: 'Specially formulated thinner for polyurethane coatings, ensuring proper viscosity, smooth application and uniform surface finish.',
    applications: ['PU Paints', 'PU Primers', 'Automotive Coatings', 'Furniture Coatings', 'Industrial PU Coatings'],
    features: ['Balanced evaporation', 'Excellent flow and levelling', 'Smooth surface finish'],
    images: ['']
  },
  {
    id: 'epoxy-thinner',
    category: 'Thinners',
    name: 'Epoxy Thinner',
    description: 'Special-purpose thinner designed for epoxy-based coatings, providing suitable viscosity adjustment and application consistency.',
    applications: ['Epoxy Primers', 'Epoxy Topcoats', 'Industrial Floor Coatings', 'Protective Coatings', 'Metal Coatings'],
    features: ['Effective dilution', 'Good compatibility', 'Improved application properties'],
    images: ['']
  },
  {
    id: 'synthetic-thinner',
    category: 'Thinners',
    name: 'Synthetic Thinner',
    description: 'General-purpose thinner formulated for synthetic enamel paints and alkyd-based coatings for consistent application and finish.',
    applications: ['Synthetic Enamels', 'Alkyd Primers', 'Metal Paints', 'Industrial Coatings', 'Machinery Painting'],
    features: ['Good solvency', 'Smooth application', 'Consistent finish'],
    images: ['']
  },
  {
    id: 'acrylic-thinner',
    category: 'Thinners',
    name: 'Acrylic Thinner',
    description: 'Specially blended thinner for solvent-based acrylic coatings, offering controlled evaporation and excellent surface levelling.',
    applications: ['Acrylic Paints', 'Automotive Coatings', 'Industrial Acrylic Coatings', 'Metal Coatings'],
    features: ['Excellent compatibility', 'Smooth flow', 'Uniform finish'],
    images: ['']
  },
  {
    id: 'melamine-thinner',
    category: 'Thinners',
    name: 'Melamine Thinner',
    description: 'Specialized thinner for melamine-based wood coatings, ensuring suitable viscosity, smooth application and a uniform finish.',
    applications: ['Melamine Wood Coatings', 'Furniture Finishes', 'Wood Primers', 'Interior Wood Coatings'],
    features: ['Good dilution properties', 'Smooth levelling', 'Consistent finish'],
    images: ['']
  },
  {
    id: 'general-purpose-thinner',
    category: 'Thinners',
    name: 'General Purpose Thinner',
    description: 'Versatile solvent blend developed for compatible industrial paints and coatings, supporting efficient dilution and application.',
    applications: ['Industrial Paints', 'Metal Coatings', 'Machinery Paints', 'General Maintenance Painting'],
    features: ['Multi-purpose application', 'Good solvency', 'Economical solution'],
    images: ['']
  },
  {
    id: 'cleaning-thinner',
    category: 'Thinners',
    name: 'Cleaning Thinner',
    description: 'Solvent blend designed for cleaning compatible paint application equipment and removing uncured coating residues.',
    applications: ['Spray Guns', 'Paint Mixing Equipment', 'Painting Tools', 'Industrial Equipment Cleaning'],
    features: ['Effective cleaning', 'Removes paint residues', 'Equipment maintenance'],
    images: ['']
  }



];

export const partners = [
  {
    name: "UNO Minda",
    logo: "/images/partners/Uno_Minda.png",
  },
  {
    name: "klassic Wheel",
    logo: "/images/partners/klassicwheels.png",
  },
  {
    name: "GC Heavy Industries",
    logo: "/images/partners/gcheavyindustries.png",
  },
  {
    name: "Diam Display",
    logo: "/images/partners/diam.png",
  },
];
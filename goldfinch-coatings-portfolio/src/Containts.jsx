export const COMPANY_DETAILS = {
  name: 'Goldfinch Coatings',
  tagline: 'Specialty Industrial Coatings for Performance & Protection',
  established: '2024',
  location: 'Pune – Gat no.90, jadhav wasti chimbali, tal, dist, Khed, Maharashtra 412105',
  email: 'info@goldfinchcoatings.com',
  phone: '+91 902 156 6322',
  GST_No:'27AWHPD3176B1ZV'
}

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/applications", label: "Applications" },

];

export const LEADERSHIP = {
  name: 'Prashant R. Dalvi',
  qualification: 'B.Tech in Chemical Technology (Surface Coating Technology)',
  experience: '13+ years',
  previousCompanies: ['Nippon Paints', 'Kansai Nerolac'],
  bio: 'With over 13 years of expertise in surface coating technology and a specialized degree in Chemical Technology, Prashant brings deep technical knowledge and industry experience from leading paint manufacturers to Goldfinch Coatings.',
};

export const APPLICATIONS = [
  {
    id: 'heavy-machinery',
    title: 'Heavy Machinery & Structural Steel',
    description: 'High-performance coatings designed to withstand harsh industrial environments, providing superior corrosion protection and durability for heavy equipment and structural applications.',
    image: '',
    products: ['PU Primer', 'Epoxy Primer', 'PU Topcoats'],
  },
  {
    id: 'general-industrial',
    title: 'General Industrial Fabrication',
    description: 'Versatile coating solutions for diverse industrial manufacturing needs, from small components to large fabricated structures, ensuring lasting protection and professional finish.',
    image: '',
    products: ['PU Systems', 'Quick Drying Enamel', 'Solid Colors'],
  },
  {
    id: 'furniture-wood',
    title: 'Furniture & Wood Finishes',
    description: 'Premium wood coatings delivering exceptional aesthetic appeal and protection for residential, commercial, and hospitality furniture applications.',
    image: '',
    products: ['PU Topcoats (Matte/Satin/Gloss)', 'Custom Colors', 'Special Effects'],
  },
  {
    id: 'glass-decorative',
    title: 'Decorative & Functional Glass Panels',
    description: 'Specialized glass coatings for architectural and decorative applications, combining visual impact with functional performance.',
    image: '',
    products: ['Aluminum & Pearl Pigments', 'Custom Color Development', 'Special Effects'],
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
  "Epoxy Systems",
  "Fast Drying",
  "Color & Special Effects",
  "Art Resins",
  "Spray Bottles",
  "Polyester Putty",


]

export const PRODUCTS = [
  // Polyurethane (PU) Systems
  {
    id: 'pu-primer',
    category: 'Polyurethane (PU) Systems',
    name: 'PU Primer',
    description: 'High-performance polyurethane primer for superior adhesion and corrosion protection on metal substrates.',
    applications: ['Metal preparation', 'Industrial equipment', 'Structural steel'],
    features: ['Excellent adhesion', 'Corrosion resistance', 'Fast drying', 'Easy sanding'],
  },
  {
    id: 'pu-topcoat-gloss',
    category: 'Polyurethane (PU) Systems',
    name: 'PU Topcoat - High Gloss',
    description: 'Premium polyurethane topcoat delivering exceptional gloss retention and weather resistance.',
    applications: ['Machinery', 'Automotive parts', 'Industrial equipment'],
    features: ['High gloss finish', 'UV resistance', 'Chemical resistance', 'Long-lasting durability'],
  },
  {
    id: 'pu-topcoat-matte',
    category: 'Polyurethane (PU) Systems',
    name: 'PU Topcoat - Matte',
    description: 'Sophisticated matte finish polyurethane coating for modern industrial aesthetics.',
    applications: ['Contemporary furniture', 'Industrial design', 'Architectural elements'],
    features: ['Smooth matte finish', 'Fingerprint resistant', 'Easy to clean', 'Durable protection'],
  },
  {
    id: 'pu-topcoat-satin',
    category: 'Polyurethane (PU) Systems',
    name: 'PU Topcoat - Satin',
    description: 'Balanced satin finish combining elegance with practical performance.',
    applications: ['Wood furniture', 'Metal fabrication', 'General industrial use'],
    features: ['Elegant satin finish', 'Good scratch resistance', 'Easy maintenance', 'Versatile application'],
  },

  // Epoxy Systems
  {
    id: '2k-epoxy-primer',
    category: 'Epoxy Systems',
    name: '2K Epoxy Primer',
    description: 'Two-component epoxy primer providing outstanding adhesion and anti-corrosive properties.',
    applications: ['Heavy machinery', 'Marine equipment', 'Structural steel', 'Industrial tanks'],
    features: ['Superior adhesion', 'Excellent corrosion protection', 'Chemical resistance', 'High build'],
  },
  {
    id: '1k-epoxy-primer',
    category: 'Epoxy Systems',
    name: '1K Epoxy Primer',
    description: 'Single-component epoxy primer offering reliable adhesion and corrosion protection for industrial applications.',
    applications: ['Heavy machinery', 'Structural steel', 'Industrial tanks'],
    features: ['Superior adhesion', 'Corrosion protection', 'High build'],
  },
  {
    id: 'pigment-paste',
    category: 'Epoxy Systems',
    name: 'Pigment Pastes',
    description: 'Concentrated pigment pastes for custom color development in epoxy and polyurethane systems.',
    applications: ['Custom color matching', 'Special effects', 'Industrial color systems'],
    features: ['High concentration', 'Excellent dispersion', 'Wide color range', 'Compatible with PU/Epoxy'],
  },

  // Fast Drying Products
  {
    id: 'polyester-putty',
    category: 'Polyester Putty',
    name: 'Polyester Putty',
    description: 'Fast-curing polyester putty for surface preparation and repair work.',
    applications: ['Surface leveling', 'Crack filling', 'Repair work', 'Body work'],
    features: ['Fast drying', 'Easy sanding', 'High filling capacity', 'Strong adhesion'],
  },
  {
    id: 'quick-dry-enamel',
    category: 'Fast Drying',
    name: 'Quick Drying Enamel',
    description: 'Rapid-drying synthetic enamel for quick turnaround projects.',
    applications: ['Maintenance painting', 'Quick repairs', 'Touch-ups', 'General industrial'],
    features: ['Rapid drying', 'Good coverage', 'Brush/spray application', 'Cost-effective'],
  },

  // Color & Special Effects
  {
    id: 'solid-colors',
    category: 'Color & Special Effects',
    name: 'Solid Colors',
    description: 'Comprehensive range of solid color options for industrial and decorative applications.',
    applications: ['Industrial equipment', 'Furniture', 'Architectural elements'],
    features: ['Wide color palette', 'Consistent quality', 'Color matching available', 'Standard and custom'],
  },
  {
    id: 'metallic-finishes',
    category: 'Color & Special Effects',
    name: 'Metallic Finishes',
    description: 'Premium metallic effect coatings for distinctive visual appeal.',
    applications: ['Decorative furniture', 'Architectural features', 'Automotive components'],
    features: ['Rich metallic effect', 'Uniform appearance', 'Multiple metal tones', 'Durable finish'],
  },
  {
    id: 'aluminum-pearl',
    category: 'Color & Special Effects',
    name: 'Aluminum & Pearl Pigments',
    description: 'Specialized aluminum and pearl effect pigments for unique finishes.',
    applications: ['Decorative glass', 'Premium furniture', 'Architectural coatings', 'Special effects'],
    features: ['Brilliant effects', 'High quality pigments', 'Weather resistant', 'Versatile application'],
  },
  {
    id: 'custom-color-dev',
    category: 'Color & Special Effects',
    name: 'Custom Color Development',
    description: 'Bespoke color matching and development service for unique project requirements.',
    applications: ['Brand matching', 'Architectural specification', 'Special projects'],
    features: ['Precise color matching', 'Technical support', 'Sample development', 'Quality assurance'],
  },
];
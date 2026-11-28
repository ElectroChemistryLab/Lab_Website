// ─────────────────────────────────────────────────────────────
// All site content lives here. Edit this file to change the site.
// Content is taken from the lab's brochure, flyer, water-testing sheet,
// event posters and previous website.
// Images live in /public/images, videos in /public/media.
// ─────────────────────────────────────────────────────────────

export type Project = {
  slug: string;
  title: string;          // shown on the card and as the page heading
  funding?: string;       // e.g. "PKR 6.3411 Million" or "In-Kind"
  year?: string;
  summary: string;        // short text on the card
  body: string[];         // paragraphs on the project page
  lists?: { heading: string; items: string[] }[];
  closing?: string;       // last paragraph on the project page
  category: "Research grant" | "Industry";
  figure: string;
  image?: string;
};

export const lab = {
  name: "MMSE Lab",
  fullName: "Electrochemistry Lab: Membranes and Materials for Sustainable Environment",
  tagline: "Membranes and Materials for Sustainable Environment",
  department: "Department of Chemistry",
  university: "NED University of Engineering & Technology",
  city: "Karachi",
  headline: "Smart membranes for clean water and sustainable energy",
  intro:
    "We design and produce next-generation smart ion exchange membranes for water purification, resource reclamation and sustainable energy, at NED University’s Department of Chemistry.",
  // Hero figures, from the lab's measured membrane performance
  facts: [
    { value: "92–95%", label: "Permselectivity", note: "Cation nanocomposite membranes" },
    { value: "100%", label: "Bacterial killing efficiency", note: "E. coli and S. aureus" },
    { value: ">90–99%", label: "Heavy metal removal", note: "As, Pb, Cd, Cr, Ni, Cu" },
    { value: "pH 1–13", label: "pH stability", note: "Durable in harsh conditions" },
  ],
  aboutTitle: "About us",
  about:
    "Operating under the Department of Chemistry at NED University of Engineering & Technology, the MMSE Lab bridges fundamental electrochemical research with real-world industrial and environmental solutions.",
  // About us picture: none for now (text-only layout).
  // To add one, set aboutImage to { src: "/images/your-photo.jpg", alt: "...", caption: "..." }.
  aboutImage: undefined as { src: string; alt: string; caption: string } | undefined,
  // Lab video (not shown on the page at the moment).
  video: { src: "/media/lab-stirring.mp4", poster: "/media/lab-stirring.jpg", caption: "Membrane synthesis in the MMSE Lab, NED University" },
  story: {
    title: "Our R&D laboratory",
    paragraphs: [
      "Our state-of-the-art R&D laboratory is fully equipped to support the seamless development and production of advanced membranes. With a precision Coater Machine, we specialize in casting membranes and surface coating sheet substrates for cutting-edge applications, including lithium battery substrates, solar photovoltaic films, and polymer conductive films.",
      "To ensure practical relevance, we operate a versatile prototype system designed for water purification, resource reclamation, and sustainable energy solutions, enabling real-world performance testing of our membranes.",
      "Additionally, our lab features an extensive suite of validated test methods and advanced analytical equipment for comprehensive evaluation of membrane properties and performance. This robust setup empowers us to provide strong technical support to customers, bridging innovation with application.",
    ],
    // From membrane to application: how work moves through the lab
    timeline: [
      { year: "Cast", title: "Precision membrane coating", text: "A precision coater machine casts membranes and coats substrates for lithium batteries, solar photovoltaic films and conductive polymer layers." },
      { year: "Test", title: "Comprehensive evaluation", text: "Validated test methods and analytical equipment map physicochemical properties, transport numbers and durability." },
      { year: "Prove", title: "Versatile prototype testing", text: "An in-house prototype system validates membranes in water purification, resource reclamation and sustainable energy generation." },
      { year: "Apply", title: "Technical support for industry", text: "Results move into industrial and environmental use, with zero liquid discharge as the goal for treated wastewater." },
    ],
  },
  contact: {
    person: "Dr. Shazia Perveen",
    role: "Associate Professor, Lab Lead",
    email: "shaziaperveen@neduet.edu.pk",
    phone: "(021) 99261261-8 Ext: 2698 / 2207",
    mobile: "+92-334-3153430",
    address: ["Electrochemistry Lab (MMSE), Department of Chemistry", "NED University of Engineering & Technology", "University Road, Karachi 75270, Pakistan"],
    note: "Get in touch about membranes, collaborations, water testing services, training sessions or research internships.",
  },
  portals: [
    { label: "Department of Chemistry", href: "https://dcy.neduet.edu.pk" },
    { label: "NED University", href: "https://www.neduet.edu.pk" },
  ],
};

// Membrane products, from the brochure
export const membranes = [
  { name: "Standard Grade IEM", text: "Thin, homogeneous ion exchange membranes that pass water while rejecting monovalent and divalent ions.", removes: ["Monovalent ions", "Divalent ions"] },
  { name: "Smart Polymer Assisted Ultrafiltration", text: "Polymer-assisted ultrafiltration that holds back a wide range of contaminants at practical flux.", removes: ["Monovalent ions", "Divalent and multivalent ions", "Pesticides and bacteria", "Suspended solids", "Proteins", "Macromolecules and colloids"] },
  { name: "Smart Nanomaterial Assisted IEM", text: "Nanocomposite membranes with the broadest rejection, including heavy metals and oil.", removes: ["Monovalent and divalent ions", "Heavy metals", "Pesticides and bacteria", "Suspended solids and salts", "Proteins and oil"] },
];

// Physicochemical properties and performance parameters (brochure, p.5)
export const specs = {
  columns: ["Nanocomposite IEM (cation)", "Polymer assisted IEM (anion)"],
  rows: [
    ["Dry thickness", "400 µm", "133 µm"],
    ["Permselectivity", "92.5–95.41 %", "79.5 ± 0.31 %"],
    ["Water uptake / swelling degree", "32.7–66.6 %", "60.1 %"],
    ["Ion exchange capacity", "0.75 meq/g", "1.7548 mmol/g"],
    ["Transport number", "0.70 (counter-ion)", "0.489 (Cl⁻)"],
    ["Areal resistance", "0.54 Ω·cm²", "6.411 Ω·cm²"],
    ["Conductivity", "2.223 S/cm", "0.157 S/cm"],
    ["Tensile strength / stress-at-break", "47.9 MPa", "25.5 MPa"],
    ["Elongation-at-break", "9.49 %", "28.3 %"],
    ["Young’s modulus", "–", "3.7057 MPa"],
    ["Caustic recovery efficiency", "84.0–96.4 %", "–"],
    ["Current efficiency", "93.5–98.9 %", "–"],
    ["Bacterial killing efficiency", "100 % (E. coli, S. aureus)", "–"],
    ["Heavy metal removal", ">90–99 % (As, Pb, Cd, Cr, Ni, Cu)", "–"],
    ["Energy consumption", "<1.0 kWh/kg NaOH", "–"],
    ["pH / temperature stability", "pH 1–13, up to 40 °C", "pH 1–13, up to 40 °C"],
  ],
  note: "Measured with a two-compartment membrane cell (0.5 M / 0.1 M KCl), four-probe DC resistivity, argentometric titration and UTM assays to ASTM D3039. Efficiencies measured in the lab’s electrodialysis, diffusion dialysis and forward osmosis prototypes.",
};

// Applications (brochure, p.7)
export const applications = [
  { title: "Electrodialysis Reversal (EDR)", use: "Electricity generation, a zero-carbon, 100% sustainable energy source", kind: "Energy" },
  { title: "Pressure Retarded Osmosis (PRO)", use: "Electricity generation", kind: "Energy" },
  { title: "Electrodialysis (ED)", use: "Water treatment, desalination, acid and caustic recovery", kind: "Water" },
  { title: "Diffusion Dialysis (DD)", use: "Acid, base and resource recovery from wastewater", kind: "Recovery" },
  { title: "DD coupled ED", use: "Zero liquid discharge for industrial wastewater", kind: "Recovery" },
  { title: "Electrochemically enhanced FO", use: "Higher water flux, fouling mitigation, draw solute recovery, heavy metal removal and energy harvesting", kind: "Water" },
  { title: "Fuel cells and microbial fuel cells", use: "Electricity and energy storage", kind: "Storage" },
  { title: "CAPMIX and redox flow batteries", use: "Energy storage", kind: "Storage" },
] as const;

// Where the membranes are used (brochure, p.3–4)
export const fields = [
  { field: "Agricultural and surface water treatment", uses: "Removal of heavy metals (As, Pb, Cd, Cu, Ni, Cr, Zn, Fe), micro pollutants, faecal coliform, pesticides, nitrates, phosphorus, sediments, suspended solids, oil and grease, and organic/inorganic substances." },
  { field: "Drinking water production", uses: "Desalination and hardness removal from groundwater; removal of nitrate, nitrite, chloride and fluoride; removal of E. coli, total and faecal coliform." },
  { field: "Salt production", uses: "Salt production from sea water." },
  { field: "Resource reclamation from wastewater", uses: "Caustic recovery from chemical, mining, paper and pulp, agro and textile wastewater; acid and metal recovery from petroleum, petrochemical, metallurgical, semiconductor and mining effluent; organic and inorganic sulfur compounds and caustic from spent refinery caustic." },
  { field: "Water reclamation", uses: "Reclaiming water from wastewater for urban reuse, agricultural irrigation, environmental reuse, industrial reuse and planned potable reuse." },
  { field: "Sustainable energy–water systems", uses: "Electro-membrane separation for desalination with electricity generation, zero-carbon energy, ultra-pure water, membranes for batteries and renewable energy, and desalination of deep sea water." },
];

export const benefits = [
  "Sustainable water purification and reclamation",
  "Desalination coupled with electricity generation",
  "Zero liquid discharge solutions",
  "Improved fouling mitigation efficiency",
  "Low-cost, scalable membrane production",
  "New global export opportunities for Pakistan",
];

export const projects: Project[] = [
  {
    slug: "world-bank-hec-ttsf",
    title: "WORLD BANK FUNDED HEC - TTSF RESEARCH PROJECT",
    funding: "PKR 6.3411 Million",
    category: "Research grant",
    summary: "Successfully led a World Bank–funded TTSF Project focused on developing cost-effective and sustainable technologies for industrial wastewater treatment and recycling.",
    body: [
      "Successfully led a World Bank–funded TTSF Project focused on developing cost-effective and sustainable technologies for industrial wastewater treatment and recycling.",
      "The project involved the synthesis of eco-friendly and low-cost Ion Exchange Membranes (IEMs) to expand their applications in electrochemical and industrial separation processes, including Electrodialysis (ED), Diffusion Dialysis (DD), Reverse Electrodialysis (RED), Forward Osmosis (FO), and advanced energy systems such as Fuel Cells and Redox Flow Batteries.",
    ],
    lists: [
      {
        heading: "Key Achievements",
        items: [
          "Developed environmentally friendly IEMs for acid, caustic, and metal recovery",
          "Achieved 72% acid recovery and 48% metal ion recovery from spent acidic wastewater",
          "NaOH recovery efficiencies up to 5.3 g/L from caustic effluent",
          "Achieved Coulombic efficiency of 78.5% with low energy consumption (0.37–0.67 kWh/kg NaOH)",
          "High ion selectivity with a Separation Factor of 351.4",
          "Designed and validated a versatile DD–ED prototype using both simulated and real industrial wastewater",
        ],
      },
      {
        heading: "Impact, Commercialization & Capacity Building",
        items: [
          "Technology transferred to an industrial partner",
          "Non-Exclusive License Agreement signed",
          "Patent filed at IPO-Pakistan",
          "Strong alignment with Sustainable Development Goals (SDGs) and circular economy principles",
          "Students trainings and MS theses research",
        ],
      },
    ],
    closing: "This innovation offers industries a scalable, low-energy, and economically viable solution for zero liquid discharge and resource recovery, contributing to sustainable production systems in both developing and industrialized nations.",
    figure: "Membranes mounted in a plate-and-frame module", image: "/images/membranes/module-plates.jpg",
  },
  {
    slug: "srsp-shec",
    title: "SRSP-SHEC Project",
    funding: "2.50 Million",
    category: "Research grant",
    summary: "Project presents an innovative water purification membrane model which has been designed using specific polymers, precise nano-materials and suitable additives, so as to implicate nano-filtration, forward osmosis and reverse osmosis distinctly by efficient and scalable treatment strategies at minimal cost.",
    body: [
      "Project presents an innovative water purification membrane model which has been designed using specific polymers, precise nano-materials and suitable additives, so as to implicate nano-filtration, forward osmosis and reverse osmosis distinctly by efficient and scalable treatment strategies at minimal cost.",
      "Our synthesized Membranes were found to have high water flux, low reverse salt diffusion flux and excellent heavy metal removal. Further to that these membranes were found to possess 100% killing efficiency against E. coli and S. aureus.",
      "The findings of this research project are anticipated to contribute to the advancement of membrane-based technologies for sustainable water treatment by offering a viable pathway towards environmental remediation and resource recovery.",
    ],
    figure: "Nanocomposite water purification membrane", image: "/images/membranes/nanocomposite-membrane.jpg",
  },
  {
    slug: "indigo-multiple-membrane-module",
    title: "Project with Indigo Textile Pvt. Ltd. (In-Kind)",
    funding: "In-Kind",
    year: "2021",
    category: "Industry",
    summary: "Project Title: Designing of Multiple Membrane Module to Recover Caustic from Industrial Waste. (2021)",
    body: ["Project Title: Designing of Multiple Membrane Module to Recover Caustic from Industrial Waste. (2021)"],
    figure: "Membrane sheet for caustic recovery", image: "/images/membranes/membrane-in-hand.jpg",
  },
  {
    slug: "indigo-mercerization-caustic-recovery",
    title: "Project with Indigo Textile Pvt. Ltd. (In-Kind)",
    funding: "In-Kind",
    year: "2020",
    category: "Industry",
    summary: "Project Title: Caustic recovery from Mercerization Waste by Ion Exchange Membranes. (2020)",
    body: ["Project Title: Caustic recovery from Mercerization Waste by Ion Exchange Membranes. (2020)"],
    figure: "Ion exchange membrane sheets", image: "/images/membranes/membrane-sheets.jpg",
  },
];

// Drinking water and wastewater analysis services
export const testing = {
  intro: "Physical, chemical and biological parameter testing for drinking water, agricultural run-off and industrial wastewater, as per standard guidelines.",
  groups: [
    { title: "Physical parameters", items: ["pH and temperature", "Turbidity", "Total dissolved solids (TDS)", "Electrical conductivity (EC)"] },
    { title: "Chemical parameters", items: ["Alkalinity and hardness", "Chlorides, nitrate and nitrite", "Phosphate and total nitrogen", "Free and total chlorine, ammonia"] },
    { title: "Oxygen demand and biology", items: ["Dissolved oxygen (DO)", "Chemical oxygen demand (COD)", "E. coli and total coliform", "Faecal coliform"] },
  ],
  video: { src: "/media/water-testing-training.mp4", poster: "/media/water-testing-training.jpg", caption: "Hands-on training session on the testing of water quality parameters, organised by Dr. Shazia Perveen" },
};

export const instruments = [
  { name: "Precision coater machine", model: "Membrane casting", use: "Casting membranes and coating substrates for lithium batteries, solar PV films and conductive polymer films" },
  { name: "Prototype system", model: "ED / DD / FO", use: "Real-world testing of membranes for water purification, resource reclamation and energy" },
  { name: "COD reactor", model: "HI839800, Hanna Instruments", use: "Chemical oxygen demand digestion" },
  { name: "Wastewater photometer", model: "HI83314, Hanna Instruments", use: "Wastewater parameters: nitrate, phosphate, ammonia, chlorine and more" },
  { name: "pH/ORP and EC/TDS/NaCl combo meter", model: "HI2550, Hanna Instruments", use: "pH, ORP, conductivity, TDS and salinity" },
  { name: "Turbidity meter", model: "TUB 430, Gondo Instruments (Taiwan)", use: "Turbidity of drinking water and effluent" },
  { name: "Membrane test cell", model: "Two-compartment cell", use: "Permselectivity and transport number (0.5 M / 0.1 M KCl)" },
  { name: "Four-probe resistivity setup", model: "Collinear DC, 5 µm tungsten probes", use: "Areal resistance and conductivity of membranes" },
];

// Downloadable PDFs (files live in public/downloads)
export const downloads = [
  { label: "Lab brochure", detail: "Membranes, properties, applications · PDF, 12 pages, 2.7 MB", href: "/downloads/mmse-lab-brochure.pdf" },
  { label: "Product flyer", detail: "Our versatile and innovative membranes · PDF, 2 pages, 0.6 MB", href: "/downloads/mmse-lab-flyer.pdf" },
];

// ▼▼▼ LINKEDIN LINKS: paste each person's full LinkedIn profile URL here ▼▼▼
// (until then, the LinkedIn buttons open linkedin.com)
export const SHAZIA_LINKEDIN = "https://www.linkedin.com/in/shazia-perveen/";
export const GHAZANFAR_LINKEDIN = "https://www.linkedin.com/"; // TODO: Syed Ghazanfar Hussain
// ▲▲▲

// Development team section, in display order. Each person gets a card.
export const people: { name: string; badge: string; role: string; bio?: string; image?: string; links: { label: string; href: string }[] }[] = [
  {
    name: "Dr. Shazia Perveen",
    badge: "Lab Lead",
    role: "Associate Professor\nLab Lead",
    bio: "Dr. Shazia Perveen leads the Electrochemistry Lab: Membranes and Materials for Sustainable Environment at NED University. Her group develops smart ion exchange membranes and membrane processes for water purification, resource recovery and sustainable energy, and runs water quality testing, training sessions and research internships with industry partners.",
    image: "/images/shazia-perveen.jpg",
    links: [
      { label: "Email", href: "mailto:shaziaperveen@neduet.edu.pk" },
      { label: "LinkedIn", href: SHAZIA_LINKEDIN },
    ],
  },
  {
    name: "Syed Ghazanfar Hussain",
    badge: "Researcher",
    role: "Department of Chemistry\nNED University",
    image: "/images/syed-ghazanfar-hussain.jpg",
    links: [
      { label: "Email", href: "mailto:ghazanfar@neduet.edu.pk" },
      { label: "LinkedIn", href: GHAZANFAR_LINKEDIN },
    ],
  },
];

// Co-authors on the lab’s publications (no longer shown on the page)
export const collaborators = [
  "Muzamil Jalil Ahmed", "Ruba Khawar", "Asma Hashmi", "Taha Bin Siraj", "Maryam Saleem", "Amar-Ul-Haque",
];

export const partners = [
  { name: "Alphatron Technologies", role: "Research internships and AI in water chemistry" },
  { name: "Panjwani-Hisaar Water Institute", role: "Codeless AI training sessions" },
  { name: "Department of Chemistry, NEDUET", role: "Home department" },
];

export const publications = [
  { journal: "Journal of Environmental Chemical Engineering", title: "Caustic regeneration using a versatile glycolated sulfonated poly(ethersulfone)/cellulose acetate membrane via a coupled diffusion dialysis – electrodialysis process", authors: "Shazia Perveen, Muzamil Jalil Ahmed, Syed Ghazanfar Hussain, Ruba Khawar, Asma Hashmi" },
  { journal: "Heliyon", title: "A viable and sustainable flat-membrane plate-and-frame module for spent acid regeneration and metal ion recovery", authors: "Shazia Perveen, Syed Ghazanfar Hussain, Muzamil Jalil Ahmed, Ruba Khawar, Taha Bin Siraj, Maryam Saleem" },
  { journal: "Heliyon (review article)", title: "Drinking water quality monitoring, assessment and management in Pakistan: a review", authors: "Shazia Perveen, Amar-Ul-Haque" },
];

export const events = [
  {
    kind: "Distinguished seminar",
    date: "Friday 23 January 2026, 14:15",
    title: "Air pollution, public health and environmental sustainability",
    text: "An insightful talk on fine particulate matter (PM2.5), urban air quality and public health: smog formation, climate change contributions, and pollutant deposition in water and soil, with real-world case studies and evidence-based pollution control strategies.",
    details: [["Speaker", "Dr. Haider A. Khwaja, Associate Professor, College of Integrated Health Sciences, University at Albany, USA"], ["Venue", "Syed Mahmood Alam Auditorium, NED University"], ["Organised by", "MMSE Lab, Department of Chemistry, NEDUET"]],
    quote: "Clean air is not just a luxury. It’s a basic right.",
    image: "/images/events/seminar-khwaja.jpg",
  },
  {
    kind: "Training session",
    date: "12 May 2026, 2:30–3:30 pm",
    title: "Codeless AI revolution: solving environmental challenges",
    text: "A session for students on using codeless AI tools for environmental problems, organised by the Panjwani-Hisaar Water Institute.",
    details: [["Lead speakers", "Dr. Shazia Perveen (Associate Professor, NED University) and Ms. Alina Baber (AI Scientist, Founder of Alphatron Technologies)"], ["Venue", "Ashraf Habibullah AV Hall, NED University, Karachi"], ["Contact", "Kausar Hashmi, 0333 3256370"]],
    image: "/images/events/codeless-ai-session.jpg",
  },
];

export const internship = {
  title: "Research Internships 2026",
  batch: "Batch 3, starting 1 November 2026",
  text: "Alphatron Technologies, in collaboration with the MMSE Lab at NED University, offers research internships for motivated people who want to work on real research problems with academic and industry experts.",
  domains: ["AI engineering", "Industrial chemistry", "Electrical engineering", "Internet of Things", "Full stack development", "Android development", "WordPress development", "Graphic designing", "Social media management"],
  eligibility: "Engineering, BS or relevant students and fresh graduates. Send your CV.",
  email: "careers@alphatrontechnologies.com",
  website: "https://www.alphatrontechnologies.com",
  image: "/images/events/research-internships.jpg",
};

export const nav = [
  { href: "/#about", label: "About us" },
  { href: "/#membranes", label: "Membranes" },
  { href: "/#applications", label: "Applications" },
  { href: "/#projects", label: "Projects" },
  { href: "/#testing", label: "Water testing" },
  { href: "/#publications", label: "Publications" },
  { href: "/#events", label: "Events" },
  { href: "/#careers", label: "Careers" },
  { href: "/#contact", label: "Contact" },
];

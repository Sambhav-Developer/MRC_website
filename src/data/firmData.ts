export const FIRM_INFO = {
  shortName: "MRC",
  legalName: "M/s Mahesh Rathi & Co.",
  displayName: "Mahesh Rathi & Co.",
  designation: "Chartered Accountants",
  establishedYear: 1986,
  establishedDate: "03.02.1986",
  partnershipDate: "01.04.2000",
  yearsOfPractice: "40",
  tagline: "Four decades of independent audit, banking assurance, and financial advisory.",
  addressLine1: "101/102/105/111, A Wing",
  addressLine2: "Lokmat Bhawan, Wardha Road",
  cityPin: "Nagpur – 440012, Maharashtra",
  shortAddress: "Lokmat Bhawan, Wardha Road, Nagpur",
  landline: "0712-2437395",
  primaryEmail: "business@mrco-ca.com",
  contacts: [
    { name: "Landline (Office)", phone: "0712-2437395", href: "tel:+917122437395" },
    { name: "CA Mahesh Rathi", phone: "+91 93731 03736", href: "tel:+919373103736" },
    { name: "CA Rohit Jain", phone: "+91 90210 48770", href: "tel:+919021048770" },
    { name: "Mobile", phone: "+91 98606 68558", href: "tel:+919860668558" },
  ],
  icaiRegNo: "105824W",
  pan: "AAGFM2740R",
  gstin: "27AAGFM2740R1ZS",
  rbiUcn: "210708",
  cagNo: "50532",
  mefNo: "MEF 15477",
};

export const HERO_STATS = [
  {
    value: "40",
    suffix: "yrs",
    label: "of practice since 1986 (partnership since 2000)",
  },
  {
    value: "6",
    suffix: "",
    label: "CA partners directly leading every audit & advisory engagement",
  },
  {
    value: "30+",
    suffix: "",
    label: "corporate groups, PSUs & nationalized banks served",
  },
  {
    value: "18+",
    suffix: "",
    label: "professionals including associates & audit executives",
  },
];

export type ServiceItem = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  icon:
    | "shield"
    | "briefcase"
    | "fileSpreadsheet"
    | "barChart"
    | "checkSquare"
    | "scale"
    | "boxes";
};

export const SERVICES: ServiceItem[] = [
  {
    id: "auditing-assurance",
    title: "Auditing & Assurance",
    description:
      "Statutory, concurrent, internal, stock, revenue, forensic and system audits across corporates, PSUs and banking institutions.",
    tags: ["Statutory", "Concurrent", "Internal", "Forensic"],
    icon: "shield",
  },
  {
    id: "management-consultancy",
    title: "Management Consultancy",
    description:
      "Strategic advisory, business development reviews, corporate planning and operational efficiency assessments for growing enterprises.",
    tags: ["Advisory", "Corp. Plan", "SAP Reviews"],
    icon: "briefcase",
  },
  {
    id: "project-finance",
    title: "Project Finance & TEV",
    description:
      "Comprehensive project reports, Techno-Economic Viability (TEV) studies and allied funding documentation for institutional lenders.",
    tags: ["Project Reports", "TEV Studies", "Finance"],
    icon: "fileSpreadsheet",
  },
  {
    id: "budget-bankable-docs",
    title: "Budgeting & Bankable Docs",
    description:
      "Preparation and detailed analysis of annual budget plans, variance reviews and bankable financial proposals for management and banks.",
    tags: ["Budget Plans", "Bankable Docs", "Analysis"],
    icon: "barChart",
  },
  {
    id: "internal-controls",
    title: "Internal Control Review",
    description:
      "Design, preparation and independent review of internal control frameworks across plants, warehouses, retail depots and head offices.",
    tags: ["ICFR", "Depot Review", "Compliance"],
    icon: "checkSquare",
  },
  {
    id: "tax-consultancy",
    title: "Tax Consultancy",
    description:
      "Direct and indirect tax advisory, statutory compliance guidance and representation grounded in current ICAI and statutory frameworks.",
    tags: ["Direct Tax", "GST", "Advisory"],
    icon: "scale",
  },
  {
    id: "physical-verification",
    title: "Physical Verification",
    description:
      "100% physical verification of inventory, fixed assets, investments, plant stock and retail stores across multi-state PAN-India locations.",
    tags: ["Inventory PV", "Fixed Assets", "Investments"],
    icon: "boxes",
  },
];

export const SECTORS = [
  { name: "Manufacturing & Steel", icon: "factory" },
  { name: "Cement & Minerals", icon: "layers" },
  { name: "Power & Energy (PSU)", icon: "zap" },
  { name: "Banking & Finance", icon: "landmark" },
  { name: "Retail & FMCG", icon: "shoppingBag" },
  { name: "Insurance", icon: "shieldCheck" },
  { name: "Mining & Exploration", icon: "compass" },
  { name: "Electrical & Engg.", icon: "cpu" },
  { name: "Real Estate & Housing", icon: "building2" },
  { name: "Agriculture & Rural", icon: "sprout" },
  { name: "Service Sectors", icon: "briefcase" },
  { name: "Govt. & Big-4 Assoc.", icon: "award" },
] as const;

export const VISION_MISSION = {
  vision:
    "To be a partner in building a financially and economically strong nation. To serve our society in the best possible manner through our qualitative professional services.",
  mission:
    "To become a pioneer in our field of services with optimum and best utilization of our resources, knowledge and manpower.",
};

export const FOUR_PILLARS = [
  {
    number: "01",
    title: "Punctuality & discipline",
    description:
      "Consistent, on-schedule execution across monthly concurrent audits, depot reviews and PAN-India physical verifications.",
  },
  {
    number: "02",
    title: "Efficiency & systems",
    description:
      "Optimum utilization of technical knowledge, structured audit programs and SAP-fluent system audit experience.",
  },
  {
    number: "03",
    title: "Dedicated manpower",
    description:
      "Six qualified CA partners supported by MBA Finance & engineering associates and a trained team of 10+ audit executives and article assistants.",
  },
  {
    number: "04",
    title: "Diligence & standards",
    description:
      "Every assignment is delivered strictly within the framework, guidelines, standards and accepted practices issued by ICAI and statutory authorities.",
  },
];

export type Partner = {
  name: string;
  initials: string;
  role: string;
  memNo: string;
  qualifications: string[];
  experience: string;
  experienceYears: string;
  accentTone: "forest" | "slate" | "sand" | "moss";
};

export const PARTNERS: Partner[] = [
  {
    name: "CA Mahesh Rathi",
    initials: "MR",
    role: "Founder & Senior Partner",
    memNo: "037994",
    qualifications: ["FCA", "M.Com", "Concurrent & Forensic Cert."],
    experience:
      "Vast experience of 40 years in Banking & Corporate sectors, business development and management consultancy. Completed ICAI courses on Concurrent Audit & Forensic Audit.",
    experienceYears: "40 yrs exp.",
    accentTone: "forest",
  },
  {
    name: "CA Rohit Jain",
    initials: "RJ",
    role: "Organizing Partner · Corporate & Banking",
    memNo: "151915",
    qualifications: ["FCA", "B.Com", "SAP & System Audits"],
    experience:
      "13 years leading Corporate & Bank Audits including Vedanta Group, Tata Steel, Lafarge, Mahagenco and major banks. Well versed with SAP and System Audits.",
    experienceYears: "13 yrs exp.",
    accentTone: "slate",
  },
  {
    name: "CA T K Manna",
    initials: "TM",
    role: "Partner · Corporate & PSU Audits",
    memNo: "113719",
    qualifications: ["FCA", "B.Com"],
    experience:
      "More than 25 years of experience in finance and accounts within the manufacturing industry, alongside extensive handling of statutory and stock audits.",
    experienceYears: "25+ yrs exp.",
    accentTone: "moss",
  },
  {
    name: "CA Prerna Mandhana",
    initials: "PM",
    role: "Partner · Audit & Taxation",
    memNo: "199165",
    qualifications: ["ACA", "B.Com"],
    experience:
      "3 years of focused experience across banking and PSU sectors, executing concurrent, internal and statutory audit engagements.",
    experienceYears: "3 yrs exp.",
    accentTone: "sand",
  },
  {
    name: "CA Aziz Fidvi",
    initials: "AF",
    role: "Partner · Banking",
    memNo: "627100",
    qualifications: ["ACA", "B.Com"],
    experience:
      "2 years of experience. Energetic and young qualified partner known for rapid learning, banking audit focus and dedicated client execution.",
    experienceYears: "2 yrs exp.",
    accentTone: "slate",
  },
  {
    name: "CA Viny Ranka",
    initials: "VR",
    role: "Partner · Internal & Concurrent Audits",
    memNo: "613729",
    qualifications: ["ACA", "B.Com"],
    experience:
      "Specialized experience in internal audits of corporate enterprises and concurrent audits across public sector bank branches.",
    experienceYears: "Partner",
    accentTone: "forest",
  },
];

export const TEAM_ASSOCIATES = [
  { name: "CA Kavita Fulewale", credential: "ACA · Chartered Accountant" },
  { name: "Mr. Aditya Rathi", credential: "MBA Finance · Associate" },
  { name: "Mr. Deepak Ukhre", credential: "Surveyor & B.E. · Associate" },
  { name: "10+ Audit Staff", credential: "Article Assistants & Audit Executives" },
];

export const FIRM_HIERARCHY_GROUPS = [
  {
    lead: "CA Mahesh Rathi",
    leadRole: "FCA, M.Com · Founder & Senior Partner",
    branches: [
      {
        head: "CA Rohit Jain (FCA)",
        focus: "Mgt. Consultancy / Corporate / Banking",
        members: ["CA Viny Ranka (ACA)", "CA Kavita Fulewale (ACA)", "J. Thakrani (CA Final)", "P. Ambhakhaye (B.Com)"],
      },
      {
        head: "CA Prerna Mandhana (ACA)",
        focus: "Audit & Taxation",
        members: ["S. Sheikh (CA Inter)", "A. Kudawe (CA Inter)", "S. Kapse (CA Inter)"],
      },
      {
        head: "CA Aziz Fidvi (ACA)",
        focus: "Banking Sector Audits",
        members: ["P. Motikar (M.Com)", "A. Yadav (M.Com)"],
      },
      {
        head: "CA T K Manna (FCA)",
        focus: "Corporate / PSU Audits",
        members: ["A. Jain (CA Final)", "B. Bobde (MBA Finance)", "A. Likhar (MBA 2nd Year)"],
      },
    ],
  },
];

export const REGISTRATIONS = [
  { value: "03 Feb 1986", label: "Year of Establishment (Proprietorship)", badge: "EST" },
  { value: "01 Apr 2000", label: "Converted into Partnership Firm", badge: "FIRM" },
  { value: "105824W", label: "ICAI Firm Registration Number", badge: "ICAI" },
  { value: "210708", label: "Unique Code No. (UCN with RBI)", badge: "RBI" },
  { value: "50532", label: "C&AG Empanelment Number", badge: "C&AG" },
  { value: "MEF 15477", label: "Multipurpose Empanelment Form", badge: "MEF" },
  { value: "AAGFM2740R", label: "Permanent Account Number (PAN)", badge: "PAN" },
  { value: "27AAGFM2740R1ZS", label: "GST Registration Number (GSTIN)", badge: "GST" },
];

export const INFRASTRUCTURE_HIGHLIGHTS = [
  {
    title: "3-block Nagpur Head Office",
    description:
      "Full-fledged three-block office at Lokmat Bhawan, Wardha Road in the heart of Nagpur to deliver services smoothly.",
    icon: "building",
  },
  {
    title: "PAN-India execution reach",
    description:
      "Proven delivery across plants, depots, stores and bank branches in Maharashtra, MP, Chhattisgarh, Odisha, Rajasthan, Gujarat & beyond.",
    icon: "mapPin",
  },
  {
    title: "Systems & IT readiness",
    description:
      "Dedicated fleet of desktops and laptops (5+ systems) backed by SAP-proficient partner oversight for modern audit workflows.",
    icon: "laptop",
  },
  {
    title: "Direct & Big-4 collaboration",
    description:
      "Trusted to deliver complex internal audits and physical verifications both directly and in association with Big-4 firms.",
    icon: "handshake",
  },
];

export type ExperienceRow = {
  client: string;
  locations: string;
  services: string;
  years: string;
};

export const CORPORATE_EXPERIENCE: ExperienceRow[] = [
  {
    client: "Kesoram Group (Birla Tyre, Kesoram Rayon, Manikgarh Cement)",
    locations: "Haridwar, Kuntighat & PAN India Depots",
    services: "Depot Review, Inventory & Fixed Asset Review, Physical Verification",
    years: "25 yrs",
  },
  {
    client: "Nuvoco Vistas Corp Ltd (formerly Lafarge India)",
    locations: "Arasmeta, Sonadih, Chittorgarh, Jojobera & PAN India Warehouses",
    services: "Warehouse Review, Inventory Review, Management Audit",
    years: "10 yrs",
  },
  {
    client: "Vedanta Group (VAL, BALCO, HZL, Sesa Sterlite)",
    locations: "Jharsuguda, Lanjigarh, Silvassa, Udaipur, Goa, Karnataka",
    services: "Internal Audit, Physical Verification (in association with Big-4s)",
    years: "10 yrs",
  },
  {
    client: "Calderys India Refractories Ltd.",
    locations: "Katni, Wankaner, Butibori Plant & Warehouses PAN India",
    services: "Internal Audit",
    years: "10 yrs",
  },
  {
    client: "Sahara India Pariwar",
    locations: "PAN India Branch Offices",
    services: "Internal Audit & Physical Verification",
    years: "10 yrs",
  },
  {
    client: "Mangalam Cement Limited",
    locations: "Morak Plant & Depots across Rajasthan & Gujarat",
    services: "Plant Inventory & Depot Review",
    years: "5 yrs",
  },
  {
    client: "Sahara Prime City Limited",
    locations: "Indore, Ahmedabad, Aurangabad",
    services: "Internal Audit",
    years: "4 yrs",
  },
  {
    client: "Google / V-Guard / HUL",
    locations: "Various villages & depots of Vidarbha Region",
    services: "Internal Audit & Survey (with Finmart Advisory Pvt. Ltd.)",
    years: "3 yrs",
  },
  {
    client: "L&T Electrical / Schneider Electric",
    locations: "Central Warehouse, Nagpur",
    services: "100% Physical Verification of Inventory",
    years: "3 yrs",
  },
  {
    client: "Tata Steel Limited",
    locations: "Jamshedpur, Kalinganagar, Kolkata, Noamundi",
    services: "Inventory Physical Verification Audit",
    years: "2 yrs",
  },
  {
    client: "Future Group & Reliance Retail Ltd.",
    locations: "Maharashtra & Madhya Pradesh Region",
    services: "Stores & Depot Review",
    years: "2 yrs",
  },
  {
    client: "Jindal Steel & Power Ltd.",
    locations: "Angul & Raigarh Plant",
    services: "Internal Audit, Physical Verification (in association with Big-4s)",
    years: "1 yr",
  },
];

export const PSU_EXPERIENCE: ExperienceRow[] = [
  {
    client: "MAHADISCOM (MSEDCL)",
    locations: "Arvi, Arni, Hinganghat, Pusad, Bhusawal, Nashik, Mohpa",
    services: "Internal Audit & Physical Inventory Verification",
    years: "15 yrs",
  },
  {
    client: "Mineral Exploration Corporation Ltd. (MECL)",
    locations: "Nagpur",
    services: "Internal Audit, Corporate Plan, Budgeting, TEV Study, Salary Audit",
    years: "8 yrs",
  },
  {
    client: "MAHAGENCO",
    locations: "Koradi, Khaperkheda, Paras, Bhusawal",
    services: "Internal Audit",
    years: "6 yrs",
  },
  {
    client: "MAHATRANSCO",
    locations: "Nagpur, Chandrapur, Aurangabad",
    services: "Internal Audit",
    years: "3 yrs",
  },
  {
    client: "Oriental Insurance Co. Ltd.",
    locations: "Nagpur (Ajni Square)",
    services: "Statutory Audit",
    years: "1 yr",
  },
  {
    client: "MOIL Limited",
    locations: "Nagpur",
    services: "Salary & Wages Audit",
    years: "1 yr",
  },
  {
    client: "Yantra India Ltd.",
    locations: "Head Office & Nagpur Unit",
    services: "Statutory Audit",
    years: "1 yr",
  },
];

export const BANKING_EXPERIENCE: ExperienceRow[] = [
  {
    client: "Union Bank of India",
    locations: "Various branches of Nagpur",
    services: "Statutory Audit, Concurrent Audit, Revenue Audit",
    years: "30 yrs",
  },
  {
    client: "Punjab National Bank",
    locations: "SA: Kota, Banswara, Shahjahanpur, Chandrapur, Pusad · CA: Nagpur",
    services: "Statutory, Concurrent, Stock & Revenue Audit",
    years: "15 yrs",
  },
  {
    client: "Bank of India",
    locations: "Various branches of Vidarbha & Akola Region",
    services: "Concurrent, Stock & Revenue Audit",
    years: "15 yrs",
  },
  {
    client: "Allahabad Bank (now Indian Bank)",
    locations: "Various branches of Vidarbha & Akola Region",
    services: "Concurrent, Stock, Revenue Audits & Wilful Defaulter Review",
    years: "15 yrs",
  },
  {
    client: "Bank of Baroda",
    locations: "Various branches of Vidarbha & Akola Region",
    services: "Statutory Audit, Concurrent Audit, System Audit",
    years: "15 yrs",
  },
  {
    client: "State Bank of India / SBH",
    locations: "Nagpur, Amravati, Khamgaon branches",
    services: "Stock & Receivable Audit, Bank Guarantee (BG) Audit",
    years: "12 yrs",
  },
  {
    client: "IDBI Bank",
    locations: "Various branches of Nagpur, Latur & region",
    services: "Concurrent Audit, Stock Audit",
    years: "10 yrs",
  },
  {
    client: "Central Bank of India",
    locations: "Hyderabad, Bhopal, Vidarbha & Amravati Region",
    services: "Statutory, Concurrent & Forensic Audit",
    years: "10 yrs",
  },
  {
    client: "Indian Overseas Bank",
    locations: "Nagpur, Solapur, Sangli branches",
    services: "Statutory, Concurrent & Revenue Audit",
    years: "10 yrs",
  },
  {
    client: "Bank of Maharashtra",
    locations: "Various branches of Nagpur",
    services: "Statutory & Concurrent Audit",
    years: "10 yrs",
  },
  {
    client: "Canara Bank",
    locations: "Various branches of Vidarbha & Akola Region",
    services: "Statutory Audit, Concurrent Audit, System Audit",
    years: "7 yrs",
  },
];

export const RETAIL_AUDITS = [
  {
    client: "Reliance Retail Ltd.",
    metric: "8 Stores",
    region: "Nagpur & Dry DC",
    formats: ["Reliance Fresh", "Reliance Trendz", "Reliance Digital", "Reliance Footprints"],
    highlights: [
      "FMCG and Fruits & Vegetables (F&V) verification at 8 Reliance Fresh stores in Nagpur.",
      "Completed specialized Dry D.C. audit training at Nagpur office of Reliance Industries Ltd. with ongoing regular audits.",
      "Conducted audits across Reliance Trendz, Reliance Digital & Reliance Footprints formats.",
      "Mumbai-trained monthly day audit execution across all 8 Nagpur stores.",
    ],
  },
  {
    client: "Future Group Retail Audits",
    metric: "36 Stores",
    region: "8 Cities (MH & MP)",
    formats: ["Big Bazaar", "Food Bazaar", "Food Rights"],
    highlights: [
      "Comprehensive store audits across Nagpur, Jalgaon, Nashik, Mumbai, Aurangabad, Pune, Kolhapur & Indore.",
      "End-to-end scope covering Store Basics, Customer Service, Safety & Security and Legal Compliances.",
      "Monthly audits spanning Cashiering, Stock Accuracy, Visual Merchandising & Commercial operations.",
      "Structured rotating audit calendar ensuring targeted coverage of operational risk areas each month.",
    ],
  },
];

export const MAJOR_CLIENT_NAMES = [
  "Tata Steel",
  "Vedanta Group",
  "Nuvoco Vistas",
  "Kesoram Group",
  "Schneider Electric",
  "MAHAGENCO",
  "MAHADISCOM",
  "State Bank of India",
  "Punjab National Bank",
  "Union Bank of India",
  "Bank of Baroda",
  "Reliance Retail",
  "MOIL Limited",
  "MECL",
];

// Content drawn from the supplied history document (Ashram-history.docx) and the
// two notice-board photographs. Items are historical claims from the source and
// are not independently verified. Update this file when facts are confirmed.

export const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/about-mission', label: 'About the Mission' },
  { to: '/founder', label: 'Founder' },
  { to: '/our-history', label: 'Our History' },
  { to: '/hospital-services', label: 'Hospital & Services' },
  { to: '/community-outreach', label: 'Community Outreach' },
  { to: '/ashram-spiritual-activities', label: 'Ashram & Spiritual Activities' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/news-updates', label: 'News & Updates' },
  { to: '/contact', label: 'Contact' },
];

// status: 'documented' (date given in source), 'unspecified' (no date in source),
// 'proposed' (future plan, not operating).
export const TIMELINE = [
  {
    date: 'March 1979',
    status: 'documented',
    title: 'Guru initiation',
    text: 'Dr. Swami Narayan Das receives Ramnaam mantra initiation from Shri Shri 108 Nritya Gopal Das Ji Maharaj in Ayodhya.',
  },
  {
    date: 'Years after 1979',
    status: 'documented',
    title: 'Study and service in Ayodhya',
    text: 'The source describes about ten and a half years of study at the ashram and then medical service to elderly sadhus at the Maniram Das Chhavni Seva Trust.',
  },
  {
    date: '1989',
    status: 'documented',
    title: 'Charitable clinic begins',
    text: 'A charitable homoeopathic clinic opens at the ancient Shri Hanuman Temple in Muni Ki Reti.',
  },
  {
    date: '1991',
    status: 'documented',
    title: 'Society established',
    text: 'Swami Narayan Mission Society is established, according to the historical source.',
  },
  {
    date: '1992',
    status: 'documented',
    title: 'Hospital at Sheeshamjhadi',
    text: 'As the work expands, a homoeopathic hospital is set up at Sheeshamjhadi, Dayanand Nagar, Muni Ki Reti, Rishikesh.',
  },
  {
    date: '1998',
    status: 'documented',
    title: 'Rural health camps',
    text: 'Free health camps are held in rural areas on Sundays. The source describes this as continuing for about nine years.',
  },
  {
    date: '1999',
    status: 'documented',
    title: 'Health centres in the hills',
    text: 'The source describes several health centres run under the Society, including partner centres in hill areas.',
  },
  {
    date: 'Proposed',
    status: 'proposed',
    title: 'Planned projects',
    text: 'Plans described in the source include a cancer treatment and prevention institute, an old-age home and an orphanage. These are plans, not operating services.',
  },
];

export const MISSION_OBJECTIVES = [
  'Provide free medical assistance, as far as possible, to people in need from every section of society.',
  'Encourage the use of Ayurvedic and traditional medicinal plants in everyday life.',
  'Build awareness of the regular and responsible use of natural resources.',
  'Raise awareness of difficult-to-treat diseases, how they arise, and how they can be prevented, through camps and public education.',
  'Organise tree-planting programmes in rural and urban areas.',
  'Carry out social and economic welfare work for the upliftment of every section of society.',
];

export const VALUES = [
  {
    title: 'Seva as worship',
    text: 'The Society\u2019s guiding teaching, as recorded in its history, is that service to society is service to God.',
  },
  {
    title: 'Care without discrimination',
    text: 'The source describes care offered across caste, religion and region, with people of many faiths taking part in the Society\u2019s activities.',
  },
  {
    title: 'Health through balance',
    text: 'Homoeopathy is practised alongside guidance on discipline, routine and natural living, as described in the source.',
  },
];

export const SERVICES = [
  {
    title: 'Homoeopathic consultation',
    text: 'Consultation with homoeopathic practitioners at the hospital in Sheeshamjhadi.',
  },
  {
    title: 'Chronic and long-term conditions',
    text: 'Care for long-term conditions. The historical source names several conditions; this list must be confirmed by the hospital.',
  },
  {
    title: 'Free treatment',
    text: 'The source describes free treatment for patients. Current eligibility and availability must be confirmed.',
  },
  {
    title: 'Rural outreach camps',
    text: 'Free health camps described in the historical source. Current schedule must be confirmed.',
  },
  // New 2025 services
  {
    title: 'Dedicated Dental Care Wing',
    text: 'Specialized dental treatments, preventive care, restorative procedures, and oral surgeries managed by expert dental professionals.',
  },
  {
    title: 'Advanced Homoeopathic Treatments',
    text: 'Enhanced homoeopathic therapies for chronic and acute illnesses, continuing our legacy of holistic healing.',
  },
  {
    title: 'Charitable & Accessible Healthcare',
    text: 'Quality medical and dental care without discrimination, embodying the principle "Seva is worship".',
  },
  {
    title: 'Modern Infrastructure',
    text: 'State‑of‑the‑art medical tools, comfortable consultation rooms, and a well‑maintained pharmacy block.',
  },
];

export const OUTREACH_AREAS = [
  {
    title: 'Free rural health camps',
    text: 'The source describes Sunday health camps in rural areas, aimed at raising health awareness and providing treatment to many people.',
  },
  {
    title: 'Public health awareness',
    text: 'Camps and education aimed at helping communities understand seasonal illnesses and how to prevent them.',
  },
  {
    title: 'Environmental awareness',
    text: 'Awareness of environmental care, biodiversity conservation and the protection of natural resources, including with school children.',
  },
  {
    title: 'Tree plantation',
    text: 'Tree-planting programmes listed among the Society\u2019s objectives, in both rural and urban areas.',
  },
  {
    title: 'Social welfare',
    text: 'Social and economic work listed among the Society\u2019s objectives, for the upliftment of all sections of society.',
  },
];

export const ASHRAM_DAILY = [
  'Morning and evening aarti: Mangala Shringar and Sandhya Shayan aarti for the deities.',
  'Bhog offering at about 9 am (Balbhog) and Rajbhog at about 1 pm.',
  'Rest for the deities at about 2 pm, followed by prasad shared among sadhus, saints and students.',
];

export const ASHRAM_ANNUAL = [
  'Shri Krishna Janmashtami',
  'Shri Ram Navami',
  'Shri Hanuman Jayanti',
  'Shri Ramanandacharya Mahotsav',
  'Annakoot and Govardhan Puja',
  'Kirtan, bhajan and Ramayana recitation',
];

// Gallery entries use local placeholder files except the photos marked real.
export const GALLERY = [
  { src: '/assets/images/hospital-building.jpg', category: 'hospital', alt: 'Exterior of the hospital building with a balcony-lined facade and an ambulance parked at the entrance', caption: 'Hospital Building', placeholder: false },
  { src: '/assets/images/labone.jpeg', category: 'Pathology & Diagnostic Lab', caption: 'Clinical Pathology Lab', placeholder: false },
  { src: '/assets/images/labtwo.jpeg', category: 'Pathology & Diagnostic Lab', caption: 'Diagnostic Lab Inauguration', placeholder: false },
  { src: '/assets/images/independence-day.jpeg', category: 'independence', alt: 'Placeholder for a photograph of the independecne day', caption: 'Independence Day', placeholder: false },
  { src: '/assets/images/ourchiefguest.jpeg', category: 'inauguration', alt: 'Placeholder for a photograph of ashram worship', caption: 'Our Chief Guest', placeholder: true },
  { src: '/assets/images/inauguration.jpeg', category: 'inauguration', alt: 'Placeholder for a photograph of an ashram festival', caption: 'Inauguration Day', placeholder: true },
  { src: '/assets/images/gallery-community-01 (1).jpeg', category: 'community', caption: 'Our Team Members', placeholder: false },
  { src: '/assets/images/tree_plantation_day.jpeg', category: 'community', caption: 'Tree Plantation Day', placeholder: false },
];

export const GALLERY_CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'Pathology & Diagnostic Lab', label: 'Pathology & Diagnostic Lab' },
  { id: 'independence', label: 'Independence Day' },
  { id: 'inauguration', label: 'Inauguration' },
  { id: 'community', label: 'Community' },
  { id: 'hospital', label: 'Hospital' },
];

// Demo entries are clearly labelled. Replace with verified updates or leave empty.
export const NEWS_ITEMS = [
  {
    date: 'NEW DEPARTMENT',
    title: 'Advanced Dental Care Now Available',
    summary:
      'We are proud to launch our dedicated Dental Care Unit, equipped with modern technology and experienced specialists to provide comprehensive, pain-free oral healthcare in Rishikesh. From routine check-ups to advanced dental procedures, we aim to set a new benchmark for quality dental treatment in the region.',
    tag: 'Dental Care',
  },
  {
    date: 'HEALTH AWARENESS',
    title: 'Cervical Cancer Awareness & Preventive Care',
    summary:
      'Early detection saves lives. Our hospital is committed to women’s health through dedicated cervical cancer awareness, preventive guidance, and timely screening consultations. Visit our OPD to learn about risk factors, preventive measures, and holistic supportive care.',
    tag: "Women's Health",
  },
];

// Conditions as printed on the two historical notice boards, in English where the
// board gives an English label, otherwise translated from the Hindi text.
// These are historical display claims: they do NOT show current treatment or cures.
export const BOARD_CONDITIONS = [
  'Heart disease (blockage of heart valves by fat, breathlessness, high blood pressure)',
  'Heart enlargement and irregular heartbeat',
  'Cholesterol (high blood fats)',
  'Thyroid gland enlargement and high thyroid hormone levels',
  'High triglycerides',
  'Swelling and pain in kidneys, kidney weakness, reduced kidney function, UTI',
  'Diabetes (Mellitus) and diabetes insipidus',
  'Appendicitis',
  'Sciatica',
  'Gallstones (in the gallbladder)',
  'Alcohol dependence',
  'Obesity',
  'Insomnia, restlessness, anxiety and related disorders',
  'Acute asthma',
  'Hernia (inguinal and umbilical)',
  'Cervical pain, dizziness and vomiting',
  'Spermatorrhoea',
  'Leucoderma (white patches) and leucorrhoea',
  'Varicocele',
  'Skin disorders of various kinds',
  'Sinusitis and frequent sneezing',
  'Enlarged tonsils and sore throat',
  'Bone fracture, bone tumour and new-stage cancer (as printed)',
  'Gonorrhoea',
  'Rheumatism, arthritis and gout',
  'Hydrocele',
  'Bronchitis, pneumonia and pleurisy',
  'Typhoid',
  'Enlarged prostate gland',
  'Dengue and a preventive medicine for it',
  'Piles',
  'Anaemia, weakness and loss of appetite',
  'Meningitis',
  'Uterine fibroid and prolapse of the uterus',
  'Ovarian cysts',
  'Disc slip',
  'Easy delivery after surgery(pregnancy)',
  'Cataract and glaucoma',
  'Chikungunya',
];
// New disease list for UI display (filtered/verified). Duplicate of BOARD_CONDITIONS for now but can be curated.
export const DISEASES = [...BOARD_CONDITIONS];

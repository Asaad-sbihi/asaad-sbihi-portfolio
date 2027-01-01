// ============================================================
// ALL EDITABLE CONTENT LIVES HERE, IN FRENCH AND ENGLISH.
// t("français", "english") holds one text in both languages.
// Plain strings (names, emails, file paths) are the same in both.
// Components read it through useLang() — see context/LangContext.jsx.
// ============================================================

const t = (fr, en) => ({ fr, en });

export const SITE = {
  name: "Asaad Sbihi",
  role: t("Développeur Web & Data | E-Santé", "Web & Data Developer | E-Health"), // drives <title> / og:title — see app/layout.jsx
  tagline: t(
    "Développement web, tableaux de bord Power BI et design graphique, à Casablanca.",
    "Web development, Power BI dashboards and graphic design, based in Casablanca."
  ), // meta/og/twitter description
  email: "asaadsbihi737@gmail.com",
  phone: "+212 724 269 257",
  phoneHref: "+212724269257",
  whatsapp: "212724269257", // digits only, no "+" — required by wa.me links
  linkedin: "https://linkedin.com/in/asaad-sbihi",
  location: t("Casablanca, Maroc", "Casablanca, Morocco"),
  resume: "/resume.pdf",
  resumeFilename: "Asaad_Sbihi_CV.pdf", // name the browser saves it as
};

// Inquiry types in the contact modal. `id` is what openModal() takes.
export const TOPICS = [
  { id: "brief", label: t("Projet", "Project brief") },
  { id: "role", label: t("Stage ou emploi", "Internship or job") },
  { id: "other", label: t("Autre sujet", "Something else") },
];

export const COPY_BY_TOPIC = {
  brief: {
    title: t("Parlez-moi de votre projet", "Tell me what you're building"),
    intro: t(
      "Périmètre, délais ou simple idée : tout est utile. Je reviens vers vous avec des questions et un avis honnête sur ce que je peux apporter.",
      "Scope, timeline, or a half-formed idea — all fine. I'll come back with questions and an honest read on whether I'm the right fit."
    ),
  },
  role: {
    title: t("Parlons du poste", "Let's talk about the role"),
    intro: t(
      "Présentez-moi l'équipe, les outils et vos besoins. Je vous réponds avec mes disponibilités et ce que je peux apporter.",
      "Send the team, the stack and what you need. I'll reply with my availability and where I can help."
    ),
  },
  other: {
    title: t("Écrivez-moi", "Say hello"),
    intro: t(
      "Une question, une collaboration ou un simple bonjour : je reçois votre message directement.",
      "Questions, collaborations, or just a hello — this reaches me directly."
    ),
  },
};

export const NAV = [
  { label: t("Mes\nprojets", "Selected\nWork"), href: "#projects" },
  { label: t("Outils &\nservices", "Stack &\nServices"), href: "#services" },
];

export const MENU = [
  { label: t("Projets", "Work"), href: "#projects" },
  { label: "Services", href: "#services" },
  { label: t("Parcours", "Experience"), href: "#path" },
  { label: "Contact", href: "#contact" },
];

export const HERO = {
  titleA: "Code &",
  titleB: "Design",
  sub: t(
    ["Développeur web & data,", "avec un œil de designer."],
    ["Web & data developer,", "with a designer's eye."]
  ),
  meta: [
    { label: "Data", value: t("Power BI · Tableaux de bord", "Power BI · Dashboards") },
    { label: "Web", value: "React · Next.js · Laravel" },
    { label: "Design", value: t("Identité · Print · Motion", "Identity · Print · Motion") },
  ],
  codeRole: t("Développeur Web & Data", "Web & Data Developer"),
  // Rotating strings for the typewriter inside the code card
  shipping: t(
    ['"dashboards"', '"sites web"', '"chartes"', '"vidéos"'],
    ['"dashboards"', '"websites"', '"brand systems"', '"videos"']
  ),
};

// ------------------------------------------------------------
// PROJECTS — tags drive the filter chips AND render on the card
// (uppercased by CSS; shown through TAG_LABELS below). image: file in
// /public, e.g. "/projects/walili.jpg", or "" for the numbered gradient.
// url: "" hides the "View project" link.
// ------------------------------------------------------------
export const PROJECTS = [
  {
    id: "health-dashboard",
    title: t("Dashboard des consultations de santé", "Health Consultations Dashboard"),
    desc: t(
      "Tableau de bord Power BI sur 1 200 consultations fictives : volume et attente moyenne par service, répartition par assurance et filtre par date.",
      "Power BI dashboard on 1,200 fictitious consultations: volume and average waiting time per service, insurance split and date filter."
    ),
    tags: ["Data", "Power BI"],
    image: "/projects/dashboard-sante.png",
    logo: true,
    url: "",
    caseStudy: {
      title: t(
        "Dashboard des consultations de santé — Analyse des temps d'attente",
        "Health Consultations Dashboard — Waiting Time Analysis"
      ),
      intro: t(
        "Un projet Power BI personnel, construit sur 1 200 consultations fictives de 2026.",
        "A personal Power BI project built on 1,200 fictitious consultations from 2026."
      ),
      role: t("Visualisation de données • Power BI", "Data Visualisation • Power BI"),
      sections: [
        {
          heading: t("Le problème", "The Problem"),
          body: t(
            "Un responsable d'hôpital ne peut pas repérer les services chargés ou les longues attentes en lisant 1 200 lignes de données brutes.",
            "A hospital manager cannot spot busy services or long waits by reading 1,200 rows of raw data."
          ),
        },
        {
          heading: t("La solution", "The Solution"),
          body: t(
            "Un seul tableau de bord : total des consultations, volume et attente moyenne par service, répartition par assurance et filtre par date.",
            "One dashboard showing total consultations, volume and average waiting time per service, insurance split and a date filter."
          ),
        },
        {
          heading: t("Ce qu'il montre", "What It Shows"),
          body: t(
            "La médecine générale compte le plus de consultations, mais les urgences ont l'attente moyenne la plus longue, environ 70 minutes. Un responsable pourrait examiner d'abord les effectifs et le flux de patients aux urgences.",
            "General medicine has the most consultations, while emergencies have the longest average wait, about 70 minutes. A manager could review emergency staffing and patient flow first."
          ),
        },
      ],
      gallery: [
        {
          src: "/projects/dashboard-sante.png",
          caption: t("Tableau de bord Power BI (données fictives)", "Power BI dashboard (fictitious data)"),
          note: t("Volume, temps d'attente et répartition par assurance.", "Volume, waiting time and insurance split."),
          wide: true,
          natural: true,
        },
      ],
      tools: ["Power BI"],
    },
  },
  {
    id: "kamals-food",
    title: "Kamal's Food",
    desc: t(
      "Web design et flyers en freelance pour un snack-rôtisserie à Mohammedia : site multilingue (FR/EN/AR), menu bien hiérarchisé et supports promotionnels avec QR code.",
      "Freelance web design & print flyers for a snack and rotisserie in Mohammedia — multilingual site (FR/EN/AR), bold menu hierarchy, and QR-linked promotional collateral."
    ),
    tags: ["Design", "Freelance", "Print", "Ads"],
    image: "/projects/kamals-food.jpg",
    logo: false,
    url: "https://www.kamals.food/",
    caseStudy: {
      title: t(
        "Kamal's Food — Web design et flyers en freelance",
        "Kamal's Food — Freelance Web Design & Print Flyers"
      ),
      intro: t(
        "Mission de design en freelance pour Kamal's Food, un snack-rôtisserie situé boulevard Hassan II à Mohammedia. Une direction visuelle sombre et orange, appliquée au site multilingue (FR / EN / AR) et à des flyers dont les QR codes mènent directement au menu en ligne.",
        "Freelance visual design engagement for Kamal's Food, a snack and rotisserie on Boulevard Hassan II in Mohammedia. Built a high-impact dark-and-orange visual direction across both the multilingual website (FR / EN / AR) and promotional print flyers with QR codes linking straight to the online menu."
      ),
      role: t(
        "Designer freelance • Web design • Flyers • Direction artistique",
        "Freelance Designer • Web Design • Print Flyers • Brand Art Direction"
      ),
      gallery: [
        {
          src: "/images/kamals-food/website.jpg",
          caption: t("Accueil du site et interface", "Website Hero & UI Design"),
          note: t(
            "Fond sombre, grands titres condensés, photos de plats, sélecteur de langue FR/EN/AR et bouton de commande directe pour kamals.food.",
            "Dark editorial canvas with bold condensed display typography, floating food photography, FR/EN/AR language switcher, and direct ordering CTA for kamals.food."
          ),
          wide: true,
          natural: true,
        },
        {
          src: "/images/kamals-food/flyer-storefront.jpg",
          caption: t("Flyer — Devanture et menu rapide", "Print Flyer — Storefront & Quick Menu"),
          note: t(
            "Photo de la devanture, extraits du menu, informations de livraison et ticket QR vers www.kamals.food.",
            "Storefront photography with taped callouts, concise menu highlights, delivery details, and a tear-off style QR ticket to www.kamals.food."
          ),
          natural: true,
        },
        {
          src: "/images/kamals-food/flyer-menu.jpg",
          caption: t("Flyer — Plats signature", "Print Flyer — Signature Dishes"),
          note: t(
            "Le Tacos XL en vedette, trois incontournables numérotés de 01 à 03 (burgers, pizzas, poulet rôti) et un QR code très visible vers le menu.",
            "Hero Tacos XL feature paired with numbered 01–03 essentials (burgers, pizzas, roast chicken) and a high-contrast QR block for instant menu access."
          ),
          natural: true,
        },
      ],
      tools: ["Photoshop", "Illustrator", "Figma", "Web Design"],
    },
  },
  {
    id: "atlas-roast",
    title: "Atlas Roast",
    desc: t(
      "Identité de marque, packaging minimaliste et direction artistique en freelance pour un torréfacteur de café de spécialité à Casablanca : typographie d'inspiration suisse et tons terracotta.",
      "Freelance brand identity, minimalist packaging, and studio art direction for a specialty coffee roastery in Casablanca — Swiss-inspired typography and warm terracotta tones."
    ),
    tags: ["Design", "Freelance", "Branding"],
    image: "/projects/atlas-roast.jpg",
    logo: false,
    url: "",
    caseStudy: {
      title: t(
        "Atlas Roast — Identité et packaging d'un café de spécialité",
        "Atlas Roast — Specialty Coffee Identity & Packaging"
      ),
      intro: t(
        "Système de marque complet, en freelance, pour Atlas Roast, un petit torréfacteur de café de spécialité à Casablanca. Un packaging terracotta et crème mat, une typographie suisse rigoureuse, des cartes de dégustation et une direction cohérente pour la boutique.",
        "End-to-end freelance brand system for Atlas Roast, a small-batch specialty coffee roastery in Casablanca. Crafted a tactile visual language pairing warm terracotta and matte cream packaging with disciplined Swiss typography, tasting cards, and a cohesive storefront direction."
      ),
      role: t(
        "Designer freelance • Identité de marque • Packaging • Direction artistique",
        "Freelance Designer • Brand Identity • Packaging Design • Art Direction"
      ),
      sections: [
        {
          heading: t("La direction", "The Direction"),
          body: t(
            "Éviter les clichés du café très torréfié en associant un minimalisme architectural à des accents terracotta marocains, des étiquettes structurées par origine et des notes de dégustation claires.",
            "Positioned the roastery away from generic dark-roast clichés by combining architectural minimalism with warm Moroccan terracotta accents, structured single-origin labels, and clean tasting-note hierarchy."
          ),
        },
      ],
      gallery: [
        {
          src: "/images/atlas-roast/packaging.jpg",
          caption: t("Packaging et cartes de dégustation", "Packaging & Tasting Card System"),
          note: t(
            "Sachet de café crème mat et terracotta, accompagné d'une carte de dégustation sur grille suisse.",
            "Matte cream and terracotta-orange single-origin coffee bag paired with a Swiss-grid tasting card and studio art direction."
          ),
          wide: true,
          natural: true,
        },
      ],
      tools: ["Illustrator", "Photoshop", "Figma"],
    },
  },
  {
    id: "graphie-services",
    title: "Graphie Services",
    desc: t(
      "Éléments d'identité visuelle, chartes graphiques et créations publicitaires pour les réseaux sociaux et le display, conçus selon la charte de chaque marque.",
      "Visual identity assets and graphic charters, plus a run of designed advertising creatives — social and display ad sets built from each brand's guidelines."
    ),
    tags: ["Design", "Infographie", "Ads"],
    image: "/projects/graphie-service.png",
    logo: true, // render the logo contained on a neutral tile, not cropped
    url: "",
    // Clicking the card opens a case-study modal (see ProjectModal.jsx).
    caseStudy: {
      title: t(
        "Graphie Services — Campagne social media et identité de marque",
        "Graphie Services — Social Media Campaign & Brand Identity"
      ),
      intro: t(
        "Campagnes promotionnelles pour les réseaux sociaux et supports commerciaux imprimés. L'objectif : appliquer la même charte graphique à tous les supports, avec une typographie standardisée, une palette jaune et noir, des cadres géométriques et un pied de page de contact commun.",
        "Execution of targeted social media promotional campaigns and commercial print collateral. The primary objective was maintaining a strict, consistent Brand Identity Charter (Charte Graphique) across diverse promotional materials—utilizing standardized typography, consistent yellow-black color palettes, geometric frames, and unified contact footers."
      ),
      role: t(
        "Cohérence de marque • Visuels social media • Packaging et print",
        "Brand Consistency • Social Media Graphics • Product Packaging & Print Design"
      ),
      // Files live in public/images/graphic-services/. A missing file falls
      // back to the captioned placeholder tile (see ProjectModal.jsx).
      gallery: [
        {
          src: "/images/graphic-services/poste1.png",
          caption: t("Promo impression de t-shirts", "T-Shirt Printing Promo"),
          note: t(
            "Formes vectorielles jaunes contrastées, mockup de t-shirt et liste d'arguments de vente.",
            "High-contrast yellow vector overlay with a t-shirt mockup and bulleted selling points."
          ),
        },
        {
          src: "/images/graphic-services/poste2.png",
          caption: t("Étiquettes et packaging produit", "Product Labeling & Packaging"),
          note: t(
            "Présentation de packaging cosmétique sur mesure, avec badges et appel à l'action clair.",
            "Custom cosmetic product packaging presentation with badge elements and a clear CTA."
          ),
        },
        {
          src: "/images/graphic-services/poste3.png",
          caption: t("Tampons en bois personnalisés", "Custom Wooden Stamps"),
          note: t(
            "Mise en page qui présente les tailles sur mesure et l'usage sur plusieurs surfaces.",
            "Product-feature layout highlighting custom sizes and multi-surface applications."
          ),
        },
        {
          src: "/images/graphic-services/poste4.png",
          caption: t("Cartes de visite", "Business Cards"),
          note: t(
            "Mockup épuré montrant le grammage du papier (300 g), les finitions et les types de coins.",
            "Clean mockup layout demonstrating paper weight (300g), finishing options, and corner treatments."
          ),
        },
      ],
    },
  },
  {
    id: "geeks-institute",
    title: "Geeks Institute",
    desc: t(
      "Outils web, visuels promotionnels et vidéos récapitulatives pour un organisme de formation.",
      "Educational platform web tools, promotional graphics, and video recap assets."
    ),
    tags: ["Développement", "Media", "Design"],
    image: "/projects/geeks.png",
    logo: true,
    url: "",
    // "Avant vs Après" case study — see ProjectModal.jsx. Feed images live in
    // public/images/geeks-institute/; a missing file shows a labelled placeholder.
    caseStudy: {
      title: t(
        "Geeks Institute — Identité de marque et stratégie de contenu",
        "Geeks Institute — Brand Identity & Content Strategy"
      ),
      intro: t(
        "Conception et mise en place d'une charte graphique unique pour les réseaux sociaux de Geeks Institute. Le feed, auparavant hétérogène, suit désormais une même esthétique tech, structurée et cohérente.",
        "Designed and implemented a unified brand charter for Geeks Institute's social media. A previously fragmented feed now follows one cohesive, structured tech aesthetic."
      ),
      role: t(
        "Identité de marque • Stratégie visuelle • Montage vidéo • Design social media",
        "Brand Identity • Visual Strategy • Video Editing • Social Media Design"
      ),
      compare: {
        before: {
          label: t("Avant la charte graphique", "Before the brand charter"),
          src: "/images/geeks-institute/feed-before.jpg",
          note: t(
            "Formats mélangés, images brutes, lumière irrégulière et couleurs non harmonisées.",
            "Mixed formats, organic footage, inconsistent lighting, and unaligned color schemes."
          ),
        },
        after: {
          label: t("Après la charte graphique", "After the brand charter"),
          src: "/images/geeks-institute/feed-after.jpg",
          note: t(
            "Palette bleu foncé unifiée, typographie structurée pour les annonces de bootcamps, bandeaux cohérents, éléments 3D et logos partenaires harmonisés.",
            "Unified dark-blue/tech palette, structured typography for bootcamp announcements, consistent lower-thirds, 3D elements, and cohesive partner branding."
          ),
        },
      },
    },
  },
  {
    id: "walili",
    title: "Walili Immobilier",
    desc: t(
      "Chartes visuelles immobilières, logos et présentations digitales.",
      "Real estate visual charters, corporate logo layouts, and digital presentation decks."
    ),
    tags: ["Design", "Branding", "Ads"],
    image: "/projects/walili.png",
    logo: true,
    url: "",
    // Video/motion case study — see ProjectModal.jsx. Drop the compressed reel
    // at public/videos/walili-showcase.mp4; a missing file shows a placeholder.
    caseStudy: {
      title: t(
        "Walili Immobilier & W Agency — Stratégie visuelle pour l'immobilier de luxe",
        "Walili Immobilier & W Agency — Luxury Real-Estate Visual Strategy"
      ),
      intro: t(
        "Un travail visuel et motion pour Walili Immobilier et son agence créative interne, W Agency : du problème de départ à un système visuel unique, décliné en images et en vidéo.",
        "Visual and motion work for Walili Immobilier and its in-house creative arm, W Agency — from the starting problem to a single visual system, carried across stills and video."
      ),
      role: t(
        "Identité de marque • Stratégie visuelle • Carrousels panoramiques • Motion design",
        "Brand Identity • Visual Strategy • Panoramic Carousels • Motion Design"
      ),
      sections: [
        {
          heading: t("Le problème", "The Problem"),
          body: t(
            "La présence visuelle était fragmentée : mises en page irrégulières, couleurs choisies au cas par cas, et aucun lien entre les réseaux sociaux, le print et les présentations.",
            "The visual presence was fragmented — inconsistent layouts, ad-hoc colour, and nothing tying social, print, and pitch material together."
          ),
        },
        {
          heading: t("La solution visuelle et motion", "The Visual & Motion Solution"),
          body: t(
            "Une seule charte : palette or et anthracite, échelle typographique stricte, cadres géométriques et grille modèle, ensuite étendue à la vidéo. Les visites de biens deviennent des carrousels panoramiques, et la vidéo promo principale est un reel complet avec typographie animée, étalonnage et sound design.",
            "One brand charter: a gold-on-charcoal palette, a disciplined type scale, geometric framing, and a templated grid — then extended into motion. Property walkthroughs became panoramic multi-slide carousels; the flagship promo became a fully produced reel with kinetic typography, colour grade, and sound design."
          ),
        },
        {
          heading: t("Le résultat", "The Result"),
          body: t(
            "Les publications, les supports imprimés et les vidéos partagent le même système visuel, avec des modèles réutilisables pour les prochains contenus.",
            "Posts, print material and videos now share one visual system, with reusable templates for future content."
          ),
        },
      ],
      video: {
        heading: t("Vidéo / motion design", "Featured Video / Motion Showcase"),
        src: "/videos/walili-showcase.mp4",
        poster: "",
        label: t("Promo immobilière — Motion design", "Real-Estate Promo — Motion Design Showcase"),
        note: t(
          "La vidéo promo principale, réalisée de bout en bout : montage, typographie animée, transitions, sound design et étalonnage. Le texte animé et les accents dorés prolongent la charte en vidéo.",
          "The flagship promo, produced start to finish — edit, motion typography, transitions, sound design, and colour grade. Kinetic text and gold light accents carry the brand system into motion."
        ),
      },
      tools: ["Adobe Premiere Pro", "After Effects", "Photoshop", "Illustrator"],
    },
  },
  {
    id: "sazoum-inox",
    title: "Sazoum Inox",
    desc: t(
      "Site vitrine d'une entreprise de fabrication en inox à Mohammedia : services, portfolio, formulaire de contact et SEO en français sur Next.js, avec des créations publicitaires social media et print.",
      "Corporate site for a stainless-steel fabrication firm in Mohammedia — services, portfolio pages, contact form and French SEO on Next.js — plus the designed social and print ad creatives drawn from the brand's identity."
    ),
    tags: ["Développement", "Design", "Media"],
    image: "/projects/sazoum-inox.png",
    logo: true,
    url: "https://www.sazoum-inox.com/",
  },
  {
    id: "agriconnect",
    title: "AgriConnect",
    desc: t(
      "Plateforme e-commerce AgTech en vente directe au consommateur, avec guide d'identité visuelle et campagnes média.",
      "Direct-to-consumer AgTech e-commerce platform & visual identity playbook with integrated media campaigns."
    ),
    tags: ["Développement", "Ads", "Media"],
    image: "/projects/agriconnect.svg",
    logo: true,
    url: "https://agriconnect-e-commer-3y6x.bolt.host/",
  },
];

// How each tag reads on the cards. A tag missing here shows as written.
export const TAG_LABELS = {
  Développement: t("Développement", "Development"),
  Infographie: t("Infographie", "Graphics"),
  Media: t("Média", "Media"),
  Ads: t("Publicité", "Ads"),
};

// Category filter buttons. `label` is what shows in the UI; `tag` is the
// value matched against each project's `tags` array (see PROJECTS above).
export const FILTERS = [
  { label: t("Tous", "All"), tag: "All" },
  { label: "Dev", tag: "Développement" },
  { label: "Design", tag: "Design" },
  { label: t("Média", "Media"), tag: "Media" },
  { label: t("Publicité", "Ads"), tag: "Ads" },
];

export const FEATURES = [
  {
    no: "#02",
    title: t("Un seul système visuel", "One Visual System"),
    body: t(
      "Chartes, publicités et vidéos partent d'une même identité, du simple post à la campagne complète.",
      "Charters, ad creative and promo films built from a single identity — from one post to a full campaign."
    ),
  },
  {
    no: "#03",
    title: t("Un motion bien rythmé", "Motion With Rhythm"),
    body: t(
      "Montage, motion design et récaps d'événements, pensés pour le rythme et le format de chaque plateforme.",
      "Editing, motion graphics and event recaps, cut for pacing and for each platform's format."
    ),
  },
  {
    no: "#04",
    title: t("Conçu et développé", "Built, Not Just Designed"),
    body: t(
      "Derrière le design, du code React et Next.js : responsive, accessible et mis en ligne, pas seulement une maquette.",
      "React and Next.js execution behind the design — responsive, accessible and shipped to production, not left as a mockup."
    ),
  },
];

// Each code line is an array of [text, className?] segments.
export const SLIDES = [
  {
    ghost: t("Créateur", "Visual"),
    ink: t("Visuel", "Creator"),
    role: t("Branding & direction artistique", "Branding & Art Direction"),
    code: null, // null = show the portrait instead
  },
  {
    ghost: "Motion",
    ink: "Designer",
    role: t("Vidéo & motion design", "Video & Motion Graphics"),
    code: [
      [["comp: "], ["1920×1080 · 25fps", "k"]],
      [["type: kinetic / lower-thirds"]],
      [["grade: "], ["teal + gold", "k"]],
      [["cut: hook in "], ["3s", "k"]],
    ],
  },
  {
    ghost: t("Développeur", "Design-Led"),
    ink: t("Front-End", "Developer"),
    role: t("Intégration front-end", "Front-End Implementation"),
    code: [
      [["grid: 12 col"]],
      [["type: Archivo / Inter"]],
      [["motion: 240ms ease-out"]],
      [["a11y: focus + contrast"]],
    ],
  },
];

export const LAYERS = [
  {
    num: "01 / Craft",
    title: "Design",
    body: t(
      "Chartes graphiques et systèmes de marque minimalistes : typographie rigoureuse, vectoriel et illustration 3D.",
      "Graphic charters and brand systems with a minimalist edge — disciplined typography, vector art and 3D illustration."
    ),
  },
  {
    num: "02 / Growth",
    title: t("Publicité & marketing", "Ads & Marketing"),
    body: t(
      "Créations publicitaires, visuels de landing pages et contenus social media, suivis avec Google Analytics.",
      "Ad creatives, landing visuals and social media content, tracked with Google Analytics."
    ),
  },
  {
    num: "03 / Motion",
    title: t("Vidéo & motion", "Video & Motion"),
    body: t(
      "Montage, récaps d'événements et motion design, avec un rythme pensé pour raconter une histoire.",
      "Editing, event recap montages and motion graphics — cut with deliberate pacing so the story lands."
    ),
  },
  {
    num: "04 / Interface",
    title: "Frontend",
    body: t(
      "React, Next.js, JavaScript, HTML & CSS, Tailwind : des interfaces responsives et accessibles, de la maquette à la mise en ligne.",
      "React, Next.js, JavaScript, HTML & CSS, Tailwind — responsive, accessible layouts that take the design from mockup to production."
    ),
  },
  {
    num: "05 / Server",
    title: "Backend",
    body: t(
      "PHP, Laravel, Node.js, API REST, MySQL : authentification, e-commerce et tableaux de bord d'administration.",
      "PHP, Laravel, Node.js, REST APIs, MySQL — auth, e-commerce flows and admin dashboards behind the interface."
    ),
  },
];

export const JOBS = [
  {
    when: t("Mai – juin 2026", "May – Jun 2026"),
    title: t("Infographiste & Designer Visuel", "Visual Designer & Graphic Artist"),
    company: "Walili Group",
    body: t(
      "Identités de marque pour l'immobilier de luxe : logos, brochures, affichages grand format, catalogues et retouche photo avancée pour des projets architecturaux.",
      "Brand identities and design systems for luxury real-estate: logos, premium brochures, large-format displays, editorial catalogues and advanced photo retouching for architectural projects."
    ),
  },
  {
    when: t("Oct. 2025 – fév. 2026", "Oct 2025 – Feb 2026"),
    title: t("Assistant Marketing Digital — Stage", "Digital Marketing Assistant — Internship"),
    company: "Geeks Institute",
    body: t(
      "Suivi du trafic et des taux de conversion dans Google Analytics, gestion des réseaux sociaux, création de visuels et de supports pour les événements.",
      "Tracked traffic and conversion rates in Google Analytics, managed social media accounts, and designed visuals and event materials."
    ),
  },
  {
    when: t("Juin – août 2024", "Jun – Aug 2024"),
    title: t("Graphic Designer", "Graphic Designer"),
    company: "Graphie Services",
    body: t(
      "Supports print et digitaux : affiches, flyers, cartes de visite, posts et vidéos courtes. Déclinaison de chartes existantes et suivi de l'impression dans les délais.",
      "Print and digital assets — posters, flyers, business cards, social posts and short video — plus brand extensions from existing guidelines and print production follow-up on tight deadlines."
    ),
  },
  {
    when: "2024",
    title: t("Développeur Web & Conseiller Commercial", "Web Developer & Sales Consultant"),
    company: "Technometis",
    body: t(
      "Développement de sites vitrines et de plateformes e-commerce, puis vente : prospection B2B et B2C pour des services numériques. J'y ai appris à traduire un besoin client en projet.",
      "Built showcase sites and working e-commerce platforms, then sold them: B2B and B2C prospecting for digital services, which is where I learned to translate business goals into scope."
    ),
  },
];

export const EDUCATION = [
  {
    title: t(
      "Licence en Informatique Décisionnelle et E-Santé — SUPTECH Santé",
      "Bachelor’s (Licence) in Business Intelligence & E-Health — SUPTECH Santé"
    ),
    when: t("3e année, 2026/2027", "3rd year, 2026/2027"),
  },
  {
    title: t(
      "Diplôme de Technicien Spécialisé — Développement Digital (Full-Stack)",
      "Specialised Technician Diploma — Digital Development (Full-Stack)"
    ),
    when: "2025",
  },
  {
    title: t("Bootcamp Full-Stack Coding — Geeks Institute", "Full-Stack Coding Bootcamp — Geeks Institute"),
    when: t("Avr. – nov. 2024", "Apr – Nov 2024"),
  },
  {
    title: t("Programme d'Innovation Entrepreneuriale — ISTA", "Entrepreneurial Innovation Programme — ISTA"),
    when: "2024",
  },
  {
    title: t("Baccalauréat Sciences Expérimentales", "Baccalaureate, Experimental Sciences"),
    when: t("Option français — Sciences Physiques, 2022", "French option — Physics, 2022"),
  },
];

export const LANGUAGES = [
  { title: t("Arabe", "Arabic"), when: t("Langue maternelle", "Native") },
  { title: t("Français", "French"), when: t("Professionnel", "Professional") },
  { title: t("Anglais", "English"), when: t("Élémentaire, en progression", "Elementary, improving") },
];

// ------------------------------------------------------------
// UI — buttons, headings, form labels and messages.
// ------------------------------------------------------------
export const UI = {
  language: t("Langue", "Language"),
  talk: t("Me contacter", "Let's talk"),
  home: t("Asaad Sbihi, accueil", "Asaad Sbihi, home"),
  openMenu: t("Ouvrir le menu", "Open menu"),
  closeMenu: t("Fermer le menu", "Close menu"),
  mainNav: t("Navigation principale", "Main"),
  availability: t(
    "Casablanca, Maroc — disponible pour un stage et en freelance",
    "Casablanca, Morocco — available for an internship & freelance"
  ),

  heroWork: t("Projets", "Selected work"),
  heroWorkText: t("Data, web et design, de l'idée à la mise en ligne.", "Data, web and design — from idea to launch."),
  heroWorkLink: t("Voir les projets →", "See projects →"),
  heroExp: t("Expérience", "Experience"),
  heroSince: t("Depuis 2024", "Since 2024"),
  heroSinceText: t("entre web, design et marketing", "across web, design and marketing"),

  trustCircle: t(
    "Sites responsives, testés sur ordinateur et mobile.",
    "Responsive builds, tested on desktop and mobile."
  ),
  trustTitle: t("Fait pour être utilisé, pas seulement regardé", "Built to be used, not just looked at"),
  trustBody: t(
    "Des sites responsives et accessibles, testés sur ordinateur et mobile et pensés pour le SEO. Avec Google Analytics, les décisions s'appuient sur des données plutôt que sur des suppositions.",
    "Responsive, accessible sites, tested on desktop and mobile and built with SEO in mind. With Google Analytics, decisions come from data instead of guesswork."
  ),

  portrait: t("Portrait d'Asaad Sbihi", "Portrait of Asaad Sbihi"),
  previous: t("Précédent", "Previous"),
  next: t("Suivant", "Next"),
  profile: t("Profil", "Profile"),

  stackTitle: t(["Mes outils,", "en détail"], ["Take a tour", "of the stack"]),
  stackBody: t(
    "Design, marketing, motion, front-end et back-end. Faites glisser ou utilisez les flèches pour voir avec quoi je travaille.",
    "Design, marketing, motion, front end and back end. Drag or use the arrows to see what I actually work with."
  ),
  startProject: t("Démarrer un projet", "Start a project"),
  prevLayer: t("Catégorie précédente", "Previous stack layer"),
  nextLayer: t("Catégorie suivante", "Next stack layer"),
  stackRail: t("Catégories d'outils, à faire défiler", "Stack layers, scrollable"),

  workTitle: t(["Mes", "projets"], ["Selected", "work"]),
  filterProjects: t("Filtrer les projets", "Filter projects"),
  noProjects: t("Aucun projet dans cette catégorie pour le moment.", "No projects in this category yet."),
  viewDetails: t("Voir les détails", "View details"),
  viewProject: t("Voir le projet", "View project"),

  projectDetails: t("Détails du projet", "Project details"),
  closeProject: t("Fermer les détails du projet", "Close project details"),
  caseStudy: t("Étude de cas", "Case study"),
  visitSite: t("Visiter le site", "Visit live site"),
  video: t("Vidéo", "Video showcase"),
  toolsUsed: t("Outils utilisés", "Tools used"),
  compareTitle: t("Avant / après — Charte graphique", "Before / after — Brand charter"),
  compareGroup: t("Comparer l'identité visuelle", "Compare brand identity"),
  compareBoth: t("Côte à côte", "Side by side"),
  compareBefore: t("Avant", "Before"),
  compareAfter: t("Après", "After"),

  pathTitle: t(["Mon", "parcours"], ["Where I've", "been building"]),
  education: t("Formation", "Education"),
  languages: t("Langues", "Languages"),

  contactTitle: t(["Parlons", "ensemble"], ["Let's", "talk"]),
  phone: t("Téléphone", "Phone"),
  basedIn: t("Basé à", "Based in"),
  sendBrief: t("Envoyer un message", "Send a brief"),
  downloadCV: t("Télécharger le CV", "Download CV"),
  cvMissing: t("Le CV n'est pas disponible pour le moment.", "The CV isn't available right now."),
  cvLoading: t("Téléchargement du CV…", "Downloading the CV…"),
  cvError: t(
    "Fichier inaccessible. Écrivez-moi et je vous l'envoie :",
    "Couldn't reach the file. Email me and I'll send it over:"
  ),

  whatsapp: t("Discuter sur WhatsApp", "Chat on WhatsApp"),
  whatsappMessage: t(
    "Bonjour Asaad, je vous contacte depuis votre portfolio.",
    "Hello Asaad, I'm contacting you from your portfolio."
  ),

  formLabel: t("Contacter Asaad Sbihi", "Contact Asaad Sbihi"),
  formClose: t("Fermer le formulaire", "Close contact form"),
  formEyebrow: t("Contact", "Get in touch"),
  formTopic: t("De quoi s'agit-il ?", "What is this about?"),
  from: t("de", "from"),
  name: t("Nom", "Name"),
  namePh: t("Votre nom", "Your name"),
  emailPh: t("vous@entreprise.com", "you@company.com"),
  message: "Message",
  messagePh: t(
    "De quoi avez-vous besoin, pour qui et pour quand ?",
    "What do you need, who is it for, and by when?"
  ),
  errName: t("Ajoutez votre nom pour que je sache à qui répondre.", "Add your name so I know who I'm replying to."),
  errEmail: t("Ajoutez un email pour que je puisse répondre.", "Add an email so I can reply."),
  errEmailFormat: t("Cette adresse email semble incomplète.", "That email address looks incomplete."),
  errMessage: t("Ajoutez une ou deux phrases de contexte.", "A couple of sentences of context helps."),
  sending: t("Envoi en cours", "Sending"),
  sendMessage: t("Envoyer", "Send message"),
  pending: t(
    "Votre message n'est pas encore parti : le formulaire attend une confirmation de ma part. Écrivez-moi par email en attendant.",
    "Your message hasn't gone through yet: the form is waiting for a confirmation on my side. Please email me in the meantime."
  ),
  failed: t("L'envoi a échoué.", "That didn't send."),
  openMail: t("Ouvrir votre messagerie", "Open your email app instead"),
  sentTitle: t("Message reçu", "Message received"),
  thanks: t("Merci", "Thanks"),
  sentBody: t("je lis chaque message et je réponds dès que possible.", "I read every message and reply as soon as I can."),
  close: t("Fermer", "Close"),
  orEmail: t("Ou par email :", "Or email"),
  footer: "Data + Web + Design · Casablanca",
};

export interface OpeningHour {
  days: string;
  hours: string;
  schemaDays: string[];
  opens: string;
  closes: string;
}

export interface AssortmentItem {
  title: string;
  image: string;
  alt: string;
  width: number;
  height: number;
}

export const siteConfig = {
  name: 'Grünbär Naturkost',
  tagline: 'Bio für Bernau.',
  subtitle: 'Ihr Bioladen für hochwertige, natürliche und regionale Produkte.',
  url: 'https://www.gruenbaer-naturkost.com',
  locale: 'de_DE',
  lang: 'de',

  seo: {
    title: 'Grünbär Naturkost – Bio für Bernau bei Berlin',
    description:
      'Grünbär Naturkost in Bernau bei Berlin: Ihr Bioladen in der Berliner Straße 52 für frisches Obst & Gemüse, Backwaren, Getreidemühle und regionale Bio-Lebensmittel.',
    ogImage: '/images/og-gruenbaer-naturkost.jpg',
  },

  owner: {
    name: 'Saskia Nöring',
    businessName: 'Grünbär Naturkost',
  },

  address: {
    street: 'Berliner Straße 52',
    postalCode: '16321',
    city: 'Bernau bei Berlin',
    cityShort: 'Bernau',
    country: 'Deutschland',
    countryCode: 'DE',
    /** Externer Link zur Routenplanung – keine eingebettete Drittanbieter-Karte */
    mapsUrl:
      'https://www.openstreetmap.org/search?query=Berliner+Stra%C3%9Fe+52%2C+16321+Bernau+bei+Berlin',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Gr%C3%BCnb%C3%A4r+Naturkost+Berliner+Stra%C3%9Fe+52+16321+Bernau+bei+Berlin',
  },

  contact: {
    phoneDisplay: '03338 459648',
    phoneHref: 'tel:+493338459648',
    email: 'gruenbaer-naturkost@web.de',
    emailHref: 'mailto:gruenbaer-naturkost@web.de',
  },

  /** Verifizierte Öffnungszeiten gemäß bestehender Website (gruenbaer-naturkost.com) */
  openingHours: [
    {
      days: 'Montag – Freitag',
      hours: '9:00 – 18:00 Uhr',
      schemaDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '18:00',
    },
    {
      days: 'Samstag',
      hours: '9:00 – 14:00 Uhr',
      schemaDays: ['Saturday'],
      opens: '09:00',
      closes: '14:00',
    },
  ] as OpeningHour[],

  navigation: [
    { label: 'Über uns', href: '/#ueber-uns' },
    { label: 'Sortiment', href: '/#sortiment' },
    { label: 'Kontakt', href: '/#kontakt' },
  ],

  heroHighlights: [
    { label: 'Bio-Qualität', icon: 'leaf' as const },
    { label: 'Regional', icon: 'pin' as const },
    { label: 'Nachhaltig', icon: 'heart' as const },
  ],

  /** Verifiziertes Sortiment gemäß bestehender Website */
  sortiment: {
    heading: 'Unser Sortiment',
    description:
      'Bei uns finden Sie frisches Obst und Gemüse – darunter regionales Gemüse von Gemüsebau Seeger aus Börnicke –, Backwaren, unsere Getreidemühle sowie frische Fleischwaren vom Jahnsfelder Landhof und aus Gut Kerkow.',
    items: [
      {
        title: 'Obst & Gemüse',
        image: '/images/illustration-beeren-hell.webp',
        alt: 'Handgezeichnete Illustration von Beeren und Blättern',
        width: 520,
        height: 416,
      },
      {
        title: 'Backwaren',
        image: '/images/illustration-brot-hell.webp',
        alt: 'Handgezeichnete Illustration eines geschnittenen Brotes auf einem Holzbrett',
        width: 520,
        height: 294,
      },
      {
        title: 'Getreidemühle',
        image: '/images/illustration-getreide-hell.webp',
        alt: 'Handgezeichnete Illustration eines Getreidesacks',
        width: 480,
        height: 560,
      },
    ] as AssortmentItem[],
  },

  /**
   * Authentischer Text auf Basis bestätigter Angaben.
   * Hinweis: Auf der bisherigen Website stand im Bereich „Über uns“ lediglich ein Platzhalter.
   * Persönliche Angaben zur Ladengeschichte können hier jederzeit ergänzt werden.
   */
  about: {
    heading: 'Über uns',
    paragraphs: [
      'Grünbär Naturkost ist Ihr Bioladen in der Berliner Straße in Bernau bei Berlin. Wir stehen für einen bewussten, ökologischen und nachhaltigen Einkauf mit hochwertigen Bio-Lebensmitteln und regionalen Erzeugnissen.',
      'Von frischem Gemüse aus dem nahegelegenen Börnicke über duftende Backwaren und frisch gemahlenes Getreide bis hin zu Fleischwaren ausgewählter Höfe aus der Region legen wir Wert auf natürliche Qualität und persönliche Nähe vor Ort.',
    ],
    note: 'Für regelmäßige Einkäufe bieten wir im Laden die Grünbär Karte mit 10 % Rabatt auf jeden Einkauf an (ausgenommen Töpferwaren und Zeitschriften).',
  },

  /** Rechtliche Angaben gemäß bestehendem Impressum – fehlende optionale Angaben sind markiert */
  legal: {
    /** Falls vorhanden, hier Umsatzsteuer-Identifikationsnummer ergänzen */
    vatId: null as string | null,
    /** Falls zutreffend, hier Bio-Kontrollstellennummer (DE-ÖKO-xxx) ergänzen */
    ecoControlBody: null as string | null,
    responsiblePerson: 'Saskia Nöring',
  },
} as const;

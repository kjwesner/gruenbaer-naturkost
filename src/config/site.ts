import content from '../content/site.json';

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
  name: content.name,
  tagline: content.tagline,
  subtitle: content.subtitle,
  url: 'https://www.gruenbaer-naturkost.com',
  locale: 'de_DE',
  lang: 'de',

  seo: {
    title: content.seo.title,
    description: content.seo.description,
    ogImage: '/images/og-gruenbaer-naturkost.jpg',
  },

  owner: {
    name: content.owner.name,
    businessName: content.owner.businessName,
  },

  address: {
    street: content.address.street,
    postalCode: content.address.postalCode,
    city: content.address.city,
    cityShort: 'Bernau',
    country: 'Deutschland',
    countryCode: 'DE',
    mapsUrl: content.address.mapsUrl,
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Gr%C3%BCnb%C3%A4r+Naturkost+Berliner+Stra%C3%9Fe+52+16321+Bernau+bei+Berlin',
  },

  contact: {
    phoneDisplay: content.contact.phoneDisplay,
    phoneHref: content.contact.phoneHref,
    email: content.contact.email,
    emailHref: `mailto:${content.contact.email}`,
  },

  openingHours: content.openingHours as OpeningHour[],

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

  sortiment: {
    heading: content.sortiment.heading,
    description: content.sortiment.description,
    items: [
      {
        title: content.sortiment.item1Title,
        image: '/images/illustration-beeren-hell.webp',
        alt: 'Handgezeichnete Illustration von Beeren und Blättern',
        width: 520,
        height: 416,
      },
      {
        title: content.sortiment.item2Title,
        image: '/images/illustration-brot-hell.webp',
        alt: 'Handgezeichnete Illustration eines geschnittenen Brotes auf einem Holzbrett',
        width: 520,
        height: 294,
      },
      {
        title: content.sortiment.item3Title,
        image: '/images/illustration-getreide-hell.webp',
        alt: 'Handgezeichnete Illustration eines Getreidesacks',
        width: 480,
        height: 560,
      },
    ] as AssortmentItem[],
  },

  about: {
    heading: content.about.heading,
    paragraphs: [content.about.paragraph1, content.about.paragraph2].filter(Boolean),
    note: content.about.note,
  },

  legal: {
    vatId: content.legal.vatId || null,
    ecoControlBody: content.legal.ecoControlBody || null,
    responsiblePerson: content.owner.name,
  },
} as const;

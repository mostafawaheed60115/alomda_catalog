/** Static business details shown across the catalog. Copy source: New/Brochure/Brochure details.txt. */
export const CONTACT = {
  name: 'العمدة',
  tagline: 'للديكور ومواد البناء',
  // The catalog's call + WhatsApp line, set by the owner for the website (2026-11-29).
  phone: '01213063951',
  phoneIntl: '+201213063951',
  whatsapp: '201213063951', // wa.me expects digits only, with country code
  address: 'أسيوط - شارع كورنيش النيل - بجوار توكيل شيفروليه - وأمام كافيه Coffee66',
  email: 'omdadecor@outlook.com',
  hours: 'يوميًا من 8 صباحًا حتى 11 مساءً',
  facebook: 'العمدة للديكور ومواد البناء – Emad Ayad',
};

/** Branch phone and WhatsApp lines printed on the brochure and business cards. */
export const BRANCH_PHONES = ['01206989343', '01277343747'];

export const BRANCHES = [
  {
    id: 'main',
    name: 'الفرع الرئيسي',
    street: 'شارع النميس',
    address: 'شارع النميس – بجوار البنزينة، حي شرق، أسيوط',
  },
  {
    id: 'retail',
    name: 'فرع الريتيل',
    street: 'شارع كورنيش النيل',
    address: 'شارع كورنيش النيل – بجوار توكيل شيفروليه، أمام كافيه Coffee66، أسيوط',
  },
];

export const telLink = `tel:${CONTACT.phoneIntl}`;
export const telOf = (local) => `tel:+2${local}`;
export const mailLink = `mailto:${CONTACT.email}`;

/** No page URL was supplied, so this opens a Facebook search for the page name. */
export const facebookLink = `https://www.facebook.com/search/top?q=${encodeURIComponent('العمدة للديكور ومواد البناء')}`;

/** WhatsApp link with a prefilled message. Inquiry only, not a checkout. */
export const waLink = (text = 'مرحبا اود الاستفسار عن منتجاتكم') =>
  `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;

/** Inquiry about one product: «مرحبا اود الاستفسار عن المنتج (اسم المنتج)». */
export const productInquiryLink = (productName) => waLink(`مرحبا اود الاستفسار عن المنتج (${productName})`);

const maps = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
export const mapLink = maps(`${CONTACT.address} أسيوط`);
export const branchMapLink = (branch) => maps(`العمدة للديكور ${branch.address}`);

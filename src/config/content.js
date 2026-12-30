/**
 * Section copy, taken verbatim from the new brochure structure (New/Brochure/Brochure details.txt).
 * Swatch images are cut from licensed photos (Pexels License); see docs/STRUCTURE.md.
 */
import marbleStone from '../assets/brand/swatches/01-marble-stone.webp';
import wood from '../assets/brand/swatches/02-wood.webp';
import openBook from '../assets/brand/swatches/03-open-book.webp';
import partition from '../assets/brand/swatches/04-partition.webp';
import puPanels from '../assets/brand/swatches/05-pu-panels.webp';
import steelStrips from '../assets/brand/swatches/06-steel-strips.webp';
import floors from '../assets/brand/swatches/07-floors.webp';
import doors from '../assets/brand/swatches/08-doors.webp';

export const TAGLINE_EN = 'BUILDING • FINISHING • DECORATION';
export const SLOGAN = { lead: 'خبرة تبني الثقة...', accent: 'وتفاصيل تصنع الفرق.' };
export const CLOSING = 'خبرة الماضي... وتطور المستقبل.';

export const ABOUT = {
  title: 'أكثر من 30 عامًا من الخبرة في عالم البناء والتشطيب والديكور.',
  body: [
    'منذ انطلاق رحلتنا في أسيوط في منتصف التسعينيات، ونحن نعمل على توفير حلول متنوعة لمواد البناء والتشطيبات والديكور، مع الحرص على مواكبة أحدث الخامات والتصميمات.',
    'تحت إدارة عماد عياد | Emad Ayyad، تطورت العمدة لتجمع بين الخبرة وتنوع المنتجات ومساعدة العملاء على اختيار الخامات المناسبة لمشروعاتهم.',
  ],
  owner: { ar: 'عماد عياد', en: 'Emad Ayyad', title: 'المالك والمؤسس' },
};

export const DECOR = {
  title: 'حوّل أفكارك إلى تفاصيل مميزة.',
  intro: 'نوفر مجموعة متنوعة من خامات وحلول الديكور، لتناسب مختلف الأذواق والمساحات، ومنها:',
  items: [
    { text: 'ألواح بديل الرخام وبديل الحجر', img: marbleStone },
    { text: 'بديل الخشب والشيبورد', img: wood },
    { text: 'تصميمات Open Book', img: openBook },
    { text: 'البارتشن المتحرك بزاوية 360 درجة', img: partition },
    { text: 'كرانيش وبانوهات الفيوتك', img: puPanels },
    { text: 'شرائح الاستانلس الذهبية والفضية', img: steelStrips },
    { text: 'أرضيات HDF وSPC', img: floors },
    { text: 'الأبواب المصفحة والداخلية وإكسسواراتها', img: doors },
  ],
};

export const BUILDING = {
  title: 'كل ما تحتاجه لتشطيب متكامل في مكان واحد.',
  items: [
    { text: 'مواد العزل بمختلف أنواعها', icon: 'drop' },
    { text: 'لواصق البلاط والسيراميك والبورسلين', icon: 'tiles' },
    { text: 'كيماويات البناء والمعالجة', icon: 'flask' },
    { text: 'الدهانات والبويات الداخلية والخارجية', icon: 'roller' },
    { text: 'كلبسات تسوية البلاط ومستلزمات التركيب', icon: 'clip' },
  ],
  brandsIntro: 'من العلامات التجارية التي نتعامل بمنتجاتها:',
  brands: ['CMB', 'DEUTSCH COLOR', 'SAVETO', 'NOVOCHEM', 'SIKA', 'MAPEI'],
};

// Short material names for the ribbon under the hero (decorative; the full lines are in DECOR and BUILDING).
export const MARQUEE = [
  'بديل الرخام', 'بديل الخشب', 'Open Book', 'بارتشن 360°', 'بانوهات الفيوتك', 'استانلس ذهبي وفضي',
  'أرضيات SPC', 'أبواب مصفحة', 'مواد العزل', 'لواصق البلاط', 'الدهانات',
];

export const WHY = {
  title: 'لأن اختيار الخامات المناسبة يصنع فرقًا حقيقيًا.',
  items: [
    { text: 'خبرة ممتدة لأكثر من 30 عامًا', icon: 'award' },
    { text: 'تنوع في منتجات الديكور ومواد البناء والتشطيب', icon: 'layers' },
    { text: 'بيع بالجملة والقطاعي', icon: 'tag' },
    { text: 'خدمة الأفراد والمهندسين والمقاولين', icon: 'users' },
    { text: 'مساعدة في اختيار وتنسيق الخامات وتصميم الحوائط', icon: 'compass' },
    { text: 'خدمة توصيل داخل مدينة أسيوط وأسيوط الجديدة', icon: 'truck' },
  ],
  close: 'من أول اختيار الخامة... لحد اللمسة الأخيرة.',
};

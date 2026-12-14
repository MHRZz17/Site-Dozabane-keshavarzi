import type { Lang } from '../i18n/ui';

export type Localized = Record<Lang, string>;
export type IconName =
  | 'spade'
  | 'shears'
  | 'droplet'
  | 'basket'
  | 'wheelbarrow'
  | 'wrench'
  | 'leaf';

export interface ToolItem {
  name: Localized;
  spec: Localized;
}

export interface Category {
  slug: string;
  icon: IconName;
  image: string;
  accent: 'forest' | 'olive' | 'clay';
  name: Localized;
  short: Localized;
  imageAlt: Localized;
  intro: Record<Lang, string[]>;
  items: ToolItem[];
  uses: Record<Lang, string[]>;
}

export const categories: Category[] = [
  {
    slug: 'soil-preparation',
    icon: 'spade',
    image: 'cat-soil',
    accent: 'clay',
    name: { fa: 'آماده‌سازی خاک', en: 'Soil preparation' },
    short: {
      fa: 'بیل، شن‌کش، کلنگ و کولتیواتور برای شخم، تسطیح و آماده‌کردن بستر کشت.',
      en: 'Spades, hoes, picks and cultivators for digging, levelling and preparing a seed bed.',
    },
    imageAlt: {
      fa: 'بیل باغبانی فرو رفته در خاک تازه در حال آماده‌سازی بستر کشت',
      en: 'A garden spade driven into fresh soil while preparing a seed bed',
    },
    intro: {
      fa: [
        'هیچ‌چیز به اندازه بستر کشت، سرنوشت یک فصل را تعیین نمی‌کند. ابزارهای آماده‌سازی خاک زرسا برای شکستن لایه سخت، برگرداندن خاک و تسطیح سطح طراحی شده‌اند تا کار سنگین، کمتر به کمر و دست آسیب بزند.',
        'تیغه‌ها از فولاد کربنی ۱۰۶۵ با آب‌دهی کنترل‌شده ساخته می‌شوند و لبه آن‌ها پس از چند بار کار در خاک شنی نیز قابل تیزکردن است. دسته چوب گردو با روکش ضدآب، اصطکاک دست را کم می‌کند.',
      ],
      en: [
        'Nothing shapes a season like the seed bed. Zarsa soil tools are designed to break a hard pan, turn the soil and level a surface, so heavy work puts less strain on your back and hands.',
        'Blades are made from 1065 carbon steel with controlled hardening, and the edge can be resharpened after repeated work in sandy soil. The water-sealed walnut handle reduces friction in the hand.',
      ],
    },
    items: [
      {
        name: { fa: 'بیل باغبانی ZB-120', en: 'Garden spade ZB-120' },
        spec: {
          fa: 'فولاد کربنی ۱۰۶۵ · دسته گردو ۱۲۰ سانتی‌متر · وزن ۱٫۹ کیلوگرم',
          en: '1065 carbon steel · 120 cm walnut handle · 1.9 kg',
        },
      },
      {
        name: { fa: 'شن‌کش چهارشاخه ZF-204', en: 'Four-tine hoe ZF-204' },
        spec: {
          fa: 'فولاد آلیاژی · چهار دندانه ۲۸ سانتی‌متری · دسته فایبرگلاس',
          en: 'Alloy steel · four 28 cm tines · fibreglass handle',
        },
      },
      {
        name: { fa: 'کلنگ دوتیغه ZP-310', en: 'Double-edge pick ZP-310' },
        spec: {
          fa: 'فولاد آب‌دهی‌شده · تیغه ۳۰ سانتی‌متر · دسته ۹۰ سانتی‌متر',
          en: 'Hardened steel · 30 cm head · 90 cm handle',
        },
      },
      {
        name: { fa: 'کولتیواتور دستی ZC-500', en: 'Hand cultivator ZC-500' },
        spec: {
          fa: 'پنج دندانه فولادی · تنظیم عمق سه‌حالته · وزن ۲٫۴ کیلوگرم',
          en: 'Five steel tines · three-depth setting · 2.4 kg',
        },
      },
    ],
    uses: {
      fa: ['باغ و باغچه خانگی', 'زمین زراعی کوچک', 'گلخانه و خزانه'],
      en: ['Orchards and home gardens', 'Small crop plots', 'Greenhouses and nurseries'],
    },
  },
  {
    slug: 'pruning-cutting',
    icon: 'shears',
    image: 'cat-pruning',
    accent: 'olive',
    name: { fa: 'هرس و برش', en: 'Pruning and cutting' },
    short: {
      fa: 'قیچی هرس، قیچی سندان، اره باغبانی و چاقوی پیوند برای هرس دقیق و سالم.',
      en: 'Bypass and anvil shears, folding saws and grafting knives for clean, healthy pruning.',
    },
    imageAlt: {
      fa: 'کارگری با قیچی هرس بلند در حال هرس دیوار سبز',
      en: 'A worker trimming a green hedge with long-handled pruning shears',
    },
    intro: {
      fa: [
        'هرس درست، درخت را زنده نگه می‌دارد. قیچی‌های زرسا با تیغه فولاد ضدزنگ و فنر برگشتی دقیق ساخته می‌شوند تا برش تمیز باشد و پوست شاخه له نشود.',
        'مدل‌های bypass برای شاخه‌های تازه و مدل‌های سندان برای چوب خشک مناسب‌اند. همه مدل‌ها تیغه و فنر یدکی دارند و با گارانتی ۷ ساله عرضه می‌شوند.',
      ],
      en: [
        'Good pruning keeps a tree alive. Zarsa shears pair a stainless steel blade with a precise return spring, so every cut is clean and the bark is not crushed.',
        'Bypass models suit green wood; anvil models suit dry wood. Every model has spare blades and springs, and comes with a 7-year warranty.',
      ],
    },
    items: [
      {
        name: { fa: 'قیچی هرس bypass ZS-8', en: 'Bypass pruning shears ZS-8' },
        spec: {
          fa: 'تیغه فولاد ضدزنگ · برش تا ۲۲ میلی‌متر · قفل اهرمی',
          en: 'Stainless steel blade · cuts up to 22 mm · lever lock',
        },
      },
      {
        name: { fa: 'قیچی سندان ZA-7', en: 'Anvil pruning shears ZA-7' },
        spec: {
          fa: 'تیغه تیتانیوم‌پوش · برش تا ۱۸ میلی‌متر · دسته ارگونومیک',
          en: 'Titanium-coated blade · cuts up to 18 mm · ergonomic grip',
        },
      },
      {
        name: { fa: 'اره باغبانی تاشو ZW-240', en: 'Folding pruning saw ZW-240' },
        spec: {
          fa: 'تیغه ۲۴ سانتی‌متری · دندانه ژاپنی · قفل ایمنی',
          en: '24 cm blade · Japanese tooth pattern · safety lock',
        },
      },
      {
        name: { fa: 'چاقوی پیوند ZG-3', en: 'Grafting knife ZG-3' },
        spec: {
          fa: 'تیغه SK5 · دسته چوبی · غلاف چرمی',
          en: 'SK5 blade · wooden handle · leather sheath',
        },
      },
    ],
    uses: {
      fa: ['درختان میوه', 'انگور و تاک', 'گل و گیاه زینتی'],
      en: ['Fruit trees', 'Vines and grapes', 'Ornamental plants'],
    },
  },
  {
    slug: 'irrigation-spraying',
    icon: 'droplet',
    image: 'cat-irrigation',
    accent: 'forest',
    name: { fa: 'آبیاری و سم‌پاشی', en: 'Irrigation and spraying' },
    short: {
      fa: 'سم‌پاش کوله‌ای، آبپاش دوار، شلنگ و اتصالات برای آبیاری یکنواخت و سم‌پاشی ایمن.',
      en: 'Backpack sprayers, rotary sprinklers, hoses and fittings for even watering and safe spraying.',
    },
    imageAlt: {
      fa: 'خطوط آبیاری قطره‌ای در کنار ردیف‌های سبزیجات جوان',
      en: 'Drip irrigation lines beside rows of young vegetables',
    },
    intro: {
      fa: [
        'در ایران، هر قطره آب حساب دارد. تجهیزات آبیاری زرسا برای فشار کاری متعارف چاه و شبکه شهری طراحی شده و اتصالات آن‌ها با واشرهای قابل تعویض، نشتی را کم می‌کند.',
        'سم‌پاش‌های کوله‌ای با بدنه پلی‌اتیلن مقاوم به UV و نازل‌های قابل تنظیم عرضه می‌شوند؛ پیستون و اورینگ‌ها یدکی‌اند تا دستگاه پس از یک فصل کنار گذاشته نشود.',
      ],
      en: [
        'In Iran, every drop counts. Zarsa irrigation equipment is built for the working pressure of wells and municipal networks, and replaceable washers keep fittings from leaking.',
        'Backpack sprayers use UV-resistant polyethylene and adjustable nozzles; pistons and O-rings are replaceable, so a unit is not discarded after one season.',
      ],
    },
    items: [
      {
        name: { fa: 'سم‌پاش کوله‌ای ۱۶ لیتری ZK-16', en: '16 L backpack sprayer ZK-16' },
        spec: {
          fa: 'بدنه پلی‌اتیلن UV · پمپ پیستونی · نازل چهارحالته',
          en: 'UV-resistant polyethylene · piston pump · four-mode nozzle',
        },
      },
      {
        name: { fa: 'آبپاش دوار ZR-20', en: 'Rotary sprinkler ZR-20' },
        spec: {
          fa: 'شعاع ۱۲ متر · اتصال ۱ اینچ · بدنه برنجی',
          en: '12 m radius · 1-inch connection · brass body',
        },
      },
      {
        name: { fa: 'شلنگ آبیاری ۲۵ متری ZH-25', en: '25 m irrigation hose ZH-25' },
        spec: {
          fa: 'سه لایه PVC · تحمل فشار ۶ بار · اتصال سریع',
          en: 'Three-layer PVC · 6 bar rating · quick coupling',
        },
      },
      {
        name: { fa: 'ست نازل و اتصالات ZN-4', en: 'Nozzle and fitting set ZN-4' },
        spec: {
          fa: 'ست ۶ تکه · واشر یدکی · اتصال استاندارد',
          en: 'Six-piece set · spare washers · standard coupling',
        },
      },
    ],
    uses: {
      fa: ['باغ و باغچه', 'گلخانه', 'فضای سبز و چمن'],
      en: ['Orchards and gardens', 'Greenhouses', 'Landscaping and lawns'],
    },
  },
  {
    slug: 'harvesting',
    icon: 'basket',
    image: 'cat-harvest',
    accent: 'olive',
    name: { fa: 'برداشت', en: 'Harvesting' },
    short: {
      fa: 'داس، چنگک، سبد و کیسه برداشت برای جمع‌آوری سریع و سالم محصول.',
      en: 'Sickles, rakes, baskets and picking bags for fast, undamaged harvesting.',
    },
    imageAlt: {
      fa: 'کشاورزان در حال برداشت دستی محصول در زمینی سرسبز',
      en: 'Farmers harvesting a crop by hand in a green field',
    },
    intro: {
      fa: [
        'برداشت، حساس‌ترین مرحله فصل است؛ محصولی که سالم جمع شود، بازار بهتری دارد. ابزارهای برداشت زرسا سبک، متعادل و بدون لبه‌های آسیب‌زننده به محصول ساخته می‌شوند.',
        'داس‌ها با تیغه دندانه‌دار و دسته چوبی برای علوفه و غلات کوتاه مناسب‌اند. سبدها و کیسه‌ها با توری تقویت‌شده، تهویه و حمل راحت را فراهم می‌کنند.',
      ],
      en: [
        'Harvest is the most sensitive stage of the season; produce picked undamaged earns a better price. Zarsa harvesting tools are light, balanced and free of edges that bruise the crop.',
        'Serrated sickles with wooden handles suit forage and short grain. Reinforced mesh baskets and bags provide airflow and easy carrying.',
      ],
    },
    items: [
      {
        name: { fa: 'داس دسته‌کوتاه ZD-30', en: 'Short-handle sickle ZD-30' },
        spec: {
          fa: 'تیغه دندانه‌دار ۳۰ سانتی‌متر · دسته چوبی · وزن ۴۵۰ گرم',
          en: '30 cm serrated blade · wooden handle · 450 g',
        },
      },
      {
        name: { fa: 'چنگک علوفه ZR-12', en: 'Forage rake ZR-12' },
        spec: {
          fa: '۱۲ دندانه فنری · دسته ۱۴۰ سانتی‌متر · فولاد رنگ‌شده',
          en: '12 spring tines · 140 cm handle · coated steel',
        },
      },
      {
        name: { fa: 'سبد برداشت ۲۵ کیلویی ZB-25', en: '25 kg harvest basket ZB-25' },
        spec: {
          fa: 'توری تقویت‌شده · دسته فلزی · تهویه کامل',
          en: 'Reinforced mesh · metal handle · full airflow',
        },
      },
      {
        name: { fa: 'کیسه برداشت میوه ZK-15', en: '15 kg fruit picking bag ZK-15' },
        spec: {
          fa: 'پارچه کنفی · بند شانه‌ای · ظرفیت ۱۵ کیلوگرم',
          en: 'Hemp canvas · shoulder strap · 15 kg capacity',
        },
      },
    ],
    uses: {
      fa: ['گندم و جو', 'میوه و مرکبات', 'سبزیجات'],
      en: ['Wheat and barley', 'Fruit and citrus', 'Vegetables'],
    },
  },
  {
    slug: 'transport',
    icon: 'wheelbarrow',
    image: 'cat-transport',
    accent: 'clay',
    name: { fa: 'حمل و جابه‌جایی', en: 'Transport' },
    short: {
      fa: 'فرقون باغی، فرقون تاشو، چرخ دستی و کیسه‌بر برای جابه‌جایی راحت بار در زمین ناهموار.',
      en: 'Garden wheelbarrows, folding barrows, trolleys and carry bags for uneven ground.',
    },
    imageAlt: {
      fa: 'فرقون فلزی و بیل کنار دیوار چوبی در باغ',
      en: 'A metal wheelbarrow and spade beside a wooden fence in a garden',
    },
    intro: {
      fa: [
        'در مزرعه، مسیرها همیشه صاف نیستند. فرقون‌های زرسا با چرخ پهن بادی و شاسی تقویت‌شده، بار سنگین را روی خاک نرم و شیب ملایم پایدار نگه می‌دارند.',
        'مدل تاشو برای انبارهای کوچک و خودروی حمل مناسب است و چرخ دستی دوطبقه، فضای کار کارگاه و گلخانه را بهینه می‌کند.',
      ],
      en: [
        'Farm paths are rarely flat. Zarsa wheelbarrows use a wide pneumatic wheel and a reinforced frame to keep a heavy load stable on soft soil and gentle slopes.',
        'The folding model suits small stores and vehicle transport, while the two-tier trolley makes better use of workshop and greenhouse space.',
      ],
    },
    items: [
      {
        name: { fa: 'فرقون باغی ZW-100', en: 'Garden wheelbarrow ZW-100' },
        spec: {
          fa: 'ظرفیت ۱۰۰ کیلوگرم · چرخ بادی ۴۰۰ میلی‌متری · شاسی فولادی',
          en: '100 kg capacity · 400 mm pneumatic wheel · steel frame',
        },
      },
      {
        name: { fa: 'فرقون تاشو ZW-70', en: 'Folding wheelbarrow ZW-70' },
        spec: {
          fa: 'ظرفیت ۷۰ کیلوگرم · تاشو در سه حرکت · چرخ لاستیکی',
          en: '70 kg capacity · folds in three moves · rubber wheel',
        },
      },
      {
        name: { fa: 'چرخ دستی دوطبقه ZC-150', en: 'Two-tier trolley ZC-150' },
        spec: {
          fa: 'ظرفیت ۱۵۰ کیلوگرم · دو طبقه · ترمز پایی',
          en: '150 kg capacity · two tiers · foot brake',
        },
      },
      {
        name: { fa: 'کیسه‌بر سبک ZS-40', en: 'Light carry bag ZS-40' },
        spec: {
          fa: 'ظرفیت ۴۰ کیلوگرم · بند قابل تنظیم · پارچه ضدآب',
          en: '40 kg capacity · adjustable strap · water-resistant fabric',
        },
      },
    ],
    uses: {
      fa: ['برداشت و جمع‌آوری', 'گلخانه و انبار', 'کارگاه و ساخت‌وساز'],
      en: ['Harvest and collection', 'Greenhouses and stores', 'Workshops and building'],
    },
  },
  {
    slug: 'workshop-care',
    icon: 'wrench',
    image: 'cat-workshop',
    accent: 'forest',
    name: { fa: 'کارگاه و نگهداری', en: 'Workshop and care' },
    short: {
      fa: 'ست تیزکردن، جعبه ابزار، دستکش و روغن نگهداری برای عمر بیشتر ابزار.',
      en: 'Sharpening sets, tool boxes, gloves and care oil to extend tool life.',
    },
    imageAlt: {
      fa: 'کارگر در کارگاه چوب و فلز در حال کار با ابزار دستی',
      en: 'A craftsperson working with hand tools in a wood and metal workshop',
    },
    intro: {
      fa: [
        'ابزار خوب با نگهداری خوب سال‌ها کار می‌کند. ست‌های نگهداری زرسا شامل سوهان تیغه، سنگ تیزکن و روغن محافظ است تا لبه ابزار همیشه آماده کار بماند.',
        'جعبه‌های ابزار فلزی با لولا تقویت‌شده و دستکش‌های کار با کف لاستیکی، کارگاه و انبار شما را منظم و ایمن نگه می‌دارند.',
      ],
      en: [
        'A good tool works for years with good care. Zarsa care sets include a blade file, a whetstone and protective oil, so an edge is always ready for work.',
        'Steel tool boxes with reinforced hinges and rubber-palm work gloves keep your workshop and store tidy and safe.',
      ],
    },
    items: [
      {
        name: { fa: 'ست تیزکردن و نگهداری ZM-5', en: 'Sharpening and care set ZM-5' },
        spec: {
          fa: 'سوهان الماسی · سنگ دوطرفه · روغن ۱۰۰ میلی‌لیتری',
          en: 'Diamond file · dual-grit stone · 100 ml care oil',
        },
      },
      {
        name: { fa: 'جعبه ابزار فلزی ZT-18', en: 'Steel tool box ZT-18' },
        spec: {
          fa: 'ورق ۰٫۸ میلی‌متری · دو لایه · قفل مرکزی',
          en: '0.8 mm steel sheet · two trays · central lock',
        },
      },
      {
        name: { fa: 'دستکش کار ZG-10', en: 'Work gloves ZG-10' },
        spec: {
          fa: 'کف لاستیکی · پارچه نخی · پنج سایز',
          en: 'Rubber palm · cotton fabric · five sizes',
        },
      },
      {
        name: { fa: 'عینک ایمنی ZE-2', en: 'Safety goggles ZE-2' },
        spec: {
          fa: 'عدسی پلی‌کربنات · ضدخش · استاندارد EN 166',
          en: 'Polycarbonate lens · anti-scratch · EN 166 rated',
        },
      },
    ],
    uses: {
      fa: ['نگهداری ابزار', 'کارگاه و تعمیر', 'کار روزانه مزرعه'],
      en: ['Tool maintenance', 'Workshop and repair', 'Daily farm work'],
    },
  },
];

export interface FeaturedPick {
  slug: string;
  index: number;
}

export const featured: FeaturedPick[] = [
  { slug: 'pruning-cutting', index: 0 },
  { slug: 'soil-preparation', index: 0 },
  { slug: 'irrigation-spraying', index: 0 },
  { slug: 'transport', index: 0 },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}

export function relatedCategories(slug: string, count = 3): Category[] {
  const index = categories.findIndex((category) => category.slug === slug);
  return Array.from({ length: count }, (_, offset) => {
    return categories[(index + offset + 1) % categories.length];
  });
}

export function categoryPath(lang: Lang, slug: string): string {
  return `/${lang}/products/${slug}/`;
}

export const categoryMeta: Record<string, { title: Localized; description: Localized }> = {
  'soil-preparation': {
    title: {
      fa: 'ابزار آماده‌سازی خاک زرسا | بیل، شن‌کش و کلنگ',
      en: 'Soil Preparation Tools | Zarsa Spade, Hoe & Pick',
    },
    description: {
      fa: 'بیل، شن‌کش، کلنگ و کولتیواتور زرسا برای شخم، تسطیح و آماده‌سازی بستر کشت؛ فولاد کربنی ۱۰۶۵، دسته گردو و گارانتی ۷ ساله تیغه.',
      en: 'Zarsa spades, hoes, picks and cultivators for digging, levelling and seed beds. 1065 carbon steel, walnut handles and a 7-year blade warranty.',
    },
  },
  'pruning-cutting': {
    title: {
      fa: 'قیچی هرس و ابزار برش زرسا | تیغه ضدزنگ',
      en: 'Pruning Shears & Cutting Tools | Zarsa Bypass Shears',
    },
    description: {
      fa: 'قیچی هرس bypass و سندان، اره باغبانی تاشو و چاقوی پیوند زرسا؛ تیغه فولاد ضدزنگ، برش تمیز شاخه و گارانتی ۷ ساله برای باغداران.',
      en: 'Zarsa bypass and anvil pruning shears, folding saws and grafting knives with stainless blades for clean cuts and healthier fruit trees.',
    },
  },
  'irrigation-spraying': {
    title: {
      fa: 'سمپاش و تجهیزات آبیاری زرسا | سمپاش کوله‌ای',
      en: 'Sprayers & Irrigation Equipment | Zarsa 16L Sprayer',
    },
    description: {
      fa: 'سمپاش کوله‌ای ۱۶ لیتری، آبپاش دوار، شلنگ و اتصالات آبیاری زرسا با بدنه مقاوم و قطعات یدکی؛ آبیاری یکنواخت و سمپاشی ایمن.',
      en: 'Zarsa 16 L backpack sprayers, rotary sprinklers, hoses and fittings built for well and mains pressure, with replaceable parts for years of use.',
    },
  },
  harvesting: {
    title: {
      fa: 'ابزار برداشت زرسا | داس، چنگک و سبد برداشت',
      en: 'Harvesting Tools | Zarsa Sickles, Rakes & Baskets',
    },
    description: {
      fa: 'داس دندانه‌دار، چنگک علوفه، سبد ۲۵ کیلویی و کیسه برداشت میوه زرسا؛ ابزار سبک و متعادل برای برداشت سالم گندم، میوه و سبزیجات.',
      en: 'Zarsa serrated sickles, forage rakes, 25 kg baskets and fruit picking bags: light, balanced tools for clean harvests of grain, fruit and vegetables.',
    },
  },
  transport: {
    title: {
      fa: 'فرقون و چرخ دستی زرسا | حمل بار در مزرعه',
      en: 'Wheelbarrows & Trolleys | Zarsa Garden Transport',
    },
    description: {
      fa: 'فرقون باغی ۱۰۰ کیلویی، فرقون تاشو، چرخ دستی دوطبقه و کیسه‌بر زرسا با چرخ بادی و شاسی فولادی برای زمین ناهموار و بار سنگین.',
      en: 'Zarsa garden wheelbarrows, folding barrows, two-tier trolleys and carry bags with pneumatic wheels and steel frames for heavy loads on rough ground.',
    },
  },
  'workshop-care': {
    title: {
      fa: 'ست تیزکردن و نگهداری ابزار زرسا | کارگاه',
      en: 'Tool Care & Workshop | Zarsa Sharpening & Tool Boxes',
    },
    description: {
      fa: 'ست تیزکردن تیغه، جعبه ابزار فلزی، دستکش کار و عینک ایمنی زرسا برای نگهداری ابزار و کارگاه؛ قطعات یدکی و گارانتی واقعی.',
      en: 'Zarsa sharpening sets, steel tool boxes, work gloves and safety goggles to keep tools sharp, organised and safe in the workshop and field.',
    },
  },
};


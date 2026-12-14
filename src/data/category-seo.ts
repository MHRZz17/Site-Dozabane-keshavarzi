import type { Lang } from '../i18n/ui';

type Localized = Record<Lang, string>;

/**
 * Per-category SEO copy. Kept out of products.ts so titles and descriptions
 * can be tuned to the 50-60 / 140-160 character budgets without touching
 * product data.
 */
export const categoryMeta: Record<string, { title: Localized; description: Localized }> = {
  'soil-preparation': {
    title: {
      fa: 'ابزار آماده‌سازی خاک زرسا | بیل، شن‌کش، کلنگ و کولتیواتور',
      en: 'Soil Preparation Tools | Zarsa Spades, Hoes & Picks',
    },
    description: {
      fa: 'بیل، شن‌کش، کلنگ و کولتیواتور زرسا برای شخم، تسطیح و آماده‌سازی بستر کشت؛ فولاد کربنی ۱۰۶۵، دسته گردو، گارانتی ۷ ساله تیغه و ارسال به سراسر ایران.',
      en: 'Zarsa spades, hoes, picks and cultivators for digging, levelling and seed beds. 1065 carbon steel, walnut handles and a 7-year blade warranty.',
    },
  },
  'pruning-cutting': {
    title: {
      fa: 'قیچی هرس و ابزار برش زرسا | تیغه ضدزنگ و گارانتی ۷ ساله',
      en: 'Pruning Shears & Cutting Tools | Zarsa Bypass Shears',
    },
    description: {
      fa: 'قیچی هرس bypass و سندان، اره باغبانی تاشو و چاقوی پیوند زرسا؛ تیغه فولاد ضدزنگ، برش تمیز شاخه، گارانتی ۷ ساله باغداران و ارسال به سراسر ایران.',
      en: 'Zarsa bypass and anvil pruning shears, folding saws and grafting knives with stainless blades for clean cuts and healthier fruit trees in the orchard.',
    },
  },
  'irrigation-spraying': {
    title: {
      fa: 'سمپاش و تجهیزات آبیاری زرسا | سمپاش کوله‌ای ۱۶ لیتری',
      en: 'Sprayers & Irrigation | Zarsa 16 L Backpack Sprayer',
    },
    description: {
      fa: 'سمپاش کوله‌ای ۱۶ لیتری، آبپاش دوار، شلنگ و اتصالات آبیاری زرسا با بدنه مقاوم و قطعات یدکی؛ آبیاری یکنواخت، سمپاشی ایمن، قطعات یدکی و پشتیبانی فنی زرسا.',
      en: 'Zarsa 16 L backpack sprayers, rotary sprinklers, hoses and fittings built for well and mains pressure, with replaceable parts for years of use.',
    },
  },
  harvesting: {
    title: {
      fa: 'ابزار برداشت زرسا | داس، چنگک، سبد و کیسه برداشت میوه',
      en: 'Harvesting Tools | Zarsa Sickles, Rakes & Picking Baskets',
    },
    description: {
      fa: 'داس دندانه‌دار، چنگک علوفه، سبد ۲۵ کیلویی و کیسه برداشت میوه زرسا؛ ابزار سبک و متعادل برای برداشت سالم گندم، میوه و سبزیجات، با پشتیبانی فنی.',
      en: 'Zarsa serrated sickles, forage rakes, 25 kg baskets and fruit picking bags: light, balanced tools for clean harvests of grain, fruit and vegetables.',
    },
  },
  transport: {
    title: {
      fa: 'فرقون و چرخ دستی زرسا | حمل بار سنگین در مزرعه و باغ',
      en: 'Wheelbarrows & Trolleys | Zarsa Garden Transport Gear',
    },
    description: {
      fa: 'فرقون باغی ۱۰۰ کیلویی، فرقون تاشو، چرخ دستی دوطبقه و کیسه‌بر زرسا با چرخ بادی و شاسی فولادی برای زمین ناهموار و بار سنگین، مناسب کار روزانه.',
      en: 'Zarsa garden wheelbarrows, folding barrows, two-tier trolleys and carry bags with pneumatic wheels and steel frames for heavy loads on rough ground.',
    },
  },
  'workshop-care': {
    title: {
      fa: 'ست تیزکردن و نگهداری ابزار زرسا | جعبه ابزار و ایمنی کارگاه',
      en: 'Tool Care & Workshop | Zarsa Sharpening Sets & Tool Boxes',
    },
    description: {
      fa: 'ست تیزکردن تیغه، جعبه ابزار فلزی، دستکش کار و عینک ایمنی زرسا برای نگهداری ابزار و کارگاه؛ قطعات یدکی، گارانتی واقعی و خرید مستقیم از کارخانه.',
      en: 'Zarsa sharpening sets, steel tool boxes, work gloves and safety goggles to keep tools sharp, organised and safe in the workshop and in the field every day.',
    },
  },
};

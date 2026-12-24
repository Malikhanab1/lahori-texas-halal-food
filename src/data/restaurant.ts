export const RESTAURANT = {
  name: 'Lahori Texas',
  fullName: 'Lahori Texas Halal Food',
  tagline: 'Restaurant & Catering Services',
  subtitle: 'Authentic Lahori Pakistani Dining in Columbus, Ohio',
  address: '2432 Sullivant Ave, Columbus, OH 43204',
  addressFull: '2432 Sullivant Ave, Columbus, OH 43204, United States',
  mapsUrl: 'https://maps.app.goo.gl/U4oAUpenDZqbUJiXA',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=2432+Sullivant+Ave,+Columbus,+OH+43204&output=embed',
  phoneDisplay: '+1 (614) 670-7868',
  phoneTel: '+16146707868',
  cateringPhones: [
    { display: '(614) 670-7868', tel: '+16146707868', label: 'Primary & Booking' },
    { display: '(614) 701-7191', tel: '+16147017191', label: 'Catering Line' },
    { display: '(614) 462-0400', tel: '+16144620400', label: 'Events Desk' },
  ],
  email: 'lahorihalal@gmail.com',
  whatsappNumber: '16146707868',
  whatsappBookingUrl: 'https://wa.me/16146707868?text=Assalam-o-Alaikum!%20I%20would%20like%20to%20inquire%20about%20a%20booking%20at%20Lahori%20Texas%20Halal%20Food.',
  whatsappCommunityUrl: 'https://chat.whatsapp.com/FqilnHFPwWgK7QbOAu3zgW?mode=r_t',
  facebookUrl: 'https://www.facebook.com/lahoritexashalalfood',
} as const;

export interface DaySchedule {
  day: string;
  short: string;
  dayIndex: number; // 0 = Sun, 1 = Mon, ... 6 = Sat
  openHour: number | null; // 24h local Columbus time
  closeHour: number | null;
  label: string;
}

export const HOURS: DaySchedule[] = [
  { day: 'Monday', short: 'Mon', dayIndex: 1, openHour: null, closeHour: null, label: 'Closed' },
  { day: 'Tuesday', short: 'Tue', dayIndex: 2, openHour: 11, closeHour: 22, label: '11:00 AM – 10:00 PM' },
  { day: 'Wednesday', short: 'Wed', dayIndex: 3, openHour: 11, closeHour: 22, label: '11:00 AM – 10:00 PM' },
  { day: 'Thursday', short: 'Thu', dayIndex: 4, openHour: 11, closeHour: 22, label: '11:00 AM – 10:00 PM' },
  { day: 'Friday', short: 'Fri', dayIndex: 5, openHour: 11, closeHour: 22, label: '11:00 AM – 10:00 PM' },
  { day: 'Saturday', short: 'Sat', dayIndex: 6, openHour: 11, closeHour: 23, label: '11:00 AM – 11:00 PM' },
  { day: 'Sunday', short: 'Sun', dayIndex: 0, openHour: 11, closeHour: 23, label: '11:00 AM – 11:00 PM' },
];

export function getColumbusOpenStatus(): {
  isOpen: boolean;
  statusText: string;
  detailText: string;
  todayIndex: number;
} {
  try {
    const now = new Date();
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/New_York',
      weekday: 'long',
      hour: 'numeric',
      minute: 'numeric',
      hour12: false,
    }).formatToParts(now);

    const weekday = parts.find((p) => p.type === 'weekday')?.value ?? 'Tuesday';
    const hourRaw = Number(parts.find((p) => p.type === 'hour')?.value ?? '12');
    const hour = hourRaw === 24 ? 0 : hourRaw;
    const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
    const timeDecimal = hour + minute / 60;

    const todaySchedule = HOURS.find((h) => h.day === weekday) ?? HOURS[1];

    if (todaySchedule.openHour === null || todaySchedule.closeHour === null) {
      return {
        isOpen: false,
        statusText: 'Closed Today',
        detailText: 'Reopens Tuesday at 11:00 AM',
        todayIndex: todaySchedule.dayIndex,
      };
    }

    const isOpen = timeDecimal >= todaySchedule.openHour && timeDecimal < todaySchedule.closeHour;
    if (isOpen) {
      const closeFormatted = todaySchedule.closeHour === 23 ? '11:00 PM' : '10:00 PM';
      return {
        isOpen: true,
        statusText: 'Open Now',
        detailText: `Serving until ${closeFormatted}`,
        todayIndex: todaySchedule.dayIndex,
      };
    }

    if (timeDecimal < todaySchedule.openHour) {
      return {
        isOpen: false,
        statusText: 'Opens Today',
        detailText: '11:00 AM (Columbus Time)',
        todayIndex: todaySchedule.dayIndex,
      };
    }

    const nextIdx = (todaySchedule.dayIndex + 1) % 7;
    const nextSched = HOURS.find((h) => h.dayIndex === nextIdx);
    const nextText =
      nextSched && nextSched.openHour !== null
        ? `Reopens ${nextSched.day} at 11:00 AM`
        : 'Reopens Tuesday at 11:00 AM';

    return {
      isOpen: false,
      statusText: 'Closed Now',
      detailText: nextText,
      todayIndex: todaySchedule.dayIndex,
    };
  } catch {
    return {
      isOpen: true,
      statusText: 'Tue–Sun',
      detailText: 'From 11:00 AM Daily',
      todayIndex: 2,
    };
  }
}

export interface DailySpecial {
  day: string;
  short: string;
  dish: string;
  description: string;
  closedNote?: string;
}

export const WEEKLY_LUNCH_SPECIALS: DailySpecial[] = [
  {
    day: 'Monday',
    short: 'Mon',
    dish: 'Chicken Qorma',
    description:
      'Marinated chicken simmered in a velvety curry of caramelized onions, toasted nuts, and cultured yogurt. Mildly spiced so the whole office can enjoy.',
    closedNote: 'Available for pre-arranged corporate & bulk lunch orders (dine-in closed Mondays).',
  },
  {
    day: 'Tuesday',
    short: 'Tue',
    dish: 'Chicken Biryani',
    description:
      'Fragrant long-grain basmati rice layered with marinated chicken thighs, hung curd, golden fried onions, tomatoes, saffron milk, and whole warm spices.',
  },
  {
    day: 'Wednesday',
    short: 'Wed',
    dish: 'Beef Qorma',
    description:
      'Slow-braised beef steeped in yogurt, toasted coriander, cumin, turmeric, garam masala, ginger-garlic, golden onions, and creamy ground almonds & cashews.',
  },
  {
    day: 'Thursday',
    short: 'Thu',
    dish: 'Palak Chicken',
    description:
      'Classic Pakistani comfort dish — tender chicken simmered with vine tomatoes, aromatic ginger, warm herbs, and generously blended fresh spinach.',
  },
  {
    day: 'Friday',
    short: 'Fri',
    dish: 'Lahori Chanay',
    description:
      'Rich, nutty Lahori chickpea curry slow-cooked with black pepper, whole spices, and velvety gravy — beloved for Friday brunch and lunch.',
  },
  {
    day: 'Saturday',
    short: 'Sat',
    dish: 'Lahori Nihari',
    description:
      'Traditional Nalli Nihari slow-simmered with beef marrow bones for a deeply savory, silky, buttery broth finished with fresh ginger and lime.',
  },
  {
    day: 'Sunday',
    short: 'Sun',
    dish: 'Lahori Paye',
    description:
      'Heirloom Sunday morning specialty — slow-simmered into a silky, deeply comforting broth perfumed with classic South Asian aromatics.',
  },
];

export const WEEKEND_BUFFET = {
  title: 'Weekend Desi Ghee Buffet',
  subtitle: 'Pakistani food cooked in pure desi ghee',
  price: 16.99,
  schedule: 'Saturday & Sunday · 11:00 AM – 3:00 PM',
  items: [
    'Lahori Paye',
    'Lahori Chanay',
    'Beef Nihari',
    'Halwa Puri',
    'Chicken Haleem',
    'Fresh Tandoori Naan',
  ],
};

export const IFTAAR_BOX = {
  title: 'One-Box Iftaar Deal',
  singlePrice: 12.99,
  bulkPrice: 9.99,
  subtitle: 'Crafted for Ramadan gatherings, mosques & community events',
  items: [
    'Crispy Samosa',
    'Golden Pakora',
    'Choice of Main Dish',
    'Channa or Mutter Pulao',
    'Premium Khajoor (Dates)',
    'Fresh Tandoori Naan',
  ],
};

export const INGREDIENT_PILLARS = [
  {
    title: 'Fresh Halal Chicken',
    detail: 'Daily-cut zabiha halal poultry, never frozen shortcuts, marinated in small batches.',
  },
  {
    title: 'Fresh Mutton & Goat',
    detail: 'Tender bone-in goat and mutton prized for wok-tossed karahi and silky biryanis.',
  },
  {
    title: 'Pure Dairy & Desi Ghee',
    detail: 'Cultured yogurt, cream, and aromatic desi ghee powering our weekend nashta buffet.',
  },
  {
    title: 'Farm Vegetables',
    detail: 'Crisp vine tomatoes, fresh ginger, green chilies, spinach, and fragrant cilantro.',
  },
  {
    title: 'Lahori Whole Spices',
    detail: 'Hand-toasted cardamom, cumin, clove, black pepper, and house-ground garam masala.',
  },
  {
    title: 'Clay Tandoor Craft',
    detail: 'Every naan and lachha paratha blistered to order and brushed hot with melted butter.',
  },
];

export const CATERING_OCCASIONS = [
  {
    name: 'Wedding Ceremonies',
    note: 'Grand multi-course Lahori banquets with live chafing service & full bread station.',
  },
  {
    name: 'Nikah Gatherings',
    note: 'Refined heirloom biryanis, royal qormas, malai boti & gulab jamun platters.',
  },
  {
    name: 'Corporate Parties',
    note: 'Crowd-pleasing spice-balanced trays crafted for Columbus offices & teams.',
  },
  {
    name: 'Birthday Celebrations',
    note: 'From sizzling karahi and seekh kababs to crispy fried chicken & chaat bars.',
  },
  {
    name: 'Aftari & Community',
    note: 'Individual $9.99 bulk iftaar boxes and family-sized pots ready on time for Maghrib.',
  },
];

export const VERIFIED_REVIEW = {
  author: 'Abdullah Siddiqi',
  source: 'Google Review',
  rating: 5,
  quote:
    "If you're craving crispy, juicy fried chicken, this place hits the spot! The chicken was perfectly golden and seasoned just right — crunchy on the outside and tender inside. The portions were generous, and everything was served hot and fresh. Sides like the fries and coleslaw were solid too. Great value for money and super friendly staff. Definitely coming back for more.",
};

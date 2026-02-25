export interface Property {
  id: number;
  title: string;
  description: string;
  price: number;
  location: string;
  type: 'للبيع' | 'للإيجار';
  category: 'شقة' | 'فيلا' | 'أرض' | 'مكتب';
  rooms: number;
  bathrooms: number;
  area: number;
  image: string;
  features: string[];
}

export const properties: Property[] = [
  {
    id: 1,
    title: "شقة فاخرة في وسط المدينة",
    description: "شقة واسعة ومريحة تقع في قلب المدينة مع إطلالة رائعة على المعالم السياحية. تتميز بتشطيبات عالية الجودة وموقع استراتيجي قريب من جميع الخدمات.",
    price: 500000,
    location: "القاهرة، المعادي",
    type: "للبيع",
    category: "شقة",
    rooms: 3,
    bathrooms: 2,
    area: 150,
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
    features: ["موقف سيارات", "حراسة 24 ساعة", "تكييف مركزي", "مصعد"]
  },
  {
    id: 2,
    title: "فيلا مع حمام سباحة خاص",
    description: "فيلا فخمة بتصميم عصري تضم حديقة واسعة وحمام سباحة خاص. مثالية للعائلات التي تبحث عن الخصوصية والراحة.",
    price: 2500000,
    location: "دبي، نخلة جميرا",
    type: "للبيع",
    category: "فيلا",
    rooms: 5,
    bathrooms: 4,
    area: 450,
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
    features: ["حمام سباحة", "حديقة", "غرفة خادمة", "إطلالة بحرية"]
  },
  {
    id: 3,
    title: "مكتب إداري مجهز بالكامل",
    description: "مساحة مكتبية حديثة في برج تجاري مرموق. جاهزة للانتقال الفوري ومناسبة للشركات الناشئة والكبيرة.",
    price: 15000,
    location: "الرياض، حي العليا",
    type: "للإيجار",
    category: "مكتب",
    rooms: 2,
    bathrooms: 1,
    area: 85,
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    features: ["إنترنت سريع", "قاعة اجتماعات", "استقبال", "تنظيف دوري"]
  },
  {
    id: 4,
    title: "أرض سكنية في منطقة هادئة",
    description: "قطعة أرض مميزة تقع في منطقة سكنية راقية وهادئة، صالحة لبناء فيلا أحلامك.",
    price: 1200000,
    location: "عمان، عبدون",
    type: "للبيع",
    category: "أرض",
    rooms: 0,
    bathrooms: 0,
    area: 600,
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80",
    features: ["موقع زاوية", "قريبة من الخدمات", "تربة صالحة للبناء"]
  },
  {
    id: 5,
    title: "شقة استوديو أنيقة",
    description: "استوديو مثالي للشباب أو المهنيين، مؤثث بالكامل وبطراز عصري.",
    price: 4500,
    location: "القاهرة، التجمع الخامس",
    type: "للإيجار",
    category: "شقة",
    rooms: 1,
    bathrooms: 1,
    area: 60,
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
    features: ["مفروش", "صالة رياضية", "أمن"]
  },
  {
    id: 6,
    title: "فيلا توين هاوس راقية",
    description: "فيلا توين هاوس بتصميم معماري رائع، تتميز بمساحات خضراء واسعة وتشطيبات فاخرة.",
    price: 3800000,
    location: "الدوحة، لوسيل",
    type: "للبيع",
    category: "فيلا",
    rooms: 4,
    bathrooms: 3,
    area: 320,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
    features: ["تراس", "مطبخ مجهز", "نظام ذكي"]
  }
];

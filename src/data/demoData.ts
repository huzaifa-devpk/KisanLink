import type { Crop, Farmer, Language, MonthlySale, Offer } from '../types';

export const HERO_IMAGE =
  'https://images.unsplash.com/photo-1781418958606-a55cc2507014?auto=format&fit=crop&w=1800&q=80';

export const CROP_GALLERY_PRESETS: Record<string, string> = {
  Wheat: 'https://images.unsplash.com/photo-1783267658642-8e2fd966b874?auto=format&fit=crop&w=1200&q=80',
  Rice: 'https://images.unsplash.com/photo-1698406283879-232b17e54a8d?auto=format&fit=crop&w=1200&q=80',
  Cotton: 'https://images.unsplash.com/photo-1656530943970-a9b898f40edb?auto=format&fit=crop&w=1200&q=80',
  Maize: 'https://images.unsplash.com/photo-1573605954553-a39394846cfc?auto=format&fit=crop&w=1200&q=80',
  Sugarcane: 'https://images.unsplash.com/photo-1775619427924-16ff07cf2f2e?auto=format&fit=crop&w=1200&q=80',
  Vegetables: 'https://images.unsplash.com/photo-1718128304720-542a6eee6705?auto=format&fit=crop&w=1200&q=80',
  Fruits: 'https://images.unsplash.com/photo-1759162339512-c2e0f23d4dff?auto=format&fit=crop&w=1200&q=80',
};

export const CATEGORIES = ['Wheat', 'Rice', 'Cotton', 'Maize', 'Sugarcane', 'Vegetables', 'Fruits'];
export const CITIES = ['Lahore', 'Multan', 'Faisalabad', 'Bahawalpur', 'Sahiwal', 'Rawalpindi'];
export const GRADES = ['Export Grade', 'Grade A+', 'Grade A', 'Standard FAQ'];

export const INITIAL_FARMERS: Farmer[] = [
  {
    id: 'f1',
    name: 'Chaudhry Tariq Mahmood',
    city: 'Multan',
    tehsil: 'Shujabad Tehsil, Multan',
    farmName: 'Tariq Agro & Orchards (Demo Farm)',
    acreage: '48 Acres',
    irrigation: 'Canal + Solar Drip Tube Well',
    experience: '19 Years',
    primaryCrops: ['Cotton', 'Fruits', 'Wheat'],
    avatar: 'https://images.unsplash.com/photo-1673538064388-21d1aaaf6594?auto=format&fit=crop&w=600&q=80',
    bio: 'Fictional demonstration profile representing a progressive South Punjab grower specializing in clean-picked lint cotton, export-grade Sindhri & Chaunsa mangoes, and certified wheat seed lots.',
    completedSalesBase: 14,
    previousSales: [
      { id: 'ps1', crop: 'Chaunsa Mango (Export Crate)', quantity: '6,500 kg', buyer: 'Lahore Cold Chain Traders (Demo)', totalPkr: 1430000, date: '2026-07-18' },
      { id: 'ps2', crop: 'Akbar-19 Milling Wheat', quantity: '18 tonnes', buyer: 'Multan Flour Mills (Demo)', totalPkr: 1890000, date: '2026-05-11' },
    ],
  },
  {
    id: 'f2',
    name: 'Haji Muhammad Akram',
    city: 'Lahore',
    tehsil: 'Raiwind Road Belt, Lahore',
    farmName: 'Ravi Basin Rice Collective (Demo Farm)',
    acreage: '62 Acres',
    irrigation: 'Canal Command + Laser Leveling',
    experience: '24 Years',
    primaryCrops: ['Rice', 'Wheat', 'Vegetables'],
    avatar: 'https://images.unsplash.com/photo-1740477138822-906f6b845579?auto=format&fit=crop&w=600&q=80',
    bio: 'Fictional demonstration profile representing an aromatic paddy producer in central Punjab focusing on Super Kernel Basmati 515 with controlled moisture drying.',
    completedSalesBase: 19,
    previousSales: [
      { id: 'ps3', crop: 'Super Kernel Basmati Paddy', quantity: '22 tonnes', buyer: 'Gujranwala Rice Husking (Demo)', totalPkr: 3630000, date: '2026-10-28' },
      { id: 'ps4', crop: 'Fresh Red Potatoes', quantity: '12,000 kg', buyer: 'Badami Bagh Wholesale (Demo)', totalPkr: 780000, date: '2026-03-14' },
    ],
  },
  {
    id: 'f3',
    name: 'Sardar Bilal Ahmed Khan',
    city: 'Sahiwal',
    tehsil: 'Chichawatni Belt, Sahiwal',
    farmName: 'Sahiwal Green Maize & Cane (Demo Farm)',
    acreage: '35 Acres',
    irrigation: 'Lower Bari Doab Canal',
    experience: '12 Years',
    primaryCrops: ['Maize', 'Sugarcane', 'Wheat'],
    avatar: 'https://images.unsplash.com/photo-1743585497049-7f7cd13daf78?auto=format&fit=crop&w=600&q=80',
    bio: 'Fictional demonstration profile highlighting high-yield hybrid yellow maize for feed mills and clean-stripped sugarcane lots in the Sahiwal corridor.',
    completedSalesBase: 11,
    previousSales: [
      { id: 'ps5', crop: 'Spring Hybrid Yellow Maize', quantity: '15 tonnes', buyer: 'Faisalabad Feed Concentrates (Demo)', totalPkr: 1320000, date: '2026-06-22' },
    ],
  },
  {
    id: 'f4',
    name: 'Malik Farhan Rasheed',
    city: 'Faisalabad',
    tehsil: 'Jaranwala Corridor, Faisalabad',
    farmName: 'Chenab Produce Farms (Demo Farm)',
    acreage: '28 Acres',
    irrigation: 'Gogera Branch Canal + Tunnel Farming',
    experience: '10 Years',
    primaryCrops: ['Sugarcane', 'Vegetables', 'Cotton'],
    avatar: 'https://images.unsplash.com/photo-1709535080385-d3cea2865c1a?auto=format&fit=crop&w=600&q=80',
    bio: 'Fictional demonstration profile for off-season tunnel vegetables and high-sucrose sugarcane cultivated for textile-belt and food processing buyers.',
    completedSalesBase: 9,
    previousSales: [
      { id: 'ps6', crop: 'Tunnel Tomatoes & Bell Peppers', quantity: '4,800 kg', buyer: 'Metro Fresh Sourcing (Demo)', totalPkr: 624000, date: '2026-04-09' },
    ],
  },
  {
    id: 'f5',
    name: 'Rana Sajid Hussain',
    city: 'Bahawalpur',
    tehsil: 'Yazman Tehsil, Bahawalpur',
    farmName: 'Cholistan Edge Cotton & Wheat (Demo Farm)',
    acreage: '54 Acres',
    irrigation: 'Bahawal Canal + High-Efficiency Sprinklers',
    experience: '16 Years',
    primaryCrops: ['Cotton', 'Wheat'],
    avatar: 'https://images.unsplash.com/photo-1673538064388-21d1aaaf6594?auto=format&fit=crop&w=600&q=80',
    bio: 'Fictional demonstration profile showcasing low-trash BT cotton pickings and dry-climate hard wheat from southern Punjab.',
    completedSalesBase: 15,
    previousSales: [
      { id: 'ps7', crop: 'Seed Cotton (Phutti) Lot', quantity: '10 tonnes', buyer: 'Bahawalpur Ginning Co. (Demo)', totalPkr: 2150000, date: '2026-10-05' },
    ],
  },
  {
    id: 'f6',
    name: 'Chaudhry Asadullah',
    city: 'Rawalpindi',
    tehsil: 'Chakri Road, Rawalpindi',
    farmName: 'Potohar Valley Orchards & Produce (Demo Farm)',
    acreage: '22 Acres',
    irrigation: 'Rainwater Harvesting + Drip Irrigation',
    experience: '14 Years',
    primaryCrops: ['Vegetables', 'Fruits', 'Wheat'],
    avatar: 'https://images.unsplash.com/photo-1740477138822-906f6b845579?auto=format&fit=crop&w=600&q=80',
    bio: 'Fictional demonstration profile supplying fresh seasonal vegetables and highland orchard produce directly to twin-cities wholesale and retail buyers.',
    completedSalesBase: 8,
    previousSales: [
      { id: 'ps8', crop: 'Fresh Mixed Root Vegetables', quantity: '3,200 kg', buyer: 'Islamabad Fresh Mart (Demo)', totalPkr: 352000, date: '2026-11-12' },
    ],
  },
];

export const INITIAL_CROPS: Crop[] = [
  {
    id: 'c1',
    name: 'Super Kernel Basmati 515 (Aged Paddy)',
    category: 'Rice',
    farmerId: 'f2',
    city: 'Lahore',
    quantity: 18,
    unit: 'tonnes',
    pricePerUnit: 172000,
    harvestDate: '2026-11-10',
    quality: 'Export Grade',
    image: 'https://images.unsplash.com/photo-1698406283879-232b17e54a8d?auto=format&fit=crop&w=1200&q=80',
    description: 'Sample demo lot: Extra-long grain Super Kernel Basmati harvested in the Ravi river belt. Sun-cured and cleaned with 12.5% moisture content, packed in 50kg breathable PP bags ready for milling or export grading.',
  },
  {
    id: 'c2',
    name: 'Dilkhush / Akbar-19 Milling Wheat',
    category: 'Wheat',
    farmerId: 'f1',
    city: 'Multan',
    quantity: 25,
    unit: 'tonnes',
    pricePerUnit: 105000,
    harvestDate: '2026-05-04',
    quality: 'Grade A+',
    image: 'https://images.unsplash.com/photo-1783267658642-8e2fd966b874?auto=format&fit=crop&w=1200&q=80',
    description: 'Sample demo lot: Clean golden milling wheat stored in dry hermetic grain silos. Uniform kernel size, under 11% moisture, zero insect damage, suitable for commercial flour mills and bulk grain buyers.',
  },
  {
    id: 'c3',
    name: 'Clean-Picked White Phutti (BT Cotton)',
    category: 'Cotton',
    farmerId: 'f5',
    city: 'Bahawalpur',
    quantity: 12,
    unit: 'tonnes',
    pricePerUnit: 218000,
    harvestDate: '2026-11-22',
    quality: 'Grade A+',
    image: 'https://images.unsplash.com/photo-1656530943970-a9b898f40edb?auto=format&fit=crop&w=1200&q=80',
    description: 'Sample demo lot: Second-picking dry seed cotton with minimal leaf trash and bright staple fiber. Harvested after morning dew evaporation to preserve staple strength for ginning factories.',
  },
  {
    id: 'c4',
    name: 'Autumn Hybrid Yellow Maize (Feed Grade)',
    category: 'Maize',
    farmerId: 'f3',
    city: 'Sahiwal',
    quantity: 14,
    unit: 'tonnes',
    pricePerUnit: 88000,
    harvestDate: '2026-12-02',
    quality: 'Grade A',
    image: 'https://images.unsplash.com/photo-1573605954553-a39394846cfc?auto=format&fit=crop&w=1200&q=80',
    description: 'Sample demo lot: Mechanically shelled yellow corn dried down to 13% moisture. Ideal for poultry feed mills and silage/starch processors across central Punjab.',
  },
  {
    id: 'c5',
    name: 'CPF-250 High-Sucrose Sugarcane',
    category: 'Sugarcane',
    farmerId: 'f4',
    city: 'Faisalabad',
    quantity: 40,
    unit: 'tonnes',
    pricePerUnit: 11250,
    harvestDate: '2026-12-14',
    quality: 'Grade A',
    image: 'https://images.unsplash.com/photo-1775619427924-16ff07cf2f2e?auto=format&fit=crop&w=1200&q=80',
    description: 'Sample demo lot: Freshly cut, clean-topped sugarcane stalks with high brix content. Ready for direct trolley dispatch to sugar mills or commercial gur producers.',
  },
  {
    id: 'c6',
    name: 'Farm-Fresh Seasonal Mixed Vegetables Crate Lot',
    category: 'Vegetables',
    farmerId: 'f6',
    city: 'Rawalpindi',
    quantity: 3500,
    unit: 'kg',
    pricePerUnit: 115,
    harvestDate: '2026-12-23',
    quality: 'Grade A+',
    image: 'https://images.unsplash.com/photo-1718128304720-542a6eee6705?auto=format&fit=crop&w=1200&q=80',
    description: 'Sample demo lot: Morning-harvested red carrots, potatoes, and cauliflower washed and graded in ventilated crates for retail chains and Islamabad/Rawalpindi mandi buyers.',
  },
  {
    id: 'c7',
    name: 'Multani Chaunsa Orchard Reserve (Pre-Graded)',
    category: 'Fruits',
    farmerId: 'f1',
    city: 'Multan',
    quantity: 4200,
    unit: 'kg',
    pricePerUnit: 245,
    harvestDate: '2026-07-28',
    quality: 'Export Grade',
    image: 'https://images.unsplash.com/photo-1759162339512-c2e0f23d4dff?auto=format&fit=crop&w=1200&q=80',
    description: 'Sample demo lot: Hand-picked export-quality Multani mangoes from mature orchard blocks, de-sapped and packed in 5kg cushioned export cartons.',
  },
  {
    id: 'c8',
    name: 'Potohar Hard Amber Wheat (Bulk Lot)',
    category: 'Wheat',
    farmerId: 'f6',
    city: 'Rawalpindi',
    quantity: 9500,
    unit: 'kg',
    pricePerUnit: 108,
    harvestDate: '2026-05-19',
    quality: 'Standard FAQ',
    image: 'https://images.unsplash.com/photo-1787606537845-511d8d30c6f0?auto=format&fit=crop&w=1200&q=80',
    description: 'Sample demo lot: Rain-fed Potohar valley hard wheat with rich gluten profile. Stored in elevated ventilated bags with clear weight logs.',
  },
];

export const INITIAL_OFFERS: Offer[] = [
  {
    id: 'o1',
    cropId: 'c2',
    farmerId: 'f1',
    buyerName: 'Hamza Alvi',
    buyerCompany: 'Crescent Flour & Grain (Demo Buyer)',
    buyerCity: 'Lahore',
    quantity: 12,
    unit: 'tonnes',
    offeredPricePerUnit: 103500,
    status: 'pending',
    notes: 'Can arrange own 10-wheeler pickup from Multan warehouse within 48 hours.',
    createdAt: '2026-12-24',
  },
  {
    id: 'o2',
    cropId: 'c7',
    farmerId: 'f1',
    buyerName: 'Zainab Qureshi',
    buyerCompany: 'Indus Fresh Exports (Demo Buyer)',
    buyerCity: 'Lahore',
    quantity: 2000,
    unit: 'kg',
    offeredPricePerUnit: 245,
    status: 'accepted',
    notes: 'Agreed at asking rate for Grade A+ export cartons.',
    createdAt: '2026-12-20',
  },
  {
    id: 'o3',
    cropId: 'c1',
    farmerId: 'f2',
    buyerName: 'Usman Dar',
    buyerCompany: 'Sialkot Agro Mills (Demo Buyer)',
    buyerCity: 'Lahore',
    quantity: 10,
    unit: 'tonnes',
    offeredPricePerUnit: 165000,
    status: 'pending',
    notes: 'Requesting moisture meter verification upon loading.',
    createdAt: '2026-12-25',
  },
  {
    id: 'o4',
    cropId: 'c4',
    farmerId: 'f3',
    buyerName: 'Hamza Alvi',
    buyerCompany: 'Crescent Flour & Grain (Demo Buyer)',
    buyerCity: 'Faisalabad',
    quantity: 6,
    unit: 'tonnes',
    offeredPricePerUnit: 82000,
    status: 'rejected',
    notes: 'Offer below minimum reserve rate for 13% dried maize.',
    createdAt: '2026-12-19',
  },
];

export const DEMO_MONTHLY_SALES: MonthlySale[] = [
  { month: 'Jul', valuePkr: 1450000, tonnes: 14 },
  { month: 'Aug', valuePkr: 1820000, tonnes: 18 },
  { month: 'Sep', valuePkr: 1390000, tonnes: 15 },
  { month: 'Oct', valuePkr: 2480000, tonnes: 26 },
  { month: 'Nov', valuePkr: 2940000, tonnes: 31 },
  { month: 'Dec', valuePkr: 3320000, tonnes: 34 },
];

export const AI_SYSTEM_GUARDRAILS = `You are KisanLink AI, an educational agricultural marketplace assistant for Pakistani farmers and crop buyers.
STRICT RULES:
1. NEVER invent, estimate, or state live mandi/market prices, today's grain rates, or price forecasts. If asked about live market prices, clearly state you do not have access to live mandi rates and advise checking local market committees or asking buyers on the marketplace.
2. NEVER guarantee crop disease diagnoses or prescribe chemical dosages as a confirmed diagnosis. Always recommend consulting a certified local Agriculture Extension officer or soil/plant pathology lab.
3. NEVER present unverified agricultural advice as absolute fact; frame general best practices clearly as educational guidance.
4. Keep answers practical, clear, structured, and helpful for: writing professional crop descriptions, explaining Pakistani agricultural marketplace terms (Maund/40kg, FAQ, moisture %, grading), organizing crop listings, and general post-harvest storage practices.
5. Respond in the requested language (English or Urdu).`;

export const buildFallbackAiReply = (query: string, lang: Language): string => {
  const q = query.toLowerCase();
  if (lang === 'ur') {
    if (q.includes('تفصیل') || q.includes('description') || q.includes('لکھنے')) {
      return `[نمونہ ڈیمو جواب — آف لائن موڈ]

اپنی فصل کی پیشہ ورانہ تفصیل (Listing Description) اس ڈھانچے کے مطابق لکھیں:
1. فصل اور قسم: مثلاً سپر کرنل باسمتی یا اکبر-19 گندم۔
2. معیار اور نمی: صاف دانہ، کچرے سے پاک، اور مناسب خشک حالت۔
3. پیکجنگ اور وزن: 50 کلوگرام پی پی بوری یا کریٹ میں دستیاب مقدار۔
4. مقام اور ترسیل: ضلع/تحصیل کا نام اور لوڈنگ کی دستیابی۔

نوٹ: یہ ایک تعلیمی نمونہ ہے؛ براہِ کرم اپنی اصل فصل کی حالت کے مطابق تفصیل درج کریں۔`;
    }
    if (q.includes('اصطلاحات') || q.includes('من') || q.includes('maund') || q.includes('گریڈ')) {
      return `[نمونہ ڈیمو جواب — آف لائن موڈ]

پاکستانی زرعی منڈی کی عام اصطلاحات کی وضاحت:
• من (Maund): روایتی وزن کی اکائی جو عام طور پر 40 کلوگرام کے برابر ہوتی ہے (1 میٹرک ٹن = 1,000 کلوگرام = 25 من)۔
• گریڈ A / Export Grade: یکساں سائز، صاف دانہ اور کم کچرے والی اعلیٰ معیار کی فصل۔
• F.A.Q. (Fair Average Quality): قابلِ قبول تجارتی معیار جو بڑے نقصان یا خراب دانے سے پاک ہو۔
• بلٹی / کرایہ: کھیت یا منڈی سے خریدار کے گودام یا مل تک مال پہنچانے کا ٹرانسپورٹ کرایہ۔`;
    }
    if (q.includes('فہرست') || q.includes('منظم') || q.includes('چیک لسٹ') || q.includes('listing')) {
      return `[نمونہ ڈیمو جواب — آف لائن موڈ]

کسان لنک پر معیاری فصل لسٹنگ منظم کرنے کی چیک لسٹ:
1. درست وزن اور اکائی (kg یا tonnes) واضح لکھیں۔
2. کٹائی کی اصل تاریخ اور ضلع/شہر منتخب کریں تاکہ خریدار کرایہ کا اندازہ لگا سکیں۔
3. صفائی اور درجہ بندی کے مطابق دیانتداری سے گریڈ منتخب کریں۔
4. دن کی روشنی میں فصل کی صاف تصویر اپلوڈ کریں۔`;
    }
    if (q.includes('ذخیرہ') || q.includes('storage') || q.includes('نمی')) {
      return `[نمونہ ڈیمو جواب — آف لائن موڈ]

فصل کی کٹائی کے بعد محفوظ ذخیرہ اندوزی (Post-Harvest Storage) کے بنیادی اصول:
• نمی کو کم رکھیں: اناج کو خشک اور صاف حالت میں محفوظ کریں تاکہ پھپھوندی نہ لگے۔
• زمین سے اونچائی: بوریوں کو براہِ راست فرش پر رکھنے کے بجائے لکڑی کے تختوں (Pallets) پر رکھیں۔
• ہوا کا گزر اور صفائی: گودام میں ہوا کی مناسب آمدورفت رکھیں اور پرانے دانوں کا کچرا صاف کریں۔
• معائنہ: ہر ہفتے درجہ حرارت اور نمی کا جائزہ لیں۔

تحفظِ خوراک اور بیماری یا کیڑوں کے علاج کے لیے مقامی محکمہ زراعت (Agriculture Extension) کے ماہرین سے مشورہ ضرور کریں۔`;
    }
    return `[نمونہ ڈیمو جواب — آف لائن موڈ]

السلام علیکم! کسان لنک ایگری اسسٹنٹ میں خوش آمدید۔ میں ان کاموں میں آپ کی رہنمائی کر سکتا ہوں:
• فصل کی معیاری تفصیل لکھنا: خریداروں کا اعتماد بڑھانے کے لیے واضح معلومات۔
• منڈی کی اصطلاحات: مثلاً من (40 کلوگرام)، گریڈ A، اور F.A.Q. معیار۔
• کٹائی کے بعد ذخیرہ اندوزی: اناج اور پھلوں کو محفوظ رکھنے کے بنیادی طریقے۔

اہم تنبیہ: میں براہِ راست منڈی کے تازہ نرخ (Live Prices) فراہم نہیں کرتا اور نہ ہی فصل کی بیماری کی حتمی تشخیص کی ضمانت دیتا ہوں۔ نرخوں کے لیے مقامی مارکیٹ کمیٹی اور بیماری کے لیے زرعی ماہر سے رجوع کریں۔`;
  }

  if (q.includes('description') || q.includes('write') || q.includes('basmati')) {
    return `[Sample Demo Response — Offline Assistant Mode]

Here is a clean, buyer-ready template for your KisanLink crop listing:

• Lot Overview: Clean, single-variety [Crop & Variety Name] harvested on [Date] in [District/Tehsil].
• Quality & Preparation: Machine-cleaned / hand-sorted to minimize foreign matter, packed uniformly in [50 kg breathable PP bags / ventilated crates].
• Storage & Readiness: Stored in dry, pallet-raised storage away from moisture. Ready for buyer inspection and direct truck loading from [City].

Tip: Avoid guessing moisture percentages if not tested with a meter—state simply that the lot is sun-dried and dry-stored.`;
  }
  if (q.includes('term') || q.includes('maund') || q.includes('jargon') || q.includes('grade') || q.includes('f.a.q')) {
    return `[Sample Demo Response — Offline Assistant Mode]

Common Pakistani agricultural marketplace terms explained:
• Maund (Mann): Traditional weight unit equal to 40 kg across most Punjab grain markets (1 Metric Tonne = 1,000 kg = 25 Maunds).
• F.A.Q. (Fair Average Quality): Baseline acceptable commercial quality free from major spoilage or excessive foreign matter.
• Moisture %: Water content inside grain. Lower moisture generally reduces spoilage risk during storage and transit.
• Bilty / Freight: Dispatch receipt and haulage fee from farm gate or mandi to the buyer's mill or warehouse.`;
  }
  if (q.includes('storage') || q.includes('post-harvest') || q.includes('store')) {
    return `[Sample Demo Response — Offline Assistant Mode]

General Post-Harvest Storage Best Practices (Educational Guidance):
1. Dry Before Bagging: Ensure grains are thoroughly sun-dried or air-cured before sealing into bags or silos.
2. Use Pallets & Wall Gaps: Stack bags on wooden pallets at least 15–20 cm off the floor and away from damp walls.
3. Clean Warehouse Hygiene: Sweep out old grain dust and residues before loading new harvest lots.
4. Ventilation & Inspection: Periodically inspect bags for heat buildup, condensation, or pest activity.

Disclaimer: For specific pest control or disease management, consult a certified provincial Agriculture Extension officer rather than relying on unverified chemical advice.`;
  }
  if (q.includes('organize') || q.includes('checklist') || q.includes('prepare')) {
    return `[Sample Demo Response — Offline Assistant Mode]

Checklist to Organize a High-Trust Crop Listing:
• Exact Weight & Unit: Specify clearly in kg or tonnes (e.g., 15 tonnes = 375 Maunds).
• Honest Quality Grade: Select Export Grade, Grade A+, Grade A, or Standard FAQ based on sorting and cleanliness.
• Harvest Date & Location: Accurate city/tehsil helps buyers estimate haulage cost using the KisanLink Transport Calculator.
• Daylight Photos: Upload clear natural-light photos showing actual grain, cotton lint, or produce in crates.`;
  }
  return `[Sample Demo Response — Offline Assistant Mode]

I can help you draft professional crop descriptions, organize listing details, understand Pakistani agricultural marketplace terminology (such as Maunds, F.A.Q., and grading), and review general post-harvest storage hygiene.

Guardrail Notice: KisanLink AI does not invent live mandi prices, guarantee crop disease diagnoses, or state unverified advice as fact. For live rates check official local market committees, and for crop health consult a certified agronomist.`;
};

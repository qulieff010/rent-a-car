import camry2027 from './assets/camry-2027.jpg'
import grandeur2025 from './assets/grandeur-2025.jpg'
import passat2016 from './assets/passat-2016.jpg'
import sClass2021 from './assets/s-class-2021.jpg'
import santaFe2025 from './assets/santa-fe-2025.jpg'
import lexus5702026 from './assets/lexus-570-2026.jpg'
import f90M52022 from './assets/f90-m5-2022.jpg'
import gClass2025 from './assets/g-class-2025.jpg'

/** Gündəlik icarə (AZN) */
export const dailyPriceAZN = {
  camry: 180,
  rangerover16: 230,
  'changan-q07': 150,
  corolla: 90,
  grandeur: 200,
  passat: 100,
  's-class': 400,
  'santa-fe': 150,
  'lexus-570': 550,
  f90: 450,
  'g-class': 680,
  velar: 190,
}

export const locations = [
  'Bakı Hava Limanı',
  'Bakı, şəhər mərkəzi',
  'Gəncə',
  'Sumqayıt',
  'Qəbələ',
  'Şəki',
  'Lənkəran',
]

export const categories = ['Hamısı', 'Ekonom', 'Sedan', 'SUV', 'Premium', 'Elektrik']

export const cars = [
  {
    id: 'camry',
    name: 'Toyota Camry',
    year: 2027,
    category: 'Sedan',
    price: dailyPriceAZN.camry,
    deposit: 280,
    seats: 5,
    gear: 'Avtomat',
    fuel: 'Benzin',
    available: 2,
    image: camry2027,
  },
  {
    id: 'rangerover16',
    name: 'Range Rover',
    year: 2016,
    category: 'Premium',
    price: dailyPriceAZN.rangerover16,
    deposit: 600,
    seats: 5,
    gear: 'Avtomat',
    fuel: 'Benzin',
    available: 1,
    image: '/range-rover-2016.jpg',
  },
  {
    id: 'changan-q07',
    name: 'Changan Q07',
    year: 2025,
    category: 'SUV',
    price: dailyPriceAZN['changan-q07'],
    deposit: 350,
    seats: 5,
    gear: 'Avtomat',
    fuel: 'Benzin',
    available: 2,
    image: '/changan-q07-2025.jpg',
  },
  {
    id: 'corolla',
    name: 'Toyota Corolla',
    year: 2025,
    category: 'Ekonom',
    price: dailyPriceAZN.corolla,
    deposit: 200,
    seats: 5,
    gear: 'Avtomat',
    fuel: 'Benzin',
    available: 4,
    image: '/corolla-2025.jpg',
  },
  {
    id: 'grandeur',
    name: 'Hyundai Grandeur',
    year: 2025,
    category: 'Sedan',
    price: dailyPriceAZN.grandeur,
    deposit: 250,
    seats: 5,
    gear: 'Avtomat',
    fuel: 'Benzin',
    available: 3,
    image: grandeur2025,
  },
  {
    id: 'passat',
    name: 'Volkswagen Passat',
    year: 2016,
    category: 'Sedan',
    price: dailyPriceAZN.passat,
    deposit: 300,
    seats: 5,
    gear: 'Avtomat',
    fuel: 'Benzin',
    available: 2,
    image: passat2016,
  },
  {
    id: 's-class',
    name: 'Mercedes S-Class',
    year: 2021,
    category: 'Premium',
    price: dailyPriceAZN['s-class'],
    deposit: 650,
    seats: 5,
    gear: 'Avtomat',
    fuel: 'Benzin',
    available: 1,
    image: sClass2021,
  },
  {
    id: 'santa-fe',
    name: 'Hyundai Santa Fe',
    year: 2025,
    category: 'SUV',
    price: dailyPriceAZN['santa-fe'],
    deposit: 380,
    seats: 5,
    gear: 'Avtomat',
    fuel: 'Dizel',
    available: 2,
    image: santaFe2025,
  },
  {
    id: 'lexus-570',
    name: 'Lexus 570',
    year: 2026,
    category: 'Premium',
    price: dailyPriceAZN['lexus-570'],
    deposit: 700,
    seats: 7,
    gear: 'Avtomat',
    fuel: 'Benzin',
    available: 2,
    image: lexus5702026,
  },
  {
    id: 'f90',
    name: 'BMW F90 M5',
    year: 2022,
    category: 'Premium',
    price: dailyPriceAZN.f90,
    deposit: 600,
    seats: 5,
    gear: 'Avtomat',
    fuel: 'Benzin',
    available: 1,
    image: f90M52022,
  },
  {
    id: 'g-class',
    name: 'Mercedes G-Class',
    year: 2025,
    category: 'Premium',
    price: dailyPriceAZN['g-class'],
    deposit: 550,
    seats: 5,
    gear: 'Avtomat',
    fuel: 'Benzin',
    available: 1,
    image: gClass2025,
  },
  {
    id: 'velar',
    name: 'Range Rover Velar',
    year: 2024,
    category: 'Premium',
    price: dailyPriceAZN.velar,
    deposit: 700,
    seats: 5,
    gear: 'Avtomat',
    fuel: 'Benzin',
    available: 1,
    image: '/velar-2024.jpg',
  },
]

export const routes = [
  {
    id: 'qebele',
    from: 'Bakı',
    to: 'Qəbələ',
    days: 3,
    carId: 'santa-fe',
    text: 'Dağ yolu üçün SUV. 300 km/gün daxildir.',
  },
  {
    id: 'airport',
    from: 'Hava limanı',
    to: 'Bakı',
    days: 1,
    carId: 'corolla',
    text: 'Hava limanından 15 dəqiqəyə təhvil.',
  },
  {
    id: 'seki',
    from: 'Bakı',
    to: 'Şəki',
    days: 4,
    carId: 'passat',
    text: 'Uzun yol üçün rahat sedan.',
  },
]

export const perks = [
  {
    title: 'Şəffaf qiymət',
    text: 'Gündəlik məbləğ və depozit əvvəlcədən görünür.',
  },
  {
    title: 'Kasko daxildir',
    text: 'Bütün park sığortalı təhvil olunur.',
  },
  {
    title: 'Hava limanı',
    text: 'Uçuşa görə qarşılama və açar təhvili.',
  },
  {
    title: 'Eyni gün təhvil',
    text: '18:00-dək təsdiq — həmin gün yola çıxış.',
  },
]

export const steps = [
  {
    n: '01',
    title: 'Tarix',
    text: 'Məntəqə, günlər və sinif — qiymət dərhal.',
  },
  {
    n: '02',
    title: 'Sifariş',
    text: 'Ad, telefon. Təsdiq 15 dəqiqə.',
  },
  {
    n: '03',
    title: 'Təhvil',
    text: 'Vəsiqə və depozit. Dolu götür, dolu qaytar.',
  },
]

export const reviews = [
  {
    quote: 'Hava limanında 10 dəqiqəyə təhvil. Qiymət saytdakı kimi çıxdı.',
    name: 'Nigar Əliyeva',
    trip: 'Qəbələ',
  },
  {
    quote: 'Santa Fe ilə yol rahat idi. Depozit problemsiz qayıtdı.',
    name: 'Rəşad Quliyev',
    trip: 'Hyundai Santa Fe',
  },
  {
    quote: 'Endirim avtomatik düşdü.',
    name: 'Aysel Məmmədova',
    trip: 'Lexus 570',
  },
]

export const faqs = [
  {
    q: 'Depozit nə vaxt qaytarılır?',
    a: '200–700 ₼ arası. Zədə yoxdursa 3 iş günündə karta.',
  },
  {
    q: 'Kim sürə bilər?',
    a: '23 yaş, 2 il staj. AZ və ya beynəlxalq vəsiqə.',
  },
  {
    q: 'Yanacaq və km?',
    a: 'Dolu götür, dolu qaytar. Gündə 300 km daxildir.',
  },
  {
    q: 'Ləğv şərtləri?',
    a: '24 saat əvvəl pulsuz. Gec ləğvdə 1 günlük haqq.',
  },
]

export function isoDate(date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function addDays(iso, days) {
  const date = new Date(`${iso}T00:00:00`)
  date.setDate(date.getDate() + days)
  return isoDate(date)
}

export function dayCount(from, to) {
  if (!from || !to) return 0
  const start = new Date(`${from}T00:00:00`)
  const end = new Date(`${to}T00:00:00`)
  const diff = Math.round((end - start) / 86400000)
  return Number.isFinite(diff) ? diff : 0
}

export function quote(pricePerDay, days) {
  const safeDays = Math.max(days, 0)
  const raw = pricePerDay * safeDays
  const rate = safeDays >= 7 ? 0.15 : safeDays >= 3 ? 0.05 : 0
  return {
    days: safeDays,
    raw,
    rate,
    pay: Math.round(raw * (1 - rate)),
  }
}

export function money(value) {
  return `${new Intl.NumberFormat('az-AZ').format(value)} ₼`
}

export function prettyDate(iso) {
  if (!iso) return ''
  return new Intl.DateTimeFormat('az-AZ', {
    day: 'numeric',
    month: 'long',
  }).format(new Date(`${iso}T00:00:00`))
}

export function defaultSearch() {
  const from = isoDate(new Date())
  return {
    city: locations[0],
    from,
    to: addDays(from, 3),
    category: 'Hamısı',
  }
}

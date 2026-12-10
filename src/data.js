import camry2027 from './assets/camry-2027.jpg'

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
    price: 68,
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
    price: 195,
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
    price: 88,
    deposit: 350,
    seats: 5,
    gear: 'Avtomat',
    fuel: 'Benzin',
    available: 2,
    image:
      'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'corolla',
    name: 'Toyota Corolla',
    year: 2025,
    category: 'Ekonom',
    price: 42,
    deposit: 200,
    seats: 5,
    gear: 'Avtomat',
    fuel: 'Benzin',
    available: 4,
    image: '/corolla-2025.jpg',
  },
  {
    id: 'elantra',
    name: 'Hyundai Elantra',
    year: 2024,
    category: 'Sedan',
    price: 55,
    deposit: 250,
    seats: 5,
    gear: 'Avtomat',
    fuel: 'Benzin',
    available: 3,
    image:
      'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'passat',
    name: 'Volkswagen Passat',
    year: 2023,
    category: 'Sedan',
    price: 72,
    deposit: 300,
    seats: 5,
    gear: 'Avtomat',
    fuel: 'Benzin',
    available: 2,
    image:
      'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'sportage',
    name: 'Kia Sportage',
    year: 2024,
    category: 'SUV',
    price: 84,
    deposit: 350,
    seats: 5,
    gear: 'Avtomat',
    fuel: 'Benzin',
    available: 3,
    image:
      'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'tucson',
    name: 'Hyundai Tucson',
    year: 2024,
    category: 'SUV',
    price: 90,
    deposit: 350,
    seats: 5,
    gear: 'Avtomat',
    fuel: 'Dizel',
    available: 2,
    image:
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'model3',
    name: 'Tesla Model 3',
    year: 2024,
    category: 'Elektrik',
    price: 135,
    deposit: 400,
    seats: 5,
    gear: 'Avtomat',
    fuel: 'Elektrik',
    available: 2,
    image:
      'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'bmw',
    name: 'BMW 520i',
    year: 2023,
    category: 'Premium',
    price: 165,
    deposit: 500,
    seats: 5,
    gear: 'Avtomat',
    fuel: 'Benzin',
    available: 1,
    image:
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'mercedes',
    name: 'Mercedes E 220',
    year: 2023,
    category: 'Premium',
    price: 190,
    deposit: 550,
    seats: 5,
    gear: 'Avtomat',
    fuel: 'Dizel',
    available: 1,
    image:
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'velar',
    name: 'Range Rover Velar',
    year: 2024,
    category: 'Premium',
    price: 240,
    deposit: 700,
    seats: 5,
    gear: 'Avtomat',
    fuel: 'Benzin',
    available: 1,
    image:
      'https://images.unsplash.com/photo-1606220838315-056192d5e927?auto=format&fit=crop&w=1400&q=80',
  },
]

export const routes = [
  {
    id: 'qebele',
    from: 'Bakı',
    to: 'Qəbələ',
    days: 3,
    carId: 'sportage',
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
    quote: 'Sportage ilə yol rahat idi. Depozit problemsiz qayıtdı.',
    name: 'Rəşad Quliyev',
    trip: 'Kia Sportage',
  },
  {
    quote: 'Endirim avtomatik düşdü.',
    name: 'Aysel Məmmədova',
    trip: 'Tesla Model 3',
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

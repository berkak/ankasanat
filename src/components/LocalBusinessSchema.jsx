import {
  ADDRESS,
  MAPS_COORDS,
  MAPS_URL,
  PHONE,
  WORKING_HOURS,
} from '../constants/contact'
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from '../constants/seo'

const DAY_MAP = {
  Pazar: 'Sunday',
  Pazartesi: 'Monday',
  Salı: 'Tuesday',
  Çarşamba: 'Wednesday',
  Perşembe: 'Thursday',
  Cuma: 'Friday',
  Cumartesi: 'Saturday',
}

function buildOpeningHours() {
  return WORKING_HOURS.filter(({ hours }) => hours !== 'Kapalı').map(({ day, hours }) => {
    const [opens, closes] = hours.split(' – ')
    return {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: DAY_MAP[day],
      opens,
      closes,
    }
  })
}

const schema = {
  '@context': 'https://schema.org',
  '@type': 'HairSalon',
  name: SITE_NAME,
  image: [DEFAULT_OG_IMAGE, `${SITE_URL}/logo.png`],
  url: SITE_URL,
  telephone: PHONE,
  priceRange: '$$',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Araştırma Hastanesi Yolu, Başbağlar, Tekin Civaş Blv. Üzeri No 25D',
    addressLocality: 'Erzincan Merkez',
    addressRegion: 'Erzincan',
    postalCode: '24002',
    addressCountry: 'TR',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: MAPS_COORDS.lat,
    longitude: MAPS_COORDS.lng,
  },
  hasMap: MAPS_URL,
  openingHoursSpecification: buildOpeningHours(),
  areaServed: {
    '@type': 'City',
    name: 'Erzincan',
  },
  description:
    "Erzincan Merkez'de saç kesimi, boyama, keratin bakımı, makyaj, manikür, pedikür ve gelin saçı hizmetleri sunan kadın kuaförü.",
  sameAs: [MAPS_URL],
}

export default function LocalBusinessSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

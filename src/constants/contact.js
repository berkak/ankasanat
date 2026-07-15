export const ADDRESS =
  'Araştırma Hastanesi Yolu, Başbağlar, Tekin Civaş Blv. Üzeri No 25D, 24002 Erzincan Merkez/Erzincan, Türkiye'

export const WORKING_HOURS = [
  { day: 'Pazar', hours: '08:00 – 20:00' },
  { day: 'Pazartesi', hours: '08:00 – 20:00' },
  { day: 'Salı', hours: 'Kapalı' },
  { day: 'Çarşamba', hours: '08:00 – 20:00' },
  { day: 'Perşembe', hours: '08:00 – 20:00' },
  { day: 'Cuma', hours: '08:00 – 20:00' },
  { day: 'Cumartesi', hours: '08:00 – 20:00' },
]

export const MAPS_URL = 'https://maps.app.goo.gl/85gABzdkixyJsMxN6?g_st=ic'
export const MAPS_COORDS = { lat: 39.7595225, lng: 39.504726 }
export const MAPS_EMBED_URL =
  `https://maps.google.com/maps?q=${encodeURIComponent(`Anka Sanat Kadın Kuaförü@${MAPS_COORDS.lat},${MAPS_COORDS.lng}`)}&hl=tr&z=17&output=embed`

export const PHONE = '+905304703099'
export const PHONE_DISPLAY = '0 (530) 470 30 99'

export const WHATSAPP_NUMBER = '905304703099'

export const WHATSAPP_WEBSITE_FOOTER =
  '— ankasanatkuafor.com üzerinden iletilmiştir'

export const WHATSAPP_DEFAULT_MESSAGE = [
  'Merhaba Anka Sanat Kadın Kuaförü ekibi,',
  '',
  'Web siteniz üzerinden size ulaşıyorum. Randevu oluşturmak istiyorum; müsait gün ve saatlerinizi paylaşabilir misiniz?',
  '',
  'İlginiz için şimdiden teşekkür ederim.',
  '',
  WHATSAPP_WEBSITE_FOOTER,
].join('\n')

export function getWhatsAppUrl(message = WHATSAPP_DEFAULT_MESSAGE) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const WHATSAPP_URL = getWhatsAppUrl()

function formatAppointmentDate(dateStr) {
  if (!dateStr) return '-'
  const date = new Date(`${dateStr}T12:00:00`)
  return date.toLocaleDateString('tr-TR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

function formatAppointmentTime(timeStr) {
  if (!timeStr) return '-'
  return timeStr.slice(0, 5)
}

export function buildWhatsAppAppointmentMessage({ name, phone, date, time, message }) {
  const lines = [
    'Merhaba Anka Sanat Kadın Kuaförü,',
    '',
    'Web siteniz üzerinden randevu oluşturmak istiyorum.',
    '',
    `Ad Soyad: ${name}`,
    `Telefon: ${phone}`,
    `Tarih: ${formatAppointmentDate(date)}`,
    `Saat: ${formatAppointmentTime(time)}`,
  ]

  if (message) {
    lines.push('', `Not: ${message}`)
  }

  lines.push('', 'Uygunluğunuzu teyit edebilir misiniz?', 'Teşekkürler.', '', WHATSAPP_WEBSITE_FOOTER)

  return lines.join('\n')
}

export function getWhatsAppAppointmentUrl(formData) {
  const text = buildWhatsAppAppointmentMessage(formData)
  return getWhatsAppUrl(text)
}


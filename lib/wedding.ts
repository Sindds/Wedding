const ADDRESS = 'Саратов, ул. Волновая, 18'

export const WEDDING = {
  partnerA:   'Дмитрий',
  partnerB:   'Марина',
  dateISO:    '2026-12-12',
  dateHuman:  '12 декабря 2026',
  year:       2026,
  /** Месяц для календаря: 0 — январь … 11 — декабрь */
  monthIndex: 11,
  monthName:  'Декабрь',
  day:        12,
  weekday:    'суббота',
  timeISO:    '16:00',
  venue:      'Частный дом',
  address:    ADDRESS,
  mapUrl:     `https://yandex.ru/maps/?text=${encodeURIComponent(ADDRESS)}`,
  photoSrc:   '/photo.webp',
  photoAlt:   'Наше фото: Дмитрий и Марина',
  housePhotoSrc: '/house.webp',
  housePhotoAlt: 'Дом, где пройдёт праздник',
  housePhotoWidth: 1200,
  housePhotoHeight: 716,
} as const

// Fictional hype spots. Index must match `restaurant` (0–11) from get_round().
// Cover photos: free Unsplash License, credited on the cover.
export const RESTAURANTS = [
  { tint: '#EADBC0', rating: 4.81, reviews: 12873,
    photo: { id: 'photo-1681511230174-b25ba99779e8', by: 'Jeremy Yap', user: 'jeremyyappy' },
    ko: { name: '성수 소금빵 연구소', cat: '베이커리', area: '서울 성동구 성수동2가' },
    en: { name: 'Seongsu Salt Bread Lab', cat: 'Bakery', area: 'Seongsu-dong, Seongdong-gu, Seoul' } },
  { tint: '#F3D9C9', rating: 4.62, reviews: 8421,
    photo: { id: 'photo-1590189182193-1fd44f2b4048', by: 'The Creativv', user: 'thecreativv' },
    ko: { name: '을지로 골뱅이 노포', cat: '호프, 요리주점', area: '서울 중구 을지로3가' },
    en: { name: 'Euljiro Sea Snail Pub', cat: 'Pub', area: 'Euljiro 3-ga, Jung-gu, Seoul' } },
  { tint: '#DCE6E2', rating: 4.93, reviews: 3105,
    photo: { id: 'photo-1681270507609-e2a5f21969b0', by: 'Lucas Law', user: 'lucaslaw__' },
    ko: { name: '망원 오마카세 하루', cat: '일식, 오마카세', area: '서울 마포구 망원동' },
    en: { name: 'Omakase Haru Mangwon', cat: 'Japanese, omakase', area: 'Mangwon-dong, Mapo-gu, Seoul' } },
  { tint: '#F6E3B4', rating: 4.77, reviews: 6650,
    photo: { id: 'photo-1481931098730-318b6f776db0', by: 'Brooke Lark', user: 'brookelark' },
    ko: { name: '한남 생면 파스타바', cat: '이탈리아음식', area: '서울 용산구 한남동' },
    en: { name: 'Hannam Fresh Pasta Bar', cat: 'Italian', area: 'Hannam-dong, Yongsan-gu, Seoul' } },
  { tint: '#F7CFCB', rating: 4.55, reviews: 15210,
    photo: { id: 'photo-1562403492-454d4b075cac', by: 'Ruthy Yang', user: 'ruthyyang' },
    ko: { name: '연남 마라 공방', cat: '중식, 마라탕', area: '서울 마포구 연남동' },
    en: { name: 'Yeonnam Mala Workshop', cat: 'Chinese, malatang', area: 'Yeonnam-dong, Mapo-gu, Seoul' } },
  { tint: '#E5DDF0', rating: 4.70, reviews: 9930,
    photo: { id: 'photo-1778448482222-4efa1989ee47', by: 'Shoeib Abolhassani', user: 'shoeibabhn' },
    ko: { name: '익선 한옥 디저트', cat: '카페, 디저트', area: '서울 종로구 익선동' },
    en: { name: 'Ikseon Hanok Desserts', cat: 'Café, desserts', area: 'Ikseon-dong, Jongno-gu, Seoul' } },
  { tint: '#E9D3D3', rating: 4.88, reviews: 2276,
    photo: { id: 'photo-1680169160498-388a40392d19', by: 'Aldino Hartan Putra', user: 'dinoseus' },
    ko: { name: '압구정 와규 다이닝', cat: '소고기구이', area: '서울 강남구 압구정동' },
    en: { name: 'Apgujeong Wagyu Dining', cat: 'Beef barbecue', area: 'Apgujeong-dong, Gangnam-gu, Seoul' } },
  { tint: '#EFE9DA', rating: 4.66, reviews: 20418,
    photo: { id: 'photo-1555232967-53f6f9d380ed', by: 'Max Oh', user: 'maxoh' },
    ko: { name: '서촌 손칼국수', cat: '칼국수, 만두', area: '서울 종로구 체부동' },
    en: { name: 'Seochon Handmade Kalguksu', cat: 'Kalguksu, dumplings', area: 'Chebu-dong, Jongno-gu, Seoul' } },
  { tint: '#E3EBCB', rating: 4.58, reviews: 31877,
    photo: { id: 'photo-1570365473297-4a454f76ff0e', by: 'Robson Hatsukami Morgan', user: 'robsonhmorgan' },
    ko: { name: '광장 녹두 빈대떡', cat: '전, 빈대떡', area: '서울 종로구 예지동' },
    en: { name: 'Gwangjang Mung Bean Pancakes', cat: 'Korean pancakes', area: 'Yeji-dong, Jongno-gu, Seoul' } },
  { tint: '#F9DCC4', rating: 4.73, reviews: 7712,
    photo: { id: 'photo-1688246780164-00c01647e78c', by: 'Fábio Alves', user: 'barncreative' },
    ko: { name: '합정 스매시버거 랩', cat: '햄버거', area: '서울 마포구 합정동' },
    en: { name: 'Hapjeong Smash Burger Lab', cat: 'Burgers', area: 'Hapjeong-dong, Mapo-gu, Seoul' } },
  { tint: '#DDE7F3', rating: 4.84, reviews: 11054,
    photo: { id: 'photo-1598187063081-02e97620b226', by: 'Hiroshi Tsubono', user: 'hiro7jp' },
    ko: { name: '삼청 우유 팥빙수', cat: '빙수, 디저트', area: '서울 종로구 삼청동' },
    en: { name: 'Samcheong Milk Bingsu', cat: 'Bingsu, desserts', area: 'Samcheong-dong, Jongno-gu, Seoul' } },
  { tint: '#E2E2E2', rating: 4.69, reviews: 5389,
    photo: { id: 'photo-1550388341-d3d5ac2a724e', by: 'SJ', user: 'uxsj_ph' },
    ko: { name: '제주 흑돼지 서울점', cat: '돼지고기구이', area: '서울 동작구 노량진동' },
    en: { name: 'Jeju Black Pork Seoul', cat: 'Pork barbecue', area: 'Noryangjin-dong, Dongjak-gu, Seoul' } },
]

// 22 time slots, 11:00 – 21:30. Index must match `time_index` (0–21).
export const TIMES = Array.from({ length: 22 }, (_, i) => {
  const mins = 11 * 60 + i * 30
  const h = Math.floor(mins / 60)
  const m = mins % 60
  return {
    index: i,
    pm: h >= 12,
    label: `${h > 12 ? h - 12 : h}:${String(m).padStart(2, '0')}`,
  }
})

export function photoUrl(photo, width) {
  return `https://images.unsplash.com/${photo.id}?w=${width}&h=${Math.round(width * 0.42)}&fit=crop&auto=format&q=70`
}

// Unsplash asks for credit links that carry utm parameters
export function creditLinks(photo) {
  const utm = '?utm_source=reservation_war&utm_medium=referral'
  return { author: `https://unsplash.com/@${photo.user}${utm}`, site: `https://unsplash.com/${utm}` }
}

export const WINDOW_DAYS = 14

const KST = 9 * 3600 * 1000

// Calendar day in Korea for a UTC timestamp
export function kstDay(ms) {
  const d = new Date(ms + KST)
  return { y: d.getUTCFullYear(), m: d.getUTCMonth(), d: d.getUTCDate() }
}

export function addDays({ y, m, d }, k) {
  const t = new Date(Date.UTC(y, m, d + k))
  return { y: t.getUTCFullYear(), m: t.getUTCMonth(), d: t.getUTCDate(), dow: t.getUTCDay() }
}

export const dayKey = ({ y, m, d }) =>
  `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`

export function kstClock(ms, withCentis = false) {
  const d = new Date(ms + KST)
  const p = (n) => String(n).padStart(2, '0')
  const base = `${p(d.getUTCHours())}:${p(d.getUTCMinutes())}:${p(d.getUTCSeconds())}`
  return withCentis ? `${base}.${p(Math.floor(d.getUTCMilliseconds() / 10))}` : base
}

export function countdown(ms) {
  const s = Math.max(0, Math.ceil(ms / 1000))
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`
}

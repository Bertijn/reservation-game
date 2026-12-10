// All interface text, English and Korean.
const MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export const STRINGS = {
  en: {
    htmlLang: 'en',
    title: 'Reservation War: the table is gone in one second',
    brand: 'Reservation War',
    badge: 'R',
    langSwitch: '한국어',
    langSwitchLabel: 'Switch to Korean',

    // Clock bar
    serverTime: 'Server time',
    nextOpen: 'Next opening',
    opened: 'Open!',
    myBookings: 'My bookings',
    myBookingsTitle: 'How many tables you have booked',
    ticker: (name, s) => <><strong>{name}</strong> booked a table in {s}</>,
    secs: (ms) => `${(ms / 1000).toFixed(3)}s`,

    // Shop
    nickChange: 'Change nickname',
    nickEmpty: 'Nickname',
    reviews: (n) => `${n.toLocaleString('en-US')} visitor reviews`,
    photoBy: 'Photo by',
    photoOn: 'on',

    // Status notices
    loading: 'Loading the booking page',
    staleTitle: 'A new table may be open',
    staleBody: 'Refresh now. Whoever books first gets it.',
    wonTitle: 'You booked this round',
    wonBody: (clock, left) => `Next opening at ${clock} (${left} left)`,
    fullTitle: 'Fully booked',
    fullBody: (who, clock) => `Booked by ${who}. Next opening at ${clock}.`,
    winnerItem: (name, s) => `${name} (${s})`,
    openTitle: 'One table available now',
    openBody: 'Pick the date, time and party size, then confirm before anyone else does.',

    // Steps
    dateStep: 'Select a date',
    timeStep: 'Select a time',
    timeHint: 'Select a date first.',
    am: 'AM',
    pm: 'PM',
    timeFull: 'Full',
    partyStep: 'Party size',
    adults: 'Adults',
    partyHint: (n) => `This table is for ${n} people.`,
    partyLess: 'Fewer people',
    partyMore: 'More people',
    agreeStep: 'Terms',
    agreeReq: '[Required]',
    agreeText: 'I accept the no-show penalty if I cancel',
    dowShort: ['S', 'M', 'T', 'W', 'T', 'F', 'S'],
    dowName: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    month: (y, m) => `${MONTHS_EN[m]} ${y}`,
    monthRange: (y1, m1, y2, m2) => (y1 === y2 ? `${MONTHS_EN[m1]} – ${MONTHS_EN[m2]} ${y2}` : `${MONTHS_EN[m1]} ${y1} – ${MONTHS_EN[m2]} ${y2}`),
    dayLabel: (m, d, avail) => `${MONTHS_EN[m]} ${d}, ${avail ? 'available' : 'full'}`,
    prettyDate: (m, d, dow) => `${dow}, ${MONTHS_EN[m]} ${d}`,
    timeText: (t) => `${t.label} ${t.pm ? 'PM' : 'AM'}`,

    // Buttons
    refresh: 'Refresh',
    book: 'Agree and book',
    booking: 'Booking…',

    // Leaderboard
    boardTitle: 'Hall of fame',
    tabWins: 'Most bookings',
    tabFast: 'Fastest',
    boardError: "Couldn't load the rankings.",
    boardEmpty: 'Nobody has booked a table yet. Be the first.',
    winsVal: (n) => <><b>{n}</b> {n === 1 ? 'booking' : 'bookings'}</>,
    best: (s) => `best ${s}`,

    // How to play
    howTitle: 'How to play',
    every: (sec) => (sec % 60 === 0 ? `every ${sec / 60 === 1 ? 'minute' : `${sec / 60} minutes`}` : `every ${sec} seconds`),
    how: (every) => [
      <>A table opens at a popular restaurant {every}.</>,
      <>When the countdown ends, press <b>Refresh</b> to see the open table.</>,
      <>Find the open date and time, match the party size and accept the terms.</>,
      <>The first person to confirm the booking scores 1 point.</>,
    ],

    // Nickname sheet
    nickTitle: 'Choose a nickname',
    nickBody: 'This is the name shown in the hall of fame.',
    nickPlaceholder: 'e.g. BookingKing',
    start: 'Start',

    // Result sheets
    confirmed: 'Booking confirmed',
    rDate: 'Date',
    rParty: 'Party',
    rSpeed: 'Booking speed',
    rPartyVal: (n) => `${n} adults`,
    rScore: (n) => `+1 point! You've made ${n} ${n === 1 ? 'booking' : 'bookings'} so far.`,
    ok: 'OK',
    errors: {
      connect: ['Couldn\'t reach the server', () => 'Check your internet connection, then refresh.'],
      send: ['Couldn\'t send your booking', () => 'The connection dropped. Refresh and try again.'],
      full: ['This table is already booked', (p) => p.name
        ? `${p.name} booked it in ${p.secs}. Try again at the next opening.`
        : 'Someone else booked it first. Try again at the next opening.'],
      wrong_choice: ['The booking details don\'t match', (p) => `This table only takes bookings for ${p.party} people. Change the party size and book again.`],
      expired: ['This round has ended', () => 'A new table has opened. Refresh to try again.'],
      already_claimed: ['You already booked this round', () => 'You can book once per round. Wait for the next opening.'],
      other: ['Couldn\'t make the booking', () => 'Check your nickname and try again.'],
    },
  },

  ko: {
    htmlLang: 'ko',
    title: '예약전쟁 — 1초 만에 마감되는 예약 게임',
    brand: '예약전쟁',
    badge: '예',
    langSwitch: 'English',
    langSwitchLabel: '영어로 보기',

    serverTime: '서버 시간',
    nextOpen: '다음 오픈',
    opened: '오픈!',
    myBookings: '내 예약',
    myBookingsTitle: '내 예약 성공 횟수',
    ticker: (name, s) => <><strong>{name}</strong>님이 {s} 만에 예약했어요</>,
    secs: (ms) => `${(ms / 1000).toFixed(3)}초`,

    nickChange: '닉네임 변경',
    nickEmpty: '닉네임',
    reviews: (n) => `방문자 리뷰 ${n.toLocaleString('ko-KR')}`,
    photoBy: '사진:',
    photoOn: '/',

    loading: '예약 정보를 불러오는 중이에요',
    staleTitle: '새 예약이 열렸을 수 있어요',
    staleBody: '지금 새로고침하세요. 먼저 예약하는 사람이 가져가요.',
    wonTitle: '이번 회차 예약 완료',
    wonBody: (clock, left) => `다음 오픈 ${clock} (${left} 남음)`,
    fullTitle: '예약이 모두 마감되었어요',
    fullBody: (who, clock) => `${who}. 다음 오픈은 ${clock}이에요.`,
    winnerItem: (name, s) => `${name}님 ${s}`,
    openTitle: '지금 1자리 예약 가능',
    openBody: '날짜, 시간, 인원을 고르고 가장 먼저 예약을 확정하세요.',

    dateStep: '날짜 선택',
    timeStep: '시간 선택',
    timeHint: '날짜를 먼저 선택하세요.',
    am: '오전',
    pm: '오후',
    timeFull: '마감',
    partyStep: '인원',
    adults: '성인',
    partyHint: (n) => `이 자리는 ${n}명 테이블이에요.`,
    partyLess: '인원 줄이기',
    partyMore: '인원 늘리기',
    agreeStep: '약관 동의',
    agreeReq: '[필수]',
    agreeText: '예약 취소 시 노쇼 패널티에 동의합니다',
    dowShort: ['일', '월', '화', '수', '목', '금', '토'],
    dowName: ['일', '월', '화', '수', '목', '금', '토'],
    month: (y, m) => `${y}.${m + 1}`,
    monthRange: (y1, m1, y2, m2) => (y1 === y2 ? `${y1}.${m1 + 1} – ${m2 + 1}` : `${y1}.${m1 + 1} – ${y2}.${m2 + 1}`),
    dayLabel: (m, d, avail) => `${m + 1}월 ${d}일 ${avail ? '예약 가능' : '마감'}`,
    prettyDate: (m, d, dow) => `${m + 1}월 ${d}일 (${dow})`,
    timeText: (t) => `${t.pm ? '오후' : '오전'} ${t.label}`,

    refresh: '새로고침',
    book: '동의하고 예약하기',
    booking: '예약 중…',

    boardTitle: '명예의 전당',
    tabWins: '최다 예약',
    tabFast: '최단 시간',
    boardError: '순위를 불러오지 못했어요.',
    boardEmpty: '아직 아무도 예약하지 못했어요. 첫 번째 주인공이 되어 보세요.',
    winsVal: (n) => <><b>{n}</b>회</>,
    best: (s) => `최고 ${s}`,

    howTitle: '게임 방법',
    every: (sec) => (sec % 60 === 0 ? `${sec / 60}분마다` : `${sec}초마다`),
    how: (every) => [
      <>{every} 인기 맛집에 자리가 하나 열려요.</>,
      <>카운트다운이 끝나면 <b>새로고침</b>을 눌러야 자리가 보여요.</>,
      <>열린 날짜와 시간을 찾고, 인원을 맞추고, 약관에 동의하세요.</>,
      <>가장 먼저 예약을 확정한 사람이 1점을 가져가요.</>,
    ],

    nickTitle: '닉네임을 정하세요',
    nickBody: '명예의 전당에 이 이름으로 올라가요.',
    nickPlaceholder: '예: 예약의신',
    start: '시작하기',

    confirmed: '예약 확정',
    rDate: '일시',
    rParty: '인원',
    rSpeed: '예약 속도',
    rPartyVal: (n) => `성인 ${n}명`,
    rScore: (n) => `+1점! 지금까지 ${n}번 예약에 성공했어요`,
    ok: '확인',
    errors: {
      connect: ['서버에 연결하지 못했어요', () => '인터넷 연결을 확인한 뒤 새로고침해 주세요.'],
      send: ['예약을 보내지 못했어요', () => '연결이 끊겼어요. 새로고침한 뒤 다시 시도해 주세요.'],
      full: ['이미 마감된 예약이에요', (p) => p.name
        ? `${p.name}님이 ${p.secs} 만에 예약했어요. 다음 오픈을 노려 보세요.`
        : '다른 사람이 먼저 예약했어요. 다음 오픈을 노려 보세요.'],
      wrong_choice: ['예약 정보가 맞지 않아요', (p) => `이번 자리는 ${p.party}명 예약만 받아요. 인원을 바꾼 뒤 다시 예약해 주세요.`],
      expired: ['이번 회차가 끝났어요', () => '새 예약이 열렸어요. 새로고침해서 다시 도전하세요.'],
      already_claimed: ['이미 예약했어요', () => '한 회차에 한 번만 예약할 수 있어요. 다음 오픈을 기다려 주세요.'],
      other: ['예약하지 못했어요', () => '닉네임을 확인한 뒤 다시 시도해 주세요.'],
    },
  },
}

export function initialLang() {
  const saved = localStorage.getItem('rw_lang')
  return saved === 'ko' || saved === 'en' ? saved : 'en'
}

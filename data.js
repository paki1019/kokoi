// 여행 데이터. 내용 수정은 이 파일만 고치면 된다.

const TRIP = {
  start: '2027-01-02T00:00:00+09:00',
};

// 멤버 코드네임
const MEMBERS = ['코1', '코2', '이1'];

// 프라이빗 메모 (Notion). 민감정보·현지 메모는 사이트가 아니라 여기에
const PRIVATE_NOTE_URL = 'https://app.notion.com/p/f35cc46d5f5382e0ac62013894bae959?v=69bcc46d5f538327a88e88d7a1b4f5bc';

// 체크리스트: 그룹별 항목. id 는 체크 저장 키로 쓰이므로 바꾸지 않는다. guide 는 가이드 탭 링크 (선택)
const PACKING = [
  {
    group: '미리 할 일',
    // 시간순. 괄호 안은 권장 시점
    items: [
      { id: 'tw-card', label: '트래블월렛 카드 발급 (지금, 코1 · 배송 5영업일)', guide: '#g-wallet' },
      { id: 'insurance', label: '여행자 보험 (출발 2주 전)' },
      { id: 'esim', label: 'eSIM 구매 (출발 1주 전)' },
      { id: 'vjw', label: 'Visit Japan Web 등록 · QR 캡처 (출발 3일 전)', guide: '#g-vjw' },
      { id: 'stay-mail', label: '숙소 출입문 비밀번호 수신 확인 (출발 2일 전, 예약자)' },
      { id: 'flight-check', label: '오는 편 편명 · 시간 확인 (12.31, 예약 메일)' },
      { id: 'checkin', label: '체크인: 코1 · 이1 피치는 온라인 불가 → 공항 카운터 · 코2 티웨이는 앱 확인 (출발 하루 전)' },
    ],
  },
  {
    group: '챙길 것',
    items: [
      { id: 'passport', label: '여권 (유효기간 6개월 이상)' },
      { id: 'card', label: '트래블월렛 카드' },
      { id: 'phone', label: '휴대폰 · 충전기 · 보조배터리' },
      { id: 'adapter', label: '돼지코 (A타입, 110V)' },
      { id: 'outer', label: '겉옷 (1월 오사카 평균 3 ~ 10℃)' },
      { id: 'meds', label: '상비약' },
    ],
  },
];

// 집합 · 해산 장소: 간사이공항역 난카이선 개찰구
const MEET_MAP = 'https://www.google.com/maps/search/?api=1&query=%E5%8D%97%E6%B5%B7+%E9%96%A2%E8%A5%BF%E7%A9%BA%E6%B8%AF%E9%A7%85+%E6%94%B9%E6%9C%AD';

// 목적지 지도 (구글 지도 검색)
const STAY_MAP = 'https://www.google.com/maps/search/?api=1&query=BON+Condo+Namba+Nipponbashi+1-8-17+Nipponbashi+Chuo-ku+Osaka';
const NAMBA_MAP = 'https://www.google.com/maps/search/?api=1&query=%E5%8D%97%E6%B5%B7+%E3%81%AA%E3%82%93%E3%81%B0%E9%A7%85';
const RINKU_STATION_MAP = 'https://www.google.com/maps/search/?api=1&query=%E3%82%8A%E3%82%93%E3%81%8F%E3%81%86%E3%82%BF%E3%82%A6%E3%83%B3%E9%A7%85';
const OUTLET_MAP = 'https://www.google.com/maps/search/?api=1&query=%E3%82%8A%E3%82%93%E3%81%8F%E3%81%86%E3%83%97%E3%83%AC%E3%83%9F%E3%82%A2%E3%83%A0%E3%83%BB%E3%82%A2%E3%82%A6%E3%83%88%E3%83%AC%E3%83%83%E3%83%88';
const DONKI_MAP = 'https://www.google.com/maps/search/?api=1&query=%E3%83%89%E3%83%B3%E3%83%BB%E3%82%AD%E3%83%9B%E3%83%BC%E3%83%86+%E3%82%8A%E3%82%93%E3%81%8F%E3%81%86%E5%BA%97';
const NIPPONBASHI_MAP = 'https://www.google.com/maps/search/?api=1&query=%E6%97%A5%E6%9C%AC%E6%A9%8B%E9%A7%85+%E5%A4%A7%E9%98%AA';
const FUSHIMI_MAP = 'https://www.google.com/maps/search/?api=1&query=%E4%BC%8F%E8%A6%8B%E7%A8%B2%E8%8D%B7%E5%A4%A7%E7%A4%BE';
const KIYOMIZU_MAP = 'https://www.google.com/maps/search/?api=1&query=%E6%B8%85%E6%B0%B4%E5%AF%BA';
const GION_MAP = 'https://www.google.com/maps/search/?api=1&query=%E5%85%AB%E5%9D%82%E7%A5%9E%E7%A4%BE';
const KNOT_MAP = 'https://www.google.com/maps/search/?api=1&query=Maker%27s+Watch+Knot+%E3%81%AA%E3%82%93%E3%81%B0%E3%83%91%E3%83%BC%E3%82%AF%E3%82%B9%E3%82%AE%E3%83%A3%E3%83%A9%E3%83%AA%E3%83%BC%E3%82%B7%E3%83%A7%E3%83%83%E3%83%97';
const WATCH_SQUARE_MAP = 'https://www.google.com/maps/search/?api=1&query=WATCH+SQUARE+%E3%82%A8%E3%83%87%E3%82%A3%E3%82%AA%E3%83%B3%E3%81%AA%E3%82%93%E3%81%B0%E6%9C%AC%E5%BA%97';
const BIC_NAMBA_MAP = 'https://www.google.com/maps/search/?api=1&query=%E3%83%93%E3%83%83%E3%82%AF%E3%82%AB%E3%83%A1%E3%83%A9+%E3%81%AA%E3%82%93%E3%81%B0%E5%BA%97';
const ANIMATE_MAP = 'https://www.google.com/maps/search/?api=1&query=%E3%82%A2%E3%83%8B%E3%83%A1%E3%82%A4%E3%83%88%E5%A4%A7%E9%98%AA%E6%97%A5%E6%9C%AC%E6%A9%8B';
const POTR_NAMBA_MAP = 'https://www.google.com/maps/search/?api=1&query=POTR+NAMBA';
const PORTER_KYOTO_MAP = 'https://www.google.com/maps/search/?api=1&query=PORTER+EXCHANGE+KYOTO';
const PORTER_STAND_KYOTO_MAP = 'https://www.google.com/maps/search/?api=1&query=PORTER+STAND+KYOTO';
const NISHIKI_MAP = 'https://www.google.com/maps/search/?api=1&query=%E9%8C%A6%E5%B8%82%E5%A0%B4';
const GIONSHIJO_MAP = 'https://www.google.com/maps/search/?api=1&query=%E4%BA%AC%E9%98%AA+%E7%A5%87%E5%9C%92%E5%9B%9B%E6%9D%A1%E9%A7%85';
const DOTONBORI_MAP = 'https://www.google.com/maps/search/?api=1&query=%E9%81%93%E9%A0%93%E5%A0%80';
const KINTETSU_NIPPONBASHI_MAP = 'https://www.google.com/maps/search/?api=1&query=%E8%BF%91%E9%89%84%E6%97%A5%E6%9C%AC%E6%A9%8B%E9%A7%85';
const NARA_PARK_MAP = 'https://www.google.com/maps/search/?api=1&query=%E5%A5%88%E8%89%AF%E5%85%AC%E5%9C%92';
const KOFUKUJI_MAP = 'https://www.google.com/maps/search/?api=1&query=%E8%88%88%E7%A6%8F%E5%AF%BA';
const TODAIJI_MAP = 'https://www.google.com/maps/search/?api=1&query=%E6%9D%B1%E5%A4%A7%E5%AF%BA+%E5%A4%A7%E4%BB%8F%E6%AE%BF';
const KASUGA_MAP = 'https://www.google.com/maps/search/?api=1&query=%E6%98%A5%E6%97%A5%E5%A4%A7%E7%A4%BE';
const NARAMACHI_MAP = 'https://www.google.com/maps/search/?api=1&query=%E3%81%AA%E3%82%89%E3%81%BE%E3%81%A1';
const KINTETSU_NARA_MAP = 'https://www.google.com/maps/search/?api=1&query=%E8%BF%91%E9%89%84%E5%A5%88%E8%89%AF%E9%A7%85';
const KAIYUKAN_MAP = 'https://www.google.com/maps/search/?api=1&query=%E6%B5%B7%E9%81%8A%E9%A4%A8';
const OSAKAKO_MAP = 'https://www.google.com/maps/search/?api=1&query=%E5%A4%A7%E9%98%AA%E6%B8%AF%E9%A7%85';
const TEMPOZAN_MAP = 'https://www.google.com/maps/search/?api=1&query=%E5%A4%A9%E4%BF%9D%E5%B1%B1%E3%83%9E%E3%83%BC%E3%82%B1%E3%83%83%E3%83%88%E3%83%97%E3%83%AC%E3%83%BC%E3%82%B9';
const FERRIS_MAP = 'https://www.google.com/maps/search/?api=1&query=%E5%A4%A9%E4%BF%9D%E5%B1%B1%E5%A4%A7%E8%A6%B3%E8%A6%A7%E8%BB%8A';
const KUROFUNE_MAP = 'https://maps.app.goo.gl/PuFcE52hLrw4FQUUA';
const CHIBO_MAP = 'https://maps.google.com/?cid=11501133523050428879';
const DOGUYASUJI_MAP = 'https://www.google.com/maps/search/?api=1&query=%E5%8D%83%E6%97%A5%E5%89%8D%E9%81%93%E5%85%B7%E5%B1%8B%E7%AD%8B%E5%95%86%E5%BA%97%E8%A1%97';
const KUROMON_MAP = 'https://www.google.com/maps/search/?api=1&query=%E9%BB%92%E9%96%80%E5%B8%82%E5%A0%B4';
const TATEDACHI_MAP = 'https://www.google.com/maps/place/%EC%95%BC%ED%82%A4%ED%86%A0%EB%A6%AC+%EB%8B%A4%ED%85%8C%EB%8B%A4%EC%B9%98/data=!4m6!3m5!1s0x6000e783e98e0b29:0x6edb7e5f493ab96f!8m2!3d34.6663319!4d135.5049399!16s%2Fg%2F11s4rp39kw';
const BEATCAFE_MAP = 'https://www.google.com/maps/place/BEAT+CAFE+MIXX/data=!4m6!3m5!1s0x6000e714bb2c4c11:0xbdabc7e616939ec0!8m2!3d34.6675741!4d135.502213!16s%2Fg%2F12qg6pp_y';
const TAYUTAYU_MAP = 'https://www.google.com/maps/place/%EA%BC%AC%EC%B9%98%EA%B5%AC%EC%9D%B4+%EC%95%BC%ED%82%A4%EB%8F%88%EC%95%BC%ED%83%80%EC%9C%A0%ED%83%80%EC%9C%A0/data=!4m6!3m5!1s0x6000e76addf2768d:0x1c9d06f1f4b008ef!8m2!3d34.6668229!4d135.5043365!16s%2Fg%2F1tghd0lz';
const ARATA_MAP = 'https://www.google.com/maps/place/%EB%8F%88%EC%B9%B4%EC%B8%A0+%EC%83%A4%EB%B8%8C%EC%83%A4%EB%B8%8C+%EC%95%84%EB%9D%BC%ED%83%80/data=!4m6!3m5!1s0x6000e7c6e506136d:0x46728fde210c9dc0!8m2!3d34.6662898!4d135.5056251!16s%2Fg%2F11mdgh0326';
const SASHISU_MAP = 'https://www.google.com/maps/place/%EC%8A%A4%EC%8B%9C+%EC%82%AC%EC%B9%B4%EB%B0%94+%EC%82%AC%EC%8B%9C%EC%8A%A4+%EB%82%9C%EB%B0%94%EC%A0%90/data=!4m6!3m5!1s0x6000e791ae3ef6d5:0xf11e06ef59ef7ffe!8m2!3d34.6670162!4d135.5051444!16s%2Fg%2F11t582pdt2';
const AJINOYA_MAP = 'https://www.google.com/maps/place/%EC%95%84%EC%A7%80%EB%85%B8%EC%95%BC+%EC%98%A4%EC%BD%94%EB%85%B8%EB%AF%B8%EC%95%BC%EB%81%BC/data=!4m6!3m5!1s0x6000e71370f515bd:0xbc2902b4000717ce!8m2!3d34.668065!4d135.500976!16s%2Fg%2F1w2ytsk3';
const TOYOTEI_MAP = 'https://www.google.com/maps/search/?api=1&query=%E3%82%B0%E3%83%AA%E3%83%AB%E3%82%AD%E3%83%A3%E3%83%94%E3%82%BF%E3%83%AB%E6%9D%B1%E6%B4%8B%E4%BA%AD%20%E3%81%AA%E3%82%93%E3%81%B0%E5%BA%97';
const DARUMA_MAP = 'https://www.google.com/maps/search/?api=1&query=%E5%85%83%E7%A5%96%E4%B8%B2%E3%81%8B%E3%81%A4%20%E3%81%A0%E3%82%8B%E3%81%BE%20%E9%81%93%E9%A0%93%E5%A0%80%E5%BA%97';
const JUHACHIBAN_MAP = 'https://www.google.com/maps/search/?api=1&query=%E3%81%9F%E3%81%93%E7%84%BC%E5%8D%81%E5%85%AB%E7%95%AA%20%E9%81%93%E9%A0%93%E5%A0%80%E5%BA%97';
const TSURUTONTAN_MAP = 'https://www.google.com/maps/search/?api=1&query=%E3%81%A4%E3%82%8B%E3%81%A8%E3%82%93%E3%81%9F%E3%82%93%20%E5%AE%97%E5%8F%B3%E8%A1%9B%E9%96%80%E7%94%BA%E5%BA%97';
const UNOTAKE_MAP = 'https://www.google.com/maps/search/?api=1&query=%E3%81%8B%E3%81%99%E3%81%86%E3%81%A9%E3%82%93%20%E3%81%86%E3%81%AE%E3%81%9F%E3%81%91%20%E8%A5%BF%E5%BF%83%E6%96%8E%E6%A9%8B';
const WAKAKUSA_CURRY_MAP = 'https://www.google.com/maps/search/?api=1&query=%E8%8B%A5%E8%8D%89%E3%82%AB%E3%83%AC%E3%83%BC%E6%9C%AC%E8%88%97';
const MENYA_K_MAP = 'https://www.google.com/maps/search/?api=1&query=%E9%BA%BA%E5%B1%8B+K+%E5%A5%88%E8%89%AF';
const SHIZUKA_MAP = 'https://www.google.com/maps/search/?api=1&query=%E5%BF%97%E6%B4%A5%E9%A6%99%20%E5%85%AC%E5%9C%92%E5%BA%97%20%E5%A5%88%E8%89%AF';
const ICHIJO_MAP = 'https://www.google.com/maps/search/?api=1&query=%E4%B8%80%E6%9D%A1%20%E6%9D%B1%E5%90%91%E9%80%9A%E5%BA%97%20%E5%A5%88%E8%89%AF';
const TSUNOFURI_MAP = 'https://www.google.com/maps/search/?api=1&query=%E3%81%A4%E3%81%AE%E3%81%B5%E3%82%8A%20%E5%A5%88%E8%89%AF';

// 여러 끼니에 후보로 들어가는 가게
const SASHISU = {
  title: '스시 · 스시 사카바 사시스 난바점',
  lines: [
    '대중 스시 술집 · 난바워크 지하상가 · 닛폰바시역 근처',
    '평소 11:00 – 22:00 · 음식 주문 마감 21:00',
    '01.02 11:00 – 20:00 단축 영업 (난바워크 연초 일정)',
  ],
  map: SASHISU_MAP,
};
const TOGETSU_MAP = 'https://www.google.com/maps/search/?api=1&query=%E6%B8%A1%E6%9C%88%E6%A9%8B+%E5%B5%90%E5%B1%B1';
const TENRYUJI_MAP = 'https://www.google.com/maps/search/?api=1&query=%E5%A4%A9%E9%BE%8D%E5%AF%BA+%E6%9B%B9%E6%BA%90%E6%B1%A0%E5%BA%AD%E5%9C%92';
const CHIKURIN_MAP = 'https://www.google.com/maps/search/?api=1&query=%E5%B5%90%E5%B1%B1+%E7%AB%B9%E6%9E%97%E3%81%AE%E5%B0%8F%E5%BE%84';
const HANKYU_ARASHIYAMA_MAP = 'https://www.google.com/maps/search/?api=1&query=%E9%98%AA%E6%80%A5+%E5%B5%90%E5%B1%B1%E9%A7%85';
const KAWARAMACHI_MAP = 'https://www.google.com/maps/search/?api=1&query=%E4%BA%AC%E9%83%BD%E6%B2%B3%E5%8E%9F%E7%94%BA%E9%A7%85';
const KIYOMIZUGOJO_MAP = 'https://www.google.com/maps/search/?api=1&query=%E4%BA%AC%E9%98%AA+%E6%B8%85%E6%B0%B4%E4%BA%94%E6%9D%A1%E9%A7%85';
const SANNENZAKA_MAP = 'https://www.google.com/maps/search/?api=1&query=%E7%94%A3%E5%AF%A7%E5%9D%82+%E4%BA%8C%E5%B9%B4%E5%9D%82';
const HANAMIKOJI_MAP = 'https://www.google.com/maps/search/?api=1&query=%E7%A5%87%E5%9C%92+%E8%8A%B1%E8%A6%8B%E5%B0%8F%E8%B7%AF%E9%80%9A';
const IKKYU_MAP = 'https://maps.app.goo.gl/LWf8UqkQnHZgzcox8';
const MUGE_MAP = 'https://maps.app.goo.gl/7Ebjk4hMobuUaQ2G8';
const ONSEN_MAP = 'https://www.google.com/maps/search/?api=1&query=%E5%A4%A9%E7%84%B6%E6%B8%A9%E6%B3%89+%E6%B3%89%E5%B7%9E%E3%81%AE%E6%B9%AF+%E9%96%A2%E8%A5%BF%E7%A9%BA%E6%B8%AF';

// 가이드 (Notion). 시내 이동: 간사이공항역 → 숙소
// 구글 지도 대중교통 경로 링크 (출발 시각은 지정 불가 · 누른 시점 기준)
const route = (from, to) => `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(from)}&destination=${encodeURIComponent(to)}&travelmode=transit`;
const CITY_GUIDE = 'https://app.notion.com/p/41acc46d5f5381d188bcd56444408b50';
const RINKU_GUIDE = 'https://app.notion.com/p/41bcc46d5f538186acf4fffcef387d97';
const DONKI_GUIDE = 'https://app.notion.com/p/41bcc46d5f53811694fbfaa3574284f7';
const ONSEN_GUIDE = 'https://app.notion.com/p/41bcc46d5f53813d89b5ed67cb704860';
const OUTLET_GUIDE = 'https://app.notion.com/p/41bcc46d5f538156bdedde6e4fcb4d43';
const KYOTO_GUIDE = 'https://app.notion.com/p/41bcc46d5f538124a229cff92d8259b1';
const NARA_GUIDE = 'https://app.notion.com/p/41bcc46d5f538144bfddfeae0cf71515';
const KYOTO_MOVE_GUIDE = 'https://app.notion.com/p/41bcc46d5f53812492dbfa38934dcff3';
const NARA_MOVE_GUIDE = 'https://app.notion.com/p/41bcc46d5f5381d4acb8de365d700dc1';
const NARA_PARK_GUIDE = 'https://app.notion.com/p/433cc46d5f53816f9ce6d9ed380df624';
const KOFUKUJI_GUIDE = 'https://app.notion.com/p/433cc46d5f5381dbb77deb7c9db09caa';
const TODAIJI_GUIDE = 'https://app.notion.com/p/433cc46d5f5381fd9101df2847d59bca';
const KASUGA_GUIDE = 'https://app.notion.com/p/433cc46d5f53810b977fdf4938e149d8';
const NARAMACHI_GUIDE = 'https://app.notion.com/p/433cc46d5f53815caa63e8659ef201f2';
const ARASHIYAMA_GUIDE = 'https://app.notion.com/p/433cc46d5f5381339410c24ec6fc1a20';
const TENRYUJI_GUIDE = 'https://app.notion.com/p/433cc46d5f5381b08e77d974508dab33';
const KIYOMIZU_GUIDE = 'https://app.notion.com/p/433cc46d5f5381be884fdec860f79577';
const SANNENZAKA_GUIDE = 'https://app.notion.com/p/433cc46d5f5381c1964eebd2c2081a56';
const GION_GUIDE = 'https://app.notion.com/p/433cc46d5f538106873edbe36a3c4d1f';
const DOTONBORI_GUIDE = 'https://app.notion.com/p/433cc46d5f5381028450d87ff3eed686';
const KAIYUKAN_GUIDE = 'https://app.notion.com/p/41dcc46d5f5381daaf06efe12ec73f6e';
const KAIYUKAN_MOVE_GUIDE = 'https://app.notion.com/p/41dcc46d5f53814c9918d3c59d8ec552';
const OSAKAKO_GUIDE = 'https://app.notion.com/p/41dcc46d5f538174a61ad94e3560285e';
const KUROFUNE_GUIDE = 'https://app.notion.com/p/41dcc46d5f5381729e78d65cbda8605e';
const CHIBO_GUIDE = 'https://app.notion.com/p/447cc46d5f53811ba8e1d184f91968a0';
const FUJIMOTO_MAP = 'https://maps.google.com/?cid=4164781394175385321';
const FUJIMOTO_GUIDE = 'https://app.notion.com/p/447cc46d5f53819180cfe3c42db19103';
const KYOTO_FOOD_GUIDE = 'https://app.notion.com/p/41dcc46d5f538193a9cac11c56cc0b2a';
const NIKUNI_MAP = 'https://maps.google.com/?cid=10581829155452246132';
const NIKUNI_GUIDE = 'https://app.notion.com/p/447cc46d5f53819fbfc9e618fa692431';
const BOOKING_GUIDE = 'https://app.notion.com/p/447cc46d5f5381c0909fe9c1864ae713';
const SUGITAMA_MAP = 'https://www.google.com/maps/search/?api=1&query=%E9%AE%A8%E3%83%BB%E9%85%92%E3%83%BB%E8%82%B4+%E6%9D%89%E7%8E%89+%E4%BA%AC%E9%83%BD%E6%B2%B3%E5%8E%9F%E7%94%BA';
const HISAGO_MAP = 'https://www.google.com/maps/search/?api=1&query=%E3%81%B2%E3%81%95%E3%81%94%E5%AF%BF%E3%81%97+%E6%B2%B3%E5%8E%9F%E7%94%BA%E6%9C%AC%E5%BA%97';
const MORIMORI_MAP = 'https://www.google.com/maps/search/?api=1&query=%E3%82%82%E3%82%8A%E3%82%82%E3%82%8A%E5%AF%BF%E3%81%97+%E5%9B%9B%E6%9D%A1%E6%B2%B3%E5%8E%9F%E7%94%BA%E5%BA%97';
const MARUZEN_KYOTO_MAP = 'https://maps.google.com/?cid=14650833290665026539';
const MARUZEN_KYOTO_GUIDE = 'https://app.notion.com/p/448cc46d5f53816bb77ac9b06f8af1a2';
const SHICHIMIYA_MAP = 'https://maps.google.com/?cid=12984312019179310890';
const YOJIYA_SANNENZAKA_MAP = 'https://maps.google.com/?cid=11263022309713546133';
const KYOTO_TSUTAYA_MAP = 'https://maps.google.com/?cid=4970688038666351612';
const NINTENDO_KYOTO_MAP = 'https://maps.google.com/?cid=10485567954923285134';
const PORTER_KYOTO_GUIDE = 'https://app.notion.com/p/440cc46d5f53811fb52ce001ac24857e';
const POTR_NAMBA_GUIDE = 'https://app.notion.com/p/440cc46d5f53810580dedd1582653499';
const ANIMATE_GUIDE = 'https://app.notion.com/p/440cc46d5f53810081f2d2ebdbdb62d2';
const KNOT_GUIDE = 'https://app.notion.com/p/440cc46d5f5381d2b042da3bf512fe7c';
const WATCH_SQUARE_GUIDE = 'https://app.notion.com/p/440cc46d5f53819782cdf2f29041c3a3';
const BIC_NAMBA_GUIDE = 'https://app.notion.com/p/440cc46d5f538138aeaaec8dbc11ea45';
const DAY1_GUIDE = 'https://app.notion.com/p/41acc46d5f5381039c0ee89d7b7ab9a8';
const DAY4_GUIDE = 'https://app.notion.com/p/41acc46d5f5381539854d900c8421e2a';

// 일자별 계획. tab 은 탭 이름, guide 는 그날 계획 (Notion) 링크로 제목 옆 버튼이 된다.
// items 의 kind 는 종류: sight 관광 · move 교통 · food 식사 · shop 쇼핑 · stay 숙소 · flight 항공 · meet 집합. 제목 앞 아이콘이 된다.
// items 의 pos 는 [위도, 경도] (선택). pos 가 있는 항목은 그날 동선 지도에 번호 핀으로 찍힌다. 교통은 출발 칸과 도착 칸을 따로 둔다. far: true 를 붙인 핀과 거기에 닿는 선은 지도에서 처음에 숨기고 '장거리 구간 보기' 버튼으로 켠다 (멀리 떨어진 역 때문에 배율이 무너지지 않게). 도착 시각은 출발 + 소요 시간으로 계산한 어림값.
// info 는 그날 방문할 곳 정보 { title, tag, lines, map, guide } 배열 (선택, tag 는 문자열 또는 배열). 일정 아래 '정보' 섹션이 된다. items 는 { time, title, note, who, map, guide } 배열.
// meals 는 끼니별 식당 후보 { breakfast 조식, lunch 중식, dinner 석식, night 야식: [{ title, lines, map, guide }] } (선택). 일정 아래 '식사' 섹션이 된다. 빈 배열이면 후보 미정.
// items 의 meal 은 끼니 키 (선택). 일정에 그 끼니 후보로 내려가는 버튼이 붙는다.
// who 는 해당 멤버 (없으면 전원), map 은 지도 링크, guide 는 가이드 링크 (모두 선택)
const DAYS = [
  {
    date: '01.02 (토)',
    tab: '1.2 토',
    title: 'Day 1 · 출국 · 오사카',
    guide: DAY1_GUIDE,
    items: [
      { time: '04:30', title: '군자역 공항버스 탑승', kind: 'move', note: '공항리무진 6013 · 7번 출구 파리바게뜨 앞 · 04:30 또는 04:40 · 17,000원 · 교통카드 · 현금 · 기사님께 "제1터미널"', who: ['코1', '이1'], map: 'https://www.google.com/maps/search/?api=1&query=%EA%B5%B0%EC%9E%90%EC%97%AD+7%EB%B2%88%EC%B6%9C%EA%B5%AC', guide: DAY1_GUIDE },
      { time: '07:30', title: '인천 T1 출발', kind: 'flight', note: '피치 MM712 · 제1터미널 3층 카운터에서 체크인 (온라인 체크인 불가 · 여행사 예약) · 05:00 – 06:40 (마감 후 불가) · 여권 · 예약번호 · 탑승구 07:00 까지', who: ['코1', '이1'] },
      { time: '08:00', title: '대구 출발', kind: 'flight', note: 'TW509', who: ['코2'] },
      { time: '09:15', title: '간사이 T2 도착 · 입국', kind: 'flight', note: 'Visit Japan Web QR · 입국 후 셔틀로 공항역 (7 – 9분)', who: ['코1', '이1'], guide: '#g-vjw' },
      { time: '09:30', title: '간사이 T1 도착 · 입국', kind: 'flight', note: 'Visit Japan Web QR · 입국 후 걸어서 공항역 (2층 직결)', who: ['코2'], guide: '#g-vjw' },
      { time: '10:15', title: '난카이선 개찰구 앞 집합', kind: 'meet', note: '간사이공항역 · JR 개찰구 아님', map: MEET_MAP },
      { time: '10:20', title: 'ICOCA 구매', kind: 'move', note: '공항역 JR 매표기 (파란색) · 1인 1장 2,000엔 · 현금만', guide: '#g-icoca' },
      { time: '10:30', title: '간사이공항역 출발', kind: 'move', note: '난카이 공항급행 난바행 · 약 45분 · 970엔 · ICOCA 로 탑승', map: MEET_MAP, guide: CITY_GUIDE, pos: [34.4358, 135.24354], far: true, route: route('関西空港駅', '南海なんば駅') },
      { time: '11:15', title: '난카이 난바역 도착', kind: 'move', note: '숙소까지 도보 10 – 15분', map: NAMBA_MAP, guide: CITY_GUIDE, pos: [34.6634, 135.502] },
      { time: '11:30', title: '숙소 1층 짐 보관', kind: 'stay', note: '셀프 보관 · 선착순 · 캐리어 잠그기', map: STAY_MAP, guide: '#stay', pos: [34.66802, 135.50714] },
      { time: '11:45', title: '도톤보리 구경', kind: 'sight', note: '선택 · 점심 전 남는 시간', map: DOTONBORI_MAP, guide: DOTONBORI_GUIDE },
      { time: '12:30', title: '중식', kind: 'food', note: '장어 덮밥 · Kurofune 예약 확정', meal: 'lunch', map: KUROFUNE_MAP, guide: KUROFUNE_GUIDE, book: BOOKING_GUIDE, pos: [34.66789, 135.50359] },
      { time: '13:20', title: '닛폰바시역 출발', kind: 'move', note: '사카이스지선 → 주오선 (사카이스지혼마치 환승) · 약 25분 · 290엔', map: NIPPONBASHI_MAP, guide: KAIYUKAN_MOVE_GUIDE, pos: [34.6669, 135.5064], route: route('大阪メトロ日本橋駅', '大阪港駅') },
      { time: '13:45', title: '오사카코역 도착', kind: 'move', note: '가이유칸까지 도보 약 5분', map: OSAKAKO_MAP, guide: KAIYUKAN_MOVE_GUIDE, pos: [34.65348, 135.43379] },
      { time: '14:15', title: '가이유칸 (오사카 수족관)', kind: 'sight', note: 'e티켓 구매 완료 · 14:15 – 14:30 입장 · 16:00 쯤 관람 마무리 · 01.02 08:30 – 20:00 · 성인 3,200엔 · 재입관 불가', map: KAIYUKAN_MAP, guide: KAIYUKAN_GUIDE, pos: [34.65516, 135.42939] },
      { time: '16:30', title: '오사카코역 출발', kind: 'move', note: '주오선 → 사카이스지선 · 약 25분 · 290엔', map: OSAKAKO_MAP, guide: KAIYUKAN_MOVE_GUIDE, pos: [34.6537, 135.4341], route: route('大阪港駅', '大阪メトロ日本橋駅') },
      { time: '16:55', title: '닛폰바시역 도착', kind: 'move', note: '', map: NIPPONBASHI_MAP, guide: KAIYUKAN_MOVE_GUIDE, pos: [34.66712, 135.50668] },
      { time: '17:15', title: '숙소 체크인', kind: 'stay', note: 'BON 콘도 난바 니혼바시', map: STAY_MAP, guide: '#stay', pos: [34.66824, 135.5074] },
      { time: '17:30', title: '구로몬 시장', kind: 'sight', note: '선택 · 저녁 전 시간이 남으면 · 가게 대부분 17 – 18시 마감', map: KUROMON_MAP },
      { time: '18:00', title: '석식', kind: 'food', note: '오코노미야키 · 치보 센니치마에 본점', meal: 'dinner', map: CHIBO_MAP, guide: CHIBO_GUIDE, pos: [34.66538, 135.50396] },
      { time: '19:00', title: '빅카메라 난바점', kind: 'shop', note: '선택 · 저녁 뒤 시간이 남으면 · 01.02 10:00 – 21:00 (공식 X)', map: BIC_NAMBA_MAP, guide: BIC_NAMBA_GUIDE, pos: [34.66667, 135.50258] },
      { time: '19:15', title: '애니메이트 오사카 닛폰바시점', kind: 'shop', note: '01.02 영업 10:00 – 20:00 (공식 확인)', map: ANIMATE_MAP, guide: ANIMATE_GUIDE, pos: [34.66055, 135.50461] },
      { time: '19:50', title: 'POTR NAMBA', kind: 'shop', note: '난바파크스 2F · 01.02 영업 10:00 – 21:00 (공식 확인)', map: POTR_NAMBA_MAP, guide: POTR_NAMBA_GUIDE, pos: [34.66143, 135.50192] },
      { time: '21:00', title: '도톤보리 · 거리 구경', kind: 'sight', note: '', map: DOTONBORI_MAP, guide: DOTONBORI_GUIDE, pos: [34.66903, 135.50157] },
      { time: '22:00', title: '야식', kind: 'food', note: '', meal: 'night' },
    ],
    meals: {
      lunch: [
        {
          title: '장어 덮밥 · Dotonbori Kurofune',
          tag: '확정',
          lines: [
            '센니치마에 1-8-18 2층',
            '점심만 영업 · 11:00 – 14:00 또는 15:00 (표기 두 가지)',
            '01.02 (토) 12:30 · 3명 예약 확정 (TableCheck · 예약자 이1)',
            '히츠마부시 Superior (장어 1마리) × 3 · 미리 주문 · 1인 3,700엔',
            '20분 넘게 늦으면 취소될 수 있음 · 늦으면 080-4150-2113 전화',
            '전날 12:30 이후 취소는 100% 수수료',
          ],
          map: KUROFUNE_MAP,
          guide: KUROFUNE_GUIDE,
          book: BOOKING_GUIDE,
        },
        {
          title: '돈카츠 샤브샤브 · 아라타',
          lines: [
            '닛폰바시역 5번 출구 도보 1분 · 우라난바',
            '평소 11:00 – 23:00 · 점심 16:00 까지 · 정기 휴무 없음',
            '01.02 영업 미확인',
          ],
          map: ARATA_MAP,
        },
        {
          title: '오코노미야키 · 아지노야 본점',
          lines: [
            '난바 1-7-16 2층 · 다카시마야와 도톤보리 사이',
            '평소 11:00 – 22:00 · 월요일 휴무',
            '줄 서는 가게',
            '01.02 11:00 – 18:00 단축 영업 (공식 공지)',
          ],
          map: AJINOYA_MAP,
        },
        SASHISU,
      ],
      dinner: [
        {
          title: '오코노미야키 · 치보 센니치마에 본점',
          tag: '확정',
          lines: [
            '난바센니치마에 11-27 · NGK 옆 · 숙소에서 도보 약 9분',
            '01.02 정상 영업 (공식) · 11:00 – 23:00 · 주문 마감 22:00',
            '01.03 까지 정월 요금 · 서비스료 10%',
            '1인 2,000 – 3,000엔 · 01.02 온라인 예약 불가 → 예약 없이 방문 · 06-6643-0111',
          ],
          map: CHIBO_MAP,
          guide: CHIBO_GUIDE,
        },
        {
          title: '비후카츠 · 그릴 캐피탈 토요테이 난바점',
          lines: [
            '난바 다이닝 메종 7층 · 다카시마야 건물',
            '11:00 – 23:00 · 주문 마감 22:00',
            '다카시마야 01.01 – 01.02 휴업 · 01.02 휴무 가능성 높음 · 전화 06-6633-2110',
          ],
          map: TOYOTEI_MAP,
        },
      ],
      night: [
        {
          title: '꼬치구이 · 야키돈야 타유타유',
          tag: ['1순위', '재방문'],
          lines: [
            '센니치마에 2-6-10 · 닛폰바시역 근처',
            '토일 16:00 – 24:00 · 주문 마감 23:00',
            '예약 가능 · 06-6643-8108',
            '01.02 영업 · 휴무는 12.31 · 01.01 (인스타그램 @uranamba_tayutayu 12.16 게시물)',
          ],
          map: TAYUTAYU_MAP,
        },
        {
          title: '야키토리 · 다테다치',
          lines: [
            '센니치마에 2-4-12 · 긴테쓰닛폰바시역 앞 · 서서 먹는 가게',
            '15:00 – 23:30 · 주문 마감 23:00 (표기 여러 가지)',
            '예약 불가 · 현금만 · 줄 서는 가게',
            '부정기 휴무 · 01.02 영업 확인 필요 · 06-6626-9188',
          ],
          map: TATEDACHI_MAP,
        },
      ],
    },
    info: [
      {
        title: '가이유칸 (오사카 수족관)',
        tag: '확정',
        lines: [
          '오사카코역에서 도보 약 5분',
          '10:00 – 20:00 · 입장은 폐관 1시간 전까지',
          '성인 2,700엔 안팎 · 날짜별 변동 요금',
          '관람 2 – 3시간',
          '01.02 08:30 – 20:00 · 성인 3,200엔 (공식 요금 달력) · e티켓 구매 완료 (14:15 – 14:30 입장 · Webket 에서 QR)',
        ],
        map: KAIYUKAN_MAP,
        guide: KAIYUKAN_GUIDE,
      },
      {
        title: '나니와 구이신보 요코초',
        tag: '선택',
        lines: [
          '덴포잔 마켓플레이스 안 · 가이유칸 바로 옆',
          '옛 오사카 골목을 재현한 먹거리 거리 · 오코노미야키 · 양식',
          '11:00 – 20:00',
        ],
        map: TEMPOZAN_MAP,
        guide: OSAKAKO_GUIDE,
      },
      {
        title: '덴포잔 대관람차',
        tag: '선택',
        lines: [
          '한 바퀴 약 15분',
          '10:00 – 21:00 · 토일 공휴일 22:00 까지',
          '900엔 또는 1,000엔 (자료마다 다름)',
        ],
        map: FERRIS_MAP,
        guide: OSAKAKO_GUIDE,
      },
      {
        title: 'POTR NAMBA',
        tag: '선택',
        lines: [
          '요시다 포터 직영 · 난바파크스 2F 그레이시아코트 북쪽 · D 에스컬레이터 옆',
          '숙소에서 도보 약 17분 · 1.2km',
          '평소 21:00 까지 · TANKER 재고 · 난바파크스 쿠폰 할인',
          '01.02 다카시마야 · 다이마루 · 신사이바시 PARCO 휴업 · 난바파크스 01.02 영업 10:00 – 21:00 (공식 확인)',
        ],
        map: POTR_NAMBA_MAP,
        guide: POTR_NAMBA_GUIDE,
      },
      {
        title: '애니메이트 오사카 닛폰바시점',
        tag: '선택',
        lines: [
          '덴덴타운 오타로드 · 숙소에서 도보 약 14분 · 1.0km',
          'POTR NAMBA 까지 도보 약 5분 · 350m · 묶어서 가기 좋음',
          '토일 공휴일 10:00 – 20:00 · 1층 애니메이트 카페',
          '01.02 영업 10:00 – 20:00 (공식 확인)',
        ],
        map: ANIMATE_MAP,
        guide: ANIMATE_GUIDE,
      },
      {
        title: 'Maker\'s Watch Knot 난바파크스',
        tag: '선택',
        lines: [
          '일본 시계 브랜드 직영 · 본체와 줄을 골라 조합',
          'POTR 와 같은 난바파크스 2F · D 에스컬레이터 건너편',
          '21:00 까지 · 01.02 영업 확인 필요',
        ],
        map: KNOT_MAP,
        guide: KNOT_GUIDE,
      },
      {
        title: 'WATCH SQUARE (에디온 난바본점 8F)',
        tag: '선택',
        lines: [
          '가전 양판점 안 시계 매장 · 세이코 등 대중 브랜드 · 면세',
          '숙소에서 도보 약 10분',
          '21:00 까지 · 01.02 영업 확인 필요',
        ],
        map: WATCH_SQUARE_MAP,
        guide: WATCH_SQUARE_GUIDE,
      },
      {
        title: '빅카메라 난바점',
        tag: '선택',
        lines: [
          '가전 양판점 · 면세 · 주류도 저렴',
          '숙소에서 도보 약 9분',
          '평소 22:00 까지 · 01.02 는 10:00 – 21:00 (공식 X 공지)',
        ],
        map: BIC_NAMBA_MAP,
        guide: BIC_NAMBA_GUIDE,
      },
    ],
  },
  {
    date: '01.03 (일)',
    tab: '1.3 일',
    title: 'Day 2 · 교토',
    guide: KYOTO_GUIDE,
    items: [
      { time: '08:00', title: '숙소 출발', kind: 'stay', note: '' },
      { time: '08:10', title: '닛폰바시역 출발', kind: 'move', note: '사카이스지선 → 한큐 (환승 2회) · 약 1시간 5분 · 630엔', map: NIPPONBASHI_MAP, guide: KYOTO_MOVE_GUIDE, pos: [34.6669, 135.5064], far: true, route: route('大阪メトロ日本橋駅', '阪急嵐山駅') },
      { time: '09:15', title: '한큐 아라시야마역 도착', kind: 'move', note: '', map: HANKYU_ARASHIYAMA_MAP, guide: KYOTO_MOVE_GUIDE, pos: [35.0102, 135.6820] },
      { time: '09:20', title: '도게츠교', kind: 'sight', note: '아라시야마', map: TOGETSU_MAP, guide: ARASHIYAMA_GUIDE, pos: [35.01287, 135.67776] },
      { time: '09:50', title: '텐류지 소겐치 정원', kind: 'sight', note: '08:30 – 17:00 · 정원 500엔', map: TENRYUJI_MAP, guide: TENRYUJI_GUIDE, pos: [35.01622, 135.67294] },
      { time: '10:50', title: '대나무숲 (치쿠린)', kind: 'sight', note: '11:30 쯤 출발 → 니쿠니까지 도보 약 22분', map: CHIKURIN_MAP, guide: ARASHIYAMA_GUIDE, pos: [35.0170, 135.6717] },
      { time: '12:00', title: '중식', kind: 'food', note: '와규 덮밥 · 니쿠니 · 예약 확정 · 한큐 아라시야마역 도보 2분', meal: 'lunch', map: NIKUNI_MAP, guide: NIKUNI_GUIDE, book: BOOKING_GUIDE, pos: [35.01006, 135.68259] },
      { time: '13:00', title: '한큐 아라시야마역 출발', kind: 'move', note: '가쓰라 환승 · 약 20분 · 240엔', map: HANKYU_ARASHIYAMA_MAP, guide: KYOTO_MOVE_GUIDE, route: route('阪急嵐山駅', '京都河原町駅') },
      { time: '13:20', title: '교토가와라마치역 도착', kind: 'move', note: '', map: KAWARAMACHI_MAP, guide: KYOTO_MOVE_GUIDE, pos: [35.00376, 135.76961] },
      { time: '13:30', title: '가와라마치에서 시버스 탑승', kind: 'move', note: '기요미즈데라 방향 · 207 · 84 · 46 · 205 등 · 정월이라 만원일 수 있음 · 옵션: 택시 약 10분 · 3명 1인 400 – 600엔 (추정) · 뒷문은 자동 · 고조자카 부근 하차 가능', map: KAWARAMACHI_MAP, guide: KYOTO_MOVE_GUIDE, route: route('京都河原町駅', '清水寺') },
      { time: '14:00', title: '기요미즈데라', kind: 'sight', note: '06:00 – 18:00 · 성인 500엔', map: KIYOMIZU_MAP, guide: KIYOMIZU_GUIDE, pos: [34.99430, 135.78444] },
      { time: '15:00', title: '포터 스탠드 교토', kind: 'shop', note: '니오몬에서 도보 3분 · 01.02 부터 평소 영업 · 10:00 – 18:00 (공식 사이트)', map: PORTER_STAND_KYOTO_MAP, guide: KYOTO_GUIDE, pos: [34.99639, 135.78094] },
      { time: '15:15', title: '산넨자카 · 니넨자카', kind: 'sight', note: '내리막 도보', map: SANNENZAKA_MAP, guide: SANNENZAKA_GUIDE, pos: [34.99753, 135.78106] },
      { time: '15:30', title: 'PORTER EXCHANGE KYOTO', kind: 'shop', note: '포터 스탠드에서 도보 4분 · 고다이지 남문 거리 · 01.02 부터 평소 영업 · 10:00 – 18:00 (공식 사이트)', map: PORTER_KYOTO_MAP, guide: PORTER_KYOTO_GUIDE, pos: [34.99853, 135.78074] },
      { time: '16:00', title: '야사카 신사', kind: 'sight', note: '', map: GION_MAP, guide: GION_GUIDE, pos: [35.00360, 135.77826] },
      { time: '16:30', title: '기온 하나미코지', kind: 'sight', note: '메인 거리만 · 옆 골목은 출입 · 촬영 금지', map: HANAMIKOJI_MAP, guide: GION_GUIDE, pos: [35.0022, 135.7752] },
      { time: '17:00', title: '석식', kind: 'food', note: '초밥 · 스기타마 · 예약 없이 방문 (하나미코지에서 도보 9분) · 줄이 길면 Plan B', meal: 'dinner', map: SUGITAMA_MAP, guide: KYOTO_GUIDE, pos: [35.00392, 135.77064] },
      { time: '18:30', title: '마루젠 교토 본점', kind: 'shop', note: '만년필 · 문구 · 교토 BAL 지하 1 – 2층 · 01.03 11:00 – 20:00 (공식) · 스기타마에서 도보 6분 · 역까지 도보 4분', map: MARUZEN_KYOTO_MAP, guide: MARUZEN_KYOTO_GUIDE, pos: [35.00696, 135.76947] },
      { time: '19:24', title: '교토가와라마치역 출발', kind: 'move', note: '한큐 → 사카이스지선 · 약 1시간', map: KAWARAMACHI_MAP, guide: KYOTO_MOVE_GUIDE, pos: [35.00400, 135.76935], route: route('京都河原町駅', '大阪メトロ日本橋駅') },
      { time: '20:30', title: '닛폰바시역 도착', kind: 'move', note: '', map: NIPPONBASHI_MAP, guide: KYOTO_MOVE_GUIDE, pos: [34.66712, 135.50668], far: true },
      { time: '21:00', title: '야식 · 도톤보리', kind: 'food', note: '', meal: 'night', map: DOTONBORI_MAP },
    ],
    meals: {
      lunch: [
        {
          title: '와규 덮밥 · 니쿠니',
          tag: '확정',
          lines: [
            '12:00 · 3명 · 예약자 이1 (TableCheck) · 좌석만 예약',
            '1인 약 2,500엔 · 메뉴는 당일 선택',
            '24시간 이내 무단 취소 1인 2,500엔 · 15분 넘게 늦으면 취소될 수 있음 → 080-3837-6943',
            '치쿠린에서 도보 약 22분 · 한큐 아라시야마역 도보 2분',
          ],
          map: NIKUNI_MAP,
          guide: NIKUNI_GUIDE,
          book: BOOKING_GUIDE,
        },
      ],
      dinner: [
        {
          title: '초밥 · 스기타마 교토 가와라마치',
          tag: '결정',
          lines: [
            '시조 다리 서쪽 KCS 빌딩 지하 1층 · 한큐 교토가와라마치역 1A 출구 앞',
            '01.01 – 01.03 은 전화 예약만 → 예약 없이 17:00 – 17:30 도착 · 67석',
            '저녁 1인 2,000엔대 · 붐비면 2시간 · 075-256-8691',
            '하나미코지에서 도보 약 9분 · 역까지 1분',
          ],
          map: SUGITAMA_MAP,
          guide: KYOTO_GUIDE,
        },
        {
          title: '초밥 · 히사고 스시 가와라마치 본점',
          tag: 'Plan B',
          lines: [
            '스기타마 줄이 길면 · 가와라마치역 120m',
            '일요일 10:00 – 19:00 → 18:00 전에 입장 · 연초 영업 미확인',
          ],
          map: HISAGO_MAP,
          guide: KYOTO_GUIDE,
        },
        {
          title: '회전초밥 · 모리모리 스시 시조가와라마치점',
          tag: 'Plan B',
          lines: [
            '마지막 대안 · 가와라마치역 98m',
            '영업시간 · 연초 영업 미확인',
          ],
          map: MORIMORI_MAP,
          guide: KYOTO_GUIDE,
        },
      ],
      night: [
        {
          title: '쿠시카츠 · 다루마 도톤보리점',
          lines: [
            '쿠시카츠 · 도테야키 · 도톤보리',
            '토일 10:30 – 22:30 · 주문 마감 22:00',
            '연초 영업 예상 (예년 01.03 10:30 또는 11:00 개점) · 연휴 예약 불가',
          ],
          map: DARUMA_MAP,
        },
        {
          title: '타코야키 · 주하치반 도톤보리점',
          lines: [
            '도톤보리 · 걸으며 간식',
            '영업시간 표기 제각각 (21:00 – 23:00 마감) · 정기 휴무 없음',
            '연초 영업 미확인 · 늦으면 닫혀 있을 수 있음',
          ],
          map: JUHACHIBAN_MAP,
        },
        {
          title: '우동 · 츠루톤탄 소에몬초점',
          lines: [
            '소에몬초 · 도톤보리 강 북쪽',
            '평소 11:00 – 익일 06:00 · 금토 08:00 까지',
            '연초 영업 예상 (예년 12.31 – 01.03 11:00 – 익일 08:00)',
          ],
          map: TSURUTONTAN_MAP,
        },
      ],
    },
    info: [
      {
        title: '도게츠교 · 대나무숲',
        tag: '확정',
        lines: [
          '아라시야마 산책 코스 · 무료',
          '토롯코 열차 · 호즈강 뱃놀이는 01.03 운휴',
        ],
        map: TOGETSU_MAP,
        guide: ARASHIYAMA_GUIDE,
      },
      {
        title: '텐류지 소겐치 정원',
        tag: '확정',
        lines: [
          '08:30 – 17:00 · 접수 16:50 까지',
          '정원 500엔 · 제당 포함 +300엔',
          '정원만 약 30분',
        ],
        map: TENRYUJI_MAP,
        guide: TENRYUJI_GUIDE,
      },
      {
        title: '기요미즈데라',
        tag: '확정',
        lines: [
          '가와라마치에서 시버스 · 걷기엔 멂',
          '06:00 – 18:00',
          '성인 500엔',
        ],
        map: KIYOMIZU_MAP,
        guide: KIYOMIZU_GUIDE,
      },
      {
        title: '산넨자카 · 니넨자카',
        tag: '확정',
        lines: [
          '기요미즈데라에서 야사카 신사 쪽으로 내려가는 돌길',
        ],
        map: SANNENZAKA_MAP,
        guide: SANNENZAKA_GUIDE,
      },
      {
        title: '야사카 신사 · 기온 하나미코지',
        tag: '확정',
        lines: [
          '하나미코지 메인 거리는 통행 · 촬영 가능',
          '옆 골목 돌길은 사도 · 출입 · 촬영 금지 (벌금 1만엔 표지)',
        ],
        map: HANAMIKOJI_MAP,
        guide: GION_GUIDE,
      },
      {
        title: 'PORTER EXCHANGE KYOTO',
        tag: '선택',
        lines: [
          '요시다 포터 직영 · 니넨자카 끝 고다이지 남문 거리',
          '산넨자카에서 야사카 신사 가는 길',
          '10:00 – 18:00 (공식 사이트) · 01.02 부터 평소 영업 (공식 인스타 12.29) · 한정 PX TANKER',
        ],
        map: PORTER_KYOTO_MAP,
        guide: PORTER_KYOTO_GUIDE,
      },
      {
        title: '포터 스탠드 교토',
        tag: '선택',
        lines: [
          '요시다 포터 직영 · 기요미즈자카 · 니오몬에서 도보 3분',
          '10:00 – 18:00 (공식 사이트) · 01.02 부터 평소 영업 (공식 인스타 12.29)',
          '포터 익스체인지까지 도보 4분',
        ],
        map: PORTER_STAND_KYOTO_MAP,
        guide: KYOTO_GUIDE,
      },
      {
        title: '시치미 · 시치미야 본점',
        tag: '선택',
        lines: [
          '기요미즈자카 · 시치미 (일곱 가지 향신료)',
          '평소 09:00 – 18:00 · 6/30 만 휴무 · 연초 공지는 못 봄',
        ],
        map: SHICHIMIYA_MAP,
        guide: KYOTO_GUIDE,
      },
      {
        title: '기름종이 · 요지야 산넨자카점',
        tag: '선택',
        lines: [
          '산넨자카 · 기름종이 · 핸드크림',
          '평소 09:00 – 18:00 · 무휴 · 연초 공지는 못 봄',
        ],
        map: YOJIYA_SANNENZAKA_MAP,
        guide: KYOTO_GUIDE,
      },
      {
        title: '마루젠 교토 본점',
        tag: '선택',
        lines: [
          '만년필 · 문구 · 교토 BAL 지하 1 – 2층',
          '01.03 11:00 – 20:00 (공식) · 면세 가능',
          '스기타마에서 도보 6분 · 교토가와라마치역까지 도보 4분',
        ],
        map: MARUZEN_KYOTO_MAP,
        guide: MARUZEN_KYOTO_GUIDE,
      },
      {
        title: '교토 츠타야 서점',
        tag: '선택',
        lines: [
          '다카시마야 S.C. T8 5 – 6층 · 만년필 · 잉크 · 공예품',
          '01.03 10:30 – 20:00 (T8 기준) · 새해 첫 영업일 · 겨울 세일 시작이라 혼잡',
        ],
        map: KYOTO_TSUTAYA_MAP,
        guide: MARUZEN_KYOTO_GUIDE,
      },
      {
        title: 'Nintendo KYOTO',
        tag: '선택',
        lines: [
          '다카시마야 S.C. T8 7층 · 닌텐도 공식 굿즈',
          '01.03 영업은 T8 과 같을 것으로 추정 · 붐비면 정리권 입장 (일찍 끝날 수 있음)',
        ],
        map: NINTENDO_KYOTO_MAP,
        guide: KYOTO_GUIDE,
      },
      {
        title: '니시키 시장 · 상점가',
        tag: '선택',
        lines: [
          '니시키 시장 · 신쿄고쿠 · 데라마치 상점가가 붙어 있음',
          '01.01 – 01.03 은 쉬는 점포 많음',
        ],
        map: NISHIKI_MAP,
        guide: KYOTO_GUIDE,
      },
      {
        title: '당고 · 잇큐안',
        tag: '선택',
        lines: [
          '미니 당고 7종 + 말차 세트',
          '마루야마 공원 · 고다이지 쪽 · 니넨자카에서 야사카 신사 가는 길',
          '10:00 – 17:00 · 부정기 휴무',
        ],
        map: IKKYU_MAP,
        guide: KYOTO_FOOD_GUIDE,
      },
      {
        title: '말차 파르페 · 살롱 드 무게',
        tag: '선택',
        lines: [
          '기쿠노이의 찻집 (無碍山房) · 고다이지 근처',
          '찻집 11:30 – 17:00 주문 마감 · 예약석 없음',
          '화요일 휴무 · 연말연시 휴무 있음',
        ],
        map: MUGE_MAP,
        guide: KYOTO_FOOD_GUIDE,
      },
      {
        title: '후시미이나리 신사',
        tag: '선택',
        lines: [
          '새해 연휴라 연중 가장 붐빔 · 피크 10:00 – 16:00',
          '게이한 후시미이나리역에서 바로',
        ],
        map: FUSHIMI_MAP,
        guide: KYOTO_GUIDE,
      },
    ],
  },
  {
    date: '01.04 (월)',
    tab: '1.4 월',
    title: 'Day 3 · 나라',
    guide: NARA_GUIDE,
    items: [
      { time: '09:00', title: '숙소 출발', kind: 'stay', note: '' },
      { time: '09:13', title: '긴테쓰닛폰바시역 출발', kind: 'move', note: '쾌속급행 긴테쓰나라행 · 1번선 · 환승 없음 · 37분 · 680엔 · 다음 09:23', map: KINTETSU_NIPPONBASHI_MAP, guide: NARA_MOVE_GUIDE, pos: [34.66691, 135.50570], far: true, route: route('近鉄日本橋駅', '近鉄奈良駅') },
      { time: '09:50', title: '긴테쓰나라역 도착', kind: 'move', note: '', map: KINTETSU_NARA_MAP, guide: NARA_MOVE_GUIDE, pos: [34.68435, 135.82690] },
      { time: '10:00', title: '고후쿠지', kind: 'sight', note: '역에서 도보 5분 · 경내 무료 · 오층탑 수리 중 · 01.01 – 01.07 중금당 길상천상 특별 공개 500엔 · 10:45 출발', map: KOFUKUJI_MAP, guide: KOFUKUJI_GUIDE, pos: [34.68297, 135.83187] },
      { time: '11:00', title: '중식', kind: 'food', note: '가마메시 · 시즈카 공원점 · 예약 불가 → 개점 시각 도착 · 고후쿠지에서 도보 12분 · 줄이 길면 Plan B', meal: 'lunch', map: SHIZUKA_MAP, guide: NARA_GUIDE, pos: [34.68435, 135.83694] },
      { time: '12:00', title: '나라공원 · 사슴', kind: 'sight', note: '시즈카 → 도다이지 가는 길', map: NARA_PARK_MAP, guide: NARA_PARK_GUIDE, pos: [34.68380, 135.83650] },
      { time: '12:30', title: '도다이지 대불전', kind: 'sight', note: '08:00 – 17:00 · 성인 800엔 · 현금만', map: TODAIJI_MAP, guide: TODAIJI_GUIDE, pos: [34.68899, 135.83982] },
      { time: '13:45', title: '가스가타이샤', kind: 'sight', note: '일반 참배 무료 · 본전 특별 참배는 12.20 – 01.07 불가 (공식) · 국보전 10:00 – 17:00 700엔', map: KASUGA_MAP, guide: KASUGA_GUIDE, pos: [34.68140, 135.84830] },
      { time: '15:00', title: '나라마치 산책 · 카페', kind: 'sight', note: '17:15 쯤 마무리', map: NARAMACHI_MAP, guide: NARAMACHI_GUIDE, pos: [34.67800, 135.82950] },
      { time: '17:31', title: '긴테쓰나라역 출발', kind: 'move', note: '쾌속급행 고베산노미야행 · 1번선 · 35분 · 680엔 · 앞차 17:21 급행 (18:00 도착)', map: KINTETSU_NARA_MAP, guide: NARA_MOVE_GUIDE, pos: [34.68455, 135.82715], route: route('近鉄奈良駅', '近鉄日本橋駅') },
      { time: '18:06', title: '긴테쓰닛폰바시역 도착', kind: 'move', note: '후지모토까지 도보 약 7분', map: KINTETSU_NIPPONBASHI_MAP, guide: NARA_MOVE_GUIDE, pos: [34.66710, 135.50595], far: true },
      { time: '18:30', title: '석식', kind: 'food', note: '야키니쿠 · 후지모토 신사이바시점 · 예약 확정', meal: 'dinner', map: FUJIMOTO_MAP, guide: FUJIMOTO_GUIDE, book: BOOKING_GUIDE, pos: [34.66981, 135.50529] },
      { time: '21:00', title: '야식 · 난바', kind: 'food', note: '', meal: 'night' },
    ],
    meals: {
      lunch: [
        {
          title: '가마메시 · 시즈카 공원점',
          tag: '결정',
          lines: [
            '나라국립박물관 북쪽 · 도다이지에서 도보 7분',
            '주문 후 솥마다 직화로 짓는 가마메시',
            '가게 안 식사 예약 안 받음 → 11:00 개점 시각 도착 · 점심 전부터 줄',
            '평일 11:00 – 15:00 (주문 마감) · 화요일 · 월 1회 부정기 휴무 · 01.03 부터 영업 (공식 공지)',
          ],
          map: SHIZUKA_MAP,
          guide: NARA_GUIDE,
        },
        {
          title: '카레 · 와카쿠사 카레 본점',
          tag: 'Plan B',
          lines: [
            '시즈카 줄이 길면 · 고후쿠지 남쪽',
            '월요일 11:30 – 20:00 · 연초 영업 미확인',
          ],
          map: WAKAKUSA_CURRY_MAP,
          guide: NARA_GUIDE,
        },
        {
          title: '라멘 · 멘야 K',
          tag: 'Plan B',
          lines: [
            '와카쿠사 카레 바로 근처',
            '월요일 11:00 – 14:00 · 수요일 휴무 · 연초 영업 미확인',
          ],
          map: MENYA_K_MAP,
          guide: NARA_GUIDE,
        },
      ],
      dinner: [
        {
          title: '야키니쿠 · 후지모토 신사이바시점',
          tag: '확정',
          lines: [
            '18:30 · 3명 · 예약자 이1 (TableCheck)',
            '스탠다드 코스 10품 × 3 · 1인 6,900엔 · 음료 무제한 (90분 주문 마감)',
            '육회 · 상 우설 & 우설 뿌리 · 상 로스 · 갈비 · 살코기 · 내장 3종 · 밥',
            '2시간제 · 15분 넘게 늦으면 취소될 수 있음 → 06-7633-8851',
            '닛폰바시역 도보 5분 · 도톤보리 바로 북쪽',
          ],
          map: FUJIMOTO_MAP,
          guide: FUJIMOTO_GUIDE,
          book: BOOKING_GUIDE,
        },
        {
          title: '이자카야 · 이치조 히가시무키점',
          tag: '보류',
          lines: [
            '긴테쓰나라역 도보 2분',
            '해산물 · 야마토 식재료',
            '평일 17:00 – 23:30 · 연중무휴 표기 · 연초 영업 미확인',
          ],
          map: ICHIJO_MAP,
        },
        {
          title: '이자카야 · 츠노후리',
          tag: '보류',
          lines: [
            '나라관광회관 지하 2층 · 긴테쓰나라역 도보 1분',
            '평일 17:00 – 익일 01:00 · 정기 휴무 없음 · 연초 영업 미확인',
          ],
          map: TSUNOFURI_MAP,
        },
      ],
      night: [
        {
          title: '라이브 음악 바 · BEAT CAFE MIXX',
          tag: '재방문',
          lines: [
            '난바 1-5-3 시스터 빌딩 지하 1층 · 호젠지 근처',
            '19:00 – · 주문 마감 24:00 (공식) · 일요일 · 공휴일 휴무',
            'DJ 음악 카페 바 · 공연 일정 · 요금 미확인',
            '01.04 (월) 정기 휴무 아님 · 연초 영업 미확인 · 06-6213-5050',
          ],
          map: BEATCAFE_MAP,
        },
        {
          title: '카스 우동 · 우노타케',
          lines: [
            '니시신사이바시 2-9-5 2층 · 난바역 25번 출구 도보 5분',
            '18:00 – 익일 01:00 (공식 Threads) · 20:00 – 03:00 표기도 있음 · 재료 소진 시 조기 마감',
            '수요일 휴무 · 연초 영업 미확인 · X @unotake 공지 확인',
          ],
          map: UNOTAKE_MAP,
        },
        SASHISU,
      ],
    },
    info: [
      {
        title: '나라공원 · 사슴',
        tag: '확정',
        lines: [
          '긴테쓰나라역에서 도보 약 8분',
        ],
        map: NARA_PARK_MAP,
        guide: NARA_PARK_GUIDE,
      },
      {
        title: '고후쿠지',
        tag: '확정',
        lines: [
          '긴테쓰나라역에서 도보 5 – 10분',
          '오층탑은 대규모 수리 중 (2030년대까지) · 가림막',
          '경내 무료 · 국보관 900엔 · 중금당 · 동금당 각 500엔 · 공통권 1,600엔',
          '09:00 – 17:00 · 최종 접수 16:45',
        ],
        map: KOFUKUJI_MAP,
        guide: KOFUKUJI_GUIDE,
      },
      {
        title: '도다이지 대불전',
        tag: '확정',
        lines: [
          '긴테쓰나라역에서 도보 약 20분',
          '08:00 – 17:00 (11 – 3월) · 무휴',
          '성인 800엔 · 뮤지엄 세트 1,200엔 · 현금만',
        ],
        map: TODAIJI_MAP,
        guide: TODAIJI_GUIDE,
      },
      {
        title: '가스가타이샤',
        tag: '확정',
        lines: [
          '긴테쓰나라역에서 도보 약 25분',
          '일반 참배 무료 · 07:00 – 17:00 (11 – 2월)',
          '본전 특별 참배 700엔 · 12.20 – 01.07 종일 불가 → 01.04 못 함 (공식)',
        ],
        map: KASUGA_MAP,
        guide: KASUGA_GUIDE,
      },
      {
        title: '나라마치',
        tag: '확정',
        lines: [
          '옛 거리 산책 · 카페',
          '연초 휴무 점포 있을 수 있음',
        ],
        map: NARAMACHI_MAP,
        guide: NARAMACHI_GUIDE,
      },
    ],
  },
  {
    date: '01.05 (화)',
    tab: '1.5 화',
    title: 'Day 4 · 귀국',
    guide: DAY4_GUIDE,
    items: [
      { time: '10:00', title: '숙소 체크아웃', kind: 'stay', note: '캐리어 들고 출발 · 레이트 체크아웃 불가 (10:00 이후 시간당 3,000엔)', map: STAY_MAP, guide: '#stay', pos: [34.66802, 135.50714], far: true },
      { time: '10:05', title: '구로몬 시장', kind: 'sight', note: '난바역 가는 길에 슬쩍 · 캐리어 들고 · 아침 겸 군것질 · 가게마다 다름 · 01.05 부터 평소 영업 많음', map: KUROMON_MAP, guide: DAY4_GUIDE, pos: [34.66535, 135.50624], far: true },
      { time: '10:50', title: '도구야스지 상점가', kind: 'shop', note: '난바역 가는 길에 슬쩍 · 주방용품 · 칼 · 식기 · 음식 모형 · 01.05 부터 여는 곳 많음 (상점가 공지)', map: DOGUYASUJI_MAP, guide: DAY4_GUIDE, pos: [34.66401, 135.50351], far: true },
      { time: '11:23', title: '난카이 난바역 출발', kind: 'move', note: '공항급행 · 6번선 · 환승 없음 · 약 40분 · 820엔 · 다음 열차 11:38', map: NAMBA_MAP, guide: RINKU_GUIDE, pos: [34.66340, 135.50200], far: true, route: route('南海なんば駅', 'りんくうタウン駅') },
      { time: '12:02', title: '린쿠타운역 도착', kind: 'move', note: '', map: RINKU_STATION_MAP, guide: RINKU_GUIDE, pos: [34.41075, 135.29966] },
      { time: '12:10', title: '점심 · 린쿠 프리미엄 아울렛', kind: 'shop', note: '역에서 도보 약 6분 · 매장 10:00 – 20:00 · 레스토랑 11:00 – 21:00 (공식)', meal: 'lunch', map: OUTLET_MAP, guide: OUTLET_GUIDE, pos: [34.40811, 135.29506] },
      { time: '13:30', title: '돈키호테 린쿠점', kind: 'shop', note: '역에서 도보 약 5분 · 09:00 – 익일 01:00', map: DONKI_MAP, guide: DONKI_GUIDE, pos: [34.40769, 135.29848] },
      { time: '14:20', title: '센슈노유 온천', kind: 'sight', note: '2시간 이상 · 16:40 쯤 나와서 역으로 (도보 약 10분) · 01.05 는 평일 요금 · 수건 대여 100엔 · 목욕 수건 200엔 · 캐리어 프런트 보관 500엔', map: ONSEN_MAP, guide: ONSEN_GUIDE, pos: [34.41501, 135.29838] },
      { time: '16:55', title: '린쿠타운역 출발', kind: 'move', note: 'JR 간쿠 쾌속 · 2번선 · 5분 · 370엔 (ICOCA) · 놓치면 난카이 17:08 (1번선)', map: RINKU_STATION_MAP, guide: RINKU_GUIDE, pos: [34.41095, 135.29992], route: route('りんくうタウン駅', '関西空港駅') },
      { time: '17:00', title: '간사이공항역 도착', kind: 'move', note: 'JR 3 · 4번선', map: MEET_MAP, guide: RINKU_GUIDE, pos: [34.43580, 135.24354], far: true },
      { time: '17:00', title: '개찰구 앞 해산', kind: 'meet', note: 'JR 개찰구 (난카이 개찰구 바로 옆) · 코2 는 걸어서 T1 · 코1 이1 은 에어로플라자 1층 셔틀로 T2 (7 – 9분) → 17:20 카운터 오픈', map: MEET_MAP },
      { time: '19:20', title: '간사이 T1 출발', kind: 'flight', note: 'TW314', who: ['코2'] },
      { time: '19:50', title: '간사이 T2 출발', kind: 'flight', note: '피치 · T2 국제선 1층 카운터에서 체크인 (온라인 체크인 불가) · 17:20 – 19:00 (마감 후 불가) · 탑승구 19:20 까지', who: ['코1', '이1'] },
      { time: '20:55', title: '대구 도착', kind: 'flight', note: '', who: ['코2'] },
      { time: '21:50', title: '인천 도착', kind: 'flight', note: '', who: ['코1', '이1'] },
    ],
    meals: {
      lunch: [
        {
          title: '텐푸라 · 마메토라 (まめ寅)',
          tag: '1순위',
          lines: [
            '아울렛 안 텐푸라 전문 식당 · 텐동 · 정식 · 우동',
            '예전에 먹은 텐동 가게일 가능성 (확인 불가)',
            '영업시간 · 01.05 영업 미확인 · 072-463-7513',
          ],
          map: 'https://platinumaps.jp/d/premiumoutlets-rinku?spot=139635',
          guide: OUTLET_GUIDE,
        },
        {
          title: '푸드코트 · 린쿠 푸드파크',
          lines: [
            '텐푸라 (博多天麩羅 あげてんや) · 라멘 · 타코야키 · 오므라이스 · 야키니쿠 정식 등',
            '각자 골라 먹기 좋음 · 072-458-4636',
          ],
          map: 'https://platinumaps.jp/d/premiumoutlets-rinku?spot=139562',
          guide: OUTLET_GUIDE,
        },
        {
          title: '우동 · 가마타케 우동',
          lines: [
            '치쿠와 튀김 + 반숙 달걀 튀김 우동 (ちく玉天ぶっかけ) · 아카시야키',
            '072-463-9056',
          ],
          map: 'https://platinumaps.jp/d/premiumoutlets-rinku?spot=139667',
          guide: OUTLET_GUIDE,
        },
        {
          title: '오야코동 · 도리산와',
          lines: [
            '나고야 코친 오야코동 전문',
            '072-468-6858',
          ],
          map: 'https://platinumaps.jp/d/premiumoutlets-rinku?poipreview=sHjcghnGv',
          guide: OUTLET_GUIDE,
        },
      ],
    },
    info: [
      {
        title: '린쿠 프리미엄 아울렛',
        tag: '확정',
        lines: [
          '린쿠타운역에서 도보 약 6분',
          '10:00 – 20:00 · 연초 변동 가능',
          '약 210개 매장 · 푸드코트 있음',
        ],
        map: OUTLET_MAP,
        guide: OUTLET_GUIDE,
      },
      {
        title: '돈키호테 린쿠점',
        tag: '확정',
        lines: [
          '린쿠타운역에서 도보 약 5분 · 니토리 쇼핑센터 1층',
          '09:00 – 익일 01:00',
          '코1 · 이1 은 기내 수하물만 · 액체 100ml 이하 · 술 불가',
        ],
        map: DONKI_MAP,
        guide: DONKI_GUIDE,
      },
      {
        title: '센슈노유 온천',
        lines: [
          '린쿠타운역에서 도보 약 8분',
          '07:00 – 24:00 · 최종 입장 23:30',
          '평일 900엔 · 연말연시는 특별 요금',
          '수건 100엔 · 목욕 수건 200엔 · 샴푸 등 비치',
          '캐리어는 프런트 보관 · 1개 500엔',
        ],
        map: ONSEN_MAP,
        guide: ONSEN_GUIDE,
      },
    ],
  },
];

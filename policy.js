/* 이용 안내·이용약관·개인정보 처리방침 — 한 곳에서 쓰고 앱 화면(설정 › 약관·정책)·처음 안내·결과 아래 고지·
 * 인쇄 바닥글·따로 여는 policy.html(앱스토어 등록용 주소)이 모두 여기 글을 쓴다. (2026-10-31)
 *
 * 문구 원칙
 *   · 「재미로 보세요」처럼 앱의 무게를 깎는 말은 쓰지 않는다. 「전통 해석을 옮긴 참고 자료」로 성격을 밝힌다.
 *   · 효과를 약속하는 말(「반드시」「이루어진다」)을 쓰지 않는다. 부적은 「예로부터 전하는 쓰임」으로 적는다.
 *   · 면책은 약관규제법 제7조에 맞게 — 천율의 고의·중대한 과실까지 면하지 않는다(그런 조항은 무효).
 *   · 사실과 다른 약속을 하지 않는다: 지금 천율은 입력값을 서버로 보내지 않는다. 바뀌면 이 글부터 고친다.
 *
 * 출시 전에 OPERATOR 를 채운다(개인정보 보호책임자 연락처는 처리방침의 필수 항목). 비어 있으면 「판매 페이지의 문의처」로 안내한다.
 */
(function (global) {
  'use strict';

  const VERSION = '2026-12-17';          // 바꾸면 처음 안내가 한 번 더 뜬다(undam.notice). 12-17: 처리방침에 만세력 셈(출생지 경도는 저장 안 함) 명시 · 맥 앱 주소. 12-16: 무료 만세력 추가. 12-02: 무료 범위(오늘 운 전부 · 맛보기) · 기본팩 그림 · 윈도우 판 조항
  /* 상호 · 사업자등록번호 · 주소 · 전화 · 메일은 글자 그대로 적지 않는다(2026-12-10 주인 요청) — 소스만 긁어 가는 봇이
   * 주소록을 못 만들게 글자 번호(+11)로 적고, 화면에 그릴 때만 맞춘다. 사람에게는 전과 똑같이 보인다(전자상거래법 제10조 — 숨기지 않는다).
   * 값을 바꿀 때: py -c "print([ord(c)+11 for c in '새 값'])" 로 지은 수를 넣는다. */
  const U = a => String.fromCharCode.apply(null, a.map(n => n - 11));
  const OPERATOR = {
    name: '천율',        // 상호 또는 운영자 이름
    owner: '허준석',       // 대표자
    officer: '허준석',     // 개인정보 보호책임자 이름
    contact: U([115, 112, 119, 123, 75, 110, 115, 112, 122, 121, 132, 128, 119, 57, 110, 122, 57, 118, 125]),   // 문의 연락처 — 회사 도메인 메일(ImprovMX 가 주인 메일로 넘김, 2026-12-10 주인 결정)
    bizno: U([60, 59, 67, 56, 60, 67, 56, 63, 66, 67, 60, 63]),   // 사업자등록번호
    // ── 사업자 정보(2026-11-22, 사용자가 준 사업자등록증·통신판매업 신고증에서) — 전자상거래법이 사이트에 적으라는 것 ──
    bizname: U([52991, 45808, 53563, 43, 54739, 51467]),   // 사업자등록증의 상호(간판 이름 「천율」과 다르다)
    mailorder: '2020-서울용산-2192',              // 통신판매업 신고번호 — 천율 도메인을 넣는 **변경신고 뒤에** 그대로 쓴다
    address: U([49447, 50883, 53956, 48335, 49895, 43, 50868, 49339, 44407, 43, 49363, 52296, 47207, 63, 64, 44611, 43, 66, 68, 51, 49899, 44239, 46052, 52]),   // 사업장 소재지
    tel: U([59, 61, 56, 62, 60, 63, 60, 56, 62, 66, 59, 65]),   // 전화(2026-11-22 사용자 「일단 이 번호로」)
  };
  /* 서로 잇는 주소 — 앱 · 공개사이트 · 점집사이트가 모두 이 표를 본다(2026-11-22). 비어 있으면 그 단추는 안 보이거나 「준비 중」으로 뜬다.
   *   jeomjip   점집 사이트 주소(예: https://cheonyul.co.kr). 앱의 「천율에 관하여」에 「천율 점집」 단추가 생긴다. 2026-11-25 사용자 지시: 웹 점집은 값이 다른 독립 사이트라 앱(애플·안드로이드 모두)에서는 링크하지 않는다 — 비워 둘 것.
   *   appStore  애플 App Store 의 앱 주소(예: https://apps.apple.com/kr/app/id0000000000). 아이폰·아이패드·맥이 한 주소다.
   *   macStore  맥 앱 주소. 맥은 따로 심사받으니 승인되어 스토어에 뜬 뒤에 채운다 — 비어 있으면 맥 칸은 「출시 준비 중」
   *             (아이폰 주소로 넘기지 않는다, 2026-12-05). iOS 1.0.1 은 2026-12-06 출시 — appStore 에 넣음
   *   playStore 구글 플레이의 앱 주소(예: https://play.google.com/store/apps/details?id=com.hartland73.cheonyul). 정식 출시 뒤에 채운다(2026-12-01)
   *   inApple   true 로 하면 애플 앱 안에서도 점집 단추를 보여 준다. **기본 false** — 애플은 앱 안에서 바깥 결제처로
   *             이끄는 단추를 심사에서 막는다(심사 지침 3.1.1 · 3.1.3). 안드로이드·윈도우·웹에서는 늘 보인다. */
  const LINKS = { jeomjip: '', appStore: 'https://apps.apple.com/kr/app/id6837950266', macStore: 'https://apps.apple.com/kr/app/id6837950266?platform=mac', playStore: '', inApple: false };

  /* 앱 요금 안내(2026-11-25) — 애플(아이폰·아이패드·맥)과 안드로이드(Google Play)는 **같은 상품 · 같은 값 · 같은 방법**.
   * 값은 한국 스토어 기준 원(부가세 포함). 다른 나라에서는 각 스토어가 그 나라 돈으로 정한 값이 구매 화면에 뜬다.
   * 정본은 App Store Connect · Google Play Console 의 값이다 — 거기를 바꾸면 여기도 고친다(Cheonyul.storekit 과 같게).
   * 웹 점집(cheonyul.co.kr)은 한 번 보는 단건만 파는 따로 결제하는 곳이라 여기에 넣지 않는다. 같은 풀이는 같은 값(2026-12-01 가격 일원화,
   * 기준표 천율앱/가격표.json — 웹_맞추기.py 가 대조). */
  const PRICING = [
    { id: 'free', kind: { ko: '무료', en: 'Free' }, price: 0, name: { ko: '무료', en: 'Free' },
      // 2026-12-01 주인 「오늘의 운세만 무료, 나머지는 맛보기」(v211~v224) — 결론은 보이고 까닭은 잠근다. 자리마다의 경계는 grade.js FEATURES 의 free 글
      what: { ko: '오늘 운과 만세력(여덟 글자 · 대운 · 절기 · 쉽게 풀어 보기)은 전부. 그 밖의 풀이는 맛보기 — 사주 팔자표 · 오행 · 열두 별 · 인생 흐름 · 점괘 네 장(작은 그림 · 기본 화풍)과 첫 문장 · 토정 총운과 이번 달 · 궁합 점수와 세 관문 · 오늘의 인연 · 이름 풀이 첫 대목과 후보 3개 · 택일 하루 판정',
              en: 'The full daily fortune and the full Manseryeok (birth chart, ten-year cycles, solar terms, plain-language notes). Everything else as a preview — Saju chart, five elements, twelve stars and life flow · four fortune cards (small images, basic style) with their first lines · Tojeong overview and this month · compatibility score and three checks · today’s connection · the first part of a name reading and 3 candidates · a one-day verdict for date selection' } },
    { id: 'fortune', kind: { ko: '한 번 구매', en: 'One-time' }, price: 3300, name: { ko: '2027 신년운세', en: '2027 New Year Fortune' },
      what: { ko: '2027년 토정비결 열두 달 풀이 — 구매 뒤 처음 정한 한 사람의 것', en: 'The Tojeong reading for all twelve months of 2027 — for the one person you choose first after buying' } },
    { id: 'basic', kind: { ko: '한 번 구매(평생)', en: 'One-time (lifetime)' }, price: 22000, name: { ko: '기본팩', en: 'Basic Pack' },
      what: { ko: '사주 상세 해석 · 토정비결 달별 운 · 점괘 전부와 풀이 전문(큰 그림 · 네 가지 화풍) · 원본 해석 · 부적 추천 · 귀인·살 · 인연(연애)의 상대 알아보기 · 만나기 좋은 날 달력 · 열두 달 흐름 · 오늘의 색 · 인쇄·PDF · 그림 저장 · 백업·복구 · 애플워치 연동(애플 기기)',
              en: 'Detailed Saju · Tojeong month by month · all fortune cards with full readings (full-size images, four art styles) · original interpretations · talisman suggestions · helpers & obstacles · relationships: partner match, best-day calendar, yearly flow and lucky colour · print / PDF · image saving · backup & restore · Apple Watch (Apple devices)' } },
    { id: 'naming', kind: { ko: '30일 이용권', en: '30-day pass' }, price: 15000, name: { ko: '작명 30일 이용권', en: 'Naming 30-Day Pass' },
      what: { ko: '이름 풀이 심화 · 한자 이름 추천 · 이름 짓기 · 개명 · 외국인 한국 이름 — 후보 전부', en: 'In-depth name analysis, hanja suggestions, baby names, name change, Korean names for foreigners — all candidates' } },
    { id: 'compat', kind: { ko: '30일 이용권', en: '30-day pass' }, price: 9900, name: { ko: '궁합 30일 이용권', en: 'Compatibility 30-Day Pass' },
      what: { ko: '궁합 상세 풀이 — 속궁합 · 겉궁합 세부 · 네 때 별 비교', en: 'Detailed compatibility — inner and outer match, life stages compared' } },
    { id: 'taegil', kind: { ko: '30일 이용권', en: '30-day pass' }, price: 9900, name: { ko: '택일 30일 이용권', en: 'Date Selection 30-Day Pass' },
      what: { ko: '월간 택일 달력 · 좋은 날 추천 · 혼인 날 찾기', en: 'Monthly calendar · best days · wedding date finder' } },
    { id: 'all', kind: { ko: '한 번 구매(평생)', en: 'One-time (lifetime)' }, price: 49000, name: { ko: '전체 평생', en: 'Lifetime All Access' },
      what: { ko: '기본팩 + 작명 · 궁합 · 택일을 기간 없이', en: 'Basic Pack plus naming, compatibility and date selection with no time limit' } },
    { id: 'pro.monthly', kind: { ko: '자동 갱신 구독', en: 'Auto-renewing subscription' }, price: 19900, per: { ko: '월', en: 'month' }, trial: true, name: { ko: '천율 프로 (월)', en: 'Cheonyul Pro (monthly)' },
      what: { ko: '위의 모든 기능 + 상담하시는 분을 위한 손님 장부 · 전문가 풀이 · 이야기 거리 · 암호 백업', en: 'Everything above, plus tools for readers: client notebook, expert readings, conversation starters and password-protected backup' } },
    { id: 'pro.yearly', kind: { ko: '자동 갱신 구독', en: 'Auto-renewing subscription' }, price: 199000, per: { ko: '년', en: 'year' }, trial: true, name: { ko: '천율 프로 (연)', en: 'Cheonyul Pro (yearly)' },
      what: { ko: '천율 프로 월과 같음 — 1년 단위', en: 'Same as Pro monthly, billed yearly' } },
  ];
  /* 한눈에 보기(2026-11-30) — 무엇을 사면 어디까지. 앱 구매 화면의 표(purchase.js GROUPS · compare)와 칸이 같아야 한다 — test_purchase.mjs 가 대조한다.
   * 칸 차례: 무료 · 기본팩 · 30일권 · 전체 평생 · 프로.  ● 열림 · ◐ 무료 맛보기 · – 없음. 30일권 칸의 글은 어느 권인지 */
  const PLAN = {
    cols: [{ ko: '무료', en: 'Free' }, { ko: '기본팩', en: 'Basic' }, { ko: '30일권', en: '30-Day' }, { ko: '전체 평생', en: 'Lifetime' }, { ko: '프로', en: 'Pro' }],
    rows: [
      { id: 'deep', ko: '사주 · 점괘 · 토정 깊은 풀이', en: 'In-depth Saju, cards & yearly fortune', cells: ['◐', '●', '–', '●', '●'] },
      { id: 'inyeon', ko: '인연 · 연애', en: 'Relationships', cells: ['◐', '●', '–', '●', '●'] },
      { id: 'keep', ko: '인쇄·PDF · 백업 · 애플워치', en: 'Print/PDF · backup · Apple Watch', cells: ['◐ 워치 7일 체험', '●', '–', '●', '●'] },
      { id: 'naming', ko: '작명', en: 'Naming', cells: ['◐', '–', '● 작명권', '●', '●'] },
      { id: 'compat', ko: '궁합', en: 'Compatibility', cells: ['◐', '–', '● 궁합권', '●', '●'] },
      { id: 'taegil', ko: '택일', en: 'Date selection', cells: ['◐', '–', '● 택일권', '●', '●'] },
      { id: 'pro', ko: '상담 도구', en: 'Practitioner tools', cells: ['–', '–', '–', '–', '●'] },
    ],
  };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const opName = () => OPERATOR.name || '천율';
  const contactLine = () => OPERATOR.contact
    ? `${OPERATOR.officer ? esc(OPERATOR.officer) + ' · ' : ''}${esc(OPERATOR.contact)}`
    : '앱을 내려받은 판매 페이지의 문의처';

  /* 풀이의 바탕 — 천율이 무엇에 기대어 셈하고 푸는가(2026-11-23 사용자 지시로 다시 씀).
   * 특정한 옛 글의 이름을 내세우지 않는다. 당사주·토정비결·음양오행은 누구의 것도 아닌, 예로부터 전해 온 전통이다.
   * 천율은 그 「셈하는 법」만 따르고 풀이 글·그림은 새로 지었다 — 이 사실을 그대로 적는다(없는 근거를 지어 대지 않는다).
   * 앱의 「천율에 관하여」·인쇄물·약관 안내, 두 사이트가 모두 이 글을 쓴다. */
  const BASIS = {
    line: '전통 당사주 · 토정비결 · 음양오행에 바탕',
    lead: '천율의 풀이는 우리 땅에서 오래도록 전해 온 전통 사주 풀이에 바탕을 둡니다. 셈하는 법은 전통을 그대로 따르고, 풀이 글과 그림은 모두 오늘의 말로 새로 지었습니다.',
    items: [
      ['사주 여덟 글자', '四柱八字', '태어난 해·달·날·시를 옛 달력의 글자(육십갑자) 여덟 자로 옮겨 타고난 바탕을 봅니다. 동아시아에서 천 년 넘게 써 온 방법입니다.'],
      ['만세력', '萬歲曆', '해와 달, 절기의 움직임을 날마다 육십갑자로 적어 둔 달력입니다. 천율의 만세력은 입춘과 절기가 드는 시각을 기준으로 태어난 때의 여덟 글자와 10년마다 바뀌는 큰 흐름(대운)을 셈해 보여 드립니다.'],
      ['당사주', '唐四柱', '여덟 글자에 열두 별을 차례로 짚어 초년·청년·장년·말년의 흐름을 읽는 풀이입니다. 어려운 글 대신 그림으로 풀어, 예로부터 백성들 사이에 널리 전해 왔습니다.'],
      ['음양오행', '陰陽五行', '세상 만물이 음과 양, 그리고 나무·불·흙·쇠·물 다섯 기운의 어울림으로 움직인다고 보는 생각입니다. 주역에서 비롯해 성리학이 다듬어 온 우리 옛사람들의 세계관이며, 사주·궁합·택일·이름 풀이가 모두 여기에 뿌리를 둡니다.'],
      ['토정비결', '土亭秘訣', '조선의 학자 토정 이지함의 이름으로 전해 오는 한 해 운수 풀이입니다. 태어난 해·달·날로 괘를 뽑아 한 해의 흐름과 열두 달을 봅니다. 설이면 집집이 보던 세시풍속입니다.'],
      ['궁합 · 택일 · 이름', '宮合 · 擇日 · 姓名', '두 사람의 띠와 기운이 맞는지, 큰일을 치르기 좋은 날이 언제인지, 이름의 뜻과 획수와 소리가 어울리는지를 전해 오는 법식대로 살핍니다.'],
    ],
    tail: '이 전통은 어느 한 사람의 것이 아니라 대대로 물려 온 것입니다. 천율은 남의 글이나 그림을 옮겨 싣지 않으며, 전통에 없는 것을 덧붙일 때는 덧붙였다고 밝힙니다.',
  };
  /** 사업자 정보 한 줄 — 가장 작은 글씨로(2026-11-23 사용자 지시). 법이 적으라는 것이라 빼지는 않는다 */
  function bizLine() {
    const a = [OPERATOR.bizname ? '상호 ' + OPERATOR.bizname : '', OPERATOR.bizno ? '사업자등록번호 ' + OPERATOR.bizno : '',
      OPERATOR.mailorder ? '통신판매업 신고 ' + OPERATOR.mailorder : '', OPERATOR.address || '', OPERATOR.tel ? '전화 ' + OPERATOR.tel : ''].filter(Boolean);
    return a.length ? `<small style="display:block;margin-top:4px;font-size:10.5px;line-height:1.5;opacity:.3;font-weight:400;">${esc(a.join(' · '))}</small>` : '';
  }
  function basisHTML() {
    return `<p>${esc(BASIS.lead)}</p><dl class="basis">${BASIS.items.map(([k, h, v]) =>
      `<dt>${esc(k)} <small>${esc(h)}</small></dt><dd>${esc(v)}</dd>`).join('')}</dl><p>${esc(BASIS.tail)}</p>`;
  }

  /* 짧은 고지 — 결과 아래·인쇄 바닥글 */
  const NOTICE = {
    general: '천율의 풀이는 전통 당사주와 토정비결의 해석을 오늘의 말로 옮긴 참고 자료이며, 앞날을 단정하거나 보장하지 않습니다. ' +
      '혼인·계약·투자·치료처럼 중요한 일은 본인의 판단과 해당 분야 전문가의 조언을 바탕으로 정하십시오.',
    health: '몸과 병에 관한 점괘는 옛 해석일 뿐 진단이 아닙니다. 몸이 불편하면 의료기관의 진료를 받으십시오.',
    buseok: '부적은 예로부터 전해 오는 기원의 그림입니다. 적힌 쓰임은 전통에서 전하는 뜻이며, 특정한 효과를 약속하지 않습니다.',
    others: '다른 사람의 생년월일은 그 사람의 허락을 받고 넣으십시오. 넣은 정보는 이 기기에만 남습니다.',
    members: '상담 장부에 손님의 정보를 남길 때는 손님에게 그 사실과 쓰임을 알리고 동의를 받으십시오. ' +
      '장부를 쓰는 분이 그 정보를 맡아 관리하는 분입니다.',
  };

  /* 처음 실행 때 한 번 — 세 줄 */
  const FIRST = [
    ['참고 자료입니다', '천율은 전통 당사주의 해석을 전하는 도구입니다. 풀이는 앞날을 단정하거나 보장하지 않으며, 결정은 이용자 본인의 몫입니다.'],
    ['정보는 이 기기에만', '넣으신 이름·생년월일시와 상담 장부는 이 기기 안에만 저장됩니다. 천율은 이 정보를 서버로 보내거나 모으지 않습니다. 애플워치를 함께 쓰면 오늘 운 요약(이름과 날짜별 풀이)만 내 워치로 건너갑니다.'],
    ['중요한 일은 전문가와', '건강·법률·재산·투자에 관한 판단은 천율의 풀이가 아니라 의사·변호사·세무사 등 전문가의 조언에 따르십시오.'],
  ];

  const sec = (h, body) => `<h3>${h}</h3>${body}`;
  const p = t => `<p>${t}</p>`;
  const ol = items => `<ol class="pol-ol">${items.map(x => `<li>${x}</li>`).join('')}</ol>`;

  /* 이용 안내 — 책임의 범위를 쉬운 말로 */
  function guideHTML() {
    return sec('천율이 드리는 것', p('천율은 예로부터 전해 온 당사주와 토정비결, 음양오행의 법식을 따라 사주·점괘·토정비결·궁합·택일·작명을 셈하고, 만세력은 입춘과 절기를 기준으로 따로 셈해, ' +
        '그 풀이를 오늘의 말로 새로 지어 보여 드립니다. 부적은 예로부터 전하는 도안을 새로 그린 그림입니다.')) +
      sec('풀이의 바탕', basisHTML()) +
      sec('풀이의 성격', p('당사주와 토정비결은 오랜 세월 이어 온 전통 해석입니다. 과학적으로 검증된 예측이 아니며, ' +
        '같은 사람이라도 해석하는 사람과 유파에 따라 풀이가 다를 수 있습니다. 천율의 풀이는 삶을 돌아보는 참고 자료로 써 주십시오.')) +
      sec('결정은 이용자의 몫', p('혼인·이사·계약·투자·치료·진학·취업 같은 결정은 이용자 본인의 판단으로 하십시오. ' +
        '천율의 풀이를 근거로 내린 결정의 결과에 대하여 천율은 책임을 지지 않습니다. 다만 천율의 고의 또는 중대한 과실로 생긴 손해는 그러하지 않습니다.')) +
      sec('전문 상담을 대신하지 않습니다', p('건강에 관한 점괘는 진단이 아니고, 재물·관재에 관한 풀이는 재무·법률 조언이 아닙니다. ' +
        '그런 일은 의료기관과 해당 분야 전문가에게 상의하십시오.')) +
      sec('부적', p(NOTICE.buseok + ' 저장한 그림은 개인의 배경화면이나 인쇄용으로 쓰실 수 있습니다.')) +
      sec('정보는 이 기기에만', p('넣으신 정보는 이 기기 안에만 남습니다. 자세한 내용은 아래 「개인정보 처리방침」에 적었습니다.'));
  }

  /* 이용약관 */
  function termsHTML() {
    return p(`이 약관은 ${esc(opName())}(이하 「운영자」)이 제공하는 천율 앱과 웹(이하 「천율」)을 쓰는 조건을 정합니다.`) +
      ol([
        '<b>서비스</b> — 천율은 전통 당사주에 따른 사주·점괘·토정비결·궁합·택일·작명 풀이와 절기 기준 만세력, 부적 그림, 상담 장부 기능을 제공합니다.',
        '<b>풀이의 성격</b> — 풀이는 전통 해석을 옮긴 참고용 콘텐츠이며, 미래의 일이나 특정한 결과를 보장하지 않습니다. 과학적으로 검증된 예측이 아닙니다.',
        '<b>이용자의 판단</b> — 천율의 풀이를 참고해 내린 결정과 그 결과는 이용자 본인의 판단에 따른 것입니다. 천율은 의료·법률·세무·투자 등 전문가의 판단을 대신하지 않습니다.',
        '<b>책임의 제한</b> — 운영자는 풀이 내용을 따르거나 따르지 않아 생긴 결과, 이용자가 기기에 저장한 정보의 분실(기기 고장·분실, 앱 삭제, 브라우저 저장 공간 삭제 등)에 대하여 책임을 지지 않습니다. ' +
          '다만 운영자의 고의 또는 중대한 과실로 생긴 손해와 관계 법령이 운영자의 책임으로 정한 손해는 그러하지 않습니다.',
        '<b>저장과 백업</b> — 천율은 입력한 정보를 이 기기 안에만 저장합니다. 기기를 바꾸거나 지우기 전에는 「더보기 › 이 앱 › 백업·복구」에서 백업 파일을 만들어 직접 옮겨 두십시오(기본팩·전체 평생·프로). 프로 이용자는 비밀번호로 잠근 <b>암호 백업</b> 파일을 만들어 다른 기기에서 이어 쓰거나 함께 일하는 사람에게 건넬 수 있습니다 — 기기 사이를 저절로 맞추는 기능은 아니며, 파일은 이용자가 직접 옮깁니다. 암호 백업의 비밀번호는 어디에도 저장되지 않아 잊으면 운영자도 풀 수 없습니다. 백업 파일을 어디에 두고 누구에게 건네는지는 이용자가 정하며, 그에 따른 책임은 이용자에게 있습니다. 다만 아이폰·아이패드·맥에서 기기 백업(아이클라우드 백업 등)을 켜 두면 앱 자료가 이용자 본인의 그 백업에 함께 담길 수 있습니다 — 이 백업은 이용자의 계정에만 있고 운영자는 볼 수 없습니다. 안드로이드 앱은 기기 백업에 자료를 싣지 않습니다.',
        '<b>손님 정보</b> — 상담 장부에 다른 사람의 정보를 저장하는 이용자는 그 정보를 맡아 관리하는 사람으로서 개인정보 보호 관련 법령을 지켜야 합니다. 손님에게 수집 사실과 쓰임을 알리고 동의를 받으며, 쓰임이 끝나면 지워 주십시오.',
        '<b>저작권</b> — 천율의 글·그림·화면 디자인·프로그램의 권리는 운영자에게 있습니다. 개인적인 이용(저장한 부적의 배경화면·인쇄, 결과의 개인 보관과 인쇄)을 넘어 복제·배포·판매·재가공하려면 운영자의 허락을 받아야 합니다.',
        '<b>무료와 유료</b> — 천율은 무료로 내려받아 <b>오늘 운 전부</b>와 <b>만세력 전부</b>, 그리고 그 밖의 풀이의 <b>맛보기</b>(결론과 첫 대목 — 자리마다의 범위는 「요금 안내」)를 쓸 수 있습니다. 더 깊은 풀이와 저장·인쇄는 아래 상품으로 엽니다.',
        '<b>앱 안 구매(App Store · Google Play)</b> — 아이폰·아이패드·맥 앱과 안드로이드 앱은 <b>같은 상품을 같은 값, 같은 방법으로</b> 팝니다: 「신년운세」(그 해의 토정 열두 달, 구매 뒤 처음 정한 한 사람의 것 — 한 번 구매), 「기본팩」(사주·점괘·토정 깊은 풀이, 인연(연애), 인쇄·백업 — 한 번 구매), 「30일 이용권」(작명·궁합·택일 가운데 하나 — 저절로 갱신되지 않음), 「전체 평생」(기본팩과 작명·궁합·택일을 기간 없이 — 한 번 구매), 「천율 프로」(월 또는 연 자동 갱신 구독, 처음 1주 무료 체험). 값과 「어느 상품이 무엇을 여는지」는 구매 화면의 「한눈에 보기」 표와 「요금 안내」에 적습니다. ' +
        '산 것은 같은 스토어 계정의 기기에서 같게 열립니다 — Apple ID 면 아이폰·아이패드·맥 어디서나, 구글 계정이면 안드로이드 폰·태블릿 어디서나. 다만 App Store 와 Google Play 사이에는 옮겨지지 않습니다. ' +
        '30일 이용권은 산 때부터 30일 동안 씁니다. 아이폰·아이패드·맥에서는 기간 안에 다시 사면 남은 기간 뒤에 30일이 이어지고, 안드로이드에서는 쓰는 기간이 끝난 뒤에 다시 살 수 있습니다. ' +
        '애플워치 연동은 애플 기기에서 7일 무료 체험(요금 없음, Apple ID 마다 한 번)을 받을 수 있고, 체험이 끝난 뒤에는 기본팩이나 프로에서 이어집니다(30일 이용권에는 들어 있지 않습니다). ' +
          '결제는 이용자의 스토어 계정으로 App Store(Apple) 또는 Google Play(Google)가 처리합니다. 구독은 기간이 끝나기 24시간 전까지 해지하지 않으면 같은 기간·값으로 저절로 갱신되고, 갱신 값은 기간 끝 24시간 안에 청구됩니다. ' +
          '무료 체험 기간 중에 해지하면 청구되지 않으며, 체험 중 구독을 사면 남은 체험 기간은 없어집니다. 구독 관리·해지는 App Store 계정 설정(애플) 또는 Google Play 의 「결제 및 정기 결제」(안드로이드)에서 하고, 환불은 각 스토어의 정책에 따라 Apple 또는 Google 에 요청합니다. ' +
          '애플 기기에서는 운영자가 나누어 주는 Apple 오퍼 코드(무료·할인 코드)를 앱의 「코드 입력」, App Store 의 「기프트 카드 또는 코드 사용」, 받은 교환 링크에서 쓸 수 있습니다. 코드는 Apple 이 확인·처리하며, 코드마다 쓸 수 있는 기간·횟수·대상이 정해져 있고, 같은 혜택은 한 사람이 한 번만 받을 수 있으며, 현금으로 바꾸거나 되팔 수 없습니다. 구독에 쓴 코드의 혜택 기간이 끝나면, 끝나기 24시간 전까지 해지하지 않는 한 정상 값으로 저절로 갱신됩니다. ' +
          'App Store 구매에는 이 약관과 함께 Apple 표준 사용권 계약(EULA)이, Google Play 구매에는 Google Play 서비스 약관이 적용됩니다.',
        // 2026-12-01 윈도우는 프로 시리얼이 없으면 무료 등급(v211~) — 시리얼 판매 조건은 판 곳(점빵 policy_web.js)의 약관에. 값·주소는 적지 않는다(애플 심사 3.1.1)
        '<b>윈도우 판</b> — 윈도우 PC 용 천율은 App Store · Google Play 밖에서 배포합니다. 시리얼 없이 설치하면 무료(오늘 운 · 만세력 전부와 맛보기)로 쓰고, 프로는 따로 산 시리얼(정품 인증)로 그 PC 한 대에서 엽니다. 시리얼의 값 · 결제 · 환불 · 다시 발급 조건은 시리얼을 판 곳의 약관을 따르며, App Store · Google Play 의 구매와는 서로 이어지지 않습니다.',
        '<b>유료 이용</b> — 유료 기능의 가격과 내용은 구매 화면에 표시합니다. 결제·환불은 구매한 판매처(앱 마켓 등)의 정책과 「전자상거래 등에서의 소비자보호에 관한 법률」·「콘텐츠산업 진흥법」 등 관계 법령을 따릅니다. ' +
          '사용을 시작한 디지털 콘텐츠는 청약철회가 제한될 수 있으며, 그런 경우 구매 전에 그 사실을 알립니다. 콘텐츠에 하자가 있거나 표시와 다르게 제공된 경우에는 법령에 따라 청약철회 또는 환불을 받을 수 있습니다.',
        '<b>금지 행위</b> — 프로그램을 뜯거나 고쳐 정품 인증·구매 확인을 우회하고 유료 기능을 여는 행위, 천율을 이용해 다른 사람의 권리를 침해하는 행위를 해서는 안 됩니다.',
        '<b>약관의 변경</b> — 약관을 바꿀 때는 시행 7일 전부터(이용자에게 불리한 변경은 30일 전부터) 앱 안에 알립니다.',
        '<b>준거법과 관할</b> — 이 약관은 대한민국 법률을 따르며, 분쟁은 민사소송법이 정한 법원에서 다룹니다.',
      ]) +
      p(`시행일: ${VERSION}`);
  }

  /* 개인정보 처리방침 — 개인정보 보호법 제30조 항목 순 */
  function privacyHTML() {
    return p(`${esc(opName())}(이하 「운영자」)은 개인정보 보호법을 지키며, 천율에서 정보가 어떻게 다루어지는지 아래와 같이 알려 드립니다.`) +
      ol([
        '<b>운영자가 모으는 정보</b> — 천율은 회원 가입이 없고, 이용자가 넣은 정보를 운영자의 서버로 보내지 않습니다. ' +
          'App Store 에서 받은 천율(아이폰·아이패드·맥)과 Google Play 에서 받은 천율(안드로이드)에는 정품 인증(시리얼)이 없어 운영자가 받는 정보가 없습니다. ' +
          'App Store 밖에서 받은 판(윈도우 등)에서 정품 인증을 신청할 때만, 이용자가 직접 보내 주는 <b>장치 번호</b>(기기의 고유값을 되돌릴 수 없게 바꿔 만든 번호 — 원래 기기 정보를 알아낼 수 없고, 시리얼이 그 기기 한 대에서만 열리게 하는 데 씁니다)와 회신받을 <b>연락처</b>를 운영자가 받습니다.',
        '<b>기기 안에만 저장되는 정보</b> — 이름·성별·생년월일시(양력·음력), 상담 장부의 손님 정보(이름·생년월일시·전화·주소·메모·비용), 화면 설정은 ' +
          '이 기기의 앱 저장 공간(웹은 브라우저 저장 공간)에만 저장되며 운영자는 이를 볼 수 없습니다. ' +
          '이용자가 백업 파일(또는 프로의 암호 백업 파일)을 만들면 그 파일은 이용자가 고른 곳에만 저장되고 운영자에게 오지 않습니다. ' +
          '궁합처럼 다른 사람의 정보를 넣을 때는 그 사람의 허락을 받고 넣어 주십시오. 천율은 민감정보(건강·신념 등)를 따로 묻지 않으니, 장부 메모에도 꼭 필요한 것만 적으십시오.',
        '<b>앱 안 구매</b> — App Store(안드로이드 앱은 Google Play)에서 산 기능은 Apple(Google)이 결제를 처리하며, 운영자는 이름·카드·Apple ID 같은 결제 정보를 받지 않습니다. ' +
          '앱은 Apple(Google)이 기기에 내려 주는 구매 기록(어떤 상품을 샀는지·구독이 살아 있는지)을 기기 안에서 확인해 기능을 열 뿐이며, 이 기록을 운영자의 서버로 보내지 않습니다. ' +
          'App Store · Google Play 의 판매 보고에는 개인을 알아볼 수 없는 판매 수량·금액만 운영자에게 전달됩니다. 천율 앱의 처리방침은 웹 점집(cheonyul.co.kr)과 따로이며, 웹 점집의 방침은 그 사이트에 있습니다.',
        '<b>쓰는 목적</b> — 기기 안의 정보는 풀이와 만세력(여덟 글자·대운·절기)을 이 기기 안에서 셈하고 기록을 보여 주는 데만 씁니다. 만세력에서 고르는 시각 보정·출생지(경도)는 그 자리의 셈에만 쓰고 따로 저장하거나 보내지 않습니다. (App Store 밖 판에서 받은) 장치 번호와 연락처는 시리얼 발급·재발급과 구매 확인, 문의 회신에만 씁니다.',
        '<b>보관 기간과 파기</b> — 기기 안의 정보는 이용자가 지울 때까지 남습니다(상담 장부의 삭제, 앱 삭제, 브라우저의 사이트 데이터 삭제). ' +
          '장치 번호와 연락처는 시리얼을 쓸 수 있는 동안 보관하고, 관계 법령이 보관을 정한 경우(예: 전자상거래법상 계약·결제 기록 5년) 그 기간이 지나면 지체 없이 파기합니다.',
        '<b>제3자 제공·처리 위탁</b> — 없습니다.',
        '<b>외부로 연결되는 경우</b> — 앱은 글꼴·그림·풀이 자료를 모두 앱 안에 두어, 풀이를 보거나 글꼴을 바꿀 때 외부 서버에 연결하지 않습니다(분석·광고 도구도 없습니다). 앱 안 구매와 구매 복원을 할 때만 기기가 App Store(Google Play)와 통신합니다. ' +
          '웹으로 이용하면 웹사이트를 제공하는 서버에 일반적인 접속 기록이 남을 수 있으며, 운영자는 이를 이용자를 알아보는 데 쓰지 않습니다.',
        '<b>이용자의 권리</b> — 기기 안의 정보는 이용자가 앱에서 직접 보고 고치고 지울 수 있습니다. 운영자가 받은 장치 번호·연락처는 아래 문의처로 열람·정정·삭제·처리정지를 요청하실 수 있습니다.',
        '<b>안전 조치</b> — 상담 장부에는 전화·주소·비용 가림과 비밀번호 잠금이 있습니다. 이는 화면 가림이므로 기기의 잠금(비밀번호·생체 인증)을 함께 쓰십시오. 암호를 걸지 않은 백업 파일·장부를 내보낸 글에는 개인정보가 그대로 들어 있으니 다른 사람에게 보내지 마십시오. ' +
          '프로의 <b>암호 백업</b>은 이용자가 정한 비밀번호에서 열쇠를 만들어(PBKDF2-SHA256 60만 번) AES-256-GCM 으로 기기 안에서 잠급니다. 비밀번호와 열쇠는 저장하거나 어디로 보내지 않으며, 비밀번호를 잊으면 운영자를 포함해 누구도 파일을 풀 수 없습니다. 비밀번호는 파일과 다른 길로 전하십시오.',
        '<b>손님 정보를 저장하는 상담사께</b> — 상담 장부에 손님의 정보를 넣는 이용자는 그 정보를 처리하는 사람으로서 손님에게 수집 사실과 쓰임을 알리고 동의를 받아야 하며, 만 14세 미만 아동의 정보는 법정대리인의 동의를 받아야 합니다. 손님 정보가 든 백업 파일을 다른 사람에게 건네는 것은 개인정보를 제3자에게 주는 일이 될 수 있으니, 건네기 전에 손님에게 받는 사람과 쓰임을 알리고 동의를 받으십시오. 운영자는 그 정보를 볼 수 없고 대신 처리할 수 없습니다.',
        `<b>문의처(개인정보 보호책임자)</b> — ${contactLine()}${OPERATOR.owner ? ` · 대표 ${esc(OPERATOR.owner)}` : ''}. ${bizLine()}` +
          '개인정보 침해에 관한 상담은 개인정보침해신고센터(국번 없이 118), 개인정보 분쟁조정위원회(1833-6972)에도 하실 수 있습니다.',
        '<b>변경</b> — 이 방침을 바꾸면 시행 7일 전부터 앱 안에 알립니다.',
      ]) +
      p(`시행일: ${VERSION}`);
  }

  /* ── 요금 안내(앱) — 한국어 · 영어. 공개사이트 pricing.html 이 쓴다 ───────────── */
  const won = (n, en) => (n ? (en ? '₩' + n.toLocaleString('en-US') : n.toLocaleString('ko-KR') + '원') : (en ? 'Free' : '무료'));
  function pricingHTML(lang) {
    const en = lang === 'en', T = o => esc(o[en ? 'en' : 'ko']);
    const rows = PRICING.map(x => `<tr><td><b>${T(x.name)}</b><br><small>${T(x.kind)}</small></td><td>${T(x.what)}</td><td class="num">${won(x.price, en)}${x.per ? ' / ' + T(x.per) : ''}${x.trial ? `<br><small>${en ? 'first week free' : '처음 1주 무료'}</small>` : ''}</td></tr>`).join('');
    const table = `<table class="price"><thead><tr><th>${en ? 'Item' : '상품'}</th><th>${en ? 'What it opens' : '여는 것'}</th><th>${en ? 'Price' : '값'}</th></tr></thead><tbody>${rows}</tbody></table>`;
    const PASS_EN = { '작명권': 'Naming', '궁합권': 'Compat.', '택일권': 'Dates', '워치 7일 체험': 'Watch 7-day trial' };
    const cellT = c => { const [sym, ...rest] = c.split(' '); const t = rest.join(' '); return esc(sym) + (t ? `<br><small>${esc(en ? PASS_EN[t] || t : t)}</small>` : ''); };
    const grid = `<table class="price plan"><thead><tr><th></th>${PLAN.cols.map(c => `<th>${T(c)}</th>`).join('')}</tr></thead><tbody>${
      PLAN.rows.map(r => `<tr><td><b>${T(r)}</b></td>${r.cells.map(c => `<td class="num" style="text-align:center;">${cellT(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>
      <p><small>${en ? '● included · ◐ free preview · – not in this item. A 30-Day Pass unlocks only the one you buy (naming, compatibility or dates).' : '● 열림 · ◐ 무료 맛보기 · – 이 상품에는 없음. 30일권은 작명 · 궁합 · 택일 가운데 산 것 하나만 엽니다.'}</small></p>`;
    if (en) return p('The iPhone · iPad · Mac app (App Store) and the Android app (Google Play) sell <b>the same items at the same prices, in the same way</b>. Prices are for the Korean store and include VAT; in other countries each store shows its own local price on the purchase screen.') + sec('At a glance — what each item unlocks', grid) + table +
      sec('How buying works', ol([
        'Buy and restore inside the app: <b>More › Plan</b> (or “See plans” on a locked item). Payment is handled by Apple (App Store) or Google (Google Play) with your store account; we never see your card or account details.',
        'What you buy opens on every device signed in to the same store account — any iPhone, iPad or Mac with your Apple ID, or any Android phone or tablet with your Google account. Purchases do not move between the App Store and Google Play.',
        '30-day passes do not renew automatically. On Apple devices, buying again during the period adds 30 days after the remaining time; on Android you can buy again once the period has ended.',
        'Cheonyul Pro renews automatically for the same period and price unless cancelled at least 24 hours before the period ends. The first week is a free trial; cancel during the trial and you are not charged. Manage or cancel in your App Store account settings, or in Google Play › Payments & subscriptions.',
        'Refunds follow the store’s policy: Apple (reportaproblem.apple.com) or Google Play (your order history at play.google.com).',
        'The Apple Watch 7-day free trial is available on Apple devices only.',
        'If you received an Apple offer code (free or discount), redeem it on an Apple device under <b>More › Plan › Redeem Code</b> or through the link you received. A code used on a subscription renews automatically at the regular price when its offer period ends, unless you cancel.',
        'The Cheonyul Fortune House website (cheonyul.co.kr) is a separate service with its own one-time prices; app purchases and website payments are not shared.',
      ])) + p(`Effective: ${VERSION}`);
    return p('아이폰·아이패드·맥 앱(App Store)과 안드로이드 앱(Google Play)은 <b>같은 상품을 같은 값, 같은 방법으로</b> 팝니다. 값은 한국 스토어 기준이며 부가세가 들어 있습니다. 다른 나라에서는 각 스토어가 그 나라 돈으로 정한 값이 구매 화면에 뜹니다.') + sec('한눈에 보기 — 무엇을 사면 어디까지', grid) + table +
      sec('사는 방법', ol([
        '앱의 <b>더보기 › 이용 등급</b>(또는 잠긴 칸의 「등급 보기」)에서 사고 복원합니다. 결제는 이용자의 스토어 계정으로 Apple(App Store) 또는 Google(Google Play)이 처리하며, 운영자는 카드·계정 정보를 받지 않습니다.',
        '산 것은 같은 스토어 계정의 기기에서 같게 열립니다 — Apple ID 면 아이폰·아이패드·맥 어디서나, 구글 계정이면 안드로이드 폰·태블릿 어디서나. App Store 와 Google Play 사이에는 옮겨지지 않습니다.',
        '30일 이용권은 저절로 갱신되지 않습니다. 애플 기기에서는 기간 안에 다시 사면 남은 기간 뒤에 30일이 이어지고, 안드로이드에서는 기간이 끝난 뒤 다시 살 수 있습니다.',
        '천율 프로는 기간이 끝나기 24시간 전까지 해지하지 않으면 같은 기간·값으로 저절로 갱신됩니다. 처음 1주는 무료 체험이며 체험 중 해지하면 청구되지 않습니다. 관리·해지는 App Store 계정 설정 또는 Google Play 의 「결제 및 정기 결제」에서 합니다.',
        '환불은 각 스토어의 정책을 따릅니다 — Apple(reportaproblem.apple.com), Google Play(play.google.com 의 주문 내역).',
        '애플워치 7일 무료 체험은 애플 기기에서만 받을 수 있습니다.',
        'Apple 오퍼 코드(무료·할인 코드)를 받으셨다면 애플 기기의 <b>더보기 › 이용 등급 › 코드 입력</b>이나 받은 링크에서 씁니다. 구독에 쓴 코드는 혜택 기간이 끝나면, 해지하지 않는 한 정상 값으로 저절로 갱신됩니다.',
        '웹 점집(cheonyul.co.kr)은 한 번씩 값을 내는 별개 서비스로 값이 다르며, 앱의 구매와 웹의 결제는 서로 이어지지 않습니다.',
      ])) + p(`시행일: ${VERSION}`);
  }

  /* ── 영어(앱) — 이용 안내 · 이용약관 · 개인정보 처리방침. 한국어와 다르면 한국어가 우선한다 ───── */
  const nameEn = () => esc(OPERATOR.name === '천율' || !OPERATOR.name ? 'Cheonyul' : OPERATOR.name);
  const contactEn = () => (OPERATOR.contact ? `${OPERATOR.officer ? esc(OPERATOR.officer) + ' · ' : ''}${esc(OPERATOR.contact)}` : 'the contact on the store page where you downloaded the app');
  function guideEn() {
    return sec('What Cheonyul offers', p('Cheonyul calculates Saju, the Manseryeok birth chart (by solar terms), fortune cards, the Tojeong yearly fortune, compatibility, date selection and naming using the traditional methods of Korean Dang-saju, Tojeong-bigyeol and yin-yang and the five elements, and presents the readings in newly written, plain modern language. Talismans are newly drawn from traditional designs.')) +
      sec('Nature of the readings', p('Dang-saju and Tojeong-bigyeol are long-standing traditional interpretations. They are not scientifically validated predictions, and readings can differ between interpreters and schools. Please use Cheonyul as reference material for reflection.')) +
      sec('Decisions are yours', p('Make decisions about marriage, moving, contracts, investment, treatment, study or work with your own judgement. We are not responsible for the results of decisions based on a reading, except for damage caused by our intent or gross negligence.')) +
      sec('Not a substitute for professional advice', p('Health-related readings are not a diagnosis, and readings about money or legal matters are not financial or legal advice. Consult medical institutions and qualified professionals.')) +
      sec('Talismans', p('Talismans are traditional drawings of wishes. The stated uses are traditional meanings and promise no particular effect. You may use saved images as your own wallpaper or print them.')) +
      sec('Your data stays on this device', p('What you enter stays on this device only. See the Privacy Policy below.'));
  }
  function termsEn() {
    return p(`These Terms set the conditions for using the Cheonyul app and its web version (“Cheonyul”) provided by ${nameEn()} (“we”). If the Korean and English texts differ, the Korean text prevails.`) +
      ol([
        '<b>Service</b> — Cheonyul provides Saju, fortune card, Tojeong yearly fortune, compatibility, date selection and naming readings based on traditional Korean Dang-saju, a solar-term Manseryeok birth chart, plus talisman images and a client notebook.',
        '<b>Nature of the readings</b> — Readings are reference content rendering traditional interpretations; they do not guarantee future events or outcomes and are not scientifically validated predictions.',
        '<b>Your judgement</b> — Decisions made with reference to a reading are your own. Cheonyul does not replace medical, legal, tax, investment or other professional judgement.',
        '<b>Limitation of liability</b> — We are not liable for results of following or not following readings, or for loss of data stored on your device (device failure or loss, deleting the app, clearing browser storage, etc.), except for damage caused by our intent or gross negligence and liability imposed on us by law.',
        '<b>Storage and backup</b> — Cheonyul stores what you enter only on this device. Before changing or wiping a device, make a backup file under More › About › Backup and restore and move it yourself (Basic Pack, Lifetime All Access or Pro). Pro users can create a <b>password-protected backup</b> to continue on another device or hand to a colleague — this is not automatic syncing; you move the file yourself. The password is not stored anywhere, so if you forget it nobody, including us, can open the file. Where you keep backup files and whom you give them to is your decision and your responsibility. On iPhone, iPad and Mac, device backups you turn on (such as iCloud Backup) may include app data; that backup exists only in your account and we cannot see it. The Android app does not include its data in device backups.',
        '<b>Client information</b> — If you store other people’s information in the client notebook, you are the person handling it and must follow personal-data laws: tell clients it is collected and why, get their consent, and delete it when no longer needed.',
        '<b>Copyright</b> — Rights in Cheonyul’s text, images, design and software belong to us. Beyond personal use (wallpaper or printing of saved talismans, keeping and printing your results), copying, distributing, selling or reworking requires our permission.',
        '<b>Free and paid</b> — Cheonyul is free to download, with <b>the full daily fortune</b>, <b>the full Manseryeok birth chart</b> and a <b>preview</b> of every other reading (the conclusion and the first part — see Pricing for what each screen shows). Deeper readings, saving and printing are opened by the items below.',
        '<b>In-app purchases (App Store · Google Play)</b> — The iPhone · iPad · Mac app and the Android app sell <b>the same items at the same prices, in the same way</b>: New Year Fortune (that year’s twelve Tojeong months, for the one person you choose first after buying — one-time), Basic Pack (in-depth Saju, cards and yearly fortune, relationships, print and backup — one-time), 30-Day Passes (one of naming, compatibility or date selection — not auto-renewing), Lifetime All Access (Basic Pack plus naming, compatibility and date selection with no time limit — one-time) and Cheonyul Pro (monthly or yearly auto-renewing subscription, first week free). Prices, and what each item unlocks, are shown in the “At a glance” table on the purchase screen and on the Pricing page. ' +
          'Purchases open on every device with the same store account (Apple ID: iPhone, iPad, Mac; Google account: Android phones and tablets), but do not move between the App Store and Google Play. A 30-Day Pass runs for 30 days from purchase; on Apple devices, buying again during the period adds 30 days after the remaining time, and on Android you can buy again after the period ends. ' +
          'On Apple devices, Apple Watch linking offers a 7-day free trial (no charge, once per Apple ID), continuing afterwards with the Basic Pack or Pro (not included in 30-Day Passes). ' +
          'Payment is processed by the App Store (Apple) or Google Play (Google) with your store account. Subscriptions renew automatically for the same period and price unless cancelled at least 24 hours before the end of the period; renewal is charged within 24 hours before the period ends. ' +
          'Cancelling during a free trial means no charge; buying a subscription during a trial forfeits the rest of the trial. Manage or cancel in your App Store account settings (Apple) or Google Play › Payments & subscriptions (Android); request refunds from Apple or Google under their policies. ' +
          'On Apple devices, Apple offer codes (free or discount codes) that we hand out can be redeemed with Redeem Code in the app, Redeem Gift Card or Code in the App Store, or the redemption link you received. Codes are verified and processed by Apple; each code has its own validity period, limits and eligibility, each offer can be redeemed once per person, and codes cannot be exchanged for cash or resold. When a code’s offer period on a subscription ends, it renews automatically at the regular price unless cancelled at least 24 hours before the period ends. ' +
          'App Store purchases are also governed by Apple’s Standard Licensed Application End User License Agreement (EULA); Google Play purchases by the Google Play Terms of Service.',
        '<b>Windows version</b> — Cheonyul for Windows PCs is distributed outside the App Store and Google Play. Installed without a serial it works at the free level (the full daily fortune, the Manseryeok and previews); Pro is unlocked on that one PC with a separately purchased serial (licence activation). The price, payment, refund and reissue terms of the serial follow the terms of the seller, and it is not linked to App Store or Google Play purchases.',
        '<b>Paid use</b> — Prices and contents of paid features are shown on the purchase screen. Payments and refunds follow the policies of the store where you bought and applicable Korean law (including the Act on Consumer Protection in Electronic Commerce and the Content Industry Promotion Act). Withdrawal may be limited for digital content you have started using; we tell you before purchase where this applies. If content is defective or differs from its description, you may withdraw or be refunded as the law provides.',
        '<b>Prohibited conduct</b> — Do not decompile or modify the software to bypass licence or purchase checks and unlock paid features, or use Cheonyul to infringe the rights of others.',
        '<b>Changes</b> — We announce changes in the app 7 days before they take effect (30 days for changes unfavourable to users).',
        '<b>Governing law</b> — These Terms are governed by the laws of the Republic of Korea; disputes go to the court determined under the Korean Civil Procedure Act.',
      ]) + p(`Effective: ${VERSION}`);
  }
  function privacyEn() {
    return p(`${nameEn()} (“we”) complies with the Korean Personal Information Protection Act and explains below how information is handled in the Cheonyul app. If the Korean and English texts differ, the Korean text prevails.`) +
      ol([
        '<b>Information we collect</b> — Cheonyul has no sign-up and does not send what you enter to our servers. The app from the App Store (iPhone, iPad, Mac) and from Google Play (Android) has no serial activation, so we receive nothing. Only when you request activation for a version obtained outside the stores (such as Windows) do we receive the <b>device number</b> (a number derived one-way from the device’s unique identifiers; the original device details cannot be recovered from it, and it is used only so the serial works on that one device) and the <b>contact address</b> you send us.',
        '<b>Information stored only on your device</b> — Name, sex, date and time of birth (solar or lunar), client notebook entries (name, birth details, phone, address, notes, fees) and display settings are stored only in the app’s storage on this device (browser storage for the web version). We cannot see them. If you make a backup file (or Pro’s password-protected backup), it is saved only where you choose and never comes to us. Ask for permission before entering another person’s information (for example for compatibility). Cheonyul does not ask for sensitive information (health, beliefs, etc.); keep notebook notes to what is necessary.',
        '<b>In-app purchases</b> — Purchases through the App Store or Google Play are processed by Apple or Google; we do not receive your name, card or account details. The app only checks, on the device, the purchase records Apple or Google provide (which items you bought, whether a subscription is active) and does not send them to us. Store sales reports give us only anonymous quantities and amounts. The Cheonyul app’s policy is separate from the Cheonyul Fortune House website (cheonyul.co.kr), which has its own policy.',
        '<b>Purposes</b> — On-device information is used only to calculate readings and the Manseryeok (eight characters, ten-year cycles, solar terms) on this device and to show your records. The time correction and birthplace (longitude) chosen in the Manseryeok are used only for that calculation and are neither stored separately nor sent anywhere. Device numbers and contact addresses (for versions outside the stores) are used only for serial issuance, purchase confirmation and replies.',
        '<b>Retention and deletion</b> — On-device information stays until you delete it (deleting notebook entries, deleting the app, clearing site data). Device numbers and contact addresses are kept while the serial is usable and, where the law requires retention (e.g. contract and payment records for 5 years under the E-Commerce Act), deleted without delay after that period.',
        '<b>Sharing with third parties / processors</b> — None.',
        '<b>External connections</b> — Fonts, images and reading data are all built into the app, so viewing readings or changing fonts makes no connection to outside servers (there are no analytics or advertising tools). The device talks to the App Store (or Google Play) only for in-app purchases and restoring them. When using the web version, the server providing the website may keep ordinary access logs, which we do not use to identify you.',
        '<b>Your rights</b> — You can view, correct and delete on-device information yourself in the app. You may ask us to access, correct, delete or stop processing device numbers and contact addresses we hold, at the contact below.',
        '<b>Security</b> — The client notebook can hide phone numbers, addresses and fees and can be locked with a password. This is a screen-level lock, so also use your device lock (passcode or biometrics). Backup files without a password and exported notebook text contain personal information as-is; do not send them to others. Pro’s <b>password-protected backup</b> derives a key from your password (PBKDF2-SHA256, 600,000 rounds) and encrypts on the device with AES-256-GCM. The password and key are never stored or sent anywhere; if you forget the password nobody, including us, can open the file. Send the password by a different route from the file.',
        '<b>For readers who store client information</b> — Users who enter clients’ information in the notebook handle that information and must inform clients and obtain consent; for children under 14, a legal guardian’s consent is required. Handing a backup file that contains client information to another person may amount to providing personal data to a third party: tell the client who receives it and why, and obtain consent first. We cannot see or process that information on your behalf.',
        `<b>Contact (privacy officer)</b> — ${contactEn()}${OPERATOR.owner ? ` · Representative ${esc(OPERATOR.owner)}` : ''}. You may also contact the Korean Personal Information Infringement Report Center (118) or the Personal Information Dispute Mediation Committee (+82-1833-6972).`,
        '<b>Changes</b> — We announce changes in the app 7 days before they take effect.',
      ]) + p(`Effective: ${VERSION}`);
  }
  /* lang 을 안 주면 한국어 — 앱 화면(mobile.js)은 지금처럼 인자 없이 부른다 */
  const guideL = lang => (lang === 'en' ? guideEn() : guideHTML());
  const termsL = lang => (lang === 'en' ? termsEn() : termsHTML());
  const privacyL = lang => (lang === 'en' ? privacyEn() : privacyHTML());

  global.CHEONYUL_POLICY = { VERSION, OPERATOR, LINKS, BASIS, basisHTML, NOTICE, FIRST, PRICING, PLAN, pricingHTML,
    guideHTML: guideL, termsHTML: termsL, privacyHTML: privacyL };
})(typeof window !== 'undefined' ? window : globalThis);

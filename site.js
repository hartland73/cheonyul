/* 천율 공개 사이트(앱의 안내 사이트) 설정 — 스토어 주소가 생기면 여기만 고친다.
 * 문의 메일·운영자 정보·약관·요금은 policy.js(앱과 같은 글, make_site.py 가 13_웹앱 에서 복사)에서 온다.
 * 2026-11-25: 영어 쪽(en/)과 요금 안내(pricing.html), Google Play 단추를 더함. 웹 점집(cheonyul.co.kr)과는 따로인 사이트다. */
window.CHEONYUL_SITE = {
  appStoreUrl: 'https://apps.apple.com/kr/app/id6837950266',   // iOS 1.0.1 출시(2026-12-06). 비어 있으면 「준비 중」
  playStoreUrl: '',         // 예: https://play.google.com/store/apps/details?id=com.hartland73.cheonyul
};

(function () {
  var P = window.CHEONYUL_POLICY, S = window.CHEONYUL_SITE;
  var EN = document.documentElement.lang === 'en', lang = EN ? 'en' : 'ko';
  function fill() {
    if (P) {
      document.querySelectorAll('[data-pol]').forEach(function (el) { el.innerHTML = P[el.dataset.pol](lang); });
      document.querySelectorAll('[data-pol-ver]').forEach(function (el) { el.textContent = (EN ? 'Effective ' : '시행일 ') + P.VERSION; });
      var op = P.OPERATOR || {};
      document.querySelectorAll('[data-contact]').forEach(function (el) {
        if (op.contact) {
          var a = document.createElement('a');
          a.href = /@/.test(op.contact) ? 'mailto:' + op.contact : op.contact;
          a.textContent = op.contact;
          el.textContent = '';
          el.appendChild(a);
        } else {
          el.textContent = EN ? 'Contact details are being prepared.' : '문의처를 준비하고 있습니다.';
        }
      });
      document.querySelectorAll('[data-op-name]').forEach(function (el) { el.textContent = EN ? 'Cheonyul' : (op.name || '천율'); });
      // 사업자 정보 — 전자상거래법이 적으라는 것
      document.querySelectorAll('[data-biz]').forEach(function (el) {
        var a = EN
          ? [op.bizname && 'Business name ' + op.bizname, op.owner && 'Representative ' + op.owner, op.bizno && 'Business reg. no. ' + op.bizno, op.mailorder && 'Mail-order business no. ' + op.mailorder, op.address && 'Address ' + op.address, op.tel && 'Tel. ' + op.tel]
          : [op.bizname && '상호 ' + op.bizname, op.owner && '대표 ' + op.owner, op.bizno && '사업자등록번호 ' + op.bizno, op.mailorder && '통신판매업 신고 ' + op.mailorder, op.address, op.tel && '전화 ' + op.tel];
        el.textContent = a.filter(Boolean).join(' · ');
      });
    }
    function store(sel, url, onT, offT) {
      document.querySelectorAll(sel).forEach(function (el) {
        if (url) { el.href = url; el.removeAttribute('aria-disabled'); el.textContent = onT; }
        else { el.setAttribute('aria-disabled', 'true'); el.textContent = offT; }
      });
    }
    store('[data-appstore]', S.appStoreUrl, EN ? 'Download on the App Store' : 'App Store 에서 받기', EN ? 'App Store — coming soon' : 'App Store 출시 준비 중');
    store('[data-playstore]', S.playStoreUrl, EN ? 'Get it on Google Play' : 'Google Play 에서 받기', EN ? 'Google Play — coming soon' : 'Google Play 출시 준비 중');
    var y = document.querySelector('[data-year]');
    if (y) y.textContent = String(new Date().getFullYear());
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fill); else fill();
})();

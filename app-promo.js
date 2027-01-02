// Android アプリ版の案内カード。トップ（index.html）と、3つのページの最初の画面の下に置く。
// 文言とリンクはここだけで直せるように、1つのファイルにまとめている。
//
// - iPhone / iPad には出さない（Android 版しかないため）
// - 閉じるボタンは置かない（2026-12-01 利用者の判断）。最初の画面の下だけなので邪魔になりにくく、
//   うっかり消して後で見つからない、を避ける。以前の版で閉じた人の記録（tennisAppPromoDismissed）は読まない
// - 練習の進行中（カード引き・ラウンド画面）には出さない。置く側で setup 画面だけに入れる
// - 文言は Android 版の無料の範囲で書く。ミックス優先は Android 版では Pro なので書かない
(function () {
  var STORE_URL =
    'https://play.google.com/store/apps/details?id=com.as1studio.tennisdraw' +
    '&referrer=utm_source%3Dhtml_draw%26utm_medium%3Dweb%26utm_campaign%3Dapp_promo';
  // Google Play の公式バッジ（日本語）。決まり: 高さ 28px 以上・周りに高さの1/4の余白・色や形を変えない・最新版を使う。
  // 最新版を使うため、コピーを置かずに Google のサーバーの画像を表示する。読めなければ文字のボタンに切り替える。
  // 画像は 646x250 で上下に透明な余白がある（本体は 646x192）。幅 240px で本体の高さは約 71px。
  var BADGE_URL = 'https://play.google.com/intl/ja/badges/static/images/badges/ja_badge_web_generic.png';
  var BADGE_WIDTH = 240;

  function isIOS() {
    var ua = navigator.userAgent || '';
    if (/iPhone|iPad|iPod/i.test(ua)) return true;
    // iPadOS は Mac として名乗るので、タッチの有無で見分ける
    return /Macintosh/.test(ua) && navigator.maxTouchPoints > 1;
  }

  function AppPromo() {
    var h = React.createElement;
    var badge = React.useState(true);
    var badgeOk = badge[0], setBadgeOk = badge[1];
    if (isIOS()) return null;

    return h('div', {
      style: {
        marginTop: 24, padding: '16px 16px 14px',
        background: '#FFFFFF', borderRadius: 14, border: '1.5px solid #C6E0CF',
        boxShadow: '0 1px 8px rgba(0,0,0,0.06)', textAlign: 'left',
        fontFamily: "'Segoe UI', system-ui, sans-serif", width: '100%',
      },
    },
      h('div', {
        style: { fontSize: 11, fontWeight: 700, color: '#4B7A5E', letterSpacing: 1.5, marginBottom: 4, textAlign: 'center' },
      }, 'お知らせ'),
      h('div', {
        style: { fontSize: 18, fontWeight: 900, color: '#0F2D1C', marginBottom: 4, textAlign: 'center' },
      }, 'Android アプリ版もあります'),
      badgeOk
        ? h('a', {
            href: STORE_URL, target: '_blank', rel: 'noopener',
            style: { display: 'block', width: BADGE_WIDTH, margin: '0 auto' },
          },
            h('img', {
              src: BADGE_URL, alt: 'Google Play で手に入れよう', width: BADGE_WIDTH,
              onError: function () { setBadgeOk(false); },
              style: { display: 'block', width: BADGE_WIDTH, height: 'auto' },
            })
          )
        : h('a', {
            href: STORE_URL, target: '_blank', rel: 'noopener',
            style: {
              display: 'block', textAlign: 'center', padding: '12px', borderRadius: 10,
              background: '#1A6B3C', color: '#FFFFFF', fontWeight: 800, fontSize: 15,
              textDecoration: 'none',
            },
          }, 'Google Play で見る'),
      h('div', {
        style: { fontSize: 11, color: '#4B7A5E', marginTop: 2, textAlign: 'center' },
      }, 'Android 13 以上・この HTML 版もこれまでどおり使えます'),
      h('div', {
        style: {
          fontSize: 13, color: '#0F2D1C', lineHeight: 1.7, marginTop: 12,
          paddingTop: 12, borderTop: '1px solid #E1EFE6',
        },
      },
        '練習会の組み合わせに加えて、団体戦のオーダーも自動で作れます（PDF で共有できます）。',
        '練習会では、シングルスのコート、途中から来た人・先に帰る人への対応、',
        '組み合わせの通知表示（スマホの鍵を開けずに確認）も使えます。',
        '基本の機能は無料です（広告あり）。'
      ),
      h('div', {
        style: { fontSize: 10, color: '#7A9A86', marginTop: 6, textAlign: 'center' },
      }, 'Google Play および Google Play ロゴは Google LLC の商標です。')
    );
  }

  window.AppPromo = AppPromo;
})();

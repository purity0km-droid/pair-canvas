// -----------------------------------------------------------------------
// ブラウザの見分け（フェーズ17）
//
// 【なぜ必要か】
// Safari（iPhone・iPad のブラウザは Chrome なども含めて中身がすべて Safari と
// 同じ WebKit）では、高画質PNG（html-to-image の pixelRatio:2）で書き出すと
// CSS の影（box-shadow・text-shadow）が大きく右へずれ、白いカードの右側に
// 黒っぽい帯が出る。
//
//   - WebKit は外側の影を「本体を画面の外（右）へずらして描き、影だけを同じ
//     距離戻して置く」方法で描く。
//   - キャンバスに描くときは、影の位置とぼかしが拡大の影響を受けない決まり。
//     2倍に引き伸ばすと本体は2倍ずれるのに、影を戻す距離は1倍のままになり、
//     影がカード幅の半分ほど右に落ちる。
//   - 影は本来の範囲で切り取られるので、カードの右の約28px（box-shadow の
//     ぼかしの届く範囲 56px − 縮め 28px）だけに影の芯（いちばん濃い所）が残る。
//
// 等倍の書き出しと、Chrome・Edge・Firefox（パソコン・Android）では起きない。
// そこで Safari の高画質のときだけ、書き出し用の写しから影を外す
// （App.jsx の savePng と exportPreview.css の .export-noshadow）。
// -----------------------------------------------------------------------
export function isWebKitBrowser() {
  if (typeof navigator === "undefined") return false;

  const ua = navigator.userAgent || "";

  // iPhone・iPad。iPadOS は「パソコン用のサイト」表示だと Mac と名乗るので、
  // 画面に触れる指の数（Mac は 0）で見分ける。
  const isIOS =
    /iP(hone|ad|od)/.test(ua) ||
    (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);

  // パソコンの Safari。Chrome・Edge・Opera なども UA に「Safari/」を含むので除く。
  const isDesktopSafari =
    /Safari\//.test(ua) &&
    !/Chrome\/|Chromium\/|Edg\/|OPR\/|Android/.test(ua);

  return isIOS || isDesktopSafari;
}

/**
* 最大幅に基づいてviewport設定を切り替える関数。
* @function
* @param {number} maxWidth - viewportを固定する際の最大幅
*/
const switchViewport = (maxWidth) => {
  const viewport = document.querySelector('meta[name="viewport"]');
  const value =
    window.outerWidth > maxWidth
      ? "width=device-width,initial-scale=1"
      : `width=${maxWidth}`;
  if (viewport.getAttribute("content") !== value) {
    viewport.setAttribute("content", value);
  }
};
addEventListener("resize", () => switchViewport(375));
switchViewport(375);

 //キャッチコピーの出現アニメーション
 function animateText() {
  
  const mainImage = document.querySelector(".p-mv");
  const mainCatch = document.querySelector(".p-mv__container");
  const mainNavi = document.querySelector(".p-header");
  const mainBtn = document.querySelector(".c-mv__button-wrap");

  if (mainImage && mainCatch && mainNavi && mainBtn) {
  mainImage.classList.add('is-active');
 
  setTimeout(() => {
    mainCatch.classList.add('is-active');
  }, 500);
  setTimeout(() => {
    mainNavi.classList.add('is-active');
  }, 1000);
  setTimeout(() => {
    mainBtn.classList.add('is-active');
  }, 1500);

};
};

document.addEventListener("DOMContentLoaded", () => {
  animateText();
});
  // スクロールイベントを監視してTo Topボタンを制御
  window.addEventListener("scroll", function () {
    let toTopButton = document.querySelector(".p-header");
    // 現在のスクロール位置を取得
    let scrollPosition = window.scrollY || document.documentElement.scrollTop;

    // スクロール位置が一定値よりも大きい場合にTo Topボタンを表示、それ以外は非表示にする
    if (scrollPosition > 300) {
      toTopButton.classList.add("js-active");
    } else {
      toTopButton.classList.remove("js-active");
    }
  });

 
  
  




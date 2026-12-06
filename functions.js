gsap.registerPlugin(ScrollTrigger);

// オープニングのタイトルSVGをふわっと表示
gsap.from(".hero-logo", {
  y: 24,
  autoAlpha: 0,
  duration: 1.2,
  ease: "power2.out",
});

// ==========================================
// 1. Lottieファイルの読み込み
// ==========================================
const oysterAnim = lottie.loadAnimation({
  container: document.getElementById("oyster-lottie"),
  renderer: "svg",
  loop: false,
  autoplay: false,
  path: "lottie/scene-oyster.json",
});

const plateAnim = lottie.loadAnimation({
  container: document.getElementById("plate-lottie"),
  renderer: "svg",
  loop: false,
  autoplay: false,
  path: "lottie/scene-plate.json",
});

// ==========================================
// 2. めくれるクイズのDOM操作
// ==========================================
const flipCard = document.getElementById("flip-card");

flipCard.addEventListener("click", () => {
  flipCard.classList.add("is-flipped");
});

// ==========================================
// 3. メインステージのスクロール連動（コマ送り＋背景の無段階変化）
// ==========================================
gsap.set("#quiz-box, #cap-filter-1, #cap-filter-2, #cap-clean", {
  autoAlpha: 0,
});

const oysterState = { frame: 0 };
let totalFrames = 240;

oysterAnim.addEventListener("DOMLoaded", () => {
  totalFrames = oysterAnim.totalFrames - 1;
  oysterAnim.goToAndStop(0, true);
});

const tlSea = gsap.timeline({
  scrollTrigger: {
    trigger: "#sea-stage",
    start: "top top",
    end: "+=4500",
    scrub: 1,
    pin: true,
  },
});

tlSea
  // コマ番号を 0 から最終コマまでスクロールで進める
  .to(oysterState, {
    frame: () => totalFrames,
    ease: "none",
    duration: 10,
    onUpdate: () => {
      oysterAnim.goToAndStop(oysterState.frame, true);
    },
  }, 0)

  // 【背景色の無段階変化】
  // ① 序盤（0〜1.2）：スクロールし始めると徐々に濁っていく
  .to("#sea-bg", {
    background: "linear-gradient(180deg, #6c7a4e 0%, #3f4a2c 100%)",
    ease: "none",
    duration: 1.2,
  }, 0)

  // ② 1回目のろ過中（3.0〜5.0）：濁りが少し薄れてエメラルドグリーン寄りに
  .to("#sea-bg", {
    background: "linear-gradient(180deg, #649e8a 0%, #336d68 100%)",
    ease: "none",
    duration: 2.0,
  }, 3.0)

  // ③ 2回目のろ過中（5.3〜7.5）：完全に澄み切った青い海へ戻る
  .to("#sea-bg", {
    background: "linear-gradient(180deg, #6ccbd6 0%, #2b8fa3 100%)",
    ease: "none",
    duration: 2.2,
  }, 5.3)

  // 序盤（ズームイン完了あたり）でクイズを表示
  .to("#quiz-box", { autoAlpha: 1, duration: 0.6 }, 1.2)
  .to("#quiz-box", { autoAlpha: 0, duration: 0.5 }, 2.6)

  // ろ過1回目の解説
  .to("#cap-filter-1", { autoAlpha: 1, duration: 0.5 }, 3.0)
  .to("#cap-filter-1", { autoAlpha: 0, duration: 0.5 }, 5.0)

  // ろ過2回目の解説
  .to("#cap-filter-2", { autoAlpha: 1, duration: 0.5 }, 5.3)
  .to("#cap-filter-2", { autoAlpha: 0, duration: 0.5 }, 7.4)

  // 海の復活キャプション
  .to("#cap-clean", { autoAlpha: 1, duration: 0.6 }, 7.8);

// ==========================================
// 4. ろ過量400Lのカウントアップ
// ==========================================
const volumeObj = { liter: 0 };
const literEl = document.getElementById("liter-num");
gsap.set("#volume-note", { autoAlpha: 0, y: 20 });

const tlVolume = gsap.timeline({
  scrollTrigger: {
    trigger: "#volume-section",
    start: "top top",
    end: "+=1500",
    scrub: 1,
    pin: true,
  },
});

tlVolume
  .to(volumeObj, {
    liter: 400,
    ease: "none",
    duration: 1.5,
    onUpdate: () => {
      literEl.textContent = Math.round(volumeObj.liter);
    },
  })
  .to("#volume-note", { autoAlpha: 1, y: 0, duration: 0.5 });

// ==========================================
// 5. フィナーレ（画面に入ったらお皿アニメーションを再生）
// ==========================================
gsap.set("#finale-text", { y: 30, autoAlpha: 0 });

ScrollTrigger.create({
  trigger: "#finale",
  start: "top 65%",
  once: true,
  onEnter: () => {
    plateAnim.play();
    gsap.to("#finale-text", {
      y: 0,
      autoAlpha: 1,
      duration: 0.8,
      delay: 1.2,
    });
  },
});
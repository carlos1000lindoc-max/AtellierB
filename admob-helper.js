const ADMOB_APP_ID = "ca-app-pub-1992950005047080~8077539096";
const ADMOB_BANNER_ID = "ca-app-pub-1992950005047080/8708607833";
const ADMOB_TEST_BANNER_ID = "ca-app-pub-3940256099942544/6300978111";

let bannerHideTimer = null;
let admobReady = false;

function getAdMobPlugin() {
  return window.Capacitor &&
    window.Capacitor.Plugins &&
    window.Capacitor.Plugins.AdMob
    ? window.Capacitor.Plugins.AdMob
    : null;
}

async function initAdMobAtellierB() {
  const admob = getAdMobPlugin();
  if (!admob || admobReady) return;
  try {
    await admob.initialize({
      initializeForTesting: false
    });
    admobReady = true;
  } catch (err) {
    console.warn("AdMob init:", err);
  }
}

async function showBottomBanner5s(options = {}) {
  const admob = getAdMobPlugin();
  if (!admob) return;

  await initAdMobAtellierB();

  if (bannerHideTimer) {
    clearTimeout(bannerHideTimer);
    bannerHideTimer = null;
  }

  const useTestId = options.useTestId === true;
  const isTesting = options.isTesting === true;
  const adId = useTestId ? ADMOB_TEST_BANNER_ID : ADMOB_BANNER_ID;

  try {
    await admob.showBanner({
      adId,
      adSize: "BANNER",
      position: "BOTTOM_CENTER",
      margin: 0,
      isTesting
    });

    bannerHideTimer = setTimeout(async () => {
      try {
        await admob.hideBanner();
      } catch (e) {}
      bannerHideTimer = null;
    }, 5000);
  } catch (err) {
    console.warn("AdMob banner error:", err);
  }
}

async function hideBottomBannerNow() {
  const admob = getAdMobPlugin();
  if (bannerHideTimer) {
    clearTimeout(bannerHideTimer);
    bannerHideTimer = null;
  }
  if (!admob) return;
  try {
    await admob.hideBanner();
  } catch (e) {}
}

window.AtellierBAds = {
  appId: ADMOB_APP_ID,
  bannerId: ADMOB_BANNER_ID,
  init: initAdMobAtellierB,
  showBanner5s: showBottomBanner5s,
  hideBanner: hideBottomBannerNow
};

document.addEventListener("DOMContentLoaded", () => {
  initAdMobAtellierB();
});

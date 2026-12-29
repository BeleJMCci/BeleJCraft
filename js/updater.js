/* BeleJCraft — intro sürüm kontrolü (web)
 * İnternet varsa GitHub version.json ile karşılaştırır.
 * Yeni sürüm: kullanıcıya Güncelle / İptal sorar.
 * Eski sürüm veya internet yok: çok oyunculu kilitlenir.
 */
(function () {
  'use strict';

  const VERSION_URL = 'https://raw.githubusercontent.com/BeleJMCci/BeleJCraft/main/version.json';
  const TIMEOUT_MS = 10000;
  let resolveReady;
  window.BELEJCRAFT_UPDATE_READY = new Promise(function (resolve) { resolveReady = resolve; });
  window.BJ_MP_LOCKED = false; // true => online kilitli
  window.BJ_UPDATE_AVAILABLE = false;
  window.BJ_REMOTE_VERSION = null;
  window.BJ_LOCAL_VERSION = null;

  // Öncelik index.html ile AYNI klasördeki version.json dosyasındadır.
  // file:// modunda tarayıcı yerel dosyalar arası fetch'i engelleyebilir;
  // bu durumda installer'ın version.json ile eşitlediği meta etiketi yedektir.
  const versionMeta = document.querySelector('meta[name="bj-version"]');
  const BUILD_VERSION = versionMeta && versionMeta.content ? String(versionMeta.content).trim() : null;
  // updater.js head içinde yüklenir; menü henüz oluşturulmamış olabilir.
  // Elemanı her güncellemede yeniden bul, böylece sürüm metni kaybolmaz.
  function setLocalVersion(v) {
    const value = v == null ? '' : String(v).trim();
    window.BJ_LOCAL_VERSION = value || null;
    const label = document.getElementById('game-version');
    if (label) label.textContent = value ? ('Oyun sürümü: ' + value) : 'Oyun sürümü: okunamadı';
    return value || null;
  }
  // Menüde sabit sürüm yazma; önce version.json okunmasını bekle.
  // index.html menü metni başlangıçta 'yükleniyor' gösterir.

  const statusEl = document.getElementById('update-status');
  const pctEl = document.getElementById('spct');
  const barEl = document.getElementById('sbarf');
  let settled = false;

  function status(message, percent) {
    if (statusEl) statusEl.textContent = message || '';
    if (pctEl && message) pctEl.textContent = message;
    if (barEl && Number.isFinite(Number(percent))) {
      barEl.style.width = Math.max(0, Math.min(100, Number(percent))) + '%';
    }
  }

  function finish(message) {
    if (settled) return;
    settled = true;
    if (message) status(message, 100);
    try { resolveReady(); } catch (e) {}
  }

  function parseVer(v) {
    return String(v || '0').trim().split(/[^\d]+/).filter(Boolean).map(function (x) { return parseInt(x, 10) || 0; });
  }
  function cmpVer(a, b) {
    const A = parseVer(a), B = parseVer(b), n = Math.max(A.length, B.length);
    for (let i = 0; i < n; i++) {
      const x = A[i] || 0, y = B[i] || 0;
      if (x > y) return 1;
      if (x < y) return -1;
    }
    return 0;
  }

  async function loadLocalVersion() {
    try {
      // version.json, açılan index.html ile aynı klasörden çözülür.
      const localVersionUrl = new URL('version.json?cb=' + Date.now(), document.baseURI).href;
      const r = await fetch(localVersionUrl, { cache: 'no-store' });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const j = await r.json();
      if (!j || !j.version || !String(j.version).trim()) throw new Error('version.json içinde version yok');
      return String(j.version).trim();
    } catch (e) { return null; }
  }

  async function loadRemoteVersion() {
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const t = setTimeout(function () { try { ctrl && ctrl.abort(); } catch (e) {} }, TIMEOUT_MS);
    try {
      const r = await fetch(VERSION_URL, { cache: 'no-store', signal: ctrl ? ctrl.signal : undefined });
      clearTimeout(t);
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const j = await r.json();
      return j;
    } catch (e) {
      clearTimeout(t);
      throw e;
    }
  }

  function showPrompt(remoteVer) {
    return new Promise(function (resolve) {
      const overlay = document.createElement('div');
      overlay.id = 'bj-update-prompt';
      overlay.innerHTML =
        '<div class="bj-up-box">' +
        '<div class="bj-up-logo">BeleJCraft</div>' +
        '<p>Oyunun Yeni Bir Sürümü Mevcut. Yeni Fırsatlardan Yararlanmak İçin Ve Hataların Giderilmesi İçin Güncellemeniz Önerilir.</p>' +
        (remoteVer ? '<p class="bj-up-ver">Yeni sürüm: <b>' + remoteVer + '</b></p>' : '') +
        '<div class="bj-up-actions">' +
        '<button type="button" id="bj-up-yes">Güncelle</button>' +
        '<button type="button" id="bj-up-no" class="sec">İptal</button>' +
        '</div></div>';
      document.body.appendChild(overlay);
      document.getElementById('bj-up-yes').onclick = function () {
        overlay.remove();
        resolve(true);
      };
      document.getElementById('bj-up-no').onclick = function () {
        overlay.remove();
        resolve(false);
      };
    });
  }

  function lockMultiplayer(reason) {
    window.BJ_MP_LOCKED = true;
    window.BJ_MP_LOCK_REASON = reason || 'Çok oyunculu için güncel sürüm ve internet gerekir.';
  }

  async function start() {
    // Native APK köprüsü varsa ona bırak
    const bridge = window.BeleJCraftNativeUpdater;
    if (bridge && typeof bridge.startUpdate === 'function') {
      status('İnternet bağlantısı kontrol ediliyor...', 2);
      try {
        bridge.startUpdate({
          versionUrl: VERSION_URL,
          treeApiUrl: 'https://api.github.com/repos/BeleJMCci/BeleJCraft/git/trees/main?recursive=1',
          rawBaseUrl: 'https://raw.githubusercontent.com/BeleJMCci/BeleJCraft/main/'
        });
      } catch (e) {
        finish('Güncelleme başlatılamadı. Oyun açılıyor...');
      }
      // Native onComplete/onSkipped/onError finish çağırır
      window.BeleJCraftUpdate = {
        onStatus: function (m, p) { status(m, p); },
        onComplete: function (m) { finish(m || 'Güncelleme tamamlandı.'); },
        onSkipped: function (m) { finish(m || 'Güncelleme gerekmiyor.'); },
        onError: function (m) { finish((m || 'Hata') + ' Mevcut sürüm açılıyor...'); }
      };
      setTimeout(function () { if (!settled) finish('Güncelleme zaman aşımı. Oyun açılıyor...'); }, 120000);
      return;
    }

    status('Sürüm kontrol ediliyor...', 5);
    // Önce gerçek version.json okunur; file:// / WebView erişim engelinde
    // aynı derlemeye ait HTML meta sürümü kullanılır. Böylece eşit sürüm
    // yanlışlıkla 'eski' kabul edilmez.
    const fetchedLocalVer = await loadLocalVersion();
    const localVer = setLocalVersion(fetchedLocalVer || BUILD_VERSION);
    const versionLabel = document.getElementById('game-version');
    if (!fetchedLocalVer && versionLabel) versionLabel.title = 'Yerel version.json okunamadı; derleme sürüm bilgisi kullanılıyor.';
    else if (versionLabel) versionLabel.title = 'version.json dosyasından okundu.';

    // Sürüm hiçbir kaynaktan okunamadıysa yerel sürümü eski varsayma.
    if (!localVer) {
      lockMultiplayer('Yerel sürüm bilgisi okunamadı');
      status('Yerel version.json okunamadı. Yanlış güncelleme uyarısı engellendi.', 100);
      finish();
      return;
    }

    if (navigator.onLine === false) {
      lockMultiplayer('İnternet yok');
      status('İnternet yok. Çok oyunculu kilitli.', 100);
      finish();
      return;
    }

    let remote;
    try {
      remote = await loadRemoteVersion();
    } catch (e) {
      lockMultiplayer('Sürüm sunucusuna ulaşılamadı');
      status('Sürüm kontrol edilemedi. Çok oyunculu kilitli.', 100);
      finish();
      return;
    }

    const remoteVer = remote && remote.version ? String(remote.version) : null;
    window.BJ_REMOTE_VERSION = remoteVer;

    if (!remoteVer) {
      finish('Oyun hazırlanıyor...');
      return;
    }

    const versionOrder = cmpVer(localVer, remoteVer);
    if (versionOrder >= 0) {
      window.BJ_MP_LOCKED = false;
      status('Sürüm güncel (' + localVer + ')', 100);
      finish();
      return;
    }

    // Yalnızca uzak sürüm gerçekten daha yeniyse güncelleme iste.
    window.BJ_UPDATE_AVAILABLE = true;
    lockMultiplayer('Eski sürüm — güncelleme önerilir');
    status('Yeni sürüm mevcut: ' + remoteVer, 40);

    const want = await showPrompt(remoteVer);
    if (want) {
      status('Installer açılıyor...', 90);
      // Installer sayfasına yönlendir
      try {
        location.href = 'BeleJCraft Installer.html?autostart=1';
        return; // sayfa değişecek; finish etmeyebilir
      } catch (e) {
        finish('Installer açılamadı. Oyun açılıyor...');
        return;
      }
    }

    status('Güncelleme atlandı. Oyun açılıyor...', 100);
    finish();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();

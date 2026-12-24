/* BeleJCraft V1.2.7 güncelleme arayüzü.
 * Dosya indirme/silme/yazma Android WebView tarafındaki native köprüye aittir.
 * APK'nın kendisi bu işlemde değiştirilmez; yalnızca özel oyun klasörü yenilenir.
 */
(function () {
  'use strict';

  const LOCAL_VERSION = '1.2.7';
  const VERSION_URL = 'https://raw.githubusercontent.com/BeleJMCci/BeleJCraft/main/version.json';
  const TREE_API_URL = 'https://api.github.com/repos/BeleJMCci/BeleJCraft/git/trees/main?recursive=1';
  const RAW_BASE_URL = 'https://raw.githubusercontent.com/BeleJMCci/BeleJCraft/main/';
  const TIMEOUT_MS = 120000;

  const statusEl = document.getElementById('update-status');
  const pctEl = document.getElementById('spct');
  const barEl = document.getElementById('sbarf');
  let settled = false;
  let resolveReady;
  let timeoutId = null;

  window.BELEJCRAFT_UPDATE_READY = new Promise(resolve => { resolveReady = resolve; });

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
    if (timeoutId) clearTimeout(timeoutId);
    if (message) status(message, 100);
    resolveReady();
  }

  window.BeleJCraftUpdate = {
    onStatus: function (message, percent) { status(message, percent); },
    onComplete: function (message) {
      finish(message || 'Güncelleme tamamlandı. Oyun başlatılıyor...');
    },
    onSkipped: function (message) {
      finish(message || 'Güncelleme gerekmiyor. Oyun başlatılıyor...');
    },
    onError: function (message) {
      finish((message || 'Güncelleme yapılamadı.') + ' Mevcut sürüm açılıyor...');
    }
  };

  function start() {
    const bridge = window.BeleJCraftNativeUpdater;
    if (navigator.onLine === false) {
      status('İnternet bağlantısı yok. Güncelleme atlandı, oyun açılıyor...', 100);
      finish();
      return;
    }
    if (!bridge || typeof bridge.startUpdate !== 'function') {
      status('Oyun hazırlanıyor...', 100);
      finish();
      return;
    }

    status('İnternet bağlantısı kontrol ediliyor...', 2);
    timeoutId = setTimeout(function () {
      finish('Güncelleme zaman aşımına uğradı. Mevcut oyun açılıyor...');
    }, TIMEOUT_MS);

    try {
      // Native köprü: önce version.json; farklıysa Git Trees API ile tüm depo
      // dosyalarını indirir, doğrular, sonra oyun klasörünü tamamen değiştirir.
      bridge.startUpdate(
        LOCAL_VERSION,
        VERSION_URL,
        TREE_API_URL,
        RAW_BASE_URL,
        'full_replace'
      );
    } catch (error) {
      finish('Güncelleme başlatılamadı. Mevcut oyun açılıyor...');
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
})();

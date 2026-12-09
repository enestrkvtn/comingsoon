/* Bekleme listesi (Waitlist), Aydınlatma Metni modalı ve Çerez onayı.
 *
 * NOT: Bu sayfa statik GitHub Pages üzerinde çalışır. E-postaları
 * Resend / ana uygulamanıza kaydetmek için aşağıdaki WAITLIST_ENDPOINT
 * değerini kendi API adresinizle (örn. https://api.indiecore.online/waitlist
 * veya Formspree/Cloudflare Worker URL'niz) değiştirin.
 */
(function () {
  var WAITLIST_ENDPOINT = 'https://indiecore-waitlist.mehmetenesturkvatan2009.workers.dev';
  var CEREZ_ANAHTAR = 'cerez_onay';

  var MESAJLAR = {
    tr: {
      gecersiz_mail: 'Lütfen geçerli bir e-posta adresi girin.',
      onay_gerekli: 'Devam etmek için aydınlatma metnini onaylamanız gerekir.',
      gonderiliyor: 'Kaydediliyor...',
      basarili: 'Bekleme listesine eklendiniz. Yayına geçtiğimizde size haber vereceğiz.',
      endpoint_yok: 'Waitlist uç noktası (WAITLIST_ENDPOINT) henüz yapılandırılmadı.',
      hata: 'Kayıt sırasında bir sorun oluştu. Lütfen daha sonra tekrar deneyin.'
    },
    en: {
      gecersiz_mail: 'Please enter a valid email address.',
      onay_gerekli: 'Please accept the privacy notice to continue.',
      gonderiliyor: 'Submitting...',
      basarili: "You're on the waitlist. We'll notify you as soon as we launch.",
      endpoint_yok: 'Waitlist endpoint (WAITLIST_ENDPOINT) is not configured yet.',
      hata: 'Something went wrong while saving. Please try again later.'
    }
  };

  function aktifDil() {
    return document.documentElement.getAttribute('lang') === 'en' ? 'en' : 'tr';
  }

  function mesajAl(anahtar) {
    return MESAJLAR[aktifDil()][anahtar];
  }

  function okuDepo(anahtar) {
    try { return localStorage.getItem(anahtar); } catch { return null; }
  }

  function yazDepo(anahtar, deger) {
    try { localStorage.setItem(anahtar, deger); } catch { /* özel mod */ }
  }

  document.addEventListener('DOMContentLoaded', function () {
    /* -------------------------------------------------- Waitlist Formu */
    var form = document.getElementById('waitlistForm');
    var emailInput = document.getElementById('waitlistEmail');
    var consentInput = document.getElementById('waitlistConsent');
    var submitBtn = document.getElementById('waitlistSubmit');
    var durumEl = document.getElementById('waitlistDurum');

    function durumGoster(metin, tip) {
      if (!durumEl) return;
      durumEl.textContent = metin;
      durumEl.className = 'waitlist-durum' + (tip ? ' is-' + tip : '');
    }

    if (form && emailInput && consentInput && submitBtn) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var email = emailInput.value.trim();
        var gecerliMi = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        if (!gecerliMi) {
          durumGoster(mesajAl('gecersiz_mail'), 'hata');
          emailInput.focus();
          return;
        }

        if (!consentInput.checked) {
          durumGoster(mesajAl('onay_gerekli'), 'hata');
          consentInput.focus();
          return;
        }

        if (!WAITLIST_ENDPOINT) {
          durumGoster(mesajAl('endpoint_yok'), 'bilgi');
          return;
        }

        submitBtn.disabled = true;
        durumGoster(mesajAl('gonderiliyor'), 'bilgi');

        fetch(WAITLIST_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({
            email: email,
            consent: true,
            source: 'indiecore.online',
            lang: aktifDil()
          })
        })
          .then(function (res) {
            if (!res.ok) throw new Error('HTTP ' + res.status);
            durumGoster(mesajAl('basarili'), 'basari');
            form.reset();
          })
          .catch(function () {
            durumGoster(mesajAl('hata'), 'hata');
          })
          .finally(function () {
            submitBtn.disabled = false;
          });
      });
    }

    /* -------------------------------------------------- Aydınlatma Modalı */
    var modal = document.getElementById('sozlesmeModal');
    var acButonlari = document.querySelectorAll('[data-modal-ac]');
    var kapatButonlari = document.querySelectorAll('[data-modal-kapat]');
    var sonOdak = null;

    function modalAc() {
      if (!modal) return;
      sonOdak = document.activeElement;
      modal.hidden = false;
      modal.setAttribute('aria-hidden', 'false');
      var kapatBtn = modal.querySelector('.modal-kapat');
      if (kapatBtn) kapatBtn.focus();
    }

    function modalKapat() {
      if (!modal || modal.hidden) return;
      modal.hidden = true;
      modal.setAttribute('aria-hidden', 'true');
      if (sonOdak && typeof sonOdak.focus === 'function') {
        sonOdak.focus();
      }
    }

    for (var i = 0; i < acButonlari.length; i++) {
      acButonlari[i].addEventListener('click', modalAc);
    }

    for (var j = 0; j < kapatButonlari.length; j++) {
      kapatButonlari[j].addEventListener('click', modalKapat);
    }

    if (modal) {
      modal.addEventListener('click', function (e) {
        if (e.target === modal) modalKapat();
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !modal.hidden) modalKapat();
      });
    }

    /* -------------------------------------------------- Çerez Onay Bannerı */
    var cerezBanner = document.getElementById('cerezBanner');
    var cerezZorunlu = document.getElementById('cerezZorunluBtn');
    var cerezKabul = document.getElementById('cerezKabulBtn');

    if (cerezBanner && !okuDepo(CEREZ_ANAHTAR)) {
      cerezBanner.hidden = false;
    }

    function cerezSec(secim) {
      yazDepo(CEREZ_ANAHTAR, secim);
      if (cerezBanner) cerezBanner.hidden = true;
    }

    if (cerezZorunlu) {
      cerezZorunlu.addEventListener('click', function () { cerezSec('zorunlu'); });
    }
    if (cerezKabul) {
      cerezKabul.addEventListener('click', function () { cerezSec('kabul'); });
    }
  });
})();

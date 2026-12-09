/* Dil seçici (TR / EN).
 *
 * Varsayılan dil Türkçedir; kullanıcı düğmeyle değiştirdiğinde tercih
 * localStorage ("dil") içinde saklanır ve sayfa yenilendiğinde korunur.
 */
(function () {
  var ANAHTAR = 'dil';

  var CEVIRILER = {
    tr: {
      sayfa_baslik: 'IndieCore — Firmanızın Finans ve ERP Platformu | Yakında',
      sayfa_aciklama: 'IndieCore: firmanız için yeni nesil finans ve ERP uygulaması. Gelir-gider, kredi, fatura yönetimi ve AI asistan tek çatı altında. Yakında yayında.',
      durum: 'Yakında Yayında',
      ust_etiket: 'Kurumsal Finans & ERP Platformu',
      baslik_1: 'Firmanızın finansı,',
      baslik_2: 'tek çatı altında.',
      slogan: 'Gelir–gider takibinden kredi ve fatura yönetimine kadar firmanızın tüm finansal süreçlerini yapay zeka destekli modern bir ERP deneyimiyle yönetin.',
      waitlist_label: 'Kurumsal e-posta adresiniz',
      waitlist_placeholder: 'ornek@firmaniz.com',
      waitlist_btn: 'Bekleme Listesine Katıl',
      onay_metin_on: 'E-posta adresimin yalnızca canlıya çıkış bilgilendirmesi amacıyla işlenmesini kabul ediyorum.',
      onay_link: 'Aydınlatma Metni',
      bilgi_1: 'Kurumsal Güvenlik',
      bilgi_2: 'Anlık Nakit Akışı',
      bilgi_3: 'AI Destekli Analiz',
      kart_1_baslik: 'Gelir–Gider Takibi',
      kart_1_aciklama: 'Firmanızın nakit akışını, tahsilatlarını ve departman giderlerini anlık olarak izleyin.',
      kart_2_baslik: 'Kredi ve Taksit Planı',
      kart_2_aciklama: 'Ticari kredilerinizi, taksit takvimlerinizi ve vade yükümlülüklerinizi tek ekranda planlayın.',
      kart_3_baslik: 'Fatura Yönetimi',
      kart_3_aciklama: 'Alış-satış faturalarınızı, cari hesap bakiyelerinizi ve ödeme hatırlatmalarınızı düzenleyin.',
      kart_4_baslik: 'Kurumsal AI Asistan',
      kart_4_aciklama: 'Firmanızın finansal verilerini yorumlayan akıllı asistanla raporlara saniyeler içinde ulaşın.',
      dip_yazi: '© 2026 IndieCore — Firmanız için geliştiriliyor.',
      dip_gizlilik: 'Gizlilik & Aydınlatma',
      modal_baslik: 'Kişisel Verilerin İşlenmesi ve Aydınlatma Metni',
      modal_p1: 'IndieCore bekleme listesi (waitlist) kapsamında paylaştığınız e-posta adresi, 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) uyarınca veri sorumlusu sıfatıyla IndieCore tarafından; yalnızca platformun canlıya geçişi, erken erişim daveti, ürün lansman duyuruları ve kurumsal bilgilendirmelerin iletilmesi amacıyla açık rızanıza dayanılarak işlenmektedir.',
      modal_p2: 'E-posta adresiniz üçüncü taraflara satılmaz, kiralanmaz veya reklam ve pazarlama ağlarıyla paylaşılmaz. Bilgilendirme e-postaları, güvenli e-posta gönderim altyapısı aracılığıyla gönderilir ve verileriniz yalnızca hizmetin sunulması için gerekli olan süre boyunca güvenli ortamlarda muhafaza edilir.',
      modal_p3: 'Çerezler ve Tarayıcı Depolaması: Web sitemizde üçüncü taraf reklam veya takip çerezleri kullanılmamaktadır. Yalnızca tema seçiminiz, dil tercihiniz ve çerez onay durumunuzun hatırlanması amacıyla tarayıcınızın zorunlu yerel depolama alanı (localStorage) kullanılmaktadır.',
      modal_p4: "KVKK'nın 11. maddesi kapsamındaki haklarınız doğrultusunda; verilerinizin işlenip işlenmediğini öğrenme, düzeltme, silme veya işleme itiraz etme taleplerinizi dilediğiniz zaman iletebilirsiniz. Ayrıca gönderilen e-postalardaki abonelikten çıkma bağlantısını kullanarak listeden ayrılabilirsiniz.",
      modal_tamam: 'Anladım',
      cerez_metin: 'Bu site; tema ve dil tercihlerinizi hatırlamak için yalnızca gerekli tarayıcı depolamasını kullanır.',
      cerez_detay: 'Detaylar',
      cerez_zorunlu: 'Yalnızca Zorunlu',
      cerez_kabul: 'Kabul Et',
      tema_etiket: 'Temayı değiştir',
      dil_etiket: 'Dili İngilizceye çevir'
    },
    en: {
      sayfa_baslik: 'IndieCore — Corporate Finance & ERP Platform | Coming Soon',
      sayfa_aciklama: 'IndieCore: next-generation finance and ERP platform for your business. Income-expense tracking, loans, invoice management, and AI assistant under one roof.',
      durum: 'Coming Soon',
      ust_etiket: 'Corporate Finance & ERP Platform',
      baslik_1: "Your company's finance,",
      baslik_2: 'under one roof.',
      slogan: "Manage all of your company's financial processes—from income and expense tracking to loans and invoicing—with an AI-powered modern ERP experience.",
      waitlist_label: 'Your work email address',
      waitlist_placeholder: 'name@company.com',
      waitlist_btn: 'Join Waitlist',
      onay_metin_on: 'I agree to the processing of my email address solely for launch notifications.',
      onay_link: 'Privacy Notice',
      bilgi_1: 'Enterprise Security',
      bilgi_2: 'Real-Time Cash Flow',
      bilgi_3: 'AI-Powered Analytics',
      kart_1_baslik: 'Income & Expense Tracking',
      kart_1_aciklama: "Monitor your company's cash flow, collections, and departmental expenses in real time.",
      kart_2_baslik: 'Loans & Installment Plans',
      kart_2_aciklama: 'Plan your commercial loans, installment schedules, and maturity obligations on a single screen.',
      kart_3_baslik: 'Invoice Management',
      kart_3_aciklama: 'Organize your purchase–sales invoices, current account balances, and payment reminders.',
      kart_4_baslik: 'Corporate AI Assistant',
      kart_4_aciklama: "Access financial reports in seconds with an intelligent assistant that interprets your company's data.",
      dip_yazi: '© 2026 IndieCore — Built for your business.',
      dip_gizlilik: 'Privacy & Notice',
      modal_baslik: 'Email Processing & Privacy Notice',
      modal_p1: 'The email address you submit to the IndieCore waitlist is processed by IndieCore as the data controller solely for notifying you about platform launch, early access invitations, product release announcements, and corporate updates based on your explicit consent.',
      modal_p2: 'Your email address is never sold, rented, or shared with third-party advertising networks. Launch notifications are delivered via our secure email delivery infrastructure, and your data is retained securely only for as long as necessary to provide this service.',
      modal_p3: 'Cookies and Browser Storage: Our website does not use third-party advertising or tracking cookies. We only use essential browser local storage (localStorage) to remember your theme, language preference, and cookie consent choice.',
      modal_p4: 'You have the right to learn whether your data is processed, request correction or deletion, or object to processing at any time. You can also opt out anytime using the unsubscribe link included in our emails.',
      modal_tamam: 'Got it',
      cerez_metin: 'This site uses only essential browser storage to remember your theme and language preferences.',
      cerez_detay: 'Details',
      cerez_zorunlu: 'Essential Only',
      cerez_kabul: 'Accept',
      tema_etiket: 'Toggle theme',
      dil_etiket: 'Switch language to Turkish'
    }
  };

  function oku() {
    try { return localStorage.getItem(ANAHTAR); } catch { return null; }
  }

  function yaz(deger) {
    try { localStorage.setItem(ANAHTAR, deger); } catch { /* özel mod */ }
  }

  function uygula(dil) {
    var secili = dil === 'en' ? 'en' : 'tr';
    var sozluk = CEVIRILER[secili];

    document.documentElement.setAttribute('lang', secili);
    document.title = sozluk.sayfa_baslik;

    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', sozluk.sayfa_aciklama);

    var ogeler = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < ogeler.length; i++) {
      var anahtar = ogeler[i].getAttribute('data-i18n');
      if (sozluk[anahtar]) {
        ogeler[i].textContent = sozluk[anahtar];
      }
    }

    var placeholderOgeler = document.querySelectorAll('[data-i18n-placeholder]');
    for (var j = 0; j < placeholderOgeler.length; j++) {
      var pAnahtar = placeholderOgeler[j].getAttribute('data-i18n-placeholder');
      if (sozluk[pAnahtar]) {
        placeholderOgeler[j].setAttribute('placeholder', sozluk[pAnahtar]);
      }
    }

    var temaBtn = document.getElementById('temaBtn');
    if (temaBtn) {
      temaBtn.setAttribute('aria-label', sozluk.tema_etiket);
      temaBtn.setAttribute('title', sozluk.tema_etiket);
    }

    var dilBtn = document.getElementById('dilBtn');
    if (dilBtn) {
      dilBtn.textContent = secili === 'tr' ? 'EN' : 'TR';
      dilBtn.setAttribute('aria-label', sozluk.dil_etiket);
      dilBtn.setAttribute('title', sozluk.dil_etiket);
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    var mevcut = oku() === 'en' ? 'en' : 'tr';
    uygula(mevcut);

    var dilBtn = document.getElementById('dilBtn');
    if (!dilBtn) return;

    dilBtn.addEventListener('click', function () {
      var suAnki = document.documentElement.getAttribute('lang') === 'en' ? 'en' : 'tr';
      var yeni = suAnki === 'tr' ? 'en' : 'tr';
      yaz(yeni);
      uygula(yeni);
    });
  });
})();

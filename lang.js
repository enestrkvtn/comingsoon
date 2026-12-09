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

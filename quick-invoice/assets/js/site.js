/*
 * Public site helpers: RO/RU/EN translations, language switcher,
 * shared footer with contacts and legal links, and the cookie banner.
 *
 * Markup hooks:
 *   data-i18n="key"        sets textContent from DICT[lang][key]
 *   data-i18n-html="key"   sets innerHTML (only for our own strings)
 *   data-i18n-ph="key"     sets the placeholder attribute
 *   data-lang="ro|ru|en"   block shown only in that language (legal pages)
 *   data-contact="email|phone|address"  filled from CONTACT below
 *   <div id="langSwitch">  the RO / RU / EN switcher is rendered here
 *   <footer id="footer">   the shared footer is rendered here
 */
(function () {
  'use strict';

  // TODO(owner): replace with the real company details before going live.
  var CONTACT = {
    company: 'Quick Invoice',
    email: 'support@quickinvoice.example',
    phone: '+373 XX XXX XXX',
    address: { ro: 'Chișinău, Republica Moldova', ru: 'Кишинёв, Республика Молдова', en: 'Chișinău, Republic of Moldova' }
  };

  var LANGS = ['ro', 'ru', 'en'];
  var STORAGE_KEY = 'qi_language';          // shared with settings.html
  var CONSENT_KEY = 'qi_cookie_consent';

  var DICT = {
    ro: {
      'nav.about': 'Despre', 'nav.plans': 'Prețuri', 'nav.contact': 'Contacte',
      'nav.login': 'Autentificare', 'nav.signup': 'Înregistrare',

      'footer.tagline': 'Facturare simplă pentru afaceri mici din Moldova.',
      'footer.legal': 'Informații legale', 'footer.contact': 'Contacte',
      'footer.privacy': 'Politica de confidențialitate', 'footer.cookies': 'Politica cookies',
      'footer.terms': 'Termeni și condiții', 'footer.cookieSettings': 'Setări cookies',

      'cookie.text': 'Folosim doar cookie-uri și stocare locală necesare pentru funcționarea site-ului (de ex. limba aleasă). Nu folosim cookie-uri de marketing.',
      'cookie.more': 'Detalii', 'cookie.accept': 'Accept toate', 'cookie.reject': 'Doar necesare',

      'landing.title': 'Quick Invoice: facturare simplă pentru afaceri mici',
      'hero.title': 'Facturare simplă pentru afaceri mici',
      'hero.lead': 'Creați facturi profesionale, urmăriți plățile și gestionați clienții și produsele într-un singur loc, fără cunoștințe de contabilitate.',
      'hero.cta': 'Începe gratuit', 'hero.plans': 'Vezi prețurile',
      'feat.invoices.t': 'Facturi', 'feat.invoices.d': 'Creați și trimiteți facturi în câteva secunde și urmăriți dintr-o privire ce e în așteptare, achitat sau restant.',
      'feat.products.t': 'Produse', 'feat.products.d': 'Păstrați un catalog al produselor și serviciilor, gata de adăugat în orice factură.',
      'feat.clients.t': 'Clienți', 'feat.clients.d': 'Țineți evidența persoanelor și companiilor cărora le facturați, cu istoricul complet al datoriilor.',

      'fiscal.title': 'Ce documente emite Quick Invoice?',
      'fiscal.lead': 'Ca să știți exact ce primiți și ce rămâne de făcut separat.',
      'fiscal.ours.t': 'Factură / cont de plată',
      'fiscal.ours.d': 'Document comercial prin care cereți clientului plata: datele dvs. și ale clientului (inclusiv codul fiscal), număr și dată, produse sau servicii, TVA, total și contul bancar (IBAN). Îl descărcați în PDF și îl trimiteți pe email.',
      'fiscal.tax.t': 'Factura fiscală',
      'fiscal.tax.d': 'Dacă sunteți plătitor de TVA sau aveți alte obligații fiscale, factura fiscală se emite separat, conform regulilor Serviciului Fiscal de Stat. Quick Invoice nu o înlocuiește.',
      'fiscal.efactura.t': 'Nu este e-Factura',
      'fiscal.efactura.d': 'Quick Invoice nu este conectat la sistemele SFS și nu transmite documente autorităților. Verificați-vă obligațiile pe sfs.md.',
      'fiscal.link': 'Informații pe sfs.md',

      'cta.title': 'Gata să fiți plătit mai repede?',
      'cta.text': 'Gratuit la început. Fără card bancar.',
      'cta.btn': 'Creează cont',

      'about.pageTitle': 'Despre · Quick Invoice',
      'about.title': 'Despre Quick Invoice',
      'about.lead': 'Quick Invoice este un instrument simplu de facturare pentru freelanceri și echipe mici care vor să fie plătiți fără bătaia de cap a unui program complet de contabilitate.',
      'about.p1': 'Am creat Quick Invoice pentru că facturarea nu ar trebui să necesite instruire. Majoritatea afacerilor mici au nevoie doar să-și țină evidența produselor, clienților și a câtorva facturi, nu de un sistem ERP complex. Asta face Quick Invoice și o face bine.',
      'about.p2': 'Fie că aveți o singură afacere sau mai multe, Quick Invoice vă permite să comutați între organizații dintr-un clic, să păstrați separat conturile bancare, echipa și identitatea fiecăreia și să trimiteți facturi profesionale încă de la prima.',
      'about.founded': 'Fondat', 'about.team.v': 'Remote', 'about.team': 'Echipă mică, distribuită',
      'about.fast.v': 'Fără server', 'about.fast': 'rapid, funcționează oriunde',
      'about.contact': 'Scrieți-ne →',

      'plans.pageTitle': 'Prețuri · Quick Invoice',
      'plans.title': 'Planuri care cresc odată cu dvs.',
      'plans.lead': 'Începeți gratuit. Treceți la un plan superior oricând aveți nevoie de mai mult.',
      'plans.free': 'Gratuit', 'plans.basic': 'Basic', 'plans.advanced': 'Avansat', 'plans.enterprise': 'Enterprise',
      'plans.mo': '/lună', 'plans.custom': 'La cerere',
      'plans.f.org1': '1 organizație', 'plans.f.org5': 'Până la 5 organizații', 'plans.f.orgU': 'Organizații nelimitate',
      'plans.f.inv5': 'Până la 5 facturi/lună', 'plans.f.invU': 'Facturi nelimitate',
      'plans.f.cli10': 'Până la 10 clienți', 'plans.f.cliU': 'Clienți nelimitați',
      'plans.f.logo': 'Logoul organizației pe facturi', 'plans.f.team': 'Membri în echipă și roluri',
      'plans.f.teamU': 'Membri în echipă nelimitați', 'plans.f.manager': 'Manager de cont dedicat',
      'plans.f.contract': 'Contract și facturare personalizate',
      'plans.f.support': 'Suport prin email', 'plans.f.priority': 'Suport prioritar',
      'plans.start': 'Începe', 'plans.sales': 'Contactați-ne',
      'plans.note.vat': 'Prețurile sunt în euro și includ TVA.',
      'plans.note.pay': 'Plata se face prin transfer bancar, în baza facturii pe care v-o emitem, pentru 1, 6 sau 12 luni. Nu este nevoie de card bancar.',

      'contact.pageTitle': 'Contacte · Quick Invoice',
      'contact.title': 'Contactați-ne',
      'contact.lead': 'Întrebări despre Quick Invoice, plăți sau altceva? Scrieți-ne și vă răspundem în curând.',
      'contact.name': 'Nume complet', 'contact.email': 'Adresa de email', 'contact.message': 'Mesaj',
      'contact.send': 'Trimite mesajul',
      'contact.success': 'Mulțumim! Acesta este un prototip, așa că mesajul nu a fost trimis.',

      'legal.updated': 'Ultima actualizare: 14 decembrie 2026',
      'legal.draft': 'Proiect de text. Trebuie verificat de un jurist înainte de publicare.',
      'privacy.pageTitle': 'Politica de confidențialitate · Quick Invoice',
      'cookies.pageTitle': 'Politica cookies · Quick Invoice',
      'terms.pageTitle': 'Termeni și condiții · Quick Invoice'
    },

    ru: {
      'nav.about': 'О нас', 'nav.plans': 'Цены', 'nav.contact': 'Контакты',
      'nav.login': 'Войти', 'nav.signup': 'Регистрация',

      'footer.tagline': 'Простое выставление счетов для малого бизнеса в Молдове.',
      'footer.legal': 'Правовая информация', 'footer.contact': 'Контакты',
      'footer.privacy': 'Политика конфиденциальности', 'footer.cookies': 'Политика cookies',
      'footer.terms': 'Условия использования', 'footer.cookieSettings': 'Настройки cookies',

      'cookie.text': 'Мы используем только cookies и локальное хранилище, необходимые для работы сайта (например, выбранный язык). Маркетинговые cookies не используются.',
      'cookie.more': 'Подробнее', 'cookie.accept': 'Принять все', 'cookie.reject': 'Только необходимые',

      'landing.title': 'Quick Invoice: простые счета для малого бизнеса',
      'hero.title': 'Простые счета для малого бизнеса',
      'hero.lead': 'Создавайте профессиональные счета, отслеживайте оплаты и ведите клиентов и товары в одном месте, без знаний бухгалтерии.',
      'hero.cta': 'Начать бесплатно', 'hero.plans': 'Смотреть цены',
      'feat.invoices.t': 'Счета', 'feat.invoices.d': 'Создавайте и отправляйте счета за секунды и сразу видите, какие ожидают оплаты, оплачены или просрочены.',
      'feat.products.t': 'Товары', 'feat.products.d': 'Ведите каталог товаров и услуг, готовых к добавлению в любой счёт.',
      'feat.clients.t': 'Клиенты', 'feat.clients.d': 'Храните данные людей и компаний, которым выставляете счета, с полной историей задолженностей.',

      'fiscal.title': 'Какие документы выдаёт Quick Invoice?',
      'fiscal.lead': 'Чтобы вы точно знали, что получаете и что нужно оформить отдельно.',
      'fiscal.ours.t': 'Счёт на оплату',
      'fiscal.ours.d': 'Коммерческий документ с просьбой об оплате: ваши данные и данные клиента (включая фискальный код), номер и дата, товары или услуги, НДС, итог и банковский счёт (IBAN). Скачайте его в PDF и отправьте по email.',
      'fiscal.tax.t': 'Налоговая накладная (factura fiscală)',
      'fiscal.tax.d': 'Если вы плательщик НДС или у вас есть другие налоговые обязательства, налоговая накладная оформляется отдельно, по правилам Государственной налоговой службы. Quick Invoice её не заменяет.',
      'fiscal.efactura.t': 'Это не e-Factura',
      'fiscal.efactura.d': 'Quick Invoice не подключён к системам ГНС и не передаёт документы в органы власти. Уточните свои обязательства на sfs.md.',
      'fiscal.link': 'Информация на sfs.md',

      'cta.title': 'Готовы получать оплату быстрее?',
      'cta.text': 'Бесплатный старт. Банковская карта не нужна.',
      'cta.btn': 'Создать аккаунт',

      'about.pageTitle': 'О нас · Quick Invoice',
      'about.title': 'О Quick Invoice',
      'about.lead': 'Quick Invoice это простой инструмент для выставления счетов для фрилансеров и небольших команд, которые хотят получать оплату без сложной бухгалтерской программы.',
      'about.p1': 'Мы создали Quick Invoice, потому что выставление счетов не должно требовать обучения. Большинству малых предприятий нужно лишь вести товары, клиентов и несколько счетов, а не сложную ERP-систему. Именно это и делает Quick Invoice, и делает хорошо.',
      'about.p2': 'Неважно, один у вас бизнес или несколько: в Quick Invoice можно переключаться между организациями в один клик, вести отдельно банковские счета, команду и фирменный стиль каждой и отправлять профессиональные счета с самого первого.',
      'about.founded': 'Основан', 'about.team.v': 'Удалённо', 'about.team': 'Небольшая распределённая команда',
      'about.fast.v': 'Без сервера', 'about.fast': 'быстро, работает везде',
      'about.contact': 'Напишите нам →',

      'plans.pageTitle': 'Цены · Quick Invoice',
      'plans.title': 'Тарифы, которые растут вместе с вами',
      'plans.lead': 'Начните бесплатно. Перейдите на другой тариф, когда понадобится больше.',
      'plans.free': 'Бесплатный', 'plans.basic': 'Basic', 'plans.advanced': 'Расширенный', 'plans.enterprise': 'Enterprise',
      'plans.mo': '/мес', 'plans.custom': 'По запросу',
      'plans.f.org1': '1 организация', 'plans.f.org5': 'До 5 организаций', 'plans.f.orgU': 'Без ограничения организаций',
      'plans.f.inv5': 'До 5 счетов в месяц', 'plans.f.invU': 'Без ограничения счетов',
      'plans.f.cli10': 'До 10 клиентов', 'plans.f.cliU': 'Без ограничения клиентов',
      'plans.f.logo': 'Логотип организации на счетах', 'plans.f.team': 'Участники команды и роли',
      'plans.f.teamU': 'Без ограничения участников', 'plans.f.manager': 'Персональный менеджер',
      'plans.f.contract': 'Индивидуальный договор и оплата',
      'plans.f.support': 'Поддержка по email', 'plans.f.priority': 'Приоритетная поддержка',
      'plans.start': 'Начать', 'plans.sales': 'Связаться с нами',
      'plans.note.vat': 'Цены указаны в евро и включают НДС.',
      'plans.note.pay': 'Оплата банковским переводом по выставленному нами счёту, за 1, 6 или 12 месяцев. Банковская карта не нужна.',

      'contact.pageTitle': 'Контакты · Quick Invoice',
      'contact.title': 'Свяжитесь с нами',
      'contact.lead': 'Вопросы о Quick Invoice, оплате или о чём-то ещё? Напишите нам, и мы скоро ответим.',
      'contact.name': 'Полное имя', 'contact.email': 'Email', 'contact.message': 'Сообщение',
      'contact.send': 'Отправить',
      'contact.success': 'Спасибо! Это прототип, поэтому сообщение не было отправлено.',

      'legal.updated': 'Последнее обновление: 14 декабря 2026',
      'legal.draft': 'Черновик текста. Перед публикацией его должен проверить юрист.',
      'privacy.pageTitle': 'Политика конфиденциальности · Quick Invoice',
      'cookies.pageTitle': 'Политика cookies · Quick Invoice',
      'terms.pageTitle': 'Условия использования · Quick Invoice'
    },

    en: {
      'nav.about': 'About', 'nav.plans': 'Plans', 'nav.contact': 'Contact',
      'nav.login': 'Log in', 'nav.signup': 'Sign up',

      'footer.tagline': 'Simple invoicing for small businesses in Moldova.',
      'footer.legal': 'Legal', 'footer.contact': 'Contact',
      'footer.privacy': 'Privacy policy', 'footer.cookies': 'Cookie policy',
      'footer.terms': 'Terms and conditions', 'footer.cookieSettings': 'Cookie settings',

      'cookie.text': 'We only use cookies and local storage that the site needs to work (for example, your language). We use no marketing cookies.',
      'cookie.more': 'Details', 'cookie.accept': 'Accept all', 'cookie.reject': 'Necessary only',

      'landing.title': 'Quick Invoice: simple invoicing for small businesses',
      'hero.title': 'Simple invoicing for small businesses',
      'hero.lead': 'Create professional invoices, track payments, and manage your clients and products, all in one place, no accounting degree required.',
      'hero.cta': 'Get started free', 'hero.plans': 'See plans',
      'feat.invoices.t': 'Invoices', 'feat.invoices.d': 'Create and send invoices in seconds, and track pending, paid and overdue status at a glance.',
      'feat.products.t': 'Products', 'feat.products.d': 'Keep a catalog of the products and services you bill for, ready to drop into any invoice.',
      'feat.clients.t': 'Clients', 'feat.clients.d': 'Keep the people and companies you invoice organized, with a full history of what they owe.',

      'fiscal.title': 'What documents does Quick Invoice issue?',
      'fiscal.lead': 'So you know exactly what you get and what you still handle separately.',
      'fiscal.ours.t': 'Invoice / payment request',
      'fiscal.ours.d': 'A commercial document asking your client to pay: your and your client’s details (fiscal code included), number and date, products or services, VAT, total and bank account (IBAN). Download it as a PDF and send it by email.',
      'fiscal.tax.t': 'Fiscal invoice (factura fiscală)',
      'fiscal.tax.d': 'If you are a VAT payer or have other tax obligations, the fiscal invoice is issued separately, under the State Tax Service rules. Quick Invoice does not replace it.',
      'fiscal.efactura.t': 'Not e-Factura',
      'fiscal.efactura.d': 'Quick Invoice is not connected to State Tax Service (SFS) systems and does not submit documents to the authorities. Check your obligations on sfs.md.',
      'fiscal.link': 'Information on sfs.md',

      'cta.title': 'Ready to get paid faster?',
      'cta.text': 'Free to start. No bank card required.',
      'cta.btn': 'Create your account',

      'about.pageTitle': 'About · Quick Invoice',
      'about.title': 'About Quick Invoice',
      'about.lead': 'Quick Invoice is a lightweight invoicing tool built for freelancers and small teams who want to get paid without the overhead of a full accounting suite.',
      'about.p1': 'We started Quick Invoice because invoicing shouldn’t require a learning curve. Most small businesses just need to track their products, their clients, and a handful of invoices, not a sprawling ERP system. So that’s all Quick Invoice does, and it does it well.',
      'about.p2': 'Whether you run one business or several, Quick Invoice lets you switch between organizations in a click, keep each one’s bank accounts, team and branding separate, and send invoices that look professional from the very first one.',
      'about.founded': 'Founded', 'about.team.v': 'Remote', 'about.team': 'Small, distributed team',
      'about.fast.v': 'No backend', 'about.fast': 'lightning fast, runs anywhere',
      'about.contact': 'Get in touch →',

      'plans.pageTitle': 'Plans · Quick Invoice',
      'plans.title': 'Plans that grow with you',
      'plans.lead': 'Start free. Upgrade whenever you need more.',
      'plans.free': 'Free', 'plans.basic': 'Basic', 'plans.advanced': 'Advanced', 'plans.enterprise': 'Enterprise',
      'plans.mo': '/mo', 'plans.custom': 'Custom',
      'plans.f.org1': '1 organization', 'plans.f.org5': 'Up to 5 organizations', 'plans.f.orgU': 'Unlimited organizations',
      'plans.f.inv5': 'Up to 5 invoices/mo', 'plans.f.invU': 'Unlimited invoices',
      'plans.f.cli10': 'Up to 10 clients', 'plans.f.cliU': 'Unlimited clients',
      'plans.f.logo': 'Organization logo on invoices', 'plans.f.team': 'Team members & roles',
      'plans.f.teamU': 'Unlimited team members', 'plans.f.manager': 'Dedicated account manager',
      'plans.f.contract': 'Custom contract & invoicing',
      'plans.f.support': 'Email support', 'plans.f.priority': 'Priority support',
      'plans.start': 'Get started', 'plans.sales': 'Contact sales',
      'plans.note.vat': 'Prices are in euros and include VAT.',
      'plans.note.pay': 'Pay by bank transfer against the invoice we send you, for 1, 6 or 12 months. No bank card needed.',

      'contact.pageTitle': 'Contact · Quick Invoice',
      'contact.title': 'Contact us',
      'contact.lead': 'Questions about Quick Invoice, billing, or anything else? Send us a message and we’ll get back to you.',
      'contact.name': 'Full name', 'contact.email': 'Email address', 'contact.message': 'Message',
      'contact.send': 'Send message',
      'contact.success': 'Thanks! This is a prototype, so your message wasn’t actually sent.',

      'legal.updated': 'Last updated: 14 December 2026',
      'legal.draft': 'Draft text. Have a lawyer review it before publishing.',
      'privacy.pageTitle': 'Privacy policy · Quick Invoice',
      'cookies.pageTitle': 'Cookie policy · Quick Invoice',
      'terms.pageTitle': 'Terms and conditions · Quick Invoice'
    }
  };

  function getLang() {
    var saved = localStorage.getItem(STORAGE_KEY);
    if (LANGS.indexOf(saved) !== -1) return saved;
    var nav = (navigator.language || '').toLowerCase();
    if (nav.indexOf('ru') === 0) return 'ru';
    return 'ro';
  }

  function t(lang, key) {
    var v = DICT[lang][key];
    return v === undefined ? DICT.en[key] : v;
  }

  function apply(lang) {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var v = t(lang, el.getAttribute('data-i18n'));
      if (v !== undefined) el.textContent = v;
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var v = t(lang, el.getAttribute('data-i18n-html'));
      if (v !== undefined) el.innerHTML = v;
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
      var v = t(lang, el.getAttribute('data-i18n-ph'));
      if (v !== undefined) el.setAttribute('placeholder', v);
    });
    document.querySelectorAll('[data-lang]').forEach(function (el) {
      el.hidden = el.getAttribute('data-lang') !== lang;
    });
    document.querySelectorAll('[data-contact]').forEach(function (el) {
      var k = el.getAttribute('data-contact');
      var v = k === 'address' ? CONTACT.address[lang] : CONTACT[k];
      if (k === 'email') { el.textContent = v; el.href = 'mailto:' + v; }
      else if (k === 'phone') { el.textContent = v; el.href = 'tel:' + v.replace(/[^+\d]/g, ''); }
      else el.textContent = v;
    });
    var titleKey = document.body.getAttribute('data-title');
    if (titleKey) document.title = t(lang, titleKey);
    document.querySelectorAll('#langSwitch button').forEach(function (b) {
      var on = b.getAttribute('data-set-lang') === lang;
      b.classList.toggle('btn-primary', on);
      b.classList.toggle('btn-light', !on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function renderSwitch() {
    var host = document.getElementById('langSwitch');
    if (!host) return;
    host.className = 'btn-group btn-group-sm ms-1';
    host.setAttribute('role', 'group');
    host.setAttribute('aria-label', 'Language');
    host.innerHTML = LANGS.map(function (l) {
      return '<button type="button" class="btn btn-light" data-set-lang="' + l + '">' + l.toUpperCase() + '</button>';
    }).join('');
    host.addEventListener('click', function (e) {
      var b = e.target.closest('[data-set-lang]');
      if (!b) return;
      localStorage.setItem(STORAGE_KEY, b.getAttribute('data-set-lang'));
      apply(b.getAttribute('data-set-lang'));
    });
  }

  function renderFooter() {
    var f = document.getElementById('footer');
    if (!f) return;
    f.innerHTML =
      '<div class="container py-4">' +
      '  <div class="row g-4 small">' +
      '    <div class="col-md-5">' +
      '      <div class="fw-bold mb-1">Quick Invoice</div>' +
      '      <div class="text-muted" data-i18n="footer.tagline"></div>' +
      '    </div>' +
      '    <div class="col-6 col-md-3">' +
      '      <div class="fw-bold mb-2" data-i18n="footer.legal"></div>' +
      '      <ul class="list-unstyled mb-0">' +
      '        <li class="mb-1"><a class="text-muted" href="privacy.html" data-i18n="footer.privacy"></a></li>' +
      '        <li class="mb-1"><a class="text-muted" href="cookies.html" data-i18n="footer.cookies"></a></li>' +
      '        <li class="mb-1"><a class="text-muted" href="terms.html" data-i18n="footer.terms"></a></li>' +
      '        <li><a class="text-muted" href="#" id="cookieSettingsLink" data-i18n="footer.cookieSettings"></a></li>' +
      '      </ul>' +
      '    </div>' +
      '    <div class="col-6 col-md-4">' +
      '      <div class="fw-bold mb-2" data-i18n="footer.contact"></div>' +
      '      <ul class="list-unstyled mb-0">' +
      '        <li class="mb-1"><a class="text-muted" data-contact="email"></a></li>' +
      '        <li class="mb-1"><a class="text-muted" data-contact="phone"></a></li>' +
      '        <li class="text-muted" data-contact="address"></li>' +
      '      </ul>' +
      '    </div>' +
      '  </div>' +
      '  <div class="border-top mt-4 pt-3 text-center small text-muted">&copy; ' + new Date().getFullYear() + ' Quick Invoice</div>' +
      '</div>';
    document.getElementById('cookieSettingsLink').addEventListener('click', function (e) {
      e.preventDefault();
      showCookieBanner();
    });
  }

  function showCookieBanner() {
    var old = document.getElementById('cookieBanner');
    if (old) old.remove();
    var el = document.createElement('div');
    el.id = 'cookieBanner';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-live', 'polite');
    el.className = 'position-fixed p-3';
    el.style.left = '0'; el.style.right = '0'; el.style.bottom = '0';
    el.style.zIndex = 1080;
    el.innerHTML =
      '<div class="mx-auto p-3 bg-white rounded-xl shadow-lg border d-flex flex-column flex-md-row gap-3 align-items-md-center" style="max-width:760px">' +
      '  <p class="small mb-0 flex-fill"><span data-i18n="cookie.text"></span> <a href="cookies.html" data-i18n="cookie.more"></a></p>' +
      '  <div class="d-flex gap-2 flex-shrink-0">' +
      '    <button type="button" class="btn btn-sm btn-light" data-consent="necessary" data-i18n="cookie.reject"></button>' +
      '    <button type="button" class="btn btn-sm btn-primary" data-consent="all" data-i18n="cookie.accept"></button>' +
      '  </div>' +
      '</div>';
    document.body.appendChild(el);
    el.addEventListener('click', function (e) {
      var b = e.target.closest('[data-consent]');
      if (!b) return;
      localStorage.setItem(CONSENT_KEY, JSON.stringify({ choice: b.getAttribute('data-consent'), at: new Date().toISOString() }));
      el.remove();
    });
    apply(getLang());
  }

  document.addEventListener('DOMContentLoaded', function () {
    renderSwitch();
    renderFooter();
    apply(getLang());
    if (!localStorage.getItem(CONSENT_KEY)) showCookieBanner();
  });
})();

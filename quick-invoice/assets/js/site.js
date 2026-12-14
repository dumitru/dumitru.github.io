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
    company: 'Factura Mea',
    email: 'support@facturamea.md',
    phone: '+373 XX XXX XXX',
    address: { ro: 'Chișinău, Republica Moldova', ru: 'Кишинёв, Республика Молдова', en: 'Chișinău, Republic of Moldova' }
  };

  var LANGS = ['ro', 'ru', 'en'];
  var STORAGE_KEY = 'qi_language';          // shared with settings.html
  var CONSENT_KEY = 'qi_cookie_consent';

  var DICT = {
    ro: {
      "plans.f.recurring": "Facturi recurente",
      "fl.b4.t": "Facturi recurente",
      "fl.b4.d": "Pentru clienții lunari: la fiecare perioadă primiți o ciornă gata de verificat și trimis. Disponibil în planul Avansat.",
      "faq.stamp.q": "Pot pune ștampila și semnătura pe factură?",
      "faq.stamp.a": "Da. Încărcați imaginile ștampilei și semnăturii pe pagina organizației; apar jos, pe fiecare factură tipărită. Fără ele, factura se tipărește fără acest bloc.",
      "faq.recurring.q": "Pot repeta o factură în fiecare lună?",
      "faq.recurring.a": "Da, în planul Avansat. Activați „Repetă factura”, alegeți frecvența (lunar, trimestrial, la 6 luni sau anual) și, opțional, data de final. La fiecare perioadă se creează o ciornă pe care o verificați și o trimiteți; nimic nu pleacă automat.",
      "contact.success": "Am deschis aplicația de email cu mesajul pregătit. Apăsați „Trimite” acolo. Dacă nu s-a deschis, scrieți-ne la support@facturamea.md.",
      "contact.subject": "Mesaj de pe site de la",
      "contact.invalid": "Completați numele, un email valid și mesajul.",
      "contact.tips.title": "Ca să vă răspundem mai repede, includeți:",
      "contact.tips.1": "emailul cu care intrați în cont",
      "contact.tips.2": "pagina sau pasul la care erați",
      "contact.tips.3": "ce ați văzut: textul erorii sau o captură de ecran",
      "nav.freelancers": "Freelanceri",
      "fl.pageTitle": "Facturare pentru freelanceri · Factura Mea",
      "meta.freelancers": "Factura Mea pentru freelanceri din Moldova: facturi PDF, trimitere pe email, evidența plăților și a restanțelor. Plan gratuit, fără card bancar.",
      "fl.title": "Facturare simplă pentru freelanceri",
      "fl.lead": "Trimiteți facturi clienților din Moldova și din străinătate, vedeți cine a plătit și nu pierdeți nicio restanță. Fără program de contabilitate.",
      "fl.cta": "Începe gratuit",
      "fl.plans": "Vezi prețurile",
      "fl.b1.t": "O factură în câteva minute",
      "fl.b1.d": "Alegeți clientul, adăugați serviciile din catalog, iar TVA și totalul se calculează singure. PDF-ul este bilingv română/rusă sau în engleză, după client.",
      "fl.b2.t": "Știți cine a plătit",
      "fl.b2.d": "Panoul arată facturile în așteptare, restante și achitate, iar fiecare client are istoricul lui.",
      "fl.b3.t": "Trimiteți direct pe email",
      "fl.b3.d": "Factura pleacă la client cu PDF-ul atașat, direct din aplicație.",
      "fl.free.t": "Planul Gratuit ajunge pentru început",
      "fl.free.d": "Până la 15 facturi pe lună și 10 clienți, fără card bancar. Când aveți nevoie de logo pe facturi sau de facturi nelimitate, treceți la Basic.",
      "fl.soon.t": "În curând",
      "fl.soon.1": "Facturi recurente pentru clienții lunari",
      "fl.soon.2": "Evidența plăților și importul extrasului bancar (CSV)",
      "fl.soon.3": "Memento-uri pentru restanțe și termene",
      "fl.soon.4": "Oferte comerciale transformate în facturi dintr-un clic",
      "fl.soon.5": "Facturi PDF bilingve română/rusă",
      "fl.tax": "Factura Mea nu vă înregistrează ca freelancer și nu calculează impozitele. Regulile pentru activitatea independentă le găsiți pe <a href=\"https://sfs.md\" target=\"_blank\" rel=\"noopener\">sfs.md</a>.",
      "inv.title": "Ce conține o factură",
      "inv.lead": "Factura Mea completează automat aceste date din profilul firmei, al clientului și din catalogul de produse.",
      "inv.1": "Datele firmei dvs.: denumire, cod fiscal, adresă, logo",
      "inv.2": "Datele clientului, inclusiv codul fiscal",
      "inv.3": "Numărul și data facturii",
      "inv.4": "Termenul de plată",
      "inv.5": "Produse sau servicii, cantitate, unitate și preț",
      "inv.6": "TVA pe fiecare rând, subtotal și total",
      "inv.7": "Conturile bancare (IBAN) pentru plată",
      "inv.8": "Note și condiții comerciale",
      "inv.note": "Lista este orientativă, nu juridică. Cerințele pentru factura fiscală sunt stabilite de SFS.",
      "aud.title": "Pentru cine este Factura Mea",
      "aud.free.t": "Freelanceri și liber-profesioniști",
      "aud.free.d": "Facturați clienții din Moldova și din străinătate și vedeți cine a plătit și cine întârzie.",
      "aud.small.t": "Afaceri mici",
      "aud.small.d": "ÎI, SRL și alte firme mici care vor facturi corecte fără un program complet de contabilitate.",
      "aud.multi.t": "Antreprenori cu mai multe firme",
      "aud.multi.d": "Fiecare firmă cu datele, conturile și clienții ei, totul dintr-un singur cont.",
      "aud.team.t": "Contabili și echipe administrative",
      "aud.team.d": "Lucrați împreună în aceeași organizație, cu drepturi de acces potrivite fiecăruia.",
      "how.title": "Cum funcționează",
      "how.lead": "De la cont nou la prima factură trimisă în câteva minute.",
      "how.1.t": "Creați un cont gratuit",
      "how.1.d": "Doar nume și email. Fără card bancar.",
      "how.2.t": "Adăugați firma",
      "how.2.d": "Denumirea, codul fiscal, adresa, contul bancar (IBAN) și, dacă doriți, logoul.",
      "how.3.t": "Adăugați clienți și produse",
      "how.3.d": "Le salvați o dată și le folosiți în orice factură.",
      "how.4.t": "Emiteți și trimiteți",
      "how.4.d": "Creați factura, descărcați PDF-ul sau trimiteți-o clientului pe email.",
      "how.cta": "Creați prima factură",
      'nav.about': 'Despre', 'nav.plans': 'Prețuri', 'nav.contact': 'Contacte',
      'nav.login': 'Autentificare', 'nav.signup': 'Înregistrare',

      'footer.tagline': 'Facturare simplă pentru afaceri mici din Moldova.',
      'footer.legal': 'Informații legale', 'footer.contact': 'Contacte',
      'footer.privacy': 'Politica de confidențialitate', 'footer.cookies': 'Politica cookies',
      'footer.terms': 'Termeni și condiții', 'footer.cookieSettings': 'Setări cookies',

      'cookie.text': 'Folosim doar cookie-uri și stocare locală necesare pentru funcționarea site-ului (de ex. limba aleasă). Nu folosim cookie-uri de marketing.',
      'cookie.more': 'Detalii', 'cookie.accept': 'Accept toate', 'cookie.reject': 'Doar necesare',

      'landing.title': 'Factura Mea: facturare simplă pentru afaceri mici',
      'hero.title': 'Facturare simplă pentru afaceri mici',
      'hero.lead': 'Creați facturi profesionale, urmăriți plățile și gestionați clienții și produsele într-un singur loc, fără cunoștințe de contabilitate.',
      'hero.cta': 'Începe gratuit', 'hero.plans': 'Vezi prețurile',
      'feat.invoices.t': 'Facturi', "feat.invoices.d": "Creați facturi în câteva secunde și vedeți dintr-o privire ce e în așteptare, achitat sau restant. În planul Avansat, și facturi recurente.",
      'feat.products.t': 'Produse', 'feat.products.d': 'Păstrați un catalog al produselor și serviciilor, gata de adăugat în orice factură.',
      'feat.clients.t': 'Clienți', 'feat.clients.d': 'Țineți evidența persoanelor și companiilor cărora le facturați, cu istoricul complet al datoriilor.',
      "feat.email.t": "Trimitere pe email",
      "feat.email.d": "Trimiteți factura clientului direct din aplicație, cu PDF-ul atașat.",
      "feat.logo.t": "PDF în RO/RU sau EN",
      "feat.logo.d": "Facturi PDF bilingve română/rusă sau în engleză, cu logoul, ștampila și semnătura firmei.",
      "feat.bank.t": "Conturi bancare și coduri fiscale",
      "feat.bank.d": "Mai multe conturi IBAN per firmă și codurile fiscale ale dvs. și ale clienților, pe fiecare factură.",
      "feat.orgs.t": "Mai multe firme",
      "feat.orgs.d": "Gestionați mai multe organizații și comutați între ele dintr-un clic, fiecare cu datele ei.",
      "feat.team.t": "Echipă și roluri",
      "feat.team.d": "Invitați colegii cu rol de Proprietar, Editare sau Doar citire.",
      "feat.anywhere": "Funcționează în browser pe calculator, telefon sau tabletă. Nu instalați nimic.",
      "feat.title": "Tot ce vă trebuie pentru facturare",

      'fiscal.title': 'Ce documente emite Factura Mea?',
      'fiscal.lead': 'Ca să știți exact ce primiți și ce rămâne de făcut separat.',
      'fiscal.ours.t': 'Factură / cont de plată',
      'fiscal.ours.d': 'Document comercial prin care cereți clientului plata: datele dvs. și ale clientului (inclusiv codul fiscal), număr și dată, produse sau servicii, TVA, total și contul bancar (IBAN). Îl descărcați în PDF și îl trimiteți pe email.',
      'fiscal.tax.t': 'Factura fiscală',
      'fiscal.tax.d': 'Dacă sunteți plătitor de TVA sau aveți alte obligații fiscale, factura fiscală se emite separat, conform regulilor Serviciului Fiscal de Stat. Factura Mea nu o înlocuiește.',
      'fiscal.efactura.t': 'Nu este e-Factura',
      'fiscal.efactura.d': 'Factura Mea nu este conectat la sistemele SFS și nu transmite documente autorităților. Verificați-vă obligațiile pe sfs.md.',
      'fiscal.link': 'Informații pe sfs.md',

      'cta.title': 'Gata să fiți plătit mai repede?',
      'cta.text': 'Gratuit la început. Fără card bancar.',
      'cta.btn': 'Creează cont',

      'about.pageTitle': 'Despre · Factura Mea',
      'about.title': 'Despre Factura Mea',
      'about.lead': 'Factura Mea este un instrument simplu de facturare pentru freelanceri și echipe mici care vor să fie plătiți fără bătaia de cap a unui program complet de contabilitate.',
      'about.p1': 'Am creat Factura Mea pentru că facturarea nu ar trebui să necesite instruire. Majoritatea afacerilor mici au nevoie doar să-și țină evidența produselor, clienților și a câtorva facturi, nu de un sistem ERP complex. Asta face Factura Mea și o face bine.',
      'about.p2': 'Fie că aveți o singură afacere sau mai multe, Factura Mea vă permite să comutați între organizații dintr-un clic, să păstrați separat conturile bancare, echipa și identitatea fiecăreia și să trimiteți facturi profesionale încă de la prima.',
      'about.founded': 'Fondat', 'about.team.v': 'Remote', 'about.team': 'Echipă mică, distribuită',
      'about.fast.v': 'Fără server', 'about.fast': 'rapid, funcționează oriunde',
      'about.contact': 'Scrieți-ne →',

      'plans.pageTitle': 'Prețuri · Factura Mea',
      'plans.title': 'Planuri care cresc odată cu dvs.',
      'plans.lead': 'Începeți gratuit. Treceți la un plan superior oricând aveți nevoie de mai mult.',
      'plans.free': 'Gratuit', 'plans.basic': 'Basic', 'plans.advanced': 'Avansat', 'plans.enterprise': 'Enterprise',
      'plans.mo': '/lună', 'plans.custom': 'La cerere',
      'plans.f.org1': '1 organizație', 'plans.f.org5': 'Până la 5 organizații', 'plans.f.orgU': 'Organizații nelimitate',
      'plans.f.inv5': 'Până la 15 facturi/lună', 'plans.f.invU': 'Facturi nelimitate',
      'plans.f.cli10': 'Până la 10 clienți', 'plans.f.cliU': 'Clienți nelimitați',
      'plans.f.logo': 'Logoul organizației pe facturi', 'plans.f.team': 'Membri în echipă și roluri',
      'plans.f.teamU': 'Membri în echipă nelimitați', 'plans.f.manager': 'Manager de cont dedicat',
      'plans.f.contract': 'Contract și facturare personalizate',
      'plans.f.support': 'Suport prin email', 'plans.f.priority': 'Suport prioritar',
      'plans.start': 'Începe', 'plans.sales': 'Contactați-ne',
      'plans.note.vat': 'Prețurile sunt în euro și includ TVA.',
      'plans.note.pay': 'Plata se face prin transfer bancar, în baza facturii pe care v-o emitem, pentru 1, 6 sau 12 luni. Nu este nevoie de card bancar.',
      "plans.f.user1": "1 utilizator",
      "plans.f.user5": "Până la 5 utilizatori",
      "plans.f.prod20": "Până la 20 de produse",
      "plans.f.prodU": "Produse nelimitate",
      "plans.limits": "Limita de facturi se calculează pe luna calendaristică. Clienții și produsele se numără în total, nu pe lună.",
      "plans.how.title": "Cum activați un plan plătit",
      "plans.how.1.t": "Alegeți planul",
      "plans.how.1.d": "Din cont, alegeți planul și perioada: 1, 6 sau 12 luni.",
      "plans.how.2.t": "Primiți factura",
      "plans.how.2.d": "Vă trimitem pe email o factură cu datele bancare. Prețul include TVA.",
      "plans.how.3.t": "Plătiți prin transfer",
      "plans.how.3.d": "Planul se activează când primim plata. Datele dvs. rămân neschimbate.",
      "plans.faq": "Mai multe întrebări despre planuri →",

      'contact.pageTitle': 'Contacte · Factura Mea',
      'contact.title': 'Contactați-ne',
      'contact.lead': 'Întrebări despre Factura Mea, plăți sau altceva? Scrieți-ne și vă răspundem în curând.',
      'contact.name': 'Nume complet', 'contact.email': 'Adresa de email', 'contact.message': 'Mesaj',
      'contact.send': 'Trimite mesajul',

      'legal.updated': 'Ultima actualizare: 14 decembrie 2026',
      'legal.draft': 'Proiect de text. Trebuie verificat de un jurist înainte de publicare.',
      'privacy.pageTitle': 'Politica de confidențialitate · Factura Mea',
      'cookies.pageTitle': 'Politica cookies · Factura Mea',
      'terms.pageTitle': 'Termeni și condiții · Factura Mea',
      "login.pageTitle": "Autentificare · Factura Mea",
      "login.title": "Bine ați revenit",
      "login.lead": "Intrați în contul Factura Mea",
      "login.noAccount": "Nu aveți cont?",
      "register.pageTitle": "Înregistrare · Factura Mea",
      "register.title": "Creați-vă contul",
      "register.lead": "Începeți să facturați în mai puțin de un minut",
      "register.haveAccount": "Aveți deja cont?",
      "auth.email": "Email",
      "auth.password": "Parolă",
      "auth.forgot": "AȚI UITAT?",
      "auth.or": "SAU",
      "auth.google": "Continuați cu Google",
      "meta.landing": "Factura Mea: facturi și conturi de plată online pentru afaceri mici și freelanceri din Moldova. PDF, email, clienți, produse. Plan gratuit, prețuri în euro cu TVA.",
      "meta.about": "Despre Factura Mea, un instrument simplu de facturare pentru freelanceri și echipe mici.",
      "meta.plans": "Prețurile Factura Mea: plan gratuit și planuri plătite în euro, cu TVA inclus, plată prin transfer bancar pentru 1, 6 sau 12 luni.",
      "meta.contact": "Contactați echipa Factura Mea pentru întrebări despre cont, plăți sau facturare.",
      "meta.faq": "Întrebări frecvente despre Factura Mea: facturi fiscale, PDF, email, planuri, plată și date.",
      "meta.privacy": "Cum prelucrează Factura Mea datele cu caracter personal.",
      "meta.cookies": "Ce cookie-uri și stocare locală folosește Factura Mea.",
      "meta.terms": "Termenii și condițiile de utilizare a Factura Mea.",
      "meta.login": "Intrați în contul Factura Mea.",
      "meta.register": "Creați gratuit un cont Factura Mea.",

      "faq.pageTitle": "Întrebări frecvente · Factura Mea",
      "faq.title": "Întrebări frecvente",
      "faq.lead": "Răspunsuri scurte despre facturi, planuri și datele dvs. Nu găsiți ce căutați? <a href=\"contacts.html\">Scrieți-ne</a>.",
      "faq.previewTitle": "Întrebări frecvente",
      "faq.all": "Toate întrebările →",
      "nav.faq": "Întrebări",
      "faq.g.docs": "Documente",
      "faq.g.pdf": "PDF și email",
      "faq.g.plans": "Cont și planuri",
      "faq.g.data": "Date și siguranță",
      "faq.what.q": "Ce este Factura Mea?",
      "faq.what.a": "Un serviciu online în care creați facturi și conturi de plată, le descărcați în PDF și le trimiteți clienților pe email. Tot acolo țineți evidența clienților, produselor și a plăților.",
      "faq.fiscal.q": "Factura din Factura Mea este o factură fiscală?",
      "faq.fiscal.a": "Nu. Este un document comercial prin care cereți plata. Dacă sunteți plătitor de TVA, factura fiscală se emite separat, conform regulilor SFS. Factura Mea nu este e-Factura și nu transmite documente autorităților.",
      "faq.contains.q": "Ce conține o factură?",
      "faq.contains.a": "Datele organizației dvs. și ale clientului, inclusiv codurile fiscale, numărul și data, termenul de plată, produsele sau serviciile cu cantitate, preț și TVA, totalul, conturile bancare (IBAN) și notele dvs.",
      "faq.logo.q": "Pot adăuga logoul companiei?",
      "faq.logo.a": "Da. Încărcați logoul pe pagina organizației și apare pe fiecare factură PDF. Logoul este inclus începând cu planul Basic.",
      "faq.pdf.q": "Cum descarc factura în PDF?",
      "faq.pdf.a": "Deschideți factura și apăsați „Export PDF”. Cu „Print” o tipăriți direct din browser.",
      "faq.email.q": "Pot trimite factura direct pe email?",
      "faq.email.a": "Da. Butonul „Email to client” trimite factura cu PDF-ul atașat. Clientul și organizația dvs. trebuie să aibă o adresă de email completată.",
      "faq.lang.q": "În ce limbi funcționează?",
      "faq.lang.a": "Site-ul este în română, rusă și engleză. Facturile le tipăriți bilingv română/rusă sau în engleză; fiecare client are limba lui implicită.",
      "faq.free.q": "Există un plan gratuit?",
      "faq.free.a": "Da. Planul Gratuit costă 0 € și include 1 organizație, până la 15 facturi pe lună și 10 clienți. Nu este nevoie de card bancar.",
      "faq.pay.q": "Cum plătesc un plan?",
      "faq.pay.a": "Alegeți planul și perioada (1, 6 sau 12 luni), iar noi vă trimitem o factură. Plătiți prin transfer bancar, iar planul se activează când primim plata. Prețurile includ TVA.",
      "faq.orgs.q": "Pot gestiona mai multe firme?",
      "faq.orgs.a": "Da. Fiecare firmă este o organizație separată, cu datele, conturile bancare, clienții și produsele ei. Comutați între ele dintr-un clic. Planul Avansat include până la 5 organizații.",
      "faq.team.q": "Pot lucra împreună cu echipa?",
      "faq.team.a": "Da, în planul Avansat. Invitați colegii în organizație și le dați rolul Proprietar, Editare sau Doar citire.",
      "faq.install.q": "Trebuie să instalez ceva? Merge pe telefon?",
      "faq.install.a": "Nu instalați nimic. Factura Mea funcționează în browser pe calculator, telefon sau tabletă, cu conexiune la internet.",
      "faq.privacy.q": "Cine îmi vede datele?",
      "faq.privacy.a": "Doar dvs. și membrii echipei pe care îi adăugați în organizație. Nu vindem datele și nu le folosim pentru publicitate. Detalii în <a href=\"privacy.html\">Politica de confidențialitate</a>.",
      "faq.export.q": "Pot exporta documentele pentru contabil sau 1C?",
      "faq.export.a": "Puteți descărca orice factură în PDF pentru contabil. Exportul automat în 1C nu este disponibil."
    },

    ru: {
      "plans.f.recurring": "Регулярные счета",
      "fl.b4.t": "Регулярные счета",
      "fl.b4.d": "Для ежемесячных клиентов: каждый период вы получаете черновик, готовый к проверке и отправке. Доступно на тарифе «Расширенный».",
      "faq.stamp.q": "Можно поставить печать и подпись на счёт?",
      "faq.stamp.a": "Да. Загрузите изображения печати и подписи на странице организации, и они появятся внизу каждого распечатанного счёта. Без них этот блок не печатается.",
      "faq.recurring.q": "Можно повторять счёт каждый месяц?",
      "faq.recurring.a": "Да, на тарифе «Расширенный». Включите «Повторять счёт», выберите периодичность (ежемесячно, ежеквартально, раз в полгода или ежегодно) и, по желанию, дату окончания. Каждый период создаётся черновик, который вы проверяете и отправляете сами; ничего не уходит автоматически.",
      "contact.success": "Мы открыли почтовое приложение с готовым письмом. Нажмите там «Отправить». Если оно не открылось, напишите нам на support@facturamea.md.",
      "contact.subject": "Сообщение с сайта от",
      "contact.invalid": "Заполните имя, корректный email и сообщение.",
      "contact.tips.title": "Чтобы мы ответили быстрее, укажите:",
      "contact.tips.1": "email, с которым вы входите в аккаунт",
      "contact.tips.2": "страницу или шаг, на котором вы были",
      "contact.tips.3": "что вы увидели: текст ошибки или скриншот",
      "nav.freelancers": "Фрилансерам",
      "fl.pageTitle": "Счета для фрилансеров · Factura Mea",
      "meta.freelancers": "Factura Mea для фрилансеров в Молдове: счета в PDF, отправка по email, учёт оплат и просрочек. Бесплатный тариф без банковской карты.",
      "fl.title": "Простые счета для фрилансеров",
      "fl.lead": "Отправляйте счета клиентам в Молдове и за рубежом, видьте, кто оплатил, и не упускайте просрочки. Без бухгалтерской программы.",
      "fl.cta": "Начать бесплатно",
      "fl.plans": "Смотреть цены",
      "fl.b1.t": "Счёт за несколько минут",
      "fl.b1.d": "Выберите клиента, добавьте услуги из каталога, а НДС и итог посчитаются сами. PDF на румынском и русском или на английском, в зависимости от клиента.",
      "fl.b2.t": "Знаете, кто оплатил",
      "fl.b2.d": "Панель показывает ожидающие, просроченные и оплаченные счета, а у каждого клиента своя история.",
      "fl.b3.t": "Отправляйте прямо по email",
      "fl.b3.d": "Счёт уходит клиенту с PDF во вложении прямо из приложения.",
      "fl.free.t": "Для начала хватит бесплатного тарифа",
      "fl.free.d": "До 15 счетов в месяц и 10 клиентов, без банковской карты. Когда понадобится логотип на счетах или безлимитные счета, перейдите на Basic.",
      "fl.soon.t": "Скоро",
      "fl.soon.1": "Регулярные счета для ежемесячных клиентов",
      "fl.soon.2": "Учёт оплат и импорт банковской выписки (CSV)",
      "fl.soon.3": "Напоминания о просрочках и сроках",
      "fl.soon.4": "Коммерческие предложения, которые становятся счётом в один клик",
      "fl.soon.5": "Двуязычные румынско-русские счета в PDF",
      "fl.tax": "Factura Mea не регистрирует вас как фрилансера и не рассчитывает налоги. Правила для независимой деятельности смотрите на <a href=\"https://sfs.md\" target=\"_blank\" rel=\"noopener\">sfs.md</a>.",
      "inv.title": "Что содержит счёт",
      "inv.lead": "Factura Mea подставляет эти данные автоматически из профиля фирмы, клиента и каталога товаров.",
      "inv.1": "Данные вашей фирмы: название, фискальный код, адрес, логотип",
      "inv.2": "Данные клиента, включая фискальный код",
      "inv.3": "Номер и дата счёта",
      "inv.4": "Срок оплаты",
      "inv.5": "Товары или услуги, количество, единица и цена",
      "inv.6": "НДС по каждой строке, промежуточный итог и итог",
      "inv.7": "Банковские счета (IBAN) для оплаты",
      "inv.8": "Примечания и коммерческие условия",
      "inv.note": "Список ориентировочный, а не юридический. Требования к налоговой накладной устанавливает ГНС.",
      "aud.title": "Для кого Factura Mea",
      "aud.free.t": "Фрилансеры и самозанятые специалисты",
      "aud.free.d": "Выставляйте счета клиентам в Молдове и за рубежом и видьте, кто оплатил, а кто задерживает.",
      "aud.small.t": "Малый бизнес",
      "aud.small.d": "ИП, ООО и другие небольшие фирмы, которым нужны аккуратные счета без полной бухгалтерской программы.",
      "aud.multi.t": "Предприниматели с несколькими фирмами",
      "aud.multi.d": "У каждой фирмы свои данные, счета и клиенты, и всё в одном аккаунте.",
      "aud.team.t": "Бухгалтеры и административные команды",
      "aud.team.d": "Работайте вместе в одной организации, с нужными правами доступа для каждого.",
      "how.title": "Как это работает",
      "how.lead": "От нового аккаунта до первого отправленного счёта за несколько минут.",
      "how.1.t": "Создайте бесплатный аккаунт",
      "how.1.d": "Только имя и email. Без банковской карты.",
      "how.2.t": "Добавьте фирму",
      "how.2.d": "Название, фискальный код, адрес, банковский счёт (IBAN) и, по желанию, логотип.",
      "how.3.t": "Добавьте клиентов и товары",
      "how.3.d": "Сохраните один раз и используйте в любом счёте.",
      "how.4.t": "Выставьте и отправьте",
      "how.4.d": "Создайте счёт, скачайте PDF или отправьте его клиенту по email.",
      "how.cta": "Создать первый счёт",
      'nav.about': 'О нас', 'nav.plans': 'Цены', 'nav.contact': 'Контакты',
      'nav.login': 'Войти', 'nav.signup': 'Регистрация',

      'footer.tagline': 'Простое выставление счетов для малого бизнеса в Молдове.',
      'footer.legal': 'Правовая информация', 'footer.contact': 'Контакты',
      'footer.privacy': 'Политика конфиденциальности', 'footer.cookies': 'Политика cookies',
      'footer.terms': 'Условия использования', 'footer.cookieSettings': 'Настройки cookies',

      'cookie.text': 'Мы используем только cookies и локальное хранилище, необходимые для работы сайта (например, выбранный язык). Маркетинговые cookies не используются.',
      'cookie.more': 'Подробнее', 'cookie.accept': 'Принять все', 'cookie.reject': 'Только необходимые',

      'landing.title': 'Factura Mea: простые счета для малого бизнеса',
      'hero.title': 'Простые счета для малого бизнеса',
      'hero.lead': 'Создавайте профессиональные счета, отслеживайте оплаты и ведите клиентов и товары в одном месте, без знаний бухгалтерии.',
      'hero.cta': 'Начать бесплатно', 'hero.plans': 'Смотреть цены',
      'feat.invoices.t': 'Счета', "feat.invoices.d": "Создавайте счета за секунды и сразу видите, какие ожидают оплаты, оплачены или просрочены. На тарифе «Расширенный» также регулярные счета.",
      'feat.products.t': 'Товары', 'feat.products.d': 'Ведите каталог товаров и услуг, готовых к добавлению в любой счёт.',
      'feat.clients.t': 'Клиенты', 'feat.clients.d': 'Храните данные людей и компаний, которым выставляете счета, с полной историей задолженностей.',
      "feat.email.t": "Отправка по email",
      "feat.email.d": "Отправляйте счёт клиенту прямо из приложения, с PDF во вложении.",
      "feat.logo.t": "PDF на RO/RU или EN",
      "feat.logo.d": "Счета в PDF на румынском и русском или на английском, с логотипом, печатью и подписью фирмы.",
      "feat.bank.t": "Банковские счета и фискальные коды",
      "feat.bank.d": "Несколько IBAN на фирму и фискальные коды ваши и клиентов на каждом счёте.",
      "feat.orgs.t": "Несколько фирм",
      "feat.orgs.d": "Ведите несколько организаций и переключайтесь между ними в один клик, у каждой свои данные.",
      "feat.team.t": "Команда и роли",
      "feat.team.d": "Приглашайте коллег с ролью владельца, редактора или только для чтения.",
      "feat.anywhere": "Работает в браузере на компьютере, телефоне или планшете. Ничего устанавливать не нужно.",
      "feat.title": "Всё, что нужно для выставления счетов",

      'fiscal.title': 'Какие документы выдаёт Factura Mea?',
      'fiscal.lead': 'Чтобы вы точно знали, что получаете и что нужно оформить отдельно.',
      'fiscal.ours.t': 'Счёт на оплату',
      'fiscal.ours.d': 'Коммерческий документ с просьбой об оплате: ваши данные и данные клиента (включая фискальный код), номер и дата, товары или услуги, НДС, итог и банковский счёт (IBAN). Скачайте его в PDF и отправьте по email.',
      'fiscal.tax.t': 'Налоговая накладная (factura fiscală)',
      'fiscal.tax.d': 'Если вы плательщик НДС или у вас есть другие налоговые обязательства, налоговая накладная оформляется отдельно, по правилам Государственной налоговой службы. Factura Mea её не заменяет.',
      'fiscal.efactura.t': 'Это не e-Factura',
      'fiscal.efactura.d': 'Factura Mea не подключён к системам ГНС и не передаёт документы в органы власти. Уточните свои обязательства на sfs.md.',
      'fiscal.link': 'Информация на sfs.md',

      'cta.title': 'Готовы получать оплату быстрее?',
      'cta.text': 'Бесплатный старт. Банковская карта не нужна.',
      'cta.btn': 'Создать аккаунт',

      'about.pageTitle': 'О нас · Factura Mea',
      'about.title': 'О Factura Mea',
      'about.lead': 'Factura Mea это простой инструмент для выставления счетов для фрилансеров и небольших команд, которые хотят получать оплату без сложной бухгалтерской программы.',
      'about.p1': 'Мы создали Factura Mea, потому что выставление счетов не должно требовать обучения. Большинству малых предприятий нужно лишь вести товары, клиентов и несколько счетов, а не сложную ERP-систему. Именно это и делает Factura Mea, и делает хорошо.',
      'about.p2': 'Неважно, один у вас бизнес или несколько: в Factura Mea можно переключаться между организациями в один клик, вести отдельно банковские счета, команду и фирменный стиль каждой и отправлять профессиональные счета с самого первого.',
      'about.founded': 'Основан', 'about.team.v': 'Удалённо', 'about.team': 'Небольшая распределённая команда',
      'about.fast.v': 'Без сервера', 'about.fast': 'быстро, работает везде',
      'about.contact': 'Напишите нам →',

      'plans.pageTitle': 'Цены · Factura Mea',
      'plans.title': 'Тарифы, которые растут вместе с вами',
      'plans.lead': 'Начните бесплатно. Перейдите на другой тариф, когда понадобится больше.',
      'plans.free': 'Бесплатный', 'plans.basic': 'Basic', 'plans.advanced': 'Расширенный', 'plans.enterprise': 'Enterprise',
      'plans.mo': '/мес', 'plans.custom': 'По запросу',
      'plans.f.org1': '1 организация', 'plans.f.org5': 'До 5 организаций', 'plans.f.orgU': 'Без ограничения организаций',
      'plans.f.inv5': 'До 15 счетов в месяц', 'plans.f.invU': 'Без ограничения счетов',
      'plans.f.cli10': 'До 10 клиентов', 'plans.f.cliU': 'Без ограничения клиентов',
      'plans.f.logo': 'Логотип организации на счетах', 'plans.f.team': 'Участники команды и роли',
      'plans.f.teamU': 'Без ограничения участников', 'plans.f.manager': 'Персональный менеджер',
      'plans.f.contract': 'Индивидуальный договор и оплата',
      'plans.f.support': 'Поддержка по email', 'plans.f.priority': 'Приоритетная поддержка',
      'plans.start': 'Начать', 'plans.sales': 'Связаться с нами',
      'plans.note.vat': 'Цены указаны в евро и включают НДС.',
      'plans.note.pay': 'Оплата банковским переводом по выставленному нами счёту, за 1, 6 или 12 месяцев. Банковская карта не нужна.',
      "plans.f.user1": "1 пользователь",
      "plans.f.user5": "До 5 пользователей",
      "plans.f.prod20": "До 20 товаров",
      "plans.f.prodU": "Без ограничения товаров",
      "plans.limits": "Лимит счетов считается за календарный месяц. Клиенты и товары считаются в целом, а не за месяц.",
      "plans.how.title": "Как подключить платный тариф",
      "plans.how.1.t": "Выберите тариф",
      "plans.how.1.d": "В аккаунте выберите тариф и срок: 1, 6 или 12 месяцев.",
      "plans.how.2.t": "Получите счёт",
      "plans.how.2.d": "Мы пришлём на email счёт с банковскими реквизитами. Цена включает НДС.",
      "plans.how.3.t": "Оплатите переводом",
      "plans.how.3.d": "Тариф включается, когда мы получаем оплату. Ваши данные остаются на месте.",
      "plans.faq": "Другие вопросы о тарифах →",

      'contact.pageTitle': 'Контакты · Factura Mea',
      'contact.title': 'Свяжитесь с нами',
      'contact.lead': 'Вопросы о Factura Mea, оплате или о чём-то ещё? Напишите нам, и мы скоро ответим.',
      'contact.name': 'Полное имя', 'contact.email': 'Email', 'contact.message': 'Сообщение',
      'contact.send': 'Отправить',

      'legal.updated': 'Последнее обновление: 14 декабря 2026',
      'legal.draft': 'Черновик текста. Перед публикацией его должен проверить юрист.',
      'privacy.pageTitle': 'Политика конфиденциальности · Factura Mea',
      'cookies.pageTitle': 'Политика cookies · Factura Mea',
      'terms.pageTitle': 'Условия использования · Factura Mea',
      "login.pageTitle": "Вход · Factura Mea",
      "login.title": "С возвращением",
      "login.lead": "Войдите в аккаунт Factura Mea",
      "login.noAccount": "Нет аккаунта?",
      "register.pageTitle": "Регистрация · Factura Mea",
      "register.title": "Создайте аккаунт",
      "register.lead": "Начните выставлять счета меньше чем за минуту",
      "register.haveAccount": "Уже есть аккаунт?",
      "auth.email": "Email",
      "auth.password": "Пароль",
      "auth.forgot": "ЗАБЫЛИ?",
      "auth.or": "ИЛИ",
      "auth.google": "Продолжить с Google",
      "meta.landing": "Factura Mea: счета на оплату онлайн для малого бизнеса и фрилансеров в Молдове. PDF, email, клиенты, товары. Бесплатный тариф, цены в евро с НДС.",
      "meta.about": "О Factura Mea, простом инструменте для выставления счетов для фрилансеров и небольших команд.",
      "meta.plans": "Цены Factura Mea: бесплатный и платные тарифы в евро с НДС, оплата банковским переводом за 1, 6 или 12 месяцев.",
      "meta.contact": "Свяжитесь с командой Factura Mea по вопросам аккаунта, оплаты или счетов.",
      "meta.faq": "Частые вопросы о Factura Mea: налоговые накладные, PDF, email, тарифы, оплата и данные.",
      "meta.privacy": "Как Factura Mea обрабатывает персональные данные.",
      "meta.cookies": "Какие cookies и локальное хранилище использует Factura Mea.",
      "meta.terms": "Условия использования Factura Mea.",
      "meta.login": "Вход в аккаунт Factura Mea.",
      "meta.register": "Создайте бесплатный аккаунт Factura Mea.",

      "faq.pageTitle": "Частые вопросы · Factura Mea",
      "faq.title": "Частые вопросы",
      "faq.lead": "Короткие ответы о счетах, тарифах и ваших данных. Не нашли ответ? <a href=\"contacts.html\">Напишите нам</a>.",
      "faq.previewTitle": "Частые вопросы",
      "faq.all": "Все вопросы →",
      "nav.faq": "Вопросы",
      "faq.g.docs": "Документы",
      "faq.g.pdf": "PDF и email",
      "faq.g.plans": "Аккаунт и тарифы",
      "faq.g.data": "Данные и безопасность",
      "faq.what.q": "Что такое Factura Mea?",
      "faq.what.a": "Онлайн-сервис, в котором вы создаёте счета на оплату, скачиваете их в PDF и отправляете клиентам по email. Там же вы ведёте клиентов, товары и оплаты.",
      "faq.fiscal.q": "Счёт из Factura Mea является налоговой накладной?",
      "faq.fiscal.a": "Нет. Это коммерческий документ с просьбой об оплате. Если вы плательщик НДС, налоговая накладная оформляется отдельно, по правилам ГНС. Factura Mea не является e-Factura и не передаёт документы в органы власти.",
      "faq.contains.q": "Что содержит счёт?",
      "faq.contains.a": "Данные вашей организации и клиента, включая фискальные коды, номер и дату, срок оплаты, товары или услуги с количеством, ценой и НДС, итог, банковские счета (IBAN) и ваши примечания.",
      "faq.logo.q": "Можно добавить логотип компании?",
      "faq.logo.a": "Да. Загрузите логотип на странице организации, и он появится на каждом счёте в PDF. Логотип доступен начиная с тарифа Basic.",
      "faq.pdf.q": "Как скачать счёт в PDF?",
      "faq.pdf.a": "Откройте счёт и нажмите «Export PDF». Кнопка «Print» печатает его прямо из браузера.",
      "faq.email.q": "Можно отправить счёт сразу по email?",
      "faq.email.a": "Да. Кнопка «Email to client» отправляет счёт с PDF во вложении. У клиента и у вашей организации должен быть указан email.",
      "faq.lang.q": "На каких языках работает сервис?",
      "faq.lang.a": "Сайт доступен на румынском, русском и английском. Счета печатаются на двух языках, румынском и русском, или на английском; у каждого клиента свой язык по умолчанию.",
      "faq.free.q": "Есть бесплатный тариф?",
      "faq.free.a": "Да. Бесплатный тариф стоит 0 € и включает 1 организацию, до 15 счетов в месяц и 10 клиентов. Банковская карта не нужна.",
      "faq.pay.q": "Как оплатить тариф?",
      "faq.pay.a": "Выберите тариф и срок (1, 6 или 12 месяцев), и мы пришлём вам счёт. Оплатите его банковским переводом, и тариф включится, когда мы получим оплату. Цены включают НДС.",
      "faq.orgs.q": "Можно вести несколько фирм?",
      "faq.orgs.a": "Да. Каждая фирма это отдельная организация со своими данными, банковскими счетами, клиентами и товарами. Переключаться между ними можно в один клик. Тариф «Расширенный» включает до 5 организаций.",
      "faq.team.q": "Можно работать вместе с командой?",
      "faq.team.a": "Да, на тарифе «Расширенный». Пригласите коллег в организацию и назначьте им роль: владелец, редактирование или только чтение.",
      "faq.install.q": "Нужно что-то устанавливать? Работает на телефоне?",
      "faq.install.a": "Ничего устанавливать не нужно. Factura Mea работает в браузере на компьютере, телефоне или планшете при подключении к интернету.",
      "faq.privacy.q": "Кто видит мои данные?",
      "faq.privacy.a": "Только вы и участники команды, которых вы добавили в организацию. Мы не продаём данные и не используем их для рекламы. Подробнее в <a href=\"privacy.html\">Политике конфиденциальности</a>.",
      "faq.export.q": "Можно выгрузить документы для бухгалтера или 1С?",
      "faq.export.a": "Любой счёт можно скачать в PDF для бухгалтера. Автоматической выгрузки в 1С нет."
    },

    en: {
      "plans.f.recurring": "Recurring invoices",
      "fl.b4.t": "Recurring invoices",
      "fl.b4.d": "For monthly clients: each period you get a draft ready to check and send. Available on the Advanced plan.",
      "faq.stamp.q": "Can I put my stamp and signature on invoices?",
      "faq.stamp.a": "Yes. Upload images of your stamp and signature on the organization page and they appear at the bottom of every printed invoice. Without them, that block is left out.",
      "faq.recurring.q": "Can an invoice repeat every month?",
      "faq.recurring.a": "Yes, on the Advanced plan. Turn on \"Repeat this invoice\", pick how often (monthly, quarterly, every 6 months or yearly) and, if you like, an end date. Each period creates a draft that you check and send; nothing goes out automatically.",
      "contact.success": "We opened your email app with the message ready. Press Send there. If it didn’t open, write to us at support@facturamea.md.",
      "contact.subject": "Website message from",
      "contact.invalid": "Please fill in your name, a valid email and your message.",
      "contact.tips.title": "To help us answer faster, include:",
      "contact.tips.1": "the email you log in with",
      "contact.tips.2": "the page or step you were on",
      "contact.tips.3": "what you saw: the error text or a screenshot",
      "nav.freelancers": "Freelancers",
      "fl.pageTitle": "Invoicing for freelancers · Factura Mea",
      "meta.freelancers": "Factura Mea for freelancers in Moldova: PDF invoices, email sending, tracking of paid and overdue invoices. Free plan, no bank card.",
      "fl.title": "Simple invoicing for freelancers",
      "fl.lead": "Send invoices to clients in Moldova and abroad, see who has paid, and never lose track of an overdue one. No accounting software needed.",
      "fl.cta": "Start free",
      "fl.plans": "See plans",
      "fl.b1.t": "An invoice in minutes",
      "fl.b1.d": "Pick the client, add services from your catalog, and VAT and totals work themselves out. The PDF is Romanian/Russian or English, to suit the client.",
      "fl.b2.t": "Know who has paid",
      "fl.b2.d": "The dashboard shows pending, overdue and paid invoices, and each client has their own history.",
      "fl.b3.t": "Send it by email",
      "fl.b3.d": "The invoice goes to your client with the PDF attached, straight from the app.",
      "fl.free.t": "The Free plan is enough to start",
      "fl.free.d": "Up to 15 invoices a month and 10 clients, no bank card. When you want your logo on invoices or unlimited invoices, move to Basic.",
      "fl.soon.t": "Coming soon",
      "fl.soon.1": "Recurring invoices for monthly clients",
      "fl.soon.2": "Payment records and bank statement import (CSV)",
      "fl.soon.3": "Reminders for overdue invoices and deadlines",
      "fl.soon.4": "Commercial offers that become invoices in one click",
      "fl.soon.5": "Bilingual Romanian/Russian invoice PDFs",
      "fl.tax": "Factura Mea does not register you as a freelancer or calculate your taxes. You can find the rules for independent activity on <a href=\"https://sfs.md\" target=\"_blank\" rel=\"noopener\">sfs.md</a>.",
      "inv.title": "What goes on an invoice",
      "inv.lead": "Factura Mea fills these in for you from your company profile, the client and your product catalog.",
      "inv.1": "Your company: name, fiscal code, address, logo",
      "inv.2": "Your client, fiscal code included",
      "inv.3": "Invoice number and date",
      "inv.4": "Payment term",
      "inv.5": "Products or services, quantity, unit and price",
      "inv.6": "VAT per line, subtotal and total",
      "inv.7": "Bank accounts (IBAN) for payment",
      "inv.8": "Notes and commercial terms",
      "inv.note": "This list is a guide, not a legal checklist. Fiscal invoice requirements are set by the SFS.",
      "aud.title": "Who Factura Mea is for",
      "aud.free.t": "Freelancers and independent professionals",
      "aud.free.d": "Invoice clients in Moldova and abroad, and see who has paid and who is late.",
      "aud.small.t": "Small businesses",
      "aud.small.d": "Sole traders, LLCs and other small firms that want tidy invoices without a full accounting suite.",
      "aud.multi.t": "Owners of several companies",
      "aud.multi.d": "Each company keeps its own details, accounts and clients, all under one login.",
      "aud.team.t": "Accountants and admin teams",
      "aud.team.d": "Work together in the same organization, with the right access for each person.",
      "how.title": "How it works",
      "how.lead": "From a new account to your first invoice sent, in a few minutes.",
      "how.1.t": "Create a free account",
      "how.1.d": "Just a name and an email. No bank card.",
      "how.2.t": "Add your company",
      "how.2.d": "Name, fiscal code, address, bank account (IBAN) and, if you like, your logo.",
      "how.3.t": "Add clients and products",
      "how.3.d": "Save them once and reuse them on any invoice.",
      "how.4.t": "Issue and send",
      "how.4.d": "Create the invoice, download the PDF or email it to your client.",
      "how.cta": "Create your first invoice",
      'nav.about': 'About', 'nav.plans': 'Plans', 'nav.contact': 'Contact',
      'nav.login': 'Log in', 'nav.signup': 'Sign up',

      'footer.tagline': 'Simple invoicing for small businesses in Moldova.',
      'footer.legal': 'Legal', 'footer.contact': 'Contact',
      'footer.privacy': 'Privacy policy', 'footer.cookies': 'Cookie policy',
      'footer.terms': 'Terms and conditions', 'footer.cookieSettings': 'Cookie settings',

      'cookie.text': 'We only use cookies and local storage that the site needs to work (for example, your language). We use no marketing cookies.',
      'cookie.more': 'Details', 'cookie.accept': 'Accept all', 'cookie.reject': 'Necessary only',

      'landing.title': 'Factura Mea: simple invoicing for small businesses',
      'hero.title': 'Simple invoicing for small businesses',
      'hero.lead': 'Create professional invoices, track payments, and manage your clients and products, all in one place, no accounting degree required.',
      'hero.cta': 'Get started free', 'hero.plans': 'See plans',
      'feat.invoices.t': 'Invoices', "feat.invoices.d": "Create invoices in seconds and see pending, paid and overdue at a glance. Recurring invoices on the Advanced plan.",
      'feat.products.t': 'Products', 'feat.products.d': 'Keep a catalog of the products and services you bill for, ready to drop into any invoice.',
      'feat.clients.t': 'Clients', 'feat.clients.d': 'Keep the people and companies you invoice organized, with a full history of what they owe.',
      "feat.email.t": "Email sending",
      "feat.email.d": "Send the invoice to your client straight from the app, with the PDF attached.",
      "feat.logo.t": "PDF in RO/RU or EN",
      "feat.logo.d": "Invoice PDFs in Romanian/Russian or English, with your logo, stamp and signature.",
      "feat.bank.t": "Bank accounts and fiscal codes",
      "feat.bank.d": "Several IBANs per company, plus your and your clients’ fiscal codes on every invoice.",
      "feat.orgs.t": "Several companies",
      "feat.orgs.d": "Run several organizations and switch between them in one click, each with its own data.",
      "feat.team.t": "Team and roles",
      "feat.team.d": "Invite colleagues as Owner, Write or Read-only.",
      "feat.anywhere": "Works in your browser on a computer, phone or tablet. Nothing to install.",
      "feat.title": "Everything you need to invoice",

      'fiscal.title': 'What documents does Factura Mea issue?',
      'fiscal.lead': 'So you know exactly what you get and what you still handle separately.',
      'fiscal.ours.t': 'Invoice / payment request',
      'fiscal.ours.d': 'A commercial document asking your client to pay: your and your client’s details (fiscal code included), number and date, products or services, VAT, total and bank account (IBAN). Download it as a PDF and send it by email.',
      'fiscal.tax.t': 'Fiscal invoice (factura fiscală)',
      'fiscal.tax.d': 'If you are a VAT payer or have other tax obligations, the fiscal invoice is issued separately, under the State Tax Service rules. Factura Mea does not replace it.',
      'fiscal.efactura.t': 'Not e-Factura',
      'fiscal.efactura.d': 'Factura Mea is not connected to State Tax Service (SFS) systems and does not submit documents to the authorities. Check your obligations on sfs.md.',
      'fiscal.link': 'Information on sfs.md',

      'cta.title': 'Ready to get paid faster?',
      'cta.text': 'Free to start. No bank card required.',
      'cta.btn': 'Create your account',

      'about.pageTitle': 'About · Factura Mea',
      'about.title': 'About Factura Mea',
      'about.lead': 'Factura Mea is a lightweight invoicing tool built for freelancers and small teams who want to get paid without the overhead of a full accounting suite.',
      'about.p1': 'We started Factura Mea because invoicing shouldn’t require a learning curve. Most small businesses just need to track their products, their clients, and a handful of invoices, not a sprawling ERP system. So that’s all Factura Mea does, and it does it well.',
      'about.p2': 'Whether you run one business or several, Factura Mea lets you switch between organizations in a click, keep each one’s bank accounts, team and branding separate, and send invoices that look professional from the very first one.',
      'about.founded': 'Founded', 'about.team.v': 'Remote', 'about.team': 'Small, distributed team',
      'about.fast.v': 'No backend', 'about.fast': 'lightning fast, runs anywhere',
      'about.contact': 'Get in touch →',

      'plans.pageTitle': 'Plans · Factura Mea',
      'plans.title': 'Plans that grow with you',
      'plans.lead': 'Start free. Upgrade whenever you need more.',
      'plans.free': 'Free', 'plans.basic': 'Basic', 'plans.advanced': 'Advanced', 'plans.enterprise': 'Enterprise',
      'plans.mo': '/mo', 'plans.custom': 'Custom',
      'plans.f.org1': '1 organization', 'plans.f.org5': 'Up to 5 organizations', 'plans.f.orgU': 'Unlimited organizations',
      'plans.f.inv5': 'Up to 15 invoices/mo', 'plans.f.invU': 'Unlimited invoices',
      'plans.f.cli10': 'Up to 10 clients', 'plans.f.cliU': 'Unlimited clients',
      'plans.f.logo': 'Organization logo on invoices', 'plans.f.team': 'Team members & roles',
      'plans.f.teamU': 'Unlimited team members', 'plans.f.manager': 'Dedicated account manager',
      'plans.f.contract': 'Custom contract & invoicing',
      'plans.f.support': 'Email support', 'plans.f.priority': 'Priority support',
      'plans.start': 'Get started', 'plans.sales': 'Contact sales',
      'plans.note.vat': 'Prices are in euros and include VAT.',
      'plans.note.pay': 'Pay by bank transfer against the invoice we send you, for 1, 6 or 12 months. No bank card needed.',
      "plans.f.user1": "1 user",
      "plans.f.user5": "Up to 5 users",
      "plans.f.prod20": "Up to 20 products",
      "plans.f.prodU": "Unlimited products",
      "plans.limits": "The invoice limit counts invoices created in a calendar month. Clients and products count in total, not per month.",
      "plans.how.title": "How to activate a paid plan",
      "plans.how.1.t": "Choose a plan",
      "plans.how.1.d": "In your account, pick the plan and the period: 1, 6 or 12 months.",
      "plans.how.2.t": "Get the invoice",
      "plans.how.2.d": "We email you an invoice with our bank details. The price includes VAT.",
      "plans.how.3.t": "Pay by transfer",
      "plans.how.3.d": "The plan turns on once your payment arrives. Your data stays as it is.",
      "plans.faq": "More questions about plans →",

      'contact.pageTitle': 'Contact · Factura Mea',
      'contact.title': 'Contact us',
      'contact.lead': 'Questions about Factura Mea, billing, or anything else? Send us a message and we’ll get back to you.',
      'contact.name': 'Full name', 'contact.email': 'Email address', 'contact.message': 'Message',
      'contact.send': 'Send message',

      'legal.updated': 'Last updated: 14 December 2026',
      'legal.draft': 'Draft text. Have a lawyer review it before publishing.',
      'privacy.pageTitle': 'Privacy policy · Factura Mea',
      'cookies.pageTitle': 'Cookie policy · Factura Mea',
      'terms.pageTitle': 'Terms and conditions · Factura Mea',
      "login.pageTitle": "Log in · Factura Mea",
      "login.title": "Welcome back",
      "login.lead": "Log in to your Factura Mea account",
      "login.noAccount": "Don't have an account?",
      "register.pageTitle": "Sign up · Factura Mea",
      "register.title": "Create your account",
      "register.lead": "Start invoicing in less than a minute",
      "register.haveAccount": "Already have an account?",
      "auth.email": "Email",
      "auth.password": "Password",
      "auth.forgot": "FORGOT?",
      "auth.or": "OR",
      "auth.google": "Continue with Google",
      "meta.landing": "Factura Mea: online invoices and payment requests for small businesses and freelancers in Moldova. PDF, email, clients, products. Free plan, prices in euros incl. VAT.",
      "meta.about": "About Factura Mea, a simple invoicing tool for freelancers and small teams.",
      "meta.plans": "Factura Mea pricing: a free plan and paid plans in euros with VAT included, paid by bank transfer for 1, 6 or 12 months.",
      "meta.contact": "Contact the Factura Mea team about your account, billing or invoicing.",
      "meta.faq": "Factura Mea FAQ: fiscal invoices, PDF, email, plans, payment and data.",
      "meta.privacy": "How Factura Mea processes personal data.",
      "meta.cookies": "Which cookies and local storage Factura Mea uses.",
      "meta.terms": "Factura Mea terms and conditions.",
      "meta.login": "Log in to your Factura Mea account.",
      "meta.register": "Create a free Factura Mea account.",

      "faq.pageTitle": "FAQ · Factura Mea",
      "faq.title": "Frequently asked questions",
      "faq.lead": "Short answers about invoices, plans and your data. Can’t find yours? <a href=\"contacts.html\">Write to us</a>.",
      "faq.previewTitle": "Frequently asked questions",
      "faq.all": "All questions →",
      "nav.faq": "FAQ",
      "faq.g.docs": "Documents",
      "faq.g.pdf": "PDF and email",
      "faq.g.plans": "Account and plans",
      "faq.g.data": "Data and security",
      "faq.what.q": "What is Factura Mea?",
      "faq.what.a": "An online service where you create invoices and payment requests, download them as PDFs and email them to your clients. It also keeps track of your clients, products and payments.",
      "faq.fiscal.q": "Is an invoice from Factura Mea a fiscal invoice?",
      "faq.fiscal.a": "No. It is a commercial document that asks for payment. If you are a VAT payer, the fiscal invoice is issued separately, under State Tax Service (SFS) rules. Factura Mea is not e-Factura and does not send documents to the authorities.",
      "faq.contains.q": "What does an invoice contain?",
      "faq.contains.a": "Your organization’s and your client’s details, fiscal codes included, the number and date, the payment term, products or services with quantity, price and VAT, the total, your bank accounts (IBAN) and your notes.",
      "faq.logo.q": "Can I add my company logo?",
      "faq.logo.a": "Yes. Upload it on your organization’s page and it appears on every invoice PDF. The logo is included from the Basic plan up.",
      "faq.pdf.q": "How do I download an invoice as a PDF?",
      "faq.pdf.a": "Open the invoice and press “Export PDF”. “Print” prints it straight from your browser.",
      "faq.email.q": "Can I email the invoice directly?",
      "faq.email.a": "Yes. “Email to client” sends the invoice with the PDF attached. Both the client and your organization need an email address.",
      "faq.lang.q": "Which languages does it support?",
      "faq.lang.a": "The site is in Romanian, Russian and English. Invoices print bilingual Romanian/Russian or in English, and each client has a default.",
      "faq.free.q": "Is there a free plan?",
      "faq.free.a": "Yes. The Free plan costs €0 and includes 1 organization, up to 15 invoices a month and 10 clients. No bank card needed.",
      "faq.pay.q": "How do I pay for a plan?",
      "faq.pay.a": "Pick the plan and the period (1, 6 or 12 months) and we send you an invoice. Pay it by bank transfer and the plan turns on once the payment arrives. Prices include VAT.",
      "faq.orgs.q": "Can I manage several companies?",
      "faq.orgs.a": "Yes. Each company is a separate organization with its own details, bank accounts, clients and products, and you switch between them in one click. The Advanced plan includes up to 5 organizations.",
      "faq.team.q": "Can my team work with me?",
      "faq.team.a": "Yes, on the Advanced plan. Invite colleagues to your organization and give each one the Owner, Write or Read-only role.",
      "faq.install.q": "Do I need to install anything? Does it work on my phone?",
      "faq.install.a": "Nothing to install. Factura Mea runs in your browser on a computer, phone or tablet, with an internet connection.",
      "faq.privacy.q": "Who can see my data?",
      "faq.privacy.a": "Only you and the team members you add to your organization. We do not sell your data or use it for advertising. See the <a href=\"privacy.html\">privacy policy</a> for details.",
      "faq.export.q": "Can I export documents for my accountant or 1C?",
      "faq.export.a": "You can download any invoice as a PDF for your accountant. There is no automatic 1C export."
    }
  };

  // Pages built by tools/build-i18n.js carry data-site-lang: their language is
  // fixed by the URL (root = ro, ru/ and en/ folders), not by the preference.
  function isBaked() { return document.documentElement.hasAttribute('data-site-lang'); }

  // href of this page in another language, from the <link rel="alternate"> tags.
  function altHref(lang) {
    var l = document.querySelector('link[rel="alternate"][data-rel-href][hreflang="' + lang + '"]');
    return l ? l.getAttribute('data-rel-href') : null;
  }

  function getLang() {
    if (isBaked()) return document.documentElement.lang;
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
    var cur = document.getElementById('langCurrent');
    if (cur) cur.textContent = lang.toUpperCase();
    document.querySelectorAll('#langSwitch [data-set-lang]').forEach(function (b) {
      var on = b.getAttribute('data-set-lang') === lang;
      b.classList.toggle('active', on);
      b.setAttribute('aria-current', on ? 'true' : 'false');
    });
  }

  function renderSwitch() {
    var host = document.getElementById('langSwitch');
    if (!host) return;
    var NAMES = { ro: 'Română', ru: 'Русский', en: 'English' };
    host.className = 'dropdown ms-1';
    host.innerHTML =
      '<button type="button" class="btn btn-sm btn-light dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false" aria-label="Language">' +
      '<span id="langCurrent">' + (isBaked() ? document.documentElement.lang : 'ro').toUpperCase() + '</span></button>' +
      '<div class="dropdown-menu dropdown-menu-end">' +
      LANGS.map(function (l) {
        var href = isBaked() && altHref(l);
        return href
          ? '<a class="dropdown-item" hreflang="' + l + '" lang="' + l + '" href="' + href + '" data-set-lang="' + l + '">' + NAMES[l] + '</a>'
          : '<button type="button" class="dropdown-item" data-set-lang="' + l + '">' + NAMES[l] + '</button>';
      }).join('') + '</div>';
    host.addEventListener('click', function (e) {
      var b = e.target.closest('[data-set-lang]');
      if (!b) return;
      localStorage.setItem(STORAGE_KEY, b.getAttribute('data-set-lang'));
      if (b.tagName !== 'A') apply(b.getAttribute('data-set-lang'));
    });
  }

  function renderFooter() {
    var f = document.getElementById('footer');
    if (!f) return;
    f.innerHTML =
      '<div class="container py-4">' +
      '  <div class="row g-4 small">' +
      '    <div class="col-md-5">' +
      '      <div class="fw-bold mb-1">Factura Mea</div>' +
      '      <div class="text-muted" data-i18n="footer.tagline"></div>' +
      '    </div>' +
      '    <div class="col-6 col-md-3">' +
      '      <div class="fw-bold mb-2" data-i18n="footer.legal"></div>' +
      '      <ul class="list-unstyled mb-0">' +
      '        <li class="mb-1"><a class="text-muted" href="faq.html" data-i18n="nav.faq"></a></li>' +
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
      '  <div class="border-top mt-4 pt-3 text-center small text-muted">&copy; ' + new Date().getFullYear() + ' Factura Mea</div>' +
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

  // On a Romanian (root) page, send people who chose RU or EN before to their version.
  if (document.documentElement.hasAttribute && isBaked() && document.documentElement.lang === 'ro') {
    var pref = localStorage.getItem(STORAGE_KEY);
    var target = (pref === 'ru' || pref === 'en') && altHref(pref);
    if (target) location.replace(target + location.hash);
  }

  // For tools/build-i18n.js (runs this file in Node to read the strings).
  if (typeof window !== 'undefined') window.QI_SITE = { DICT: DICT, CONTACT: CONTACT, LANGS: LANGS };

  document.addEventListener('DOMContentLoaded', function () {
    renderSwitch();
    renderFooter();
    apply(getLang());
    if (!localStorage.getItem(CONSENT_KEY)) showCookieBanner();
  });
})();

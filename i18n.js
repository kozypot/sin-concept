/* SIN concept: languages. English is written in the HTML; Romanian and Russian are applied here before first paint.
   Choice: ?lang=ro|ru|en in the link > saved choice > phone language (set early in <head>). */
(function () {
  var d = document, h = d.documentElement;
  var lang = { ru: 'ru', ro: 'ro' }[h.getAttribute('lang')] || 'en';
  window.SIN_LANG = lang;

  function set(sel, html) { var el = d.querySelector(sel); if (el && html != null) el.innerHTML = html; }
  function list(sel, items) {
    var els = d.querySelectorAll(sel);
    for (var i = 0; i < els.length && i < items.length; i++) if (items[i] != null) els[i].innerHTML = items[i];
  }
  var ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg>';

  var T = {
    ru: {
      title: 'SIN · Авторская выпечка и specialty-кофе · Кишинёв (концепт)',
      nav: ['Выпечка', 'Меню', 'Адрес'], abar: ['Меню', 'Позвонить', 'Маршрут'],
      kicker: 'Авторская выпечка и specialty-кофе · Кишинёв',
      h1: ['Печём каждое утро.', 'К вечеру ни крошки.'],
      btn: 'Смотреть меню', find: 'Как нас найти',
      line: 'Sin — это сладкий грех.', final: 'И тот самый <em>синнабон.</em>',
      pk: 'Фирменная выпечка', ph: 'Готовим долго.<br><em>Съедают быстро.</em>', pp: 'Слоим тесто вручную, печём с 6:30 утра, к вечеру всё разбирают.',
      rooms: [['Cinnamon Roll SIN', 'Мягкое тесто, корица, сливочный сыр', '85 лей'], ['Фисташковый ролл', 'Слоёное тесто, фисташка, мёд', '105 лей'],
        ['Pain Suisse', 'Шоколадное слоёное тесто, фундук', 'Фирменное'], ['Круассан-бабочка', 'Хрустящий снаружи, крем-брюле внутри', 'Фирменное'],
        ['Monkey Bread Bueno', 'Мягкий, воздушный, с нотами карамели', 'Фирменное'], ['Круассаны', 'Миндальные и шоколадные, каждое утро', 'Каждый день']],
      mh: 'Пока город спит,<br><em>тесто уже поднимается.</em>', ms: 'Наши кондитеры приходят в 6:30.', mo: 'Открываемся в 08:00',
      ck: 'Specialty-кофе', ch: 'За <em>стойкой</em>',
      cc: ['Наши бариста заняли второе место из восемнадцати на чемпионате Coffeeast в Бухаресте. Эти же руки каждое утро готовят ваш кофе.',
        'Зерно обжаривает VELA. Эфиопия на фильтре, Кения в зёрнах с собой: ноты жасмина и бергамота.'],
      menk: 'Меню', menh: 'Сегодня <em>на витрине</em>', tabs: ['Кофе', 'Авторские', 'Выпечка', 'Чай и зерно'],
      mc: ['Эспрессо', 'Кортадо', 'Двойной кортадо', 'Лонг блэк', 'Капучино', 'Латте', 'Флэт уайт SIN', 'Фильтр, Эфиопия'],
      msig: ['Латте с чёрным кунжутом <small>новинка 2026</small>', 'Матча-латте', 'Тыквенный латте', 'Латте с тростниковым сахаром на овсяном', 'Раф цитрусовый', 'Раф ванильный', 'Какао'],
      mp: ['Cinnamon Roll SIN', 'Фисташковый ролл', 'Pain Suisse <small>шоколадное слоёное тесто, фундук</small>', 'Круассан-бабочка <small>с крем-брюле внутри</small>', 'Monkey Bread Bueno', 'Red Velvet Cinnamon Roll', 'Croissant Ispahan', 'Banoffee Roll', 'Croissant Yuzu Meringue', 'Danish Cheesecake', 'Круассаны и выпечка <small>витрина меняется каждый день, цены — на месте</small>'],
      mm: ['Gabalong Shizuoka <small>органический японский зелёный чай</small>', 'Кения в зёрнах, 250 г <small>жасмин, бергамот</small>'],
      mnote: 'Цены в леях. Овсяное, кокосовое или миндальное молоко +10. Безлактозное без доплаты.', glovo: 'Заказать доставку в Glovo',
      plk: 'Место', plh: 'Утро <em>в SIN</em>', pl3: 'Приходите с другом. <em>Хвостатым тоже.</em>', plp: 'Мы pet friendly: для вашей собаки всегда найдётся место и немного внимания.',
      vh: 'Заходите <em>к нам.</em>', dt: ['Адрес', 'Часы', 'Телефон'], dd: ['ул. 31 Августа 1989, 113<br>Кишинёв', 'Каждый день, 08:00–21:00'],
      route: 'Проложить маршрут', halo: 'Ищите нимб у входа.',
      legal: 'Дизайн-концепт, 2026. Не официальный сайт SIN. Фото и видео: Instagram SIN.'
    },
    ro: {
      title: 'SIN · Patiserie de autor și cafea de specialitate · Chișinău (concept)',
      nav: ['Patiserie', 'Meniu', 'Adresă'], abar: ['Meniu', 'Sună', 'Traseu'],
      kicker: 'Patiserie de autor și cafea de specialitate · Chișinău',
      h1: ['Coaptă dimineața.', 'Până seara dispare.'],
      btn: 'Vezi meniul', find: 'Cum ajungi la noi',
      line: 'Sin — acel păcat dulce pe care nu vrei să-l eviți.', final: 'Și acel cinnamon roll<br><em>care îți face ziua mai bună.</em>',
      pk: 'Produse semnătură', ph: 'Făcute încet.<br><em>Mâncate repede.</em>', pp: 'Aluat laminat de mână, copt de la 6:30 dimineața, terminat până seara.',
      rooms: [['Cinnamon Roll SIN', 'Aluat pufos, scorțișoară, cremă de brânză', '85 lei'], ['Rulou cu fistic', 'Aluat stratificat, fistic, miere', '105 lei'],
        ['Pain Suisse', 'Aluat laminat cu ciocolată, alune de pădure', 'Semnătură'], ['Croissant papion', 'Crocant la exterior, crème brûlée în interior', 'Semnătură'],
        ['Monkey Bread Bueno', 'Pufos, aerat, cu note de caramel', 'Semnătură'], ['Croissante', 'Cu migdale și ciocolată, în fiecare dimineață', 'Zilnic']],
      mh: 'Cât orașul doarme,<br><em>aluatul deja crește.</em>', ms: 'Cofetarii noștri vin la 6:30.', mo: 'Deschidem la 08:00',
      ck: 'Cafea de specialitate', ch: 'În spatele <em>barului</em>',
      cc: ['Baristii noștri au luat locul 2 din 18 la campionatul Coffeeast din București. Aceleași mâini îți pregătesc cafeaua în fiecare dimineață.',
        'Boabe prăjite de VELA. Etiopia la filtru, Kenya boabe la pachet, cu note de iasomie și bergamotă.'],
      menk: 'Meniu', menh: 'Azi <em>în vitrină</em>', tabs: ['Cafea', 'Speciale', 'Patiserie', 'Ceai și boabe'],
      mc: ['Espresso', 'Cortado', 'Cortado dublu', 'Long black', 'Cappuccino', 'Latte', 'Flat White SIN', 'Batch brew, Etiopia'],
      msig: ['Black Sesame Latte <small>nou în 2026</small>', 'Matcha Latte', 'Pumpkin Latte', 'Brown Sugar Oat Latte', 'Raf Citrus', 'Raf Vanilie', 'Cacao'],
      mp: ['Cinnamon Roll SIN', 'Rulou cu fistic', 'Pain Suisse <small>aluat laminat cu ciocolată, alune de pădure</small>', 'Croissant papion <small>cu crème brûlée în interior</small>', 'Monkey Bread Bueno', 'Red Velvet Cinnamon Roll', 'Croissant Ispahan', 'Banoffee Roll', 'Croissant Yuzu Meringue', 'Danish Cheesecake', 'Croissante și viennoiserie <small>vitrina se schimbă zilnic, prețurile — la fața locului</small>'],
      mm: ['Gabalong Shizuoka <small>ceai verde japonez organic</small>', 'Cafea Kenya boabe, 250 g <small>iasomie, bergamotă</small>'],
      mnote: 'Prețuri în lei. Lapte de ovăz, cocos sau migdale +10. Fără lactoză, fără cost suplimentar.', glovo: 'Comandă livrare pe Glovo',
      plk: 'Locul', plh: 'O dimineață <em>la SIN</em>', pl3: 'Vino cu un prieten. <em>Chiar și cu coadă.</em>', plp: 'Suntem pet friendly: pentru câinele tău găsim mereu un loc și puțină atenție.',
      vh: 'Intră <em>la noi.</em>', dt: ['Adresă', 'Program', 'Telefon'], dd: ['str. 31 August 1989, 113<br>Chișinău', 'Zilnic, 08:00–21:00'],
      route: 'Cum ajungi', halo: 'Caută aureola de lângă ușă.',
      legal: 'Concept de design, 2026. Nu este site-ul oficial SIN. Foto și video: Instagram SIN.'
    }
  };

  var t = T[lang];
  if (t) {
    d.title = t.title;
    list('.top nav a', t.nav); list('.abar a', t.abar);
    set('#hero .kicker', t.kicker);
    set('#hero h1', '<span class="ln">' + t.h1[0] + '</span> <span class="ln"><em>' + t.h1[1] + '</em></span>');
    set('#hero .btn', t.btn + ARROW); set('#hero .hero-cta .hl', t.find);
    set('#meaning .lines .l', t.line); set('#meaning .final', t.final);
    set('#pastry .opener .kicker', t.pk); set('#pastry .opener h2', t.ph); set('#pastry .opener p:not(.kicker):not(.hint)', t.pp);
    list('#pastry figure.room figcaption', t.rooms.map(function (r) { return '<b>' + r[0] + '</b><span>' + r[1] + '</span><em>' + r[2] + '</em>'; }));
    set('#morning h2', t.mh); set('#morning .sub', t.ms); set('#morning .open', t.mo);
    set('#coffee .kicker', t.ck); set('#coffee h2', t.ch); list('#coffee .c', t.cc);
    set('#menu .kicker', t.menk); set('#menu h2', t.menh); list('#menu .tabs button', t.tabs);
    list('#m-coffee li span', t.mc); list('#m-sig li span', t.msig); list('#m-pastry li span', t.mp); list('#m-more li span', t.mm);
    set('#menu .mnote', t.mnote); set('#menu .cta .hl', t.glovo);
    set('#place .kicker', t.plk); set('#place h2', t.plh); set('#place h3', t.pl3); set('#place .ptext.two p', t.plp);
    set('#visit h2', t.vh); list('#visit dt', t.dt); list('#visit dd', t.dd);
    set('#visit .links .hl', t.route); set('#visit .vpic figcaption', t.halo);
    set('.foot .legal', t.legal);
  }

  // switchers (header dropdown + footer): save the choice and reload into it
  function go(to) {
    try { localStorage.setItem('sinLang', to); } catch (e) {}
    var u = new URL(location.href); u.searchParams.delete('lang');
    if (u.href === location.href) location.reload(); else location.href = u.href;
  }
  var cur = d.querySelectorAll('[data-lang-current]');
  for (var i = 0; i < cur.length; i++) cur[i].textContent = lang.toUpperCase();
  var bs = d.querySelectorAll('[data-lang]');
  for (var j = 0; j < bs.length; j++) {
    bs[j].setAttribute('aria-pressed', bs[j].getAttribute('data-lang') === lang);
    bs[j].onclick = function () { var to = this.getAttribute('data-lang'); if (to !== lang) go(to); else { var dd = this.closest('details'); if (dd) dd.open = false; } };
  }
  // close the header dropdown when tapping elsewhere
  d.addEventListener('click', function (e) { var dd = d.querySelector('.lang-dd[open]'); if (dd && !dd.contains(e.target)) dd.open = false; });
})();

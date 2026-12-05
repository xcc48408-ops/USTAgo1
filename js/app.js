const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const K = {
  n1: 'Башкы бет', n2: 'Уста табуу', n3: 'Уста болуу', n4: 'Биз жөнүндө', lg: 'Кирүү',
  h1: 'Жакын жердеги устаны табыңыз', hs: 'Үй иштери үчүн ишенимдүү адистер', ac: 'Бардык шаарлар',
  ct: 'Кызматтардын категориялары', c1: 'Электриктер', c2: 'Сантехниктер', c3: 'Куруучулар', c4: 'Боёкчулар', c5: 'Ширетүүчүлөр', c6: 'Эмеректчилер', call: 'Бардык категориялар',
  pm: 'Популярдуу усталар', em: 'Уста табылган жок. Башка сурамды же шаарды байкап көрүңүз.',
  hw: 'USTAgo кантип иштейт', s1: 'Керектүү устаны табыңыз', s2: 'Анын профилин караңыз', s3: 'Өтүнмө калтырып, иш боюнча макулдашыңыз',
  wy: 'Эмне үчүн бизди тандашат', w1: 'Усталарды ыңгайлуу издөө', w2: 'Кызматтардын ар түрдүү категориялары', w3: 'Адистер жөнүндө маалымат', w4: 'Өтүнмөнү тез тариздөө',
  cth: 'Устасызбы? Жаңы кардарларды табыңыз!', ctp: 'USTAgo’до профилиңизди жайгаштырып, кардарлардан өтүнмөлөрдү алыңыз.',
  fq: 'Көп берилүүчү суроолор',
  q1: 'Устаны кантип табам?', a1: 'Издөө тилкесине керектүү кызматты жана шаарды жазыңыз же категорияны тандаңыз — ылайыктуу усталарды көрсөтөбүз.',
  q2: 'Уста менен кантип байланышам?', a2: 'Устанын профилин ачып, өтүнмө калтырыңыз — шарттар менен убакытты түз макулдашасыз.',
  q3: 'Өз профилимди кантип жайгаштырам?', a3: '«Уста болуу» баскычын басып, анкетаны толтуруңуз: адистик, шаар, тажрыйба жана кызмат баасы.',
  q4: 'USTAgo’ну колдонуу акысызбы?', a4: 'Кардарлар үчүн издөө жана өтүнмөлөр акысыз. Усталар үчүн шарттар катталууда көрсөтүлөт.',
  fd: 'USTAgo — оңдоо, куруу жана тиричилик кызматтары үчүн усталарды тез табууга жардам берген платформа.',
  fc: 'Байланыш', q5: 'Жашыл белги эмнени билдирет?', a5: 'Бул — документтери жана инсандыгы USTAgo администратору тарабынан текшерилген усталар.', q6: 'Ыңгайлуу убакытка кантип жазылам?', a6: 'Устанын профилин ачып, «Кызматка буйрутма берүү» баскычын басыңыз жана анын графигинин чегинде күндү жана убакытты тандаңыз.', c7: 'Плитка төшөөчүлөр', c8: 'Шыбакчылар', c9: 'Техниканы оңдоо', c10: 'Кондиционерлер', c11: 'Тазалоо', c12: 'Жүк ташуучулар', mr: 'Дагы көрсөтүү', pp: 'Купуялуулук саясаты', cp: '© 2026 USTAgo. Бардык укуктар корголгон.'
};
const S = [['Электрик', 'Электрик'], ['Сантехник', 'Сантехник'], ['Строитель', 'Куруучу'], ['Маляр', 'Боёкчу'], ['Сварщик', 'Ширетүүчү'], ['Мебельщик', 'Эмеректчи'], ['Плиточник', 'Плитка төшөөчү'], ['Штукатур', 'Шыбакчы'], ['Мастер по технике', 'Техника устасы'], ['Мастер по кондиционерам', 'Кондиционер устасы'], ['Клинер', 'Тазалоочу'], ['Грузчик', 'Жүк ташуучу']];
const RP = [['Айжан К.', 'Пришёл вовремя, сделал аккуратно и убрал за собой.'], ['Тимур Б.', 'Цена совпала с оговорённой, работа без нареканий.'], ['Мария С.', 'Быстро разобрался с проблемой, рекомендую.'], ['Данияр О.', 'Всё объяснил и дал совет на будущее. Хороший мастер.'], ['Елена П.', 'Сделал качественно, обращусь ещё раз.'], ['Руслан Э.', 'Немного задержался, но результат отличный.'], ['Асель Т.', 'Починил то, что до него не смогли. Спасибо!'], ['Бекболот Н.', 'Работает чисто и без лишнего шума, соседи не жаловались.'], ['Ольга В.', 'Заранее назвал точную цену, сверху не взял ни сома.'], ['Нурбек А.', 'Приехал в тот же день, всё сделал за пару часов.'], ['Диана М.', 'Очень вежливый, аккуратно обращается с вещами в квартире.'], ['Эдуард Л.', 'Дал гарантию на работу. Пока всё держится отлично.'], ['Гульмира Ж.', 'Посоветовал более выгодный вариант, чем я планировала.'], ['Азиз Р.', 'Профессионал своего дела, буду рекомендовать друзьям.']];
/* Фото мастеров: впишите сюда путь к файлу по имени мастера, например 'Азамат Токтогулов':'img/azamat.jpg'. Пока пусто — показывается пустая заглушка. */
const PHOTOS = {};
const BL = [['Монтаж и ремонт проводки, розеток, щитков и освещения. Работает аккуратно и с гарантией.', 'Зымдарды, розеткаларды, щиттерди жана жарыктандырууну орнотуу жана оңдоо. Таза жана кепилдик менен иштейт.'], ['Установка и ремонт смесителей, труб, унитазов и бойлеров. Устраняет протечки в день обращения.', 'Смесителдерди, түтүктөрдү, унитаздарды жана бойлерлерди орнотуу жана оңдоо. Агып кетүүнү ошол күнү жоет.'], ['Ремонт квартир и домов, возведение стен, перегородок и фундаментов под ключ.', 'Батирлер менен үйлөрдү оңдоо, дубалдарды, бөлмө тосмолорун жана пайдубалды ачкычка чейин куруу.'], ['Покраска стен и потолков, поклейка обоев, декоративная отделка. Аккуратно и без пятен.', 'Дубал менен шыпты боёо, обой жабыштыруу, кооздоп бүтүрүү. Таза жана так иштейт.'], ['Сварка ворот, заборов, навесов и металлоконструкций. Выезжает со своим оборудованием.', 'Дарбазаларды, тосмолорду, төбөлөрдү жана металл конструкцияларды ширетүү. Өз жабдуусу менен барат.'], ['Сборка, ремонт и изготовление мебели на заказ: кухни, шкафы, кровати.', 'Эмеректи жыйноо, оңдоо жана заказ боюнча жасоо: ашкана, шкаф, керебет.'], ['Укладка плитки и керамогранита в ванных, кухнях и на полу с ровными швами.', 'Ванна, ашкана жана полдорго плитка жана керамогранит төшөө, тегиз тигиштер менен.'], ['Штукатурка и выравнивание стен под покраску и обои.', 'Дубалдарды боёого жана обойго даярдоо үчүн шыбоо жана тегиздөө.'], ['Ремонт стиральных машин, холодильников и другой бытовой техники на дому.', 'Кир жуугуч машина, муздаткыч жана башка тиричилик техникасын үйдө оңдоо.'], ['Установка, чистка и заправка кондиционеров, диагностика неисправностей.', 'Кондиционерлерди орнотуу, тазалоо жана газ толтуруу, бузулууну аныктоо.'], ['Генеральная и послеремонтная уборка квартир и офисов своими средствами.', 'Батирлер менен кеңселерди жалпы жана оңдоодон кийинки тазалоо, өз каражаттары менен.'], ['Переезды, подъём мебели и техники, вывоз мусора. Бережно и точно в срок.', 'Көчүү, эмерек менен техниканы көтөрүү, таштандыны чыгаруу. Сак жана убагында.']];
/* [имя, специальность, стаж, цена/час, 1=женщина, отзывы]. Фото — в PHOTOS выше. */
const M = [['Азамат Токтогулов', 0, 8, 800, 0, [[0, 5], [1, 5], [3, 4]]], ['Алексей Петров', 1, 12, 700, 0, [[2, 5], [4, 5], [5, 4]]], ['Бакыт Эсенов', 2, 15, 1200, 0, [[1, 5], [3, 5]]], ['Айгүл Мамытова', 3, 6, 600, 1, [[0, 5], [4, 4], [2, 5]]], ['Нурлан Касымов', 4, 10, 900, 0, [[5, 4], [1, 5]]], ['Эрлан Джумабаев', 5, 9, 1000, 0, [[3, 5], [0, 4], [4, 5]]], ['Тимур Абдыкадыров', 0, 5, 750, 0, [[2, 4], [1, 5]]], ['Сергей Иванов', 1, 14, 850, 0, [[0, 5], [3, 5], [5, 5]]], ['Мирлан Осмонов', 2, 7, 1100, 0, [[4, 5], [2, 4]]], ['Чынара Рыскулова', 3, 11, 650, 1, [[1, 5], [0, 5], [3, 4]]], ['Дастан Жунусов', 4, 4, 800, 0, [[2, 5], [5, 4]]], ['Каныбек Алиев', 5, 13, 1100, 0, [[3, 5], [4, 5], [1, 4]]], ['Бекзат Сыдыков', 6, 9, 700, 0, [[1, 5], [2, 5]]], ['Асель Турдубаева', 6, 5, 650, 1, [[0, 5], [4, 4], [3, 5]]], ['Улан Мамбетов', 7, 12, 600, 0, [[2, 4], [1, 5]]], ['Игорь Соколов', 7, 16, 750, 0, [[3, 5], [0, 5], [5, 4]]], ['Марат Кыдыралиев', 8, 8, 500, 0, [[4, 5], [1, 4]]], ['Руслан Ахметов', 8, 10, 550, 0, [[0, 5], [2, 5], [5, 4]]], ['Эрмек Касымов', 9, 4, 650, 0, [[1, 5], [3, 4]]], ['Денис Орлов', 9, 7, 550, 0, [[2, 5], [0, 4], [4, 5]]], ['Жылдыз Бекова', 10, 6, 400, 1, [[0, 5], [1, 5], [3, 5]]], ['Мария Ким', 10, 9, 450, 1, [[4, 5], [2, 4]]], ['Адилет Исаков', 11, 5, 600, 0, [[1, 4], [5, 5]]], ['Нуркамил Эркинов', 11, 8, 650, 0, [[3, 5], [2, 5], [0, 4]]],
  ['Максат Бектуров', 0, 11, 850, 0, [[1,5],[4,5],[2,4]]],
  ['Артём Волков', 0, 7, 800, 0, [[0,5],[3,4]]],
  ['Эльдар Сабиров', 0, 14, 900, 0, [[5,4],[3,5],[1,5]]],
  ['Нурбек Жумалиев', 1, 9, 750, 0, [[2,5],[0,5]]],
  ['Виктор Лебедев', 1, 18, 900, 0, [[3,5],[1,5],[4,4]]],
  ['Тилек Асанов', 1, 6, 650, 0, [[0,4],[5,5]]],
  ['Бакай Орозов', 1, 13, 800, 0, [[1,5],[2,5],[3,5]]],
  ['Руслан Мусаев', 1, 4, 600, 0, [[4,5],[0,4]]],
  ['Чингиз Токтомушев', 2, 12, 1250, 0, [[3,5],[1,4]]],
  ['Андрей Морозов', 2, 17, 1300, 0, [[0,5],[2,5],[5,4]]],
  ['Гулнара Абдиева', 3, 8, 600, 1, [[0,5],[3,5]]],
  ['Олег Захаров', 3, 15, 700, 0, [[2,5],[4,4],[1,5]]],
  ['Азиз Кадыров', 4, 12, 950, 0, [[1,5],[2,5]]],
  ['Урмат Сулайманов', 5, 10, 1050, 0, [[3,5],[0,5]]],
  ['Алтынай Исмаилова', 5, 6, 950, 1, [[4,5],[1,4]]],
  ['Кубаныч Алымов', 6, 13, 750, 0, [[2,5],[5,4],[0,5]]],
  ['Сергей Никитин', 7, 9, 600, 0, [[1,5],[4,5]]],
  ['Эмир Токоев', 8, 7, 550, 0, [[0,5],[3,5]]],
  ['Павел Громов', 8, 15, 600, 0, [[2,5],[1,4],[5,5]]],
  ['Талгат Рахимов', 9, 10, 700, 0, [[4,5],[3,5]]],
  ['Айнура Эркебаева', 10, 5, 450, 1, [[0,5],[2,5],[5,4]]],
  ['Азамат Карыбеков', 11, 8, 550, 0, [[1,5],[3,4]]]]
  .map(([n, s, e, p, f, rv], i) => ({ i, n, s, e, p, f, d: (i * 3 + (i >> 2)) % 4, rv: rv.map(([k, st]) => ({ a: RP[k][0], t: RP[k][1], s: st })).concat(Array.from({ length: 3 + i % 4 }, (_, j) => { const k = 6 + (i * 3 + j) % 8; return { a: RP[k][0], t: RP[k][1], s: [5, 4, 5, 5][(i + j) % 4] } })) }));
let U = {}; try { U = JSON.parse(localStorage.getItem('rv') || '{}') } catch (e) { }
const RV = k => M[k].rv.concat(U[k] || []), avg = r => (r.reduce((a, x) => a + x.s, 0) / r.length).toFixed(1);
const B = new Map($$('[data-i]').map(e => [e, e.textContent]));
let L = 'ru', cur = null;
const T = (a, b) => L == 'ru' ? a : b;
const price = p => T(`от ${p} сом/час`, `саатына ${p} сомдон`);
let lim = 8, srt = 0;
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const PIN = '<svg class="pn" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>';
const xp = n => T(`Стаж ${n} ${n < 5 ? 'года' : 'лет'}`, `Тажрыйбасы ${n} жыл`);
const pic = m => PHOTOS[m.n] ? `<img src="${esc(PHOTOS[m.n])}" alt="${esc(m.n)}">` : `<svg class="ph" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="9" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>`;
function draw() {
  const q = $('#q').value.trim().toLowerCase();
  const r = M.map((m, i) => [m, i]).filter(([m, i]) => ok(m, i, q));
  const sk = [null, ([m, i]) => -avg(RV(i)), ([m]) => m.p, ([m]) => -m.p, ([m]) => -m.e][srt]; if (sk) r.sort((a, b) => sk(a) - sk(b));
  const sh = q ? r : r.slice(0, lim); $('#mw').hidden = sh.length >= r.length;
  $('#mg').innerHTML = sh.map(([m, i]) => { const v = RV(i); return `<article class="mc"><button class="fv${FAV.includes(m.n) ? ' on' : ''}" data-f="${i}" aria-label="${T('В избранное', 'Тандалгандарга')}">${HEART}</button><div class="av">${pic(m)}</div><h3>${esc(m.n)}${VER.has(m.n) ? VF() : ''}</h3><p class="sp">${T(S[m.s][0], S[m.s][1])}</p><p class="mt"><span>${PIN}${DIST[m.d]}</span><b class="star">★ ${avg(v)} (${v.length})</b></p><p class="pr">${price(m.p)}</p><label class="cmpb"><input type="checkbox" data-c="${i}"${CMP.includes(i) ? ' checked' : ''}>${T('Сравнить', 'Салыштыруу')}</label><button class="btn o" data-k="${i}">${T('Подробнее', 'Кененирээк')}</button></article>` }).join('');
  $('#em').hidden = r.length > 0; $('#cnt').textContent = T('Найдено мастеров: ', 'Табылган усталар: ') + r.length; fillStats();
}
function lang(l) {
  L = l; document.documentElement.lang = l == 'ru' ? 'ru' : 'ky';
  $$('[data-i]').forEach(e => e.textContent = l == 'ru' ? B.get(e) : K[e.dataset.i]);
  $('#q').placeholder = T('Какой мастер вам нужен?', 'Кандай уста керек?');
  $$('.lang button').forEach(b => b.classList.toggle('on', b.dataset.l == l));
  auth(); cats(); theme(); draw(); try { localStorage.setItem('lang', l) } catch (e) { }
}
$$('.lang button').forEach(b => b.onclick = () => lang(b.dataset.l));
$('#sf').onsubmit = e => { e.preventDefault(); draw(); $('#masters').scrollIntoView() };
$('#sf').oninput = draw;
$('#cl').onclick = e => { const b = e.target.closest('.cat'); if (!b) return; $('#q').value = b.dataset.q.split('|')[L == 'ru' ? 0 : 1]; draw(); $('#masters').scrollIntoView() };
$('#all').onclick = () => { $('#cl').classList.add('open'); $('#all').style.display = 'none' };
const DIST = ['Первомайский', 'Ленинский', 'Октябрьский', 'Свердловский'];
/* ПРОВЕРЕННЫЕ: зелёная галочка = администратор лично проверил документы/личность мастера. Вносите имя в этот список только после реальной проверки.. */
const VER = new Set();
const WORKS = {}; /* фото выполненных работ: 'Имя мастера': ['img/w1.jpg', 'img/w2.jpg'] */
let FAV = []; try { FAV = JSON.parse(localStorage.getItem('fav') || '[]') } catch (e) { }
const flt = { fd: '', fp: '', fe: '', fr: '', fv: false, ff: false };
const ok = (m, i, q) => (!q || (m.n + ' ' + S[m.s].join(' ')).toLowerCase().includes(q)) && (!flt.fd || DIST[m.d] == flt.fd) && (!flt.fp || m.p <= +flt.fp) && (!flt.fe || m.e >= +flt.fe) && (!flt.fr || +avg(RV(i)) >= +flt.fr) && (!flt.fv || VER.has(m.n)) && (!flt.ff || FAV.includes(m.n));
const SV = [[['Замена розетки или выключателя', 'Розетка же өчүргүчтү алмаштыруу'], ['Установка люстры', 'Люстра орнотуу'], ['Прокладка проводки', 'Зым тартуу']], [['Замена смесителя', 'Смесителди алмаштыруу'], ['Устранение засора', 'Бөгөлгөндү тазалоо'], ['Установка унитаза', 'Унитаз орнотуу']], [['Кладка перегородок', 'Тосмо коюу'], ['Демонтаж и вывоз', 'Бузуу жана чыгаруу'], ['Ремонт под ключ', 'Ачкычка чейин оңдоо']], [['Покраска стен', 'Дубалды боёо'], ['Поклейка обоев', 'Обой жабыштыруу'], ['Покраска потолка', 'Шыпты боёо']], [['Сварка ворот', 'Дарбаза ширетүү'], ['Изготовление навеса', 'Төбө жасоо'], ['Ремонт ограды', 'Тосмону оңдоо']], [['Сборка шкафа', 'Шкаф жыйноо'], ['Ремонт мебели', 'Эмерек оңдоо'], ['Кухня на заказ', 'Заказ боюнча ашкана']], [['Укладка плитки', 'Плитка төшөө'], ['Затирка швов', 'Тигиш толтуруу'], ['Ванная под ключ', 'Ванна ачкычка чейин']], [['Выравнивание стен', 'Дубалды тегиздөө'], ['Шпаклёвка', 'Шпаклевка'], ['Декоративная штукатурка', 'Декоративдик шыбоо']], [['Ремонт стиральной машины', 'Кир жуугуч машинаны оңдоо'], ['Ремонт холодильника', 'Муздаткычты оңдоо'], ['Диагностика', 'Диагностика']], [['Установка кондиционера', 'Кондиционер орнотуу'], ['Чистка и заправка', 'Тазалоо жана газ толтуруу'], ['Диагностика', 'Диагностика']], [['Уборка квартиры', 'Батирди тазалоо'], ['После ремонта', 'Оңдоодон кийин'], ['Мытьё окон', 'Терезе жуу']], [['Квартирный переезд', 'Батир көчүү'], ['Подъём мебели', 'Эмерек көтөрүү'], ['Вывоз мусора', 'Таштанды чыгаруу']]];
const SCH = [['Пн–Сб, 09:00–19:00', 'Дш–Иш, 09:00–19:00'], ['Ежедневно, 08:00–20:00', 'Күн сайын, 08:00–20:00'], ['Пн–Пт, 10:00–18:00, Сб по записи', 'Дш–Жм, 10:00–18:00, Иш жазылуу боюнча']];
const VFI = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="currentColor"/><path d="m7.5 12.5 3 3 6-6.5" fill="none" stroke="var(--bg)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const HEART = `<svg class="hr" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/></svg>`;
const VF = () => `<span class="vb" title="${T('Проверен администратором', 'Администратор текшерген')}">${VFI}</span>`;
function toggleFav(n) { FAV = FAV.includes(n) ? FAV.filter(x => x != n) : [...FAV, n]; try { localStorage.setItem('fav', JSON.stringify(FAV)) } catch (e) { } fui(); draw() }
function fui() {
  const o = (id, ph, vals) => { $('#' + id).innerHTML = `<option value="">${ph}</option>` + vals.map(([v, t]) => `<option value="${v}">${t}</option>`).join(''); $('#' + id).value = flt[id] };
  o('fd', T('Все районы', 'Бардык райондор'), DIST.map(x => [x, x]));
  o('fp', T('Цена: любая', 'Баасы: каалаган'), [600, 800, 1000, 1200].map(p => [p, T('до ' + p + ' сом/час', p + ' сомго чейин')]));
  o('fe', T('Стаж: любой', 'Тажрыйба: каалаган'), [5, 10, 15].map(y => [y, T('от ' + y + ' лет', y + ' жылдан')]));
  o('fr', T('Рейтинг: любой', 'Рейтинг: каалаган'), [4.5, 4.7, 4.8].map(r => [r, T('от ' + r + ' ★', r + ' ★ жана жогору')]));
  $('#tv').textContent = T('Только проверенные', 'Текшерилгендер гана'); $('#tf').textContent = T('Избранное', 'Тандалгандар') + ' (' + FAV.length + ')'; $('#fx').textContent = T('Сбросить', 'Тазалоо');
  $('#fv').checked = flt.fv; $('#ff').checked = flt.ff;
}
const ymd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
let CMP = [], ORD = []; try { ORD = JSON.parse(localStorage.getItem('ord') || '[]') } catch (e) { }
/* ---------- сравнение ---------- */
function cmpUI() { $('#cbar').hidden = !CMP.length; $('#cbt').textContent = T('Сравнение: ', 'Салыштыруу: ') + CMP.length + '/3'; $('#cbo').disabled = CMP.length < 2 }
function toggleCmp(i, el) { if (CMP.includes(i)) CMP = CMP.filter(x => x != i); else if (CMP.length < 3) CMP.push(i); else { el.checked = false; return } cmpUI() }
function openC() {
  const ids = CMP, rv = ids.map(i => RV(i)), best = (f, mx) => { const v = ids.map(f), t = mx ? Math.max(...v) : Math.min(...v); return v.map(x => x == t) };
  const bp = best(i => M[i].p), be = best(i => M[i].e, 1), br = best(i => +avg(RV(i)), 1);
  const row = (lab, cells) => `<tr><th>${lab}</th>${cells.join('')}</tr>`, cell = (t, b) => `<td${b ? ' class="best"' : ''}>${t}</td>`;
  $('#cc').innerHTML = `<h3>${T('Сравнение мастеров', 'Усталарды салыштыруу')}</h3><div class="cmpw"><table class="cmpt"><tr><th></th>${ids.map(i => `<td><div class="av">${pic(M[i])}</div><b>${esc(M[i].n)}</b>${VER.has(M[i].n) ? VF() : ''}</td>`).join('')}</tr>`
    + row(T('Специальность', 'Адистик'), ids.map(i => cell(T(S[M[i].s][0], S[M[i].s][1])))) + row(T('Район', 'Район'), ids.map(i => cell(DIST[M[i].d])))
    + row(T('Цена', 'Баасы'), ids.map((i, j) => cell(price(M[i].p), bp[j]))) + row(T('Стаж', 'Тажрыйба'), ids.map((i, j) => cell(T(M[i].e + (M[i].e < 5 ? ' года' : ' лет'), M[i].e + ' жыл'), be[j])))
    + row(T('Рейтинг', 'Рейтинг'), ids.map((i, j) => cell('★ ' + avg(rv[j]) + ' (' + rv[j].length + ')', br[j]))) + row(T('График', 'График'), ids.map(i => cell(T(SCH[M[i].i % 3][0], SCH[M[i].i % 3][1]))))
    + `<tr><th></th>${ids.map(i => `<td><button class="btn s" data-k="${i}">${T('Профиль', 'Профиль')}</button> <button class="btn o s" data-o="${i}">${T('Заказать', 'Буйрутма')}</button></td>`).join('')}</tr></table></div><p class="mu">${T('Зелёным выделено лучшее значение.', 'Жашыл түс — эң жакшы көрсөткүч.')}</p><div class="da"><button class="btn o" data-c2="x">${T('Закрыть', 'Жабуу')}</button></div>`;
  $('#cd').showModal()
}
/* ---------- история заказов и повтор ---------- */
function saveO() { try { localStorage.setItem('ord', JSON.stringify(ORD)) } catch (e) { } ui2() }
function openO() {
  $('#oc').innerHTML = `<h3>${T('Мои заявки', 'Менин өтүнмөлөрүм')}</h3>` + (ORD.length ? ORD.slice().reverse().map(o => { const m = M[o.k]; return `<div class="od"><div class="dh2"><b>${esc(m.n)}</b>${VER.has(m.n) ? VF() : ''}<small>${new Date(o.ts).toLocaleDateString(L == 'ru' ? 'ru-RU' : 'ky-KG')}</small></div><p class="sp">${T(S[m.s][0], S[m.s][1])}</p><p>${esc(o.pr)}</p><p class="mu">${esc(o.ad || '')} ${esc(o.wh || '')}</p><div class="da"><button class="btn s" data-re="${o.id}">${T('Повторить заказ', 'Кайра буйрутма берүү')}</button><button class="btn o s" data-k="${o.k}">${T('Профиль', 'Профиль')}</button></div></div>` }).join('') : `<p class="mu">${T('Пока нет заявок. Выберите мастера и нажмите «Заказать услугу».', 'Азырынча өтүнмө жок. Устаны тандап, «Кызматка буйрутма берүү» баскычын басыңыз.')}</p>`) + `<div class="da">${ORD.length ? `<button class="btn o s" data-oc="clr">${T('Очистить историю', 'Тарыхты тазалоо')}</button>` : ''}<button class="btn o" data-oc="x">${T('Закрыть', 'Жабуу')}</button></div>`;
  $('#od').showModal()
}
function ui2() {
  $('#mo').textContent = T('Мои заявки', 'Менин өтүнмөлөрүм') + (ORD.length ? ' (' + ORD.length + ')' : '');
  $('#cbo').textContent = T('Сравнить', 'Салыштыруу'); $('#cbx').textContent = T('Очистить', 'Тазалоо'); cmpUI()
}
const pl = (n, a, b, c) => n % 10 == 1 && n % 100 != 11 ? a : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? b : c;
function fillStats() { const nr = M.reduce((a, m, i) => a + RV(i).length, 0); $('#stats').innerHTML = [[M.length, T('мастеров', 'уста')], [CT.length, T('категорий услуг', 'кызмат категориясы')], [nr, T('отзывов клиентов', 'кардар пикири')]].map(([v, t]) => `<div><b>${v}</b><span>${t}</span></div>`).join('') }
/* ---------- анкета мастера ---------- */
let APP = null; try { APP = JSON.parse(localStorage.getItem('app') || 'null') } catch (e) { }
function openM() {
  const v = APP || {}, opt = (arr, sel, f) => arr.map((x, i) => `<option value="${i}"${i == sel ? ' selected' : ''}>${f(x)}</option>`).join('');
  $('#mfc').innerHTML = `<h3>${T('Анкета мастера', 'Уста анкетасы')}</h3><p class='mu'>${T('Заполните анкету — клиенты увидят вас в каталоге. Зелёная галочка ставится после проверки документов администратором.', 'Анкетаны толтуруңуз — кардарлар сизди каталогдон көрөт. Жашыл белги администратор документтерди текшергенден кийин коюлат.')}</p>`
    + `<input id='afn' maxlength='40' value='${esc(v.nm || '')}' placeholder='${T('Имя и фамилия', 'Аты-жөнү')}' autocomplete='name'><input id='afp' type='tel' maxlength='20' value='${esc(v.ph || '')}' placeholder='${T('Телефон (WhatsApp)', 'Телефон (WhatsApp)')}' autocomplete='tel'>`
    + `<div class='row2'><select id='afs' aria-label='${T('Специальность', 'Адистик')}'>${opt(S, v.s || 0, x => T(x[0], x[1]))}</select><select id='afd' aria-label='${T('Район', 'Район')}'>${opt(DIST, v.d || 0, x => x)}</select></div>`
    + `<div class='row2'><input id='afe' type='number' min='0' max='60' value='${esc(v.e ?? '')}' placeholder='${T('Стаж, лет', 'Тажрыйба, жыл')}'><input id='afc' type='number' min='0' step='50' value='${esc(v.p ?? '')}' placeholder='${T('Цена за час, сом', 'Саатына баасы, сом')}'></div>`
    + `<textarea id='afb' rows='3' maxlength='500' placeholder='${T('О себе и услугах', 'Өзүңүз жана кызматтар жөнүндө')}'>${esc(v.b || '')}</textarea><label class='ck'><input type='checkbox' id='afk'${v.k ? ' checked' : ''}><span>${T('Готов предоставить документы для проверки', 'Текшерүү үчүн документтерди берүүгө даярмын')}</span></label>`
    + `<p class='er' id='afr'></p><div class='da'><button class='btn' data-m='go'>${T('Отправить анкету', 'Анкетаны жөнөтүү')}</button><button class='btn o' data-m='x'>${T('Отмена', 'Жокко чыгаруу')}</button></div>`;
  $('#mf').showModal()
}
$('#mf').onclick = e => {
  if (e.target === $('#mf')) return $('#mf').close();
  const b = e.target.closest('[data-m]'); if (!b) return;
  if (b.dataset.m == 'x') return $('#mf').close();
  const nm = $('#afn').value.trim(), ph = $('#afp').value.trim(), ex = $('#afe').value, pr = +$('#afc').value;
  if (!nm || ph.replace(/\D/g, '').length < 9 || ex === '' || !(pr > 0)) { $('#afr').textContent = T('Заполните имя, телефон, стаж и цену', 'Атыңызды, телефонду, тажрыйбаны жана баасын жазыңыз'); return }
  APP = { nm, ph, s: +$('#afs').value, d: +$('#afd').value, e: +ex, p: pr, b: $('#afb').value.trim(), k: $('#afk').checked, ts: Date.now() };
  try { localStorage.setItem('app', JSON.stringify(APP)) } catch (x) { }
  const adm = (CONFIG.wa || '').replace(/\D/g, ''), msg = encodeURIComponent(`USTAgo — ${T('анкета мастера', 'уста анкетасы')}\n${T('Имя', 'Аты')}: ${nm}\n${T('Телефон', 'Телефон')}: ${ph}\n${T('Специальность', 'Адистик')}: ${T(S[APP.s][0], S[APP.s][1])}\n${T('Район', 'Район')}: ${DIST[APP.d]}\n${T('Стаж', 'Тажрыйба')}: ${APP.e}\n${T('Цена за час', 'Саатына баасы')}: ${pr}\n${T('О себе', 'Өзү жөнүндө')}: ${APP.b || '-'}\n${T('Документы для проверки', 'Текшерүү үчүн документтер')}: ${APP.k ? T('готов', 'даяр') : T('пока нет', 'азырынча жок')}`);
  $('#mfc').innerHTML = `<div class='okc'>${VFI}</div><h3>${T('Анкета сохранена', 'Анкета сакталды')}</h3><p>${adm ? T('Отправьте её администратору в WhatsApp — он рассмотрит анкету.', 'Аны администраторго WhatsApp аркылуу жөнөтүңүз — ал анкетаны карап чыгат.') : T('Анкета сохранена на этом устройстве. Чтобы отправить её администратору, укажите номер в CONFIG.wa.', 'Анкета бул түзмөктө сакталды. Администраторго жөнөтүү үчүн CONFIG.wa ичине номерди көрсөтүңүз.')}</p><div class='da'>${adm ? `<a class='btn' target='_blank' rel='noopener' href='https://wa.me/${adm}?text=${msg}'>${T('Отправить администратору', 'Администраторго жөнөтүү')}</a>` : ''}<button class='btn o' data-m='x'>${T('Готово', 'Даяр')}</button></div>`
};
const D = $('#dlg'); let ck = 0, st = 0;
function openD(k) {
  ck = k; st = 0; const m = M[k], r = RV(k), vr = VER.has(m.n), ph = PHONES[m.n], num = (ph || '').replace(/\D/g, ''), w = WORKS[m.n] || [], sc = SCH[m.i % 3];
  const sv = SV[m.s].map(([a, b], j) => { const x = Math.round(m.p * [.8, 1.3, 2.5][j] / 50) * 50; return `<div class="svc"><span>${T(a, b)}</span><b>${T('от ' + x + ' сом', x + ' сомдон')}</b></div>` }).join('');
  const cn = ph ? `<a class="btn o s" href="tel:${esc(ph.replace(/\s/g, ''))}">${esc(ph)}</a><a class="btn o s" target="_blank" rel="noopener" href="https://wa.me/${num}">WhatsApp</a>` : `<span class="mu">+996 ___ __ __ __</span>`;
  const wk = w.map(u => `<div><img src="${esc(u)}" alt="" loading="lazy"></div>`).join('');
  $('#dc').innerHTML = `<div class="dh"><div class="av">${pic(m)}</div><div><h3>${esc(m.n)}${vr ? VF() : ''}</h3><p class="sp">${T(S[m.s][0], S[m.s][1])}</p><p>${PIN}${T('Бишкек, ', 'Бишкек, ')}${DIST[m.d]}</p><p>${xp(m.e)} · <span class="star">★ ${avg(r)} (${r.length})</span></p></div><button class="fv big${FAV.includes(m.n) ? ' on' : ''}" data-f="${k}" aria-label="${T('В избранное', 'Тандалгандарга')}">${HEART}</button></div>`
    + (vr ? `<p class="vn">${VFI}${T('Личность и документы проверены администратором USTAgo', 'Инсандыгы жана документтери USTAgo администратору тарабынан текшерилген')}</p>` : '')
    + `<h4>${T('О мастере', 'Уста жөнүндө')}</h4><p class="bio">${T(`${BL[m.s][0]} Опыт работы: ${m.e} ${m.e < 5 ? 'года' : 'лет'}. Выезд на дом по Бишкеку, основной район — ${DIST[m.d]}.`, `${BL[m.s][1]} Тажрыйбасы: ${m.e} жыл. Бишкек боюнча үйгө барат, негизги району — ${DIST[m.d]}.`)}</p>`
    + `<h4>${T('Услуги и цены', 'Кызматтар жана баалар')}</h4>${sv}<h4>${T('График работы', 'Иш графиги')}</h4><p>${T(sc[0], sc[1])}</p><h4>${T('Контакты', 'Байланыш')}</h4><div class="cn">${cn}</div>`
    + (wk ? `<h4>${T('Фото работ', 'Иштердин сүрөттөрү')}</h4><div class="wk">${wk}</div>` : '')
    + `<h4><span>${T('Отзывы клиентов', 'Кардарлардын пикирлери')}</span><span class="star">★ ${avg(r)} (${r.length})</span></h4><div class="rl" id="rl">${r.slice().reverse().map(x => `<div class="rv"><b>${esc(x.a)}</b><span class="star">${'★'.repeat(x.s)}${'☆'.repeat(5 - x.s)}</span><p>${esc(x.t)}</p></div>`).join('')}</div>`
    + `<h4><span>${T('Оставить отзыв', 'Пикир калтыруу')}</span></h4><div class="rf"><div class="sr">${[1, 2, 3, 4, 5].map(n => `<button type="button" data-s="${n}" aria-label="${n}">★</button>`).join('')}</div><input id="rn" maxlength="40" placeholder="${T('Ваше имя', 'Атыңыз')}"><textarea id="rt" maxlength="400" rows="3" placeholder="${T('Ваш отзыв', 'Пикириңиз')}"></textarea><button type="button" class="btn s" data-a="rv">${T('Отправить отзыв', 'Пикир жөнөтүү')}</button></div>`
    + `<div class="da"><button class="btn" data-a="ap">${T('Заказать услугу', 'Кызматка буйрутма берүү')}</button><button class="btn o" data-a="x">${T('Закрыть', 'Жабуу')}</button></div>`;
  D.showModal()
}
$('#mg').onclick = e => { const f = e.target.closest('[data-f]'); if (f) return toggleFav(M[+f.dataset.f].n); const b = e.target.closest('[data-k]'); if (b) openD(+b.dataset.k) };
D.onclick = e => {
  if (e.target === D) return D.close();
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.f != null) { const n = M[+b.dataset.f].n; toggleFav(n); b.classList.toggle('on', FAV.includes(n)) }
  else if (b.dataset.s) { st = +b.dataset.s; $$('.sr button').forEach(x => x.classList.toggle('on', +x.dataset.s <= st)) }
  else if (b.dataset.a == 'x') D.close();
  else if (b.dataset.a == 'ap') openR(ck);
  else if (b.dataset.a == 'rv') {
    const t = $('#rt').value.trim();
    if (!st || !t) { $('.rf').classList.add('err'); $('#rt').placeholder = T('Поставьте оценку и напишите отзыв', 'Баа коюп, пикир жазыңыз'); return }
    (U[ck] = U[ck] || []).push({ a: $('#rn').value.trim() || T('Гость', 'Конок'), t, s: st });
    try { localStorage.setItem('rv', JSON.stringify(U)) } catch (e) { }
    openD(ck); draw(); $('#rl').scrollIntoView()
  }
};
const CP = {'Электрика':'img/Без названия.jpg', 'Сантехника':'img/Без названия (2).jpg','Строительство':'img/Без названия (1).jpg' , 'Покраска':'img/Без названия (3).jpg', 'Сварка':'img/Без названия (4).jpg', 'Мебель':'img/Без названия (5).jpg', 'Плитка':'img/Без названия (6).jpg' , 'Штукатурка':'img/Без названия (7).jpg' ,  'Ремонт техники':'img/Без названия (8).jpg', 'Кондиционеры':'img/Без названия (9).jpg', 'Уборка':'img/Без названия (10).jpg', 'Грузчики':'img/Без названия (11).jpg'}; /* фото категорий: ключ — название на русском, например 'Сантехника':'img/plumbing.jpg' */
const CT = [['Электрика', 'Электр иштери', 'Розетки, свет, автоматы, люстры', 'Розеткалар, жарык, автоматтар, люстралар'], ['Сантехника', 'Сантехника', 'Течи, засоры, смесители, унитазы', 'Агып кетүү, бөгөлүү, смесителдер, унитаздар'], ['Строительство', 'Курулуш', 'Стены, перегородки, фундаменты, ремонт под ключ', 'Дубалдар, тосмолор, пайдубал, ачкычка чейин оңдоо'], ['Покраска', 'Боёо иштери', 'Стены, потолки, обои, декоративная отделка', 'Дубалдар, шыптар, обой, кооздоп бүтүрүү'], ['Сварка', 'Ширетүү', 'Ворота, заборы, навесы, металлоконструкции', 'Дарбазалар, тосмолор, төбөлөр, металл конструкциялар'], ['Мебель', 'Эмерек', 'Сборка, ремонт и мебель на заказ', 'Жыйноо, оңдоо жана заказ боюнча эмерек'], ['Плитка', 'Плитка төшөө', 'Ванные, кухни, полы, ровные швы', 'Ванна, ашкана, полдор, тегиз тигиштер'], ['Штукатурка', 'Шыбоо', 'Выравнивание стен под покраску и обои', 'Дубалдарды боёого жана обойго тегиздөө'], ['Ремонт техники', 'Техниканы оңдоо', 'Стиральные машины, холодильники, бытовая техника', 'Кир жуугуч машина, муздаткыч, тиричилик техникасы'], ['Кондиционеры', 'Кондиционерлер', 'Установка, чистка, заправка, диагностика', 'Орнотуу, тазалоо, газ толтуруу, диагностика'], ['Уборка', 'Тазалоо', 'Генеральная и послеремонтная уборка', 'Жалпы жана оңдоодон кийинки тазалоо'], ['Грузчики', 'Жүк ташуу', 'Переезды, подъём мебели, вывоз мусора', 'Көчүү, эмерек көтөрүү, таштанды чыгаруу']];
function cats() {
  $$('.cat').forEach((b, i) => {
    const c = CT[i], u = CP[c[0]], n = M.filter(m => m.s == i).length; if (!b.dataset.ic) b.dataset.ic = b.querySelector('svg').outerHTML;
    b.innerHTML = (u ? `<img src='${esc(u)}' alt='' loading='lazy'>` : b.dataset.ic) + `<span class='ct'>${T(c[0], c[1])}</span><span class='cd'>${T(c[2], c[3])}</span><span class='cc'>${T(n + ' ' + pl(n, 'мастер', 'мастера', 'мастеров'), n + ' уста')}</span>`
  })
  $('#ql').innerHTML = S.map(x => `<option value="${esc(T(x[0], x[1]))}">`).join('');
  $('#srt').innerHTML = [['По умолчанию', 'Демейки боюнча'], ['По рейтингу', 'Рейтинг боюнча'], ['Сначала дешевле', 'Адегенде арзан'], ['Сначала дороже', 'Адегенде кымбат'], ['По стажу', 'Тажрыйба боюнча']].map((o, i) => `<option value="${i}">${T(o[0], o[1])}</option>`).join(''); $('#srt').value = srt; fui(); ui2();
}
const HP = ['img/ev-temiri.webp', 'img/male-electrician-works-switchboard-with-electrical-connecting-cable_169016-15086.avif', 'img/photo-1676210134188-4c05dd172f89.avif']; /* фото фона главного экрана, 3 штуки: 'img/hero1.jpg','img/hero2.jpg','img/hero3.jpg' */
{
  const sl = $$('#hv i'); sl.forEach((e, i) => { if (HP[i]) e.style.backgroundImage = `url("${HP[i]}")` }); let hn = 0; sl[0].classList.add('on');
  if (!matchMedia('(prefers-reduced-motion:reduce)').matches) setInterval(() => { sl[hn].classList.remove('on'); hn = (hn + 1) % 3; sl[hn].classList.add('on') }, 3000)
}
$('#more').onclick = () => { lim += 8; draw() };
const CONFIG = { wa: '', ig: '', phone: '', email: '' }; /* контакты сайта: wa — WhatsApp (+996...), ig — логин Instagram, phone, email */
{ const d = s => (s || '').replace(/\D/g, ''); if (CONFIG.wa) $('#fwa').href = 'https://wa.me/' + d(CONFIG.wa); if (CONFIG.ig) $('#fig').href = 'https://instagram.com/' + CONFIG.ig.replace('@', ''); const c = CONFIG.phone ? 'tel:' + CONFIG.phone.replace(/\s/g, '') : CONFIG.email ? 'mailto:' + CONFIG.email : ''; if (c) $('#fct').href = c; $$('#fwa,#fig').forEach(a => { a.target = '_blank'; a.rel = 'noopener' }) }
const RD = $('#rq'), PHONES = {}; /* номера мастеров: 'Азамат Токтогулов':'+996 555 12 34 56' */
function openR(k, pre) {
  ck = k; const m = M[k], ph = PHONES[m.n], hh = [[9, 19], [8, 20], [10, 18]][m.i % 3], slots = Array.from({ length: hh[1] - hh[0] }, (_, x) => `<option>${String(hh[0] + x).padStart(2, '0')}:00</option>`).join('');
  $('#rc').innerHTML = `<h3>${T('Заявка мастеру', 'Устага өтүнмө')}</h3><p class='sp'>${esc(m.n)} — ${T(S[m.s][0], S[m.s][1])}</p><p class='mt'><span>${T('Номер мастера', 'Устанын номери')}</span>${ph ? `<a href='tel:${esc(ph.replace(/\s/g, ''))}'><b>${esc(ph)}</b></a>` : `<b class='mu'>+996 ___ __ __ __</b>`}</p><input id='rnm' maxlength='40' value='${esc(usr ? usr.n : '')}' placeholder='${T('Ваше имя', 'Атыңыз')}' autocomplete='name'><input id='rph' type='tel' maxlength='20' placeholder='${T('Ваш номер телефона', 'Телефон номериңиз')}' autocomplete='tel'><textarea id='rpr' rows='3' maxlength='500' placeholder='${T('Что сломалось? Опишите задачу', 'Эме бузулду? Тапшырманы сүрөттөңүз')}'></textarea><input id='rad' maxlength='80' placeholder='${T('Адрес или район в Бишкеке', 'Бишкектеги дарек же район')}'><div class='row2'><input id='rdt' type='date' min='${ymd(new Date())}' aria-label='${T('Дата', 'Күнү')}'><select id='rtm' aria-label='${T('Время', 'Убакыт')}'>${slots}</select></div><p class='er' id='rer'></p><div class='da'><button class='btn' data-r='go'>${T('Отправить заявку', 'Өтүнмө жөнөтүү')}</button><button class='btn o' data-r='x'>${T('Отмена', 'Батлоо')}</button></div>`;
  RD.showModal(); if (pre) { $('#rnm').value = pre.nm; $('#rph').value = pre.ph; $('#rpr').value = pre.pr; $('#rad').value = pre.ad }
}
RD.onclick = e => {
  if (e.target === RD) return RD.close();
  const b = e.target.closest('[data-r]'); if (!b) return; const a = b.dataset.r;
  if (a == 'x') RD.close();
  else if (a == 'done') { RD.close(); D.close() }
  else if (a == 'go') {
    const nm = $('#rnm').value.trim(), ph = $('#rph').value.trim(), pr = $('#rpr').value.trim();
    if (!nm || ph.replace(/\D/g, '').length < 9 || !pr) { $('#rer').textContent = T('Укажите имя, номер телефона и что сломалось', 'Атыңызды, телефон номериңизди жана эме бузулганын жазыңыз'); return }
    const dt = $('#rdt').value, tm = $('#rtm').value;
    if (!dt || dt < ymd(new Date())) { $('#rer').textContent = T('Выберите дату визита', 'Келүү күнүн тандаңыз'); return }
    if (new Date(dt + 'T12:00').getDay() == 0 && M[ck].i % 3 != 1) { $('#rer').textContent = T('Мастер не работает по воскресеньям — выберите другую дату', 'Уста жекшемби күнү иштебейт — башка күндү тандаңыз'); return }
    const ad = $('#rad').value.trim(), mm = M[ck], wh = dt + ' ' + tm, num = (PHONES[mm.n] || CONFIG.wa || '').replace(/\D/g, '');
    const msg = encodeURIComponent(`USTAgo\n${T('Мастер', 'Уста')}: ${mm.n}\n${T('Имя', 'Аты')}: ${nm}\n${T('Телефон', 'Телефон')}: ${ph}\n${T('Что сломалось', 'Эмне бузулду')}: ${pr}\n${T('Адрес', 'Дарек')}: ${ad || '-'}\n${T('Когда', 'Качан')}: ${wh}`);
    ORD.push({ id: Date.now(), k: ck, nm, ph, pr, ad, wh, ts: Date.now() }); saveO();
    /* ВАЖНО: «мастер свяжется» честно, только если заявка реально доходит до мастера (номер в PHONES/CONFIG.wa и отправка в WhatsApp или сервер). */
    $('#rc').innerHTML = `<div class='okc'>${VFI}</div><h3>${T('Заявка подготовлена', 'Өтүнмө даярдалды')}</h3><p>${num ? T('Заявка сохранена в этом браузере. Нажмите кнопку ниже, чтобы открыть WhatsApp и самостоятельно отправить сообщение мастеру. Пока сообщение не отправлено вами, мастер его не получит.', 'Өтүнмө бул браузерде сакталды. Төмөнкү баскычты басып, WhatsApp аркылуу билдирүүнү устага өзүңүз жөнөтүңүз. Сиз жөнөтмөйүнчө уста билдирүүнү албайт.') : T('Заявка сохранена только в этом браузере. Она НЕ отправлена мастеру: номер WhatsApp не настроен. Добавьте номер мастера в PHONES или общий номер в CONFIG.wa.', 'Өтүнмө ушул браузерде гана сакталды. Ал устага ЖӨНӨТҮЛГӨН ЖОК: WhatsApp номери коюлган эмес. PHONES же CONFIG.wa ичине номер кошуңуз.')}</p><p class='mu'>${T('История доступна только на этом устройстве и в этом браузере.', 'Тарых бул түзмөктө жана браузерде гана жеткиликтүү.')}</p><div class='da'>${num ? `<a class='btn' target='_blank' rel='noopener' href='https://wa.me/${num}?text=${msg}'>${T('Открыть WhatsApp и отправить', 'WhatsApp ачып жөнөтүү')}</a>` : ''}<button class='btn o' data-r='done'>${T('Готово', 'Даяр')}</button></div>`
  }
};
const LD = $('#ld'), USER = `<svg class='ic' viewBox='0 0 24 24' aria-hidden='true'><circle cx='12' cy='8' r='4'/><path d='M4 21a8 8 0 0 1 16 0'/></svg>`;
let mode = 0, role = 0, usr = null; try { usr = JSON.parse(localStorage.getItem('user')) } catch (e) { }
function auth() { $('#lb').innerHTML = USER + esc(usr ? usr.n : T('Войти', 'Кирүү')) }
function openL() {
  const r = mode;
  $('#lc').innerHTML = usr ? `<h3>${esc(usr.n)}</h3><p>${T(usr.r ? 'Мастер' : 'Клиент', usr.r ? 'Уста' : 'Кардар')}</p><div class='da'><button class='btn' data-l2='out'>${T('Выйти', 'Чыгуу')}</button><button class='btn o' data-l2='x'>${T('Закрыть', 'Жабуу')}</button></div>` : `<h3>${T(r ? 'Регистрация' : 'Вход', r ? 'Катталуу' : 'Кирүү')}</h3>${r ? `<div class='seg'><button type='button' data-ro='0' class='${role ? '' : 'on'}'>${T('Я клиент', 'Мен кардармын')}</button><button type='button' data-ro='1' class='${role ? 'on' : ''}'>${T('Я мастер', 'Мен устамын')}</button></div><input id='ln' maxlength='40' placeholder='${T('Ваше имя', 'Атыңыз')}'>` : ''}<input id='le' maxlength='60' placeholder='${T('Телефон или email', 'Телефон же email')}' autocomplete='username'><input id='lp' type='password' placeholder='${T('Пароль (от 6 символов)', 'Сырсөз (6 белгиден)')}' autocomplete='current-password'><p class='er' id='lr'></p><button class='btn' data-l2='go'>${T(r ? 'Создать аккаунт' : 'Войти', r ? 'Аккаунт түзүү' : 'Кирүү')}</button><p class='sw'>${T(r ? 'Уже есть аккаунт?' : 'Нет аккаунта?', r ? 'Аккаунтуңуз барбы?' : 'Аккаунтуңуз жокпу?')} <a href='#' data-l2='sw'>${T(r ? 'Войти' : 'Зарегистрироваться', r ? 'Кирүү' : 'Катталуу')}</a></p>`;
  LD.showModal()
}
$('#lb').onclick = () => { mode = 0; role = 0; openL() };
$('#bm').onclick = e => { e.preventDefault(); openM() };
LD.onclick = e => {
  if (e.target === LD) return LD.close();
  const b = e.target.closest('[data-l2],[data-ro]'); if (!b) return; e.preventDefault(); const a = b.dataset.l2;
  if (b.dataset.ro != null) { role = +b.dataset.ro; $$('.seg button').forEach(x => x.classList.toggle('on', x == b)) }
  else if (a == 'x') LD.close();
  else if (a == 'sw') { mode = 1 - mode; role = 0; openL() }
  else if (a == 'out') { usr = null; try { localStorage.removeItem('user') } catch (x) { } auth(); LD.close() }
  else if (a == 'go') {
    const id = $('#le').value.trim(), pw = $('#lp').value, nm = mode ? $('#ln').value.trim() : '';
    if (!id || pw.length < 6 || (mode && !nm)) { $('#lr').textContent = T('Заполните все поля, пароль — от 6 символов', 'Бардык талааларды толтуруңуз, сырсөз — 6 белгиден'); return }
    usr = { n: (nm || id.split('@')[0]).slice(0, 14), r: role }; try { localStorage.setItem('user', JSON.stringify(usr)) } catch (x) { } auth(); LD.close()
  }
};
$('#bg').onclick = () => $('#nav').classList.toggle('open');
$('#nav').onclick = () => $('#nav').classList.remove('open');

let s = (navigator.language || '').startsWith('ky') ? 'ky' : 'ru'; try { s = localStorage.getItem('lang') || s } catch (e) { }
const TG = $('#tg'), SUN = `<svg class='ic' viewBox='0 0 24 24' aria-hidden='true'><circle cx='12' cy='12' r='4'/><path d='M12 2v2M12 20v2m-7.07-17.07 1.41 1.41m12.73 12.73 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m12.73-12.73 1.41-1.41'/></svg>`, MOON = `<svg class='ic' viewBox='0 0 24 24' aria-hidden='true'><path d='M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z'/></svg>`;
function isDark() { const t = document.documentElement.dataset.theme; return t ? t == 'dark' : matchMedia('(prefers-color-scheme: dark)').matches }
function theme(t) {
  if (t) { document.documentElement.dataset.theme = t; try { localStorage.setItem('theme', t) } catch (e) { } }
  const d = isDark(); TG.innerHTML = d ? SUN : MOON;
  TG.title = TG.ariaLabel = T(d ? 'Белая тема' : 'Тёмная тема', d ? 'Ак тема' : 'Караңгы тема');
}
TG.onclick = () => theme(isDark() ? 'light' : 'dark');
theme();
$('#mg').onchange = e => { const c = e.target.dataset.c; if (c != null) toggleCmp(+c, e.target) };
$('#cbo').onclick = () => { if (CMP.length > 1) openC() };
$('#cbx').onclick = () => { CMP = []; draw(); cmpUI() };
$('#cd').onclick = e => { if (e.target === $('#cd')) return $('#cd').close(); const b = e.target.closest('button'); if (!b) return; if (b.dataset.c2) $('#cd').close(); else if (b.dataset.k) openD(+b.dataset.k); else if (b.dataset.o) openR(+b.dataset.o) };
$('#mo').onclick = e => { e.preventDefault(); $('#nav').classList.remove('open'); openO() };
$('#od').onclick = e => { if (e.target === $('#od')) return $('#od').close(); const b = e.target.closest('button'); if (!b) return; if (b.dataset.oc == 'x') $('#od').close(); else if (b.dataset.oc == 'clr') { ORD = []; saveO(); openO() } else if (b.dataset.re) { const o = ORD.find(x => x.id == b.dataset.re); $('#od').close(); openR(o.k, o) } else if (b.dataset.k) openD(+b.dataset.k) };
$('#flt').onchange = e => { flt[e.target.id] = e.target.type == 'checkbox' ? e.target.checked : e.target.value; lim = 8; draw() };
$('#fx').onclick = () => { for (const k in flt) flt[k] = typeof flt[k] == 'boolean' ? false : ''; $('#q').value = ''; srt = 0; lim = 8; cats(); draw() };
$('#srt').onchange = e => { srt = +e.target.value; draw() };
s == 'ky' ? lang('ky') : (auth(), cats(), draw());

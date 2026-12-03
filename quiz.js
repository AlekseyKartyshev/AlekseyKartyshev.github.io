/* Вопросы составлены по презентациям проекта. Первый вариант в данных — верный. */
const QUIZZES = {
shortsy: [
['Где находится Горная Шория?', 'На юге Кемеровской области', 'На юге Красноярского края', 'На севере Республики Алтай', 'На востоке Хакасии'],
['Почему шорцев называли «кузнецкими татарами»?', 'Они добывали и обрабатывали железо', 'Они добывали и выплавляли медную руду', 'Они изготавливали серебряные украшения', 'Они торговали железом, привезённым из других земель'],
['Что шорские мастера ковали из железа?', 'Инструменты, оружие и посуду', 'Украшения, монеты и застёжки', 'Орудия лова, сети и крючки', 'Замки, ключи и цепи'],
['На каких животных охотились шорцы?', 'На соболя, белку и медведя', 'На лося, кабана и рысь', 'На соболя, лисицу и зайца', 'На белку, оленя и волка'],
['Что собирали женщины и дети в тайге?', 'Кедровые орехи, ягоды и черемшу', 'Грибы, жёлуди и бруснику', 'Кедровые орехи, грибы и шишки хмеля', 'Ягоды, корни сараны и орехи лещины'],
['Что такое талкан?', 'Мука из обжаренного ячменя', 'Мука из обжаренной ржи', 'Каша из варёного овса', 'Лепёшка из пшеничной муки'],
['Когда отмечали Чыл Пажи?', 'В день весеннего равноденствия', 'В день летнего солнцестояния', 'После завершения осенней охоты', 'В начале зимнего промысла']
],
besermyane: [
['Где живут бесермяне?', 'На северо-западе Удмуртии, в бассейне Чепцы', 'На юге Удмуртии, в бассейне Камы', 'На севере Республики Алтай, в бассейне Бии', 'На западе Псковской области, в бассейне Великой'],
['Какие культуры выращивали бесермяне?', 'Рожь, ячмень, овёс и горох', 'Пшеницу, просо, лён и чечевицу', 'Рожь, пшеницу, просо и фасоль', 'Ячмень, гречиху, лён и бобы'],
['Какими ремёслами занимались бесермяне?', 'Ткачеством, шитьём и плотничеством', 'Гончарством, резьбой по кости и ювелирным делом', 'Плавкой железа, ковкой и резьбой по камню', 'Кожевенным делом, гончарством и изготовлением лодок'],
['Почему женский костюм бесермян называли звенящим?', 'Монеты, подвески и браслеты звенели при ходьбе', 'На одежду нашивали медные колокольчики', 'Украшения были сделаны из стеклянных бусин', 'При ходьбе звенели металлические пластины на обуви'],
['Во что традиционно верили бесермяне?', 'В духов природы и домашних покровителей', 'В духов гор и хозяев морских глубин', 'В духов тайги и покровителей морской охоты', 'В духов ветра и хозяев вулканов'],
['Как назывался праздник после уборки урожая?', 'Корбан', 'Пайрам', 'Алхалалалай', 'Чыл Пажи'],
['Какие инструменты звучали на празднике Корбан?', 'Гусли и варган', 'Комус и топшур', 'Бубен и топшур', 'Гусли и свирель']
],
yupik: [
['На побережье какого полуострова живут сибирские эскимосы?', 'Чукотского', 'Камчатского', 'Кольского', 'Таймырского'],
['Какое село названо на слайдах местом проживания сибирских эскимосов?', 'Новое Чаплино', 'Ковран', 'Ноглики', 'Красный Яр'],
['На каких животных охотятся морские охотники?', 'На моржа, тюленя и кита', 'На нерпу, морского котика и белуху', 'На моржа, нерпу и белого медведя', 'На тюленя, морского котика и белугу'],
['Как называются лёгкие кожаные лодки?', 'Байдары', 'Оморочки', 'Плоскодонки', 'Долблёнки'],
['Из каких шкур шьют тёплую одежду?', 'Из оленьих и нерпичьих', 'Из моржовых и соболиных', 'Из оленьих и соболиных', 'Из нерпичьих и медвежьих'],
['Какие жилища описаны на слайдах?', 'Зимние полуземлянки и летние яранги', 'Зимние яранги и летние полуземлянки', 'Зимние чумы и летние землянки', 'Зимние срубные дома и летние чумы'],
['Какой праздник связан с началом морской охоты?', 'Праздник кита', 'Праздник первой рыбы', 'Праздник медведя', 'Праздник окончания сбора урожая']
],
nanaytsy: [
['Где живут нанайцы?', 'В Хабаровском крае вдоль Амура и его притоков', 'В Приморском крае вдоль Уссури и её притоков', 'В Хабаровском крае вдоль реки Амгунь', 'В Сахалинской области вдоль реки Тымь'],
['Какие виды рыб ловят нанайцы?', 'Кету, горбушу, осетра и тайменя', 'Нерку, чавычу, корюшку и навагу', 'Кету, налима, сазана и корюшку', 'Горбушу, хариуса, щуку и сига'],
['Как на слайде называют лёгкие лодки нанайцев?', 'Оморочки', 'Байдары', 'Каяки', 'Берестянки'],
['Кожу каких рыб используют для одежды?', 'Кеты или сазана', 'Нерки или корюшки', 'Осетра или тайменя', 'Горбуши или наваги'],
['Что шьют из рыбьей кожи?', 'Халаты, штаны и обувь', 'Куртки, рукавицы и шапки', 'Жилеты, варежки и пояса', 'Накидки, шарфы и рукавицы'],
['Какие образы встречаются в нанайской вышивке?', 'Рыбы, птицы и звери', 'Растения, солнце и горы', 'Волны, облака и деревья', 'Олени, звёзды и снежинки'],
['Какому животному посвящён один из праздников нанайцев?', 'Медведю', 'Тигру', 'Ворону', 'Лосю']
],
tubalary: [
['Где живут тубалары?', 'В северной части Горного Алтая', 'В южной части Горного Алтая', 'На западе Горной Шории', 'В восточной части Хакасии'],
['Что означает самоназвание «йыш кижи»?', 'Лесные люди', 'Горные охотники', 'Люди большой реки', 'Дети тайги'],
['На каких животных охотились тубалары?', 'На соболя, белку, медведя и копытных', 'На соболя, лисицу, зайца и кабана', 'На белку, рысь, лисицу и лося', 'На медведя, волка, бобра и зайца'],
['Что собирают осенью в кедровых лесах?', 'Шишки, из которых получают орехи', 'Грибы и корни растений', 'Ягоды и лекарственные травы', 'Древесную кору и смолу'],
['Какое занятие связано с получением мёда?', 'Пчеловодство', 'Сбор мёда диких пчёл', 'Выращивание кедра', 'Сбор берёзового сока'],
['В чём состоит обычай «уча»?', 'Охотник делится частью добычи с первым встречным', 'Охотник оставляет часть добычи духу тайги', 'Охотник делит добычу только с участниками охоты', 'Первый встречный помогает охотнику нести добычу'],
['Как называется музыкальный инструмент тубаларов, упомянутый на слайде?', 'Топшур', 'Комус', 'Варган', 'Гусли']
],
vod: [
['Где живут вожане?', 'В Кингисеппском районе Ленинградской области', 'В Печорском районе Псковской области', 'В Гатчинском районе Ленинградской области', 'В Глазовском районе Удмуртии'],
['Какие деревни названы на слайдах местами компактного проживания води?', 'Лужицы и Краколье', 'Сигово и Изборск', 'Пиллово и Сигово', 'Лужицы и Ковран'],
['Какими занятиями традиционно занимались вожане?', 'Рыболовством, гончарным делом и земледелием', 'Рыболовством, ткачеством и бортничеством', 'Земледелием, кузнечным делом и охотой', 'Гончарным делом, охотой и бортничеством'],
['Из чего вожане лепили посуду?', 'Из глины', 'Из бересты', 'Из дерева', 'Из рыбьей кожи'],
['Почему водский язык находится под угрозой исчезновения?', 'На нём говорит очень мало людей, преимущественно старшего поколения', 'На нём говорят главным образом дети', 'У него отсутствует письменная традиция', 'Он сохранился только в названиях деревень'],
['Что из водского фольклора записывали исследователи?', 'Сказки, песни и загадки', 'Легенды, исторические хроники и пословицы', 'Предания, колыбельные и былины', 'Сказки, заговоры и пословицы'],
['Что помогает сохранять культуру води?', 'Музей, языковые курсы и праздники культуры', 'Собрания фольклора, выставки и изучение ремёсел', 'Записи песен, археологические раскопки и выставки', 'Экспедиции, охота и рыбный промысел']
],
nivkhi: [
['Что означает самоназвание «нивх» или «нивхгу»?', 'Человек', 'Лесной охотник', 'Житель реки', 'Человек моря'],
['Где живут нивхи?', 'В Хабаровском крае и на Сахалине', 'В Приморском крае и на Курильских островах', 'В Камчатском крае и на Сахалине', 'В Хабаровском и Приморском краях'],
['Каких животных добывают нивхи помимо рыбы?', 'Тюленей и нерп', 'Моржей и китов', 'Морских котиков и белух', 'Моржей и морских котиков'],
['Что делают из рыбьей кожи и бересты?', 'Обувь, посуду и утварь', 'Одежду, сети и лодки', 'Сумки, шапки и рыболовные сети', 'Обувь, украшения и охотничьи луки'],
['Какое животное нивхи считали священным?', 'Медведя', 'Тигра', 'Ворона', 'Лося'],
['Кто, по верованиям нивхов, есть у зверя, реки и леса?', 'Дух-хозяин', 'Дух предка', 'Дух-проводник', 'Дух-хранитель огня'],
['С чем связаны главные праздники нивхов?', 'С началом путины и морской охоты', 'С окончанием охоты и сбором ягод', 'С наступлением весны и таянием льда', 'С осенним сбором урожая и первым снегом']
],
setu: [
['Как сето называют свою землю?', 'Сетомаа — земля сето', 'Сетомаа — край озёр', 'Сетумаа — земля лесов', 'Сетомаа — дом предков'],
['Где находится музей народа сето, упомянутый на слайде?', 'В деревне Сигово', 'В Изборске', 'В Печорах', 'В Лужицах'],
['Как называется серебряная фибула сето?', 'Сыльг', 'Варган', 'Монисто', 'Топшур'],
['Какие растения традиционно выращивали сето?', 'Лён, рожь и ячмень', 'Лён, овёс и пшеницу', 'Рожь, овёс и горох', 'Ячмень, коноплю и гречиху'],
['Что изготавливали из льняных тканей?', 'Национальные костюмы', 'Скатерти и рыболовные сети', 'Головные уборы и кожаную обувь', 'Пояса и охотничьи сумки'],
['Какое пение характерно для сето согласно слайдам?', 'Многоголосное исполнение рунических песен', 'Одноголосные обрядовые песни', 'Многоголосные песни под гусли', 'Рунические песни только под бубен'],
['Кого называли «певческой матерью сету»?', 'Хилану Таарка', 'Анне Вабарна', 'Дарью Калинину', 'Ольгу Сергееву']
],
udegeytsy: [
['В каких краях живут удэгейцы?', 'В Приморском и Хабаровском', 'В Хабаровском и Камчатском', 'В Приморском и Красноярском', 'В Хабаровском и Алтайском'],
['Какой исследователь называл удэгейцев «лесными людьми»?', 'Владимир Арсеньев', 'Николай Пржевальский', 'Владимир Атласов', 'Григорий Федосеев'],
['На каких животных охотились удэгейцы?', 'На соболя, белку, изюбря и кабана', 'На соболя, лисицу, лося и медведя', 'На белку, зайца, косулю и волка', 'На куницу, рысь, кабаргу и оленя'],
['Какое растение на слайдах называют «корнем жизни»?', 'Женьшень', 'Сарану', 'Черемшу', 'Бадан'],
['Что ещё удэгейцы собирают в тайге?', 'Кедровые орехи, ягоды и лекарственные травы', 'Грибы, коренья и древесную смолу', 'Орехи лещины, грибы и черемшу', 'Ягоды, сарану и берёзовую кору'],
['Как изготавливают оморочку?', 'Выдалбливают из цельного ствола дерева', 'Сшивают из кусков бересты', 'Натягивают кожу на деревянный каркас', 'Собирают из досок и скрепляют гвоздями'],
['Из чего делают традиционную удэгейскую одежду?', 'Из меха, кожи животных и рыбьей кожи', 'Из льна, конопли и шерсти', 'Из бересты, войлока и льна', 'Из оленьей кожи, войлока и сукна']
],
itelmeny: [
['Что означает самоназвание «итэнмэн»?', 'Местный житель, тот, кто здесь живёт', 'Лесной человек', 'Житель морского берега', 'Человек большой реки'],
['Где преимущественно живут ительмены?', 'В Тигильском районе Камчатского края', 'В Мильковском районе Камчатского края', 'В Ольском районе Магаданской области', 'В Провиденском районе Чукотки'],
['Какое село называют «столицей ительменов Камчатки»?', 'Ковран', 'Тигиль', 'Палана', 'Усть-Хайрюзово'],
['Какое занятие названо главным для ительменов?', 'Рыболовство', 'Морской зверобойный промысел', 'Охота на пушного зверя', 'Оленеводство'],
['Как заготавливают рыбу впрок?', 'Вялят, квасят и солят', 'Коптят, сушат и маринуют', 'Варят, коптят и замораживают', 'Сушат, жарят и маринуют'],
['Как называется известный обрядовый праздник ительменов?', 'Алхалалалай', 'Чыл Пажи', 'Пайрам', 'Корбан'],
['Кого изображают в ительменских танцах?', 'Животных и движения лососей', 'Морских охотников и движения волн', 'Охотников, медведей и оленей', 'Птиц, рыбаков и движения лодок']
]
};

let quizNotchObserver;
function renderQuiz(container, slug) {
    if (quizNotchObserver) quizNotchObserver.disconnect();
    const questions = QUIZZES[slug];
    container.replaceChildren();
    if (!questions) return;
    const attempt = window.EthnoProgress?.getAttempt(slug);
    const form = document.createElement('form');
    form.className = 'quiz-form';
    const intro = document.createElement('div'); intro.className = 'quiz-intro';
    const heading = document.createElement('h2'); heading.textContent = 'Что ты запомнил?';
    const hint = document.createElement('p'); hint.textContent = 'Выбери один ответ на каждый вопрос, затем проверь результат.';
    intro.append(heading, hint); form.append(intro);
    const storageNotice = document.createElement('p'); storageNotice.className = 'quiz-storage-notice';
    storageNotice.setAttribute('role', 'status'); intro.append(storageNotice);
    const updateStorageNotice = () => {
        storageNotice.textContent = window.EthnoProgress?.isStorageAvailable()
            ? 'Ответы сохраняются автоматически в этом браузере. Можно вернуться позже и продолжить.'
            : 'Браузер не разрешает сохранение. После закрытия или обновления страницы ответы могут потеряться.';
    };
    updateStorageNotice();
    const progress = document.createElement('p'); progress.className = 'quiz-progress'; progress.setAttribute('aria-live', 'polite');
    form.append(progress);
    questions.forEach((question, index) => {
        const field = document.createElement('fieldset'); field.className = 'quiz-question';
        const legend = document.createElement('legend'); legend.className = 'quiz-legend';
        const number = document.createElement('span'); number.className = 'quiz-number'; number.textContent = String(index + 1).padStart(2, '0');
        const title = document.createElement('span'); title.textContent = question[0];
        legend.append(number, title); field.append(legend);
        const shape = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); shape.classList.add('quiz-shape'); shape.setAttribute('aria-hidden', 'true');
        shape.append(document.createElementNS('http://www.w3.org/2000/svg', 'path'));
        const options = document.createElement('div'); options.className = 'quiz-options';
        // Варианты сдвигаются, чтобы правильный ответ не был всегда первым.
        const choices = question.slice(1).map((text, value) => ({text, value}));
        const shift = (index + slug.length) % choices.length;
        choices.push(...choices.splice(0, shift));
        choices.forEach(choice => {
            const label = document.createElement('label'); label.className = 'quiz-option';
            const input = document.createElement('input'); input.type = 'radio'; input.name = 'question-' + index; input.value = choice.value;
            input.checked = attempt?.answers[index] === choice.value;
            const text = document.createElement('span'); text.textContent = choice.text;
            label.append(input, text); options.append(label);
        });
        const feedback = document.createElement('p'); feedback.className = 'quiz-feedback'; feedback.hidden = true;
        field.append(options, feedback); const wrap = document.createElement('div'); wrap.className = 'quiz-question-wrap'; wrap.append(shape, field); form.append(wrap);
    });
    const result = document.createElement('div'); result.className = 'quiz-result'; result.hidden = true; result.setAttribute('role', 'status');
    const actions = document.createElement('div'); actions.className = 'quiz-actions';
    const submit = document.createElement('button'); submit.className = 'site-button quiz-submit'; submit.type = 'submit'; submit.textContent = 'Проверить ответы';
    const retry = document.createElement('button'); retry.className = 'slide-control'; retry.type = 'button'; retry.textContent = 'Пройти ещё раз'; retry.hidden = true;
    const message = document.createElement('p'); message.className = 'quiz-message'; message.setAttribute('role', 'alert');
    const achievement = document.createElement('a'); achievement.className = 'slide-control'; achievement.href = '#/certificate'; achievement.hidden = true;
    actions.append(submit, retry, achievement); form.append(result, message, actions); container.append(form);
    const updateNotches = () => {
        form.querySelectorAll('.quiz-question').forEach(field => {
            const legend = field.querySelector('.quiz-legend');
            const box = field.parentElement.getBoundingClientRect(), cutout = legend.getBoundingClientRect();
            const width = box.width, height = box.height;
            if (!width || !height) return;
            const left = Math.max(12, cutout.left - box.left - 4);
            const right = Math.min(width - 12, cutout.right - box.left + 4);
            const bottom = Math.max(16, cutout.bottom - box.top + 2);
            const r = Math.max(0, Math.min(12, left - 17, width - right - 17, (right - left) / 4, (height - bottom) / 3));
            const path = `M 16 1 H ${left-r} Q ${left} 1 ${left} ${1+r} V ${bottom-r} Q ${left} ${bottom} ${left+r} ${bottom} H ${right-r} Q ${right} ${bottom} ${right} ${bottom-r} V ${1+r} Q ${right} 1 ${right+r} 1 H ${width-16} Q ${width-1} 1 ${width-1} 16 V ${height-16} Q ${width-1} ${height-1} ${width-16} ${height-1} H 16 Q 1 ${height-1} 1 ${height-16} V 16 Q 1 1 16 1 Z`;
            field.parentElement.querySelector('.quiz-shape path').setAttribute('d', path);
        });
    };
    if (typeof ResizeObserver !== 'undefined') {
        quizNotchObserver = new ResizeObserver(updateNotches);
        form.querySelectorAll('.quiz-question, .quiz-legend').forEach(element => quizNotchObserver.observe(element));
    }
    requestAnimationFrame(updateNotches);
    const updateProgress = () => { const count = form.querySelectorAll('input:checked').length; progress.textContent = 'Отвечено: ' + count + ' из ' + questions.length; };
    const saveAttempt = submitted => {
        const answers = questions.map((_, index) => {
            const selected = form.querySelector('input[name="question-' + index + '"]:checked');
            return selected ? Number(selected.value) : null;
        });
        window.EthnoProgress?.saveAttempt(slug, answers, submitted);
        updateStorageNotice();
    };
    form.addEventListener('change', () => { updateProgress(); message.textContent = ''; saveAttempt(false); }); updateProgress();
    const showResult = (restoring = false) => {
        const fields = [...form.querySelectorAll('fieldset')];
        const missing = fields.find(field => !field.querySelector('input:checked'));
        if (missing) { message.textContent = 'Ответь на все вопросы, чтобы увидеть результат.'; missing.querySelector('input').focus(); return; }
        let score = 0;
        fields.forEach((field, index) => {
            const selected = field.querySelector('input:checked'); const correct = selected.value === '0'; if (correct) score++;
            field.querySelectorAll('input').forEach(input => { input.disabled = true; if (input.value === '0') input.closest('label').classList.add('is-correct'); else if (input.checked) input.closest('label').classList.add('is-wrong'); });
            const feedback = field.querySelector('.quiz-feedback'); feedback.hidden = false; feedback.textContent = correct ? 'Твой ответ верный.' : 'Твой ответ неверный. Правильный ответ: ' + questions[index][1] + '.'; feedback.classList.toggle('is-wrong', !correct);
        });
        const ratio = score / questions.length;
        result.classList.add(ratio >= 0.8 ? 'is-high' : ratio >= 0.5 ? 'is-medium' : 'is-low');
        result.hidden = false; result.textContent = 'Результат: ' + score + ' из ' + questions.length + '. ' + (score === questions.length ? 'Отлично! Все ответы верны.' : 'Посмотри ответы ниже и попробуй ещё раз.');
        if (window.EthnoProgress) {
            if (!restoring) saveAttempt(true);
            if (!restoring) EthnoProgress.saveResult(slug, score);
            const perfect = EthnoProgress.perfectCount();
            updateStorageNotice();
            achievement.hidden = false;
            achievement.textContent = EthnoProgress.isComplete() ? 'Получить именной сертификат' : 'На максимальный балл: ' + perfect + ' из ' + Object.keys(QUIZZES).length;
        }
        submit.hidden = true; retry.hidden = false; message.textContent = ''; result.tabIndex = -1;
        if (!restoring) result.focus();
    };
    form.addEventListener('submit', event => {
        event.preventDefault();
        showResult();
    });
    if (attempt?.submitted) showResult(true);
    retry.addEventListener('click', () => {
        window.EthnoProgress?.saveAttempt(slug, questions.map(() => null));
        renderQuiz(container, slug); container.querySelector('h2').tabIndex = -1; container.querySelector('h2').focus();
    });
}

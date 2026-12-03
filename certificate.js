/* Certificates are drawn locally; console previews never change quiz progress. */
(() => {
    'use strict';
    const STORAGE_KEY = 'ethnokarta.progress.v1';
    const DEFAULT_NAME = 'Фамилия Имя';
    const TEMPLATE_URL = new URL('assets/certificate-template.png', document.currentScript.src).href;
    const $ = id => document.getElementById(id);
    let peoples = [], state = { results: {}, attempts: {}, name: '', nameDraft: '' }, storageAvailable = true;
    let previewMode = false, previewName = '', certificateCanvas = null, certificateName = '';
    let generation = 0, templatePromise;

    function cleanName(value) {
        return typeof value === 'string' ? value.replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g, '').trim().replace(/\s+/g, ' ') : '';
    }

    function validName(name) {
        return name.length <= 80 && name.split(' ').length >= 2 && /^[\p{L}\p{M}]+(?:[ '\u2019\u02bc-][\p{L}\p{M}]+)*$/u.test(name);
    }

    function readState() {
        let raw;
        try { raw = localStorage.getItem(STORAGE_KEY); }
        catch { storageAvailable = false; return state; }
        try {
            const stored = JSON.parse(raw);
            const name = cleanName(stored?.name);
            const next = {
                results: {}, attempts: {}, name: validName(name) ? name : '',
                nameDraft: typeof stored?.nameDraft === 'string' ? stored.nameDraft.slice(0, 80) : (validName(name) ? name : '')
            };
            for (const { slug } of peoples) {
                const result = stored?.results?.[slug];
                if (result && Number.isInteger(result.score) && result.score >= 0 && result.score <= QUIZZES[slug].length && result.total === QUIZZES[slug].length && typeof result.completedAt === 'string' && Number.isFinite(Date.parse(result.completedAt))) {
                    next.results[slug] = { score: result.score, total: result.total, completedAt: result.completedAt };
                }
                const attempt = stored?.attempts?.[slug];
                if (attempt && Array.isArray(attempt.answers) && attempt.answers.length === QUIZZES[slug].length &&
                    attempt.answers.every((answer, index) => answer === null || (Number.isInteger(answer) && answer >= 0 && answer < QUIZZES[slug][index].length - 1))) {
                    next.attempts[slug] = {
                        answers: attempt.answers.slice(),
                        submitted: attempt.submitted === true && attempt.answers.every(answer => answer !== null)
                    };
                }
            }
            return next;
        } catch { return { results: {}, attempts: {}, name: '', nameDraft: '' }; }
    }

    function persist() {
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); storageAvailable = true; }
        catch { storageAvailable = false; }
        return storageAvailable;
    }

    function getAttempt(slug) {
        if (storageAvailable) state = readState();
        const attempt = state.attempts[slug];
        return attempt ? { answers: attempt.answers.slice(), submitted: attempt.submitted } : null;
    }

    function saveAttempt(slug, answers, submitted = false) {
        if (!Object.hasOwn(QUIZZES, slug) || !Array.isArray(answers) || answers.length !== QUIZZES[slug].length ||
            !answers.every((answer, index) => answer === null || (Number.isInteger(answer) && answer >= 0 && answer < QUIZZES[slug][index].length - 1))) return false;
        if (storageAvailable) state = readState();
        state.attempts[slug] = { answers: answers.slice(), submitted: submitted && answers.every(answer => answer !== null) };
        const saved = persist();
        updateSummary();
        return saved;
    }

    function completedCount() { return peoples.filter(({ slug }) => state.results[slug]).length; }
    function isTestComplete(slug) { return Object.hasOwn(state.results, slug); }
    function perfectCount() { return peoples.filter(({ slug }) => state.results[slug]?.score === QUIZZES[slug].length).length; }
    function hasProgress() {
        return completedCount() > 0 || Object.values(state.attempts).some(attempt => attempt.answers.some(answer => answer !== null));
    }
    function isComplete() { return peoples.length > 0 && perfectCount() === peoples.length; }
    function canGenerate() { return previewMode || isComplete(); }
    function updateSummary() {
        const count = perfectCount();
        $('courseProgressText').textContent = 'На максимальный балл: ' + count + ' из ' + peoples.length + (isComplete() ? '. Твой сертификат уже доступен!' : '. Для сертификата реши все тесты без ошибок.');
        $('courseProgressBar').max = peoples.length;
        $('courseProgressBar').value = count;
        $('courseCertificateLink').textContent = isComplete() ? 'Получить сертификат' : 'Мой прогресс';
        $('certificateStorageNotice').hidden = storageAvailable;
        for (const id of ['courseProgressReset', 'certificateProgressReset']) {
            const button = $(id);
            if (button) button.disabled = !hasProgress();
        }
    }

    function resetProgress() {
        if (!window.confirm('Сбросить все результаты тестов и сохранённые ответы? Начатые тесты тоже будут очищены. Отменить сброс будет нельзя.')) return;
        if (storageAvailable) state = readState();
        const previous = state;
        state = { ...state, results: {}, attempts: {} };
        const saved = persist();
        if (!saved) state = previous;
        if (saved) {
            leaveCertificate();
            updateSummary();
            window.dispatchEvent(new Event('ethnokarta:progress'));
            window.dispatchEvent(new Event('ethnokarta:reset'));
            if (!$('certificatePage').hidden) render();
        } else updateSummary();
        for (const id of ['courseResetStatus', 'certificateResetStatus']) {
            const notice = $(id);
            if (notice) notice.textContent = saved
                ? 'Результаты и сохранённые ответы сброшены. Можно начать заново.'
                : 'Не удалось сбросить результаты: браузер не разрешает изменить сохранения. Попробуйте ещё раз.';
        }
    }

    function saveResult(slug, score) {
        if (!peoples.some(people => people.slug === slug) || !Number.isInteger(score) || score < 0 || score > QUIZZES[slug].length) return completedCount();
        if (storageAvailable) state = readState();
        const wasComplete = isComplete();
        const previous = state.results[slug];
        state.results[slug] = {
            score: Math.max(previous?.score ?? 0, score), total: QUIZZES[slug].length,
            completedAt: !previous || score > previous.score ? new Date().toISOString() : previous.completedAt
        };
        persist(); updateSummary();
        window.dispatchEvent(new Event('ethnokarta:progress'));
        if (!wasComplete && isComplete()) requestAnimationFrame(() => openDialog());
        return completedCount();
    }

    function loadTemplate() {
        if (!templatePromise) templatePromise = new Promise((resolve, reject) => {
            const image = new Image();
            image.onload = () => resolve(image);
            image.onerror = () => {
                templatePromise = null;
                reject(new Error('Не удалось загрузить шаблон сертификата. Обнови страницу и попробуй ещё раз.'));
            };
            image.src = TEMPLATE_URL;
        });
        return templatePromise;
    }

    function completionDate() {
        return previewMode ? new Date() : new Date(Math.max(...peoples.map(({ slug }) => Date.parse(state.results[slug].completedAt))));
    }

    async function makeCertificate(name, date) {
        const image = await loadTemplate();
        await document.fonts.ready;
        const canvas = document.createElement('canvas');
        // Coordinates use the supplied 1491 × 1055 design, independent of file size.
        canvas.width = image.naturalWidth * 2;
        canvas.height = image.naturalHeight * 2;
        const ctx = canvas.getContext('2d');
        if (!ctx) throw new Error('В этом браузере недоступна генерация изображения.');
        ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
        ctx.scale(canvas.width / 1491, canvas.height / 1055);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'alphabetic';
        ctx.fillStyle = '#103e2b';
        let size = 56;
        do { ctx.font = `bold ${size}px Georgia, 'Times New Roman', serif`; }
        while (ctx.measureText(name).width > 1050 && --size > 14);
        ctx.fillText(name, 745.5, 446);
        ctx.fillStyle = '#151d17';
        ctx.font = "28px Georgia, 'Times New Roman', serif";
        ctx.fillText(new Intl.DateTimeFormat('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' }).format(date), 1175, 833);
        canvas.setAttribute('role', 'img');
        canvas.setAttribute('aria-label', 'Сертификат проекта «Этнокарта»: ' + name);
        return canvas;
    }

    function clearDocument() {
        generation++;
        certificateCanvas = null;
        certificateName = '';
        $('certificateDocument').replaceChildren();
        $('certificateDocument').hidden = true;
        $('certificateActions').hidden = true;
        $('certificateRenderError').textContent = '';
    }

    async function showCertificate(name) {
        clearDocument();
        const current = generation;
        $('certificateRenderError').textContent = 'Создаём сертификат…';
        try {
            const canvas = await makeCertificate(name, completionDate());
            if (current !== generation || !canGenerate()) return null;
            certificateCanvas = canvas;
            certificateName = name;
            $('certificateDocument').replaceChildren(canvas);
            $('certificateDocument').hidden = false;
            $('certificateActions').hidden = false;
            $('certificateRenderError').textContent = '';
            return canvas;
        } catch (error) {
            if (current === generation) $('certificateRenderError').textContent = error.message;
            return null;
        }
    }

    function openDialog() {
        if (!canGenerate()) return false;
        if (location.hash !== '#/certificate') {
            window.addEventListener('hashchange', () => openDialog(), { once: true });
            location.hash = '#/certificate';
            return true;
        }
        $('certificateName').value = previewMode ? previewName : state.nameDraft;
        $('certificateName').removeAttribute('aria-invalid');
        $('certificateNameError').textContent = '';
        if (!$('certificateDialog').open) $('certificateDialog').showModal();
        $('certificateName').focus();
        return true;
    }

    function useDefaultNameOnClose() {
        if (location.hash !== '#/certificate' || !canGenerate()) return;
        if (previewMode) {
            if (validName(previewName)) return;
            previewName = DEFAULT_NAME;
        } else {
            if (storageAvailable) state = readState();
            if (!isComplete() || state.name) return;
            state.name = DEFAULT_NAME;
            if (!state.nameDraft) state.nameDraft = DEFAULT_NAME;
            persist();
        }
        render();
    }

    function render() {
        updateSummary();
        $('certificateStatus').textContent = isComplete()
            ? 'Все ' + peoples.length + ' тестов решены на максимальный балл! Получи сертификат и укажи имя и фамилию. Если закрыть окно, на сертификате будет «Фамилия Имя» — это можно изменить позже.'
            : 'На максимальный балл решено ' + perfectCount() + ' из ' + peoples.length + ' тестов. Для сертификата нужно правильно ответить на каждый вопрос во всех тестах. Можно повторять попытки — сохраняется лучший результат.';
        $('certificatePreviewNotice').hidden = !previewMode;
        $('certificateChecklist').replaceChildren();
        for (const { slug, name } of peoples) {
            const result = state.results[slug];
            const link = document.createElement('a'); link.href = '#/test/' + slug;
            link.className = 'certificate-test' + (result?.score === QUIZZES[slug].length ? ' is-complete' : '');
            const title = document.createElement('span'); title.textContent = name;
            const status = document.createElement('span'); status.textContent = result ? 'Лучший результат · ' + result.score + ' из ' + result.total : 'Пройти тест';
            link.append(title, status); $('certificateChecklist').append(link);
        }
        $('certificateOpen').hidden = !canGenerate();
        $('certificateOpen').textContent = (previewMode ? previewName : state.name) ? 'Изменить имя' : 'Получить сертификат';
        clearDocument();
        const name = previewMode ? previewName : state.name;
        if (canGenerate() && name) void showCertificate(name);
    }

    function leaveCertificate() {
        previewMode = false;
        previewName = '';
        if ($('certificateDialog').open) $('certificateDialog').close();
        clearDocument();
    }

    async function previewCertificate(firstName = '', lastName = '') {
        const name = cleanName([firstName, lastName].filter(Boolean).join(' '));
        if (name && !validName(name)) throw new Error('Укажи имя и фамилию (до 80 символов).');
        previewMode = true;
        previewName = name;
        if (location.hash !== '#/certificate') {
            await new Promise(resolve => {
                window.addEventListener('hashchange', resolve, { once: true });
                location.hash = '#/certificate';
            });
        }
        render();
        if (!previewName) { openDialog(); return null; }
        const canvas = await showCertificate(previewName);
        if (canvas) $('certificateDocument').scrollIntoView({ block: 'center', behavior: 'smooth' });
        return canvas;
    }

    function init(list) {
        peoples = list;
        state = readState(); updateSummary();
        for (const id of ['courseProgressReset', 'certificateProgressReset']) $(id)?.addEventListener('click', resetProgress);
        $('certificateOpen').addEventListener('click', openDialog);
        $('certificateClose').addEventListener('click', () => $('certificateDialog').close());
        $('certificateDialog').addEventListener('close', useDefaultNameOnClose);
        $('certificateName').addEventListener('input', () => {
            if (previewMode) { previewName = $('certificateName').value; return; }
            if (storageAvailable) state = readState();
            state.nameDraft = $('certificateName').value.slice(0, 80);
            persist(); updateSummary();
        });
        $('certificateForm').addEventListener('submit', async event => {
            event.preventDefault();
            if (!canGenerate()) { $('certificateDialog').close(); render(); return; }
            const name = cleanName($('certificateName').value);
            if (!validName(name)) {
                $('certificateNameError').textContent = 'Введи имя и фамилию, разделённые пробелом (до 80 символов). Допустимы буквы, дефисы и апострофы.';
                $('certificateName').setAttribute('aria-invalid', 'true'); $('certificateName').focus(); return;
            }
            if (previewMode) previewName = name;
            else { if (storageAvailable) state = readState(); state.name = name; state.nameDraft = name; persist(); updateSummary(); }
            $('certificateDialog').close();
            if (location.hash !== '#/certificate') {
                await new Promise(resolve => {
                    window.addEventListener('hashchange', resolve, { once: true });
                    location.hash = '#/certificate';
                });
            }
            const canvas = await showCertificate(name);
            if (canvas) {
                $('certificateDocument').tabIndex = -1; $('certificateDocument').focus({ preventScroll: true });
                $('certificateDocument').scrollIntoView({ block: 'center', behavior: 'smooth' });
                $('certificateOpen').textContent = 'Изменить имя';
            }
        });
        $('certificateDownload').addEventListener('click', async () => {
            if (!canGenerate() || !certificateCanvas) return;
            const canvas = certificateCanvas, name = certificateName;
            try {
                const blob = await new Promise((resolve, reject) => canvas.toBlob(value => value ? resolve(value) : reject(new Error('Не удалось сохранить сертификат. Попробуй ещё раз.')), 'image/png'));
                const url = URL.createObjectURL(blob);
                const link = document.createElement('a'); link.href = url;
                link.download = 'Этнокарта — ' + name + '.png';
                document.body.append(link); link.click(); link.remove();
                setTimeout(() => URL.revokeObjectURL(url), 30000);
            } catch { $('certificateRenderError').textContent = 'Не удалось скачать PNG. Открой сайт через локальный сервер или воспользуйся печатью в PDF.'; }
        });
        $('certificatePrint').addEventListener('click', () => { if (canGenerate() && certificateCanvas) window.print(); });
        window.addEventListener('storage', event => {
            if (event.key !== STORAGE_KEY && event.key !== null) return;
            const hadProgress = hasProgress();
            state = readState(); updateSummary();
            window.dispatchEvent(new Event('ethnokarta:progress'));
            if (hadProgress && !hasProgress()) window.dispatchEvent(new Event('ethnokarta:reset'));
            if (!canGenerate() && $('certificateDialog').open) $('certificateDialog').close();
            if (!$('certificatePage').hidden) render();
        });
    }

    window.EthnoProgress = { init, saveResult, getAttempt, saveAttempt, completedCount, perfectCount, isComplete, isTestComplete, isStorageAvailable: () => storageAvailable, render, leaveCertificate };
    window.previewCertificate = previewCertificate;
})();

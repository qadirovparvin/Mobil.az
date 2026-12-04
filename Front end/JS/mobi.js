/**
 * Mobi — Mobilim.az AI köməkçisinin frontend məntiqi.
 * Söhbət tarixçəsi sessionStorage-da saxlanılır (səhifə yenilənəndə qalır).
 */
(function () {
  'use strict';

  const API_BASE = window.API_URL || 'http://localhost:5000/api';
  const STORAGE_KEY = 'mobi_history_v1';
  const MAX_HISTORY = 20;

  const el = {
    messages: document.getElementById('mobiMessages'),
    chips: document.getElementById('mobiChips'),
    form: document.getElementById('mobiForm'),
    input: document.getElementById('mobiInput'),
    send: document.getElementById('mobiSend'),
    clear: document.getElementById('mobiClear'),
    modeLabel: document.getElementById('mobiModeLabel'),
    avatar: document.getElementById('mobiAvatar')
  };

  if (!el.messages || !el.form) return;

  // ── Dillər ───────────────────────────────────────────────────────────
  const I18N = {
    AZ: {
      tag: 'Mobilim.az-ın AI köməkçisi',
      online: '24/7 onlayn',
      modeAi: 'AI köməkçi',
      modeBasic: 'Sadə rejim',
      placeholder: 'Sualını yaz... (məs: Necə elan yerləşdirim?)',
      greeting: 'Salam, mən Mobi! 👋\nMobilim.az ilə bağlı hər sualı ver — elan yerləşdirmə, paketlər, qaydalar, təhlükəsizlik... 24/7 buradayam 🙂',
      chips: [
        'Necə elan yerləşdirim?',
        'Paketlər nə qədərdir?',
        'Elanım niyə silindi?',
        'Mağazalar nə vaxt açılacaq?',
        'Dəstəklə necə əlaqə saxlayım?'
      ],
      human: 'İnsan dəstəyi: 09:00–21:00 · info@mobilim.az',
      facts: ['Elan yerləşdirmə', 'Paketlər və tanıtım', 'Qaydalar və təhlükəsizlik', 'Mağazalar'],
      error: 'Bağlantı xətası oldu. Yenidən cəhd edin və ya bizə yaz: info@mobilim.az',
      note: 'Mobi AI-dır — bəzən səhv edə bilər. Vacib məsələlərdə komandamıza yaz.'
    },
    ENG: {
      tag: 'AI assistant of Mobilim.az',
      online: 'Online 24/7',
      modeAi: 'AI assistant',
      modeBasic: 'Basic mode',
      placeholder: 'Type your question... (e.g. How do I post a listing?)',
      greeting: 'Hi, I am Mobi! 👋\nAsk me anything about Mobilim.az — posting listings, packages, rules, safety... I am here 24/7 🙂',
      chips: [
        'How do I post a listing?',
        'What do packages cost?',
        'Why was my listing removed?',
        'When will stores open?',
        'How to contact support?'
      ],
      human: 'Human support: 09:00–21:00 · info@mobilim.az',
      facts: ['Posting listings', 'Packages & promotion', 'Rules & safety', 'Stores'],
      error: 'Connection error. Please try again or write to us: info@mobilim.az',
      note: 'Mobi is an AI — it can make mistakes. For important matters contact our team.'
    },
    RUS: {
      tag: 'AI-помощник Mobilim.az',
      online: 'Онлайн 24/7',
      modeAi: 'AI-помощник',
      modeBasic: 'Простой режим',
      placeholder: 'Напишите вопрос... (напр.: Как разместить объявление?)',
      greeting: 'Привет, я Mobi! 👋\nСпрашивайте о Mobilim.az — объявления, пакеты, правила, безопасность... Я на связи 24/7 🙂',
      chips: [
        'Как разместить объявление?',
        'Сколько стоят пакеты?',
        'Почему удалили моё объявление?',
        'Когда откроются магазины?',
        'Как связаться с поддержкой?'
      ],
      human: 'Поддержка: 09:00–21:00 · info@mobilim.az',
      facts: ['Размещение объявлений', 'Пакеты и продвижение', 'Правила и безопасность', 'Магазины'],
      error: 'Ошибка соединения. Попробуйте снова или напишите нам: info@mobilim.az',
      note: 'Mobi — это ИИ и он может ошибаться. По важным вопросам пишите команде.'
    }
  };

  const currentLang = () => {
    let lang = 'AZ';
    try { lang = (localStorage.getItem('lang') || 'AZ').toUpperCase(); } catch (_) {}
    return I18N[lang] ? lang : 'AZ';
  };
  const t = () => I18N[currentLang()];

  // ── Tarixçə ──────────────────────────────────────────────────────────
  const loadHistory = () => {
    try { return JSON.parse(sessionStorage.getItem(STORAGE_KEY) || '[]'); } catch (_) { return []; }
  };
  const saveHistory = (history) => {
    try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify(history.slice(-MAX_HISTORY))); } catch (_) {}
  };

  let history = loadHistory();

  // ── Render ───────────────────────────────────────────────────────────
  const scrollDown = () => { el.messages.scrollTop = el.messages.scrollHeight; };

  const addBubble = (role, text) => {
    const div = document.createElement('div');
    div.className = `mobi-msg ${role === 'user' ? 'user' : 'bot'}`;
    div.textContent = text;
    el.messages.appendChild(div);
    scrollDown();
    return div;
  };

  const addTyping = () => {
    const div = document.createElement('div');
    div.className = 'mobi-msg bot typing';
    div.id = 'mobiTyping';
    div.append(...[0, 1, 2].map(() => document.createElement('span')));
    el.messages.appendChild(div);
    scrollDown();
  };
  const removeTyping = () => {
    const node = document.getElementById('mobiTyping');
    if (node) node.remove();
  };

  const renderChips = () => {
    if (!el.chips) return;
    el.chips.replaceChildren();
    t().chips.forEach((chip) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mobi-chip';
      btn.textContent = chip;
      btn.addEventListener('click', () => {
        el.input.value = chip;
        el.form.requestSubmit();
      });
      el.chips.appendChild(btn);
    });
  };

  const applyTexts = () => {
    const lang = t();
    el.input.placeholder = lang.placeholder;
    document.querySelector('[data-mobi-i18n="note"]').textContent = lang.note;
    const tagEl = document.querySelector('[data-mobi-i18n="tag"]');
    if (tagEl) tagEl.textContent = lang.tag;
    const onlineEl = document.querySelector('[data-mobi-i18n="online"]');
    if (onlineEl) onlineEl.textContent = lang.online;
    const humanEl = document.querySelector('[data-mobi-i18n="human"]');
    if (humanEl) humanEl.textContent = lang.human;
    for (let i = 1; i <= 4; i++) {
      const factEl = document.querySelector(`[data-mobi-i18n="fact${i}"]`);
      if (factEl && lang.facts && lang.facts[i - 1]) factEl.textContent = lang.facts[i - 1];
    }
    document.documentElement.lang = currentLang() === 'ENG' ? 'en' : currentLang() === 'RUS' ? 'ru' : 'az';
    renderChips();
  };

  // ── Göndərmə ─────────────────────────────────────────────────────────
  let isSending = false;

  const sendMessage = async (rawText) => {
    const text = String(rawText || '').trim();
    if (!text || isSending) return;

    isSending = true;
    el.send.disabled = true;
    addBubble('user', text);
    history.push({ role: 'user', content: text });
    saveHistory(history);
    el.input.value = '';
    autoResize();
    addTyping();

    try {
      const res = await fetch(`${API_BASE}/support/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history.slice(-12), lang: currentLang() })
      });
      const data = await res.json().catch(() => ({}));

      removeTyping();

      if (!res.ok || !data.success) {
        const msg = (res.status === 429 && data.message)
          ? data.message
          : (data.message || t().error);
        addBubble('bot', msg);
        return;
      }

      addBubble('bot', data.reply);
      history.push({ role: 'assistant', content: data.reply });
      saveHistory(history);

      if (el.modeLabel) {
        if (data.mode === 'basic') {
          el.modeLabel.textContent = t().modeBasic;
          el.modeLabel.classList.add('mobi-mode-basic');
        } else {
          el.modeLabel.textContent = t().modeAi;
          el.modeLabel.classList.remove('mobi-mode-basic');
        }
      }
    } catch (err) {
      removeTyping();
      addBubble('bot', t().error);
    } finally {
      isSending = false;
      el.send.disabled = !el.input.value.trim();
      el.input.focus();
    }
  };

  // ── Textarea avto-böyümə + Enter ─────────────────────────────────────
  const autoResize = () => {
    el.input.style.height = 'auto';
    el.input.style.height = `${Math.min(el.input.scrollHeight, 130)}px`;
  };

  el.input.addEventListener('input', () => {
    autoResize();
    el.send.disabled = !el.input.value.trim() || isSending;
  });

  el.input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      el.form.requestSubmit();
    }
  });

  el.form.addEventListener('submit', (e) => {
    e.preventDefault();
    sendMessage(el.input.value);
  });

  el.clear.addEventListener('click', () => {
    history = [];
    saveHistory(history);
    el.messages.replaceChildren();
    addBubble('bot', t().greeting);
  });

  // ── Başlanğıc ────────────────────────────────────────────────────────
  applyTexts();

  if (history.length) {
    history.forEach((msg) => addBubble(msg.role === 'assistant' ? 'bot' : 'user', msg.content));
  } else {
    addBubble('bot', t().greeting);
  }

  // Mobi rejimi — statusu göstər (AI / sadə FAQ)
  fetch(`${API_BASE}/support/status`)
    .then((r) => r.json())
    .then((data) => {
      if (data && data.success && el.modeLabel) {
        if (data.mode === 'basic') {
          el.modeLabel.textContent = t().modeBasic;
          el.modeLabel.classList.add('mobi-mode-basic');
        } else {
          el.modeLabel.textContent = t().modeAi;
        }
      }
    })
    .catch(() => {});

  // Real 3D mascot şəkli varsa SVG-ni əvəz et (images/mobi.png)
  const probe = new Image();
  probe.onload = () => {
    if (el.avatar) {
      el.avatar.replaceChildren();
      const img = document.createElement('img');
      img.src = probe.src;
      img.alt = 'Mobi';
      img.style.width = '100%';
      img.style.height = '100%';
      img.style.objectFit = 'contain';
      el.avatar.appendChild(img);
    }
  };
  probe.src = 'images/mobi.png';
})();

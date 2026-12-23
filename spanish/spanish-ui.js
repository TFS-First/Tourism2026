// Shared interactive helpers for Tourism 2026 Spanish Course
(() => {
  const normalize = (str) =>
    (str || '')
      .toString()
      .trim()
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[¿?¡!.,;:()"]/g, '')
      .replace(/\s+/g, ' ');

  window.SpanishCourse = {
    normalize,

    // Check a single choice button group
    selectChoice(btn, isCorrect, feedbackId, explanation) {
      const group = btn.closest('[data-choice-group]');
      if (!group) return;
      group.querySelectorAll('button').forEach((b) => {
        b.classList.remove(
          'bg-emerald-600', 'text-white', 'border-emerald-700',
          'bg-rose-600', 'border-rose-700', 'ring-2', 'ring-emerald-300', 'ring-rose-300'
        );
        b.classList.add('bg-white', 'text-slate-800', 'border-slate-300');
      });
      btn.classList.remove('bg-white', 'text-slate-800', 'border-slate-300');
      if (isCorrect) {
        btn.classList.add('bg-emerald-600', 'text-white', 'border-emerald-700', 'ring-2', 'ring-emerald-300');
      } else {
        btn.classList.add('bg-rose-600', 'text-white', 'border-rose-700', 'ring-2', 'ring-rose-300');
      }
      const fb = document.getElementById(feedbackId);
      if (fb) {
        fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-900', 'border-emerald-300', 'bg-rose-50', 'text-rose-900', 'border-rose-300');
        if (isCorrect) {
          fb.classList.add('bg-emerald-50', 'text-emerald-900', 'border-emerald-300');
          fb.innerHTML = `<strong>✅ إجابة صحيحة!</strong> ${explanation || ''}`;
        } else {
          fb.classList.add('bg-rose-50', 'text-rose-900', 'border-rose-300');
          fb.innerHTML = `<strong>❌ جرّب تاني:</strong> ${explanation || 'راجع القاعدة بالأعلى وحاول مرة أخرى.'}`;
        }
      }
    },

    // Check a text input against accepted answers (pipe-separated)
    checkInput(inputId, feedbackId, acceptedPipe, explanation) {
      const input = document.getElementById(inputId);
      const fb = document.getElementById(feedbackId);
      if (!input || !fb) return;
      const val = normalize(input.value);
      const accepted = acceptedPipe.split('|').map(normalize);
      const ok = val.length > 0 && accepted.includes(val);

      input.classList.remove('border-emerald-500', 'bg-emerald-50', 'border-rose-500', 'bg-rose-50');
      fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-900', 'border-emerald-300', 'bg-rose-50', 'text-rose-900', 'border-rose-300');

      if (ok) {
        input.classList.add('border-emerald-500', 'bg-emerald-50');
        fb.classList.add('bg-emerald-50', 'text-emerald-900', 'border-emerald-300');
        fb.innerHTML = `<strong>✅ ممتاز!</strong> الإجابة المعتمدة: <span dir="ltr" class="font-bold">${acceptedPipe.split('|')[0]}</span> — ${explanation || ''}`;
      } else {
        input.classList.add('border-rose-500', 'bg-rose-50');
        fb.classList.add('bg-rose-50', 'text-rose-900', 'border-rose-300');
        fb.innerHTML = `<strong>💡 الإجابة الصحيحة:</strong> <span dir="ltr" class="font-bold">${acceptedPipe.split('|')[0]}</span> — ${explanation || ''}`;
      }
    },

    // Reveal answer for any element
    revealBlock(id) {
      const el = document.getElementById(id);
      if (el) el.classList.toggle('hidden');
    },

    // Reveal all answers in a container
    revealAll(containerSelector) {
      const root = document.querySelector(containerSelector) || document;
      root.querySelectorAll('[data-answer-box]').forEach((el) => {
        el.classList.remove('hidden');
      });
    },

    // Hide all answers in a container
    hideAll(containerSelector) {
      const root = document.querySelector(containerSelector) || document;
      root.querySelectorAll('[data-answer-box]').forEach((el) => {
        el.classList.add('hidden');
      });
    },

    // Filter terminology/vocab cards by search text
    filterCards(inputEl, itemSelector) {
      const q = normalize(inputEl.value);
      document.querySelectorAll(itemSelector).forEach((card) => {
        const text = normalize(card.textContent);
        card.style.display = !q || text.includes(q) ? '' : 'none';
      });
    }
  };

  // Inject an easy-to-use one-click navigation bar across all Spanish pages
  window.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('header.course-header');
    if (!header || document.getElementById('spanish-quick-nav')) return;
    const current = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
    const links = [
      { href: 'index.html', label: '🏠 الرئيسية وخريطة الامتحان' },
      { href: 'grammar-ser-estar-hay.html', label: '⚖️ Ser / Estar / Hay والأفعال' },
      { href: 'grammar-interrogatives-order.html', label: '❓ الاستفهام والترتيب' },
      { href: 'unit-22-alimentos.html', label: '🍊 الوحدة 22: الأغذية' },
      { href: 'unit-36-hotel.html', label: '🏨 الوحدة 36: الفندق' },
      { href: 'terminology.html', label: '🏺 المصطلحات (٣٤)' },
      { href: 'essays-history-gods.html', label: '👑 المقالي والآلهة (جملة بجملة)' }
    ];
    const bar = document.createElement('nav');
    bar.id = 'spanish-quick-nav';
    bar.setAttribute('aria-label', 'التنقل السريع بين دروس الإسباني');
    bar.className = 'bg-white/95 border-b border-amber-200 shadow-sm';
    bar.innerHTML = `<div class="max-w-7xl mx-auto px-3 sm:px-6 py-2 flex items-center gap-2 overflow-x-auto">${links.map(l => {
      const active = current === l.href;
      return `<a href="${l.href}" class="whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-extrabold transition border ${active ? 'bg-amber-600 text-white border-amber-700 shadow-sm' : 'bg-amber-50/70 text-slate-800 border-amber-200 hover:bg-amber-100'}">${l.label}</a>`;
    }).join('')}</div>`;
    header.insertAdjacentElement('afterend', bar);
  });
})();

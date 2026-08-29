// MovieHub client helpers (loaded globally on every page).

// Theme toggle (sync with localStorage).
function toggleTheme() {
  var isDark = document.documentElement.classList.toggle('dark');
  try {
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  } catch (e) {}
}

// Toast notifications.
function showToast(type, message) {
  var c = document.getElementById('toast-container');
  if (!c) return;
  var palette = {
    success: 'border-emerald-500/40 bg-emerald-500/15 text-emerald-200',
    error: 'border-rose-500/40 bg-rose-500/15 text-rose-200',
    info: 'border-sky-500/40 bg-sky-500/15 text-sky-200'
  };
  var el = document.createElement('div');
  el.className = 'glass rounded-xl border px-4 py-3 text-sm shadow-xl animate-toast ' + (palette[type] || palette.info);
  el.textContent = message;
  c.appendChild(el);
  setTimeout(function () {
    el.style.opacity = '0';
    setTimeout(function () {
      el.remove();
    }, 300);
  }, 3800);
}

// Live search suggestions for any #search-input.
function initSearchSuggestions() {
  var input = document.getElementById('search-input');
  var box = document.getElementById('search-suggestions');
  if (!input || !box) return;
  var t;
  input.addEventListener('input', function () {
    clearTimeout(t);
    var q = input.value.trim();
    if (q.length < 2) {
      box.classList.add('hidden');
      box.innerHTML = '';
      return;
    }
    t = setTimeout(function () {
      fetch('/api/suggest?q=' + encodeURIComponent(q))
        .then(function (r) {
          return r.json();
        })
        .then(function (data) {
          var items = (data.results || []).map(function (m) {
            return (
              '<a href="/movie/' +
              m.slug +
              '" class="block px-4 py-2 text-sm text-slate-200 hover:bg-white/5">' +
              m.title +
              (m.releaseYear ? ' <span class="text-slate-500">(' + m.releaseYear + ')</span>' : '') +
              '</a>'
            );
          });
          box.innerHTML = items.join('');
          box.classList.toggle('hidden', items.length === 0);
        })
        .catch(function () {
          box.classList.add('hidden');
        });
    }, 200);
  });
  document.addEventListener('click', function (e) {
    if (!box.contains(e.target) && e.target !== input) box.classList.add('hidden');
  });
}

document.addEventListener('DOMContentLoaded', initSearchSuggestions);

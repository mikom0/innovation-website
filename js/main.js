(function () {
  var SECTION_INITS = {
    'framework-flashcards': initFlashcards,
    'case-navigator': initCaseNavigator,
    'practice-mode': initPracticeMode,
    'exam-questions': initExamQuestions
  };

  var initialised = new Set();

  function navigateTo(sectionId) {
    document.querySelectorAll('.page').forEach(function(p) { p.classList.remove('active'); });
    var target = document.querySelector('[data-page="' + sectionId + '"]');
    if (target) target.classList.add('active');

    document.querySelectorAll('.nav-link').forEach(function(l) { l.classList.remove('active'); });
    var activeLink = document.querySelector('[data-section="' + sectionId + '"]');
    if (activeLink) activeLink.classList.add('active');

    if (!initialised.has(sectionId) && SECTION_INITS[sectionId]) {
      SECTION_INITS[sectionId]();
      initialised.add(sectionId);
    }

    history.replaceState(null, '', '#' + sectionId);
    closeSidebar();
  }

  function closeSidebar() {
    var sidebar = document.getElementById('sidebar');
    var overlay = document.getElementById('sidebar-overlay');
    if (sidebar) sidebar.classList.remove('open');
    if (overlay) overlay.classList.remove('open');
  }

  function attachNavLinks() {
    document.querySelectorAll('.nav-link[data-section]').forEach(function(link) {
      link.addEventListener('click', function(e) {
        e.preventDefault();
        navigateTo(link.dataset.section);
      });
    });
  }

  function attachSidebar() {
    var hamburger = document.getElementById('hamburger');
    var sidebar = document.getElementById('sidebar');
    var overlay = document.getElementById('sidebar-overlay');

    if (hamburger) {
      hamburger.addEventListener('click', function() {
        if (sidebar) sidebar.classList.toggle('open');
        if (overlay) overlay.classList.toggle('open');
      });
    }
    if (overlay) {
      overlay.addEventListener('click', closeSidebar);
    }
  }

  function attachThemeToggle() {
    var btn = document.getElementById('theme-toggle');
    var icon = document.getElementById('theme-icon');
    var saved = localStorage.getItem('im_theme');

    if (saved === 'dark') {
      document.body.classList.add('dark-mode');
      if (icon) icon.textContent = '\u2600\ufe0f';
    }

    if (btn) {
      btn.addEventListener('click', function() {
        var isDark = document.body.classList.toggle('dark-mode');
        if (icon) icon.textContent = isDark ? '\u2600\ufe0f' : '\ud83c\udf19';
        localStorage.setItem('im_theme', isDark ? 'dark' : 'light');
      });
    }
  }

  function updateStreak() {
    var key = 'im_streak';
    var today = new Date().toISOString().slice(0, 10);
    var data = {};
    try { data = JSON.parse(localStorage.getItem(key)) || {}; } catch (e) {}

    if (data.lastDate !== today) {
      var yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      data.streak = data.lastDate === yesterday ? (data.streak || 0) + 1 : 1;
      data.lastDate = today;
      localStorage.setItem(key, JSON.stringify(data));
    }

    var el = document.getElementById('streak-count');
    if (el) el.textContent = data.streak || 0;
  }

  window.showToast = function(message, duration) {
    duration = duration || 2500;
    var toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('visible');
    setTimeout(function() { toast.classList.remove('visible'); }, duration);
  };

  document.addEventListener('DOMContentLoaded', function() {
    attachNavLinks();
    attachSidebar();
    attachThemeToggle();
    updateStreak();

    var hash = window.location.hash.slice(1);
    var valid = Object.keys(SECTION_INITS);
    navigateTo(valid.indexOf(hash) > -1 ? hash : 'framework-flashcards');
  });
})();

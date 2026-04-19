function initFlashcards() {
  const root = document.getElementById('flashcards-root');
  const LS_KEY = 'im_fc_state';

  function getState() {
    try { return JSON.parse(localStorage.getItem(LS_KEY)) || {}; }
    catch { return {}; }
  }

  function saveState(state) {
    localStorage.setItem(LS_KEY, JSON.stringify(state));
  }

  function isDue(entry) {
    if (!entry || !entry.nextReview) return true;
    return Date.now() >= entry.nextReview;
  }

  function getStats() {
    const state = getState();
    const easy = Object.values(state).filter(e => e.rating === 'easy').length;
    const hard = Object.values(state).filter(e => e.rating === 'hard').length;
    const due = FRAMEWORKS.filter(f => isDue(state[f.id])).length;
    return { total: FRAMEWORKS.length, easy, hard, due };
  }

  function updateDueBadge(count) {
    const badge = document.getElementById('nav-due-badge');
    if (!badge) return;
    badge.textContent = count;
    badge.style.display = count > 0 ? 'inline-block' : 'none';
  }

  function render(filter) {
    filter = filter || 'all';
    const state = getState();
    const stats = getStats();

    const cards = filter === 'due'
      ? FRAMEWORKS.filter(f => isDue(state[f.id]))
      : filter === 'easy'
      ? FRAMEWORKS.filter(f => state[f.id] && state[f.id].rating === 'easy')
      : filter === 'hard'
      ? FRAMEWORKS.filter(f => state[f.id] && state[f.id].rating === 'hard')
      : FRAMEWORKS;

    root.innerHTML =
      '<div class="fc-stats">' +
        '<div class="fc-stat"><div class="fc-stat-num">' + stats.total + '</div><div class="fc-stat-label">Total</div></div>' +
        '<div class="fc-stat"><div class="fc-stat-num" style="color:#f59e0b">' + stats.due + '</div><div class="fc-stat-label">Due</div></div>' +
        '<div class="fc-stat"><div class="fc-stat-num" style="color:#10b981">' + stats.easy + '</div><div class="fc-stat-label">Easy</div></div>' +
        '<div class="fc-stat"><div class="fc-stat-num" style="color:#ef4444">' + stats.hard + '</div><div class="fc-stat-label">Hard</div></div>' +
      '</div>' +
      '<div class="fc-filter-row">' +
        '<button class="fc-filter-btn' + (filter === 'all' ? ' active' : '') + '" data-filter="all">All (' + stats.total + ')</button>' +
        '<button class="fc-filter-btn' + (filter === 'due' ? ' active' : '') + '" data-filter="due">Due (' + stats.due + ')</button>' +
        '<button class="fc-filter-btn' + (filter === 'easy' ? ' active' : '') + '" data-filter="easy">Easy (' + stats.easy + ')</button>' +
        '<button class="fc-filter-btn' + (filter === 'hard' ? ' active' : '') + '" data-filter="hard">Hard (' + stats.hard + ')</button>' +
      '</div>' +
      (cards.length === 0 ? '<p class="text-muted text-sm">No cards match this filter.</p>' : '') +
      '<div class="fc-grid">' +
        cards.map(function(f) {
          var s = state[f.id];
          var ratedClass = s && s.rating === 'easy' ? ' rated-easy' : s && s.rating === 'hard' ? ' rated-hard' : '';
          return '<div class="fc-card' + ratedClass + '" data-id="' + f.id + '">' +
            '<div class="fc-inner">' +
              '<div class="fc-front">' +
                '<div class="fc-front-label">Card ' + f.id + ' of ' + FRAMEWORKS.length + '</div>' +
                '<div class="fc-front-text">' + f.front + '</div>' +
                '<div class="fc-front-hint">Click to reveal &#8594;</div>' +
              '</div>' +
              '<div class="fc-back">' +
                '<div class="fc-back-label">Answer</div>' +
                '<div class="fc-back-text">' + f.back + '</div>' +
                '<div class="fc-back-actions">' +
                  '<button class="btn btn-sm btn-easy" data-rate="easy" data-id="' + f.id + '">\u2713 Easy</button>' +
                  '<button class="btn btn-sm btn-hard" data-rate="hard" data-id="' + f.id + '">\u21ba Hard</button>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>';
        }).join('') +
      '</div>';

    updateDueBadge(stats.due);

    root.querySelectorAll('.fc-card').forEach(function(card) {
      card.addEventListener('click', function(e) {
        if (e.target.closest('[data-rate]')) return;
        card.classList.toggle('flipped');
      });
    });

    root.querySelectorAll('.fc-filter-btn').forEach(function(btn) {
      btn.addEventListener('click', function() { render(btn.dataset.filter); });
    });

    root.querySelectorAll('[data-rate]').forEach(function(btn) {
      btn.addEventListener('click', function(e) {
        e.stopPropagation();
        var id = parseInt(btn.dataset.id);
        var rating = btn.dataset.rate;
        var st = getState();
        var daysAhead = rating === 'easy' ? 3 : 1;
        st[id] = {
          rating: rating,
          nextReview: Date.now() + daysAhead * 24 * 60 * 60 * 1000,
          count: (st[id] ? st[id].count || 0 : 0) + 1
        };
        saveState(st);
        var card = root.querySelector('.fc-card[data-id="' + id + '"]');
        if (card) {
          card.classList.remove('rated-easy', 'rated-hard');
          card.classList.add('rated-' + rating);
        }
        window.showToast(rating === 'easy' ? '\u2713 Easy \u2014 next in 3 days' : '\u21ba Hard \u2014 review tomorrow');
        render(filter);
      });
    });
  }

  render('all');
}

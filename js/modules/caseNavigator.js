function initCaseNavigator() {
  var root = document.getElementById('case-navigator-root');
  var activeCaseId = null;
  var activeFramework = null;

  function renderDetail(c) {
    return '<div class="cn-detail" id="cn-detail-panel">' +
      '<div class="cn-detail-header">' +
        '<div>' +
          '<div class="cn-detail-company">' + c.company + '</div>' +
          '<div class="cn-detail-title">' + c.title + '</div>' +
        '</div>' +
        '<button class="btn btn-secondary btn-sm" id="cn-close-btn">Close \u00d7</button>' +
      '</div>' +
      '<p style="font-size:0.875rem;color:var(--text-secondary);line-height:1.6;margin-bottom:0.5rem">' + c.oneLiner + '</p>' +
      '<div class="cn-section-title">\u26a0 Exam Trap</div>' +
      '<div class="cn-exam-trap">' + c.examTrap + '</div>' +
      '<div class="cn-section-title">Key Facts</div>' +
      '<ul class="cn-key-facts">' +
        c.keyFacts.map(function(f) { return '<li>' + f + '</li>'; }).join('') +
      '</ul>' +
      '<div class="cn-section-title">Framework Applications</div>' +
      '<div class="cn-framework-pills">' +
        c.frameworkApplications.map(function(fa) {
          return '<button class="cn-fw-pill" data-fw="' + fa.framework + '">' + fa.framework + '</button>';
        }).join('') +
      '</div>' +
      '<div class="cn-fw-application" id="cn-fw-app-text"></div>' +
      '<div class="cn-section-title">Exam Angles</div>' +
      '<div class="cn-exam-angles">' +
        c.examAngles.map(function(a) { return '<div class="cn-exam-angle">' + a + '</div>'; }).join('') +
      '</div>' +
    '</div>';
  }

  function render() {
    root.innerHTML =
      '<div class="cn-grid">' +
        CASES.map(function(c) {
          var isActive = activeCaseId === c.id;
          var tags = c.frameworks.slice(0, 3).map(function(f) {
            return '<span class="cn-tag">' + f + '</span>';
          }).join('');
          if (c.frameworks.length > 3) {
            tags += '<span class="cn-tag">+' + (c.frameworks.length - 3) + '</span>';
          }
          return '<div class="cn-case-card' + (isActive ? ' active-case' : '') + '" data-id="' + c.id + '">' +
            '<div class="cn-company-badge">' + c.company + '</div>' +
            '<div class="cn-case-title">' + c.title + '</div>' +
            '<div class="cn-one-liner">' + c.oneLiner + '</div>' +
            '<div class="cn-tags">' + tags + '</div>' +
          '</div>';
        }).join('') +
      '</div>' +
      '<div id="cn-detail-container">' +
        (activeCaseId ? renderDetail(CASES.find(function(x) { return x.id === activeCaseId; })) : '') +
      '</div>';

    root.querySelectorAll('.cn-case-card').forEach(function(card) {
      card.addEventListener('click', function() {
        var id = parseInt(card.dataset.id);
        activeCaseId = activeCaseId === id ? null : id;
        activeFramework = null;
        render();
        if (activeCaseId) {
          setTimeout(function() {
            var panel = document.getElementById('cn-detail-panel');
            if (panel) panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 50);
        }
      });
    });

    var closeBtn = document.getElementById('cn-close-btn');
    if (closeBtn) {
      closeBtn.addEventListener('click', function() {
        activeCaseId = null;
        activeFramework = null;
        render();
      });
    }

    root.querySelectorAll('.cn-fw-pill').forEach(function(pill) {
      pill.addEventListener('click', function(e) {
        e.stopPropagation();
        var fw = pill.dataset.fw;
        var appEl = document.getElementById('cn-fw-app-text');
        if (!appEl) return;

        if (activeFramework === fw) {
          activeFramework = null;
          appEl.textContent = '';
          appEl.classList.remove('visible');
          root.querySelectorAll('.cn-fw-pill').forEach(function(p) { p.classList.remove('active'); });
        } else {
          activeFramework = fw;
          var c = CASES.find(function(x) { return x.id === activeCaseId; });
          var fa = c && c.frameworkApplications.find(function(a) { return a.framework === fw; });
          if (fa) {
            appEl.textContent = fa.application;
            appEl.classList.add('visible');
          }
          root.querySelectorAll('.cn-fw-pill').forEach(function(p) { p.classList.remove('active'); });
          pill.classList.add('active');
        }
      });
    });
  }

  render();
}

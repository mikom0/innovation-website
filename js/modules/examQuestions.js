function initExamQuestions() {
  var root = document.getElementById('exam-questions-root');

  root.innerHTML = EXAM_QUESTIONS.map(function(group) {
    return '<div class="eq-year-group">' +
      '<div class="eq-year-label">' + group.year + '</div>' +
      '<div class="eq-cards">' +
        group.questions.map(function(q) {
          return '<div class="eq-card">' +
            '<div class="eq-card-header">' +
              '<span class="eq-qnum">' + q.number + '</span>' +
              '<span class="eq-question-text">' + q.text + '</span>' +
            '</div>' +
            '<div class="eq-meta">' +
              q.cases.map(function(c) { return '<span class="eq-meta-tag eq-meta-case">' + c + '</span>'; }).join('') +
              q.frameworks.map(function(f) { return '<span class="eq-meta-tag eq-meta-fw">' + f + '</span>'; }).join('') +
            '</div>' +
          '</div>';
        }).join('') +
      '</div>' +
    '</div>';
  }).join('');
}

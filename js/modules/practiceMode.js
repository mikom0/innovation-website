function initPracticeMode() {
  var root = document.getElementById('practice-mode-root');
  var LS_KEY = 'im_api_key';
  var currentCase = null;
  var currentQuestion = '';

  function getApiKey() {
    return localStorage.getItem(LS_KEY) || '';
  }

  function saveApiKey(key) {
    localStorage.setItem(LS_KEY, key);
  }

  function pickQuestion(c) {
    var angles = c.examAngles;
    return angles[Math.floor(Math.random() * angles.length)];
  }

  function buildPrompt(c, question, answer) {
    var facts = c.keyFacts.map(function(f) { return '• ' + f; }).join('\n');
    var fwApps = c.frameworkApplications.map(function(fa) {
      return fa.framework + ': ' + fa.application;
    }).join('\n\n');

    return 'You are an examiner for Imperial College London\'s Innovation Management module (BUSI60034).\n\n' +
      'Case: ' + c.title + '\n\n' +
      'Key Facts:\n' + facts + '\n\n' +
      'Framework Applications:\n' + fwApps + '\n\n' +
      'Exam Trap: ' + c.examTrap + '\n\n' +
      'Question asked: ' + question + '\n\n' +
      'Student answer:\n' + answer + '\n\n' +
      'Assess this answer. Your response must:\n' +
      '1. Evaluate whether the answer applies the right frameworks with specific case evidence (not generic theory)\n' +
      '2. Flag explicitly if the answer falls into the exam trap described above\n' +
      '3. Give a score out of 10 in the format "Score: X/10" with brief justification\n' +
      '4. Suggest one specific improvement the student could make\n\n' +
      'Keep your response under 300 words. Be direct and examiner-like.';
  }

  function render() {
    var apiKey = getApiKey();

    root.innerHTML =
      '<div class="pm-setup">' +
        '<div class="pm-setup-title">Setup</div>' +
        '<div class="pm-field">' +
          '<label class="pm-label" for="pm-api-key">Anthropic API Key</label>' +
          '<input class="pm-input" id="pm-api-key" type="password" placeholder="sk-ant-..." value="' + apiKey + '" autocomplete="off">' +
        '</div>' +
        '<div class="pm-field">' +
          '<label class="pm-label" for="pm-case-select">Select Case</label>' +
          '<select class="pm-select" id="pm-case-select">' +
            '<option value="">-- Choose a case --</option>' +
            CASES.map(function(c) {
              return '<option value="' + c.id + '">' + c.title + '</option>';
            }).join('') +
          '</select>' +
        '</div>' +
        '<button class="btn btn-primary" id="pm-generate-btn">Generate Question</button>' +
      '</div>' +
      '<div class="pm-api-notice">' +
        '\u2139 Your API key is stored locally in your browser and sent only to api.anthropic.com.' +
      '</div>' +
      '<div id="pm-question-container" class="hidden">' +
        '<div class="pm-question-card">' +
          '<div class="pm-question-label">Exam Question</div>' +
          '<div class="pm-question-text" id="pm-question-text"></div>' +
        '</div>' +
        '<div class="pm-answer-area">' +
          '<label class="pm-label" for="pm-textarea">Your Answer</label>' +
          '<textarea class="pm-textarea" id="pm-textarea" placeholder="Apply specific frameworks to specific case evidence. Avoid generic theory."></textarea>' +
        '</div>' +
        '<div class="pm-submit-row">' +
          '<button class="btn btn-primary" id="pm-submit-btn">Submit for Feedback</button>' +
          '<button class="btn btn-secondary btn-sm" id="pm-new-q-btn">New Question</button>' +
        '</div>' +
        '<div id="pm-loading" class="pm-loading hidden">' +
          '<div class="pm-spinner"></div>' +
          '<span>Getting AI feedback\u2026</span>' +
        '</div>' +
      '</div>' +
      '<div class="pm-feedback" id="pm-feedback">' +
        '<div class="pm-feedback-header">' +
          '<div class="pm-feedback-title">AI Feedback</div>' +
          '<div class="pm-score-badge" id="pm-score-badge"></div>' +
        '</div>' +
        '<div class="pm-feedback-body" id="pm-feedback-body"></div>' +
      '</div>';

    var apiKeyInput = root.querySelector('#pm-api-key');
    var caseSelect = root.querySelector('#pm-case-select');
    var generateBtn = root.querySelector('#pm-generate-btn');
    var questionContainer = root.querySelector('#pm-question-container');
    var questionText = root.querySelector('#pm-question-text');
    var textarea = root.querySelector('#pm-textarea');
    var submitBtn = root.querySelector('#pm-submit-btn');
    var newQBtn = root.querySelector('#pm-new-q-btn');
    var loading = root.querySelector('#pm-loading');
    var feedback = root.querySelector('#pm-feedback');
    var feedbackBody = root.querySelector('#pm-feedback-body');
    var scoreBadge = root.querySelector('#pm-score-badge');

    apiKeyInput.addEventListener('blur', function() { saveApiKey(apiKeyInput.value.trim()); });

    generateBtn.addEventListener('click', function() {
      var caseId = parseInt(caseSelect.value);
      if (!caseId) { window.showToast('Please select a case first'); return; }
      currentCase = CASES.find(function(c) { return c.id === caseId; });
      currentQuestion = pickQuestion(currentCase);
      questionText.textContent = currentQuestion;
      questionContainer.classList.remove('hidden');
      textarea.value = '';
      feedback.classList.remove('visible');
      textarea.focus();
    });

    newQBtn.addEventListener('click', function() {
      if (!currentCase) return;
      currentQuestion = pickQuestion(currentCase);
      questionText.textContent = currentQuestion;
      textarea.value = '';
      feedback.classList.remove('visible');
    });

    submitBtn.addEventListener('click', async function() {
      var key = apiKeyInput.value.trim() || getApiKey();
      if (!key) { window.showToast('Please enter your API key'); return; }
      var answer = textarea.value.trim();
      if (answer.length < 20) { window.showToast('Please write a longer answer'); return; }
      if (!currentCase) return;

      var prompt = buildPrompt(currentCase, currentQuestion, answer);

      submitBtn.disabled = true;
      loading.classList.remove('hidden');
      feedback.classList.remove('visible');

      try {
        var response = await fetch("https://api.anthropic.com/v1/messages", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-api-key": key,
            "anthropic-version": "2023-06-01",
            "anthropic-dangerous-direct-browser-access": "true"
          },
          body: JSON.stringify({
            model: "claude-sonnet-4-20250514",
            max_tokens: 1000,
            messages: [{ role: "user", content: prompt }]
          })
        });

        if (!response.ok) {
          var errData = await response.json().catch(function() { return {}; });
          throw new Error(errData.error && errData.error.message ? errData.error.message : 'HTTP ' + response.status);
        }

        var data = await response.json();
        var text = data.content && data.content[0] ? data.content[0].text : 'No response received.';

        var scoreMatch = text.match(/score[:\s]+(\d+)\s*\/\s*10/i) || text.match(/(\d+)\s*\/\s*10/);
        if (scoreMatch) {
          scoreBadge.textContent = scoreMatch[1] + '/10';
          scoreBadge.style.display = 'inline-flex';
        } else {
          scoreBadge.style.display = 'none';
        }

        feedbackBody.textContent = text;
        feedback.classList.add('visible');
        setTimeout(function() { feedback.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 50);

      } catch (err) {
        feedbackBody.textContent = 'Error: ' + err.message + '\n\nCheck your API key is correct. Direct browser API access requires the anthropic-dangerous-direct-browser-access header, which is included in this request.';
        scoreBadge.style.display = 'none';
        feedback.classList.add('visible');
        window.showToast('API error \u2014 check your key');
      } finally {
        submitBtn.disabled = false;
        loading.classList.add('hidden');
      }
    });
  }

  render();
}

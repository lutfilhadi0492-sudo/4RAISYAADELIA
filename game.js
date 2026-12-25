let chapIdx = 0;
let mode = "lesson";
let qIdx = 0;
let quizScore = 0;

// Muat rekod kemajuan daripada pelayar (LocalStorage)
let progressData = JSON.parse(localStorage.getItem("mathLabProgress")) || {};

function saveProgress(index, score) {
  const prevBest = progressData[index]?.bestScore || 0;
  const bestScore = Math.max(prevBest, score);
  progressData[index] = {
    bestScore: bestScore,
    mastered: bestScore >= 7
  };
  localStorage.setItem("mathLabProgress", JSON.stringify(progressData));
  refreshDropdown();
}

function refreshDropdown() {
  const sel = document.getElementById("chapterSelect");
  const currentVal = sel.value || 0;
  sel.innerHTML = "";
  textbook.forEach((ch, i) => {
    const opt = document.createElement("option");
    opt.value = i;
    const rec = progressData[i];
    if (rec && rec.mastered) {
      opt.textContent = `✅ ${ch.title} (${rec.bestScore}/10)`;
    } else if (rec) {
      opt.textContent = `📝 ${ch.title} (Terbaik: ${rec.bestScore}/10)`;
    } else {
      opt.textContent = ch.title;
    }
    sel.appendChild(opt);
  });
  sel.value = currentVal;
}

function init() {
  refreshDropdown();
  loadChapter(0);
}

function loadChapter(index) {
  chapIdx = Number(index);
  mode = "lesson";
  qIdx = 0;
  quizScore = 0;
  renderQuestion();
}

function renderQuestion() {
  const ch = textbook[chapIdx];
  const list = mode === "lesson" ? ch.lessons : ch.quiz;
  const item = list[qIdx];

  document.getElementById("pillLearn").className = mode === "lesson" ? "stage-pill active" : "stage-pill";
  document.getElementById("pillQuiz").className = mode === "quiz" ? "stage-pill quiz-active" : "stage-pill";
  document.getElementById("progressFill").style.width = `${(qIdx / list.length) * 100}%`;

  let html = `<div class="subtitle" style="font-size:0.9rem; margin-bottom:6px;">
    ${mode === "lesson" ? `Latihan Berpandu ${qIdx + 1} daripada 5` : `Soalan Kuiz ${qIdx + 1} daripada 10`}
  </div><h2 style="margin-top:0;">${item.q}</h2>`;

  if (mode === "lesson") {
    html += `<div class="visual-box">${item.visual}</div>`;
    html += `<div class="guide-steps">${item.guide}</div>`;
  }

  html += `<div class="options" id="optGrid"></div>`;
  html += `<div class="feedback" id="fbBox"></div>`;
  html += `<button class="next-btn" id="nextBtn" onclick="advance()">Teruskan →</button>`;
  document.getElementById("contentArea").innerHTML = html;

  const grid = document.getElementById("optGrid");
  item.options.forEach((optText, i) => {
    const btn = document.createElement("button");
    btn.textContent = optText;
    btn.onclick = () => handleAnswer(i);
    grid.appendChild(btn);
  });
}

function handleAnswer(selected) {
  const ch = textbook[chapIdx];
  const list = mode === "lesson" ? ch.lessons : ch.quiz;
  const item = list[qIdx];
  const fb = document.getElementById("fbBox");
  document.querySelectorAll("#optGrid button").forEach(b => (b.disabled = true));

  if (selected === item.ans) {
    if (mode === "quiz") quizScore++;
    fb.className = "feedback ok";
    fb.innerHTML = `✅ <strong>Tahniah, tepat sekali!</strong> ${item.explain}`;
  } else {
    fb.className = "feedback no";
    fb.innerHTML = `❌ <strong>Kurang tepat.</strong> ${item.explain}`;
  }
  fb.style.display = "block";
  document.getElementById("nextBtn").style.display = "block";
}

function advance() {
  const ch = textbook[chapIdx];
  const list = mode === "lesson" ? ch.lessons : ch.quiz;
  qIdx++;

  if (qIdx < list.length) {
    renderQuestion();
  } else if (mode === "lesson") {
    document.getElementById("progressFill").style.width = "100%";
    document.getElementById("contentArea").innerHTML = `
      <div class="summary">
        <h2>🎉 Latihan Berpandu Tamat!</h2>
        <p>Anda telah menyelesaikan 5 contoh berpandu untuk <strong>${ch.title}</strong>.<br>Sedia untuk menjawab 10 soalan kuiz tanpa bantuan?</p>
        <button style="background:var(--purple); margin-top:12px;" onclick="startQuiz()">Mula Kuiz 10 Soalan 🏆</button>
      </div>`;
  } else {
    document.getElementById("progressFill").style.width = "100%";
    saveProgress(chapIdx, quizScore);
    const passed = quizScore >= 7;
    const nextChap = chapIdx + 1;
    const hasNext = nextChap < textbook.length;

    document.getElementById("contentArea").innerHTML = `
      <div class="summary">
        <h2>${passed ? "🏆 Tahniah, Bab Dikuasai!" : "📚 Teruskan Berlatih!"}</h2>
        <div class="big-score">${quizScore} / 10</div>
        <p>${passed ? "Rekod kemajuan anda telah disimpan!" : "Sila ulang kaji 5 latihan berpandu dan cuba kuiz semula untuk capai sekurang-kurangnya 7/10!"}</p>
        <div style="display:flex; gap:10px; justify-content:center; margin-top:14px; flex-wrap:wrap;">
          <button style="background:#334155;" onclick="loadChapter(${chapIdx})">Ulang Semula Bab ↻</button>
          ${passed && hasNext ? `<button style="background:var(--success); color:#0f172a;" onclick="goNextChapter(${nextChap})">Tajuk Seterusnya →</button>` : ""}
        </div>
      </div>`;
  }
}

function goNextChapter(nextIdx) {
  document.getElementById("chapterSelect").value = nextIdx;
  loadChapter(nextIdx);
}

function startQuiz() {
  mode = "quiz";
  qIdx = 0;
  quizScore = 0;
  renderQuestion();
}

init();

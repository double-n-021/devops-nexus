import { 
  auth, db, googleProvider, signInWithPopup, signOut, onAuthStateChanged, 
  collection, addDoc, getDocs, query, where, orderBy, limit, serverTimestamp 
} from './firebase-config.js';

// DOM Elements - Auth & Nav
const loginOverlay = document.getElementById('login-overlay');
const btnLogin = document.getElementById('btn-login');
const themeToggle = document.getElementById('theme-toggle');
const loginError = document.getElementById('login-error');
const mainApp = document.getElementById('main-app');
const userAvatar = document.getElementById('user-avatar');
const userName = document.getElementById('user-name');
const btnLogout = document.getElementById('btn-logout');

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light-mode');
  themeToggle.textContent = document.body.classList.contains('light-mode') ? '🌙' : '☀️';
});

const sidebarToggle = document.getElementById('sidebar-toggle');
const sidebar = document.getElementById('sidebar');

if (sidebarToggle && sidebar) {
  // Mobile: default collapsed
  if (window.innerWidth <= 768) {
    sidebar.classList.add('collapsed');
  }

  sidebarToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    sidebar.classList.toggle('collapsed');
  });

  // Close sidebar on mobile when clicking outside
  document.addEventListener('click', (e) => {
    if (window.innerWidth <= 768) {
      if (!sidebar.contains(e.target) && !sidebarToggle.contains(e.target)) {
        if (!sidebar.classList.contains('collapsed')) {
          sidebar.classList.add('collapsed');
        }
      }
    }
  });

  // Close sidebar on mobile when a nav item is clicked
  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach(item => {
    item.addEventListener('click', () => {
      if (window.innerWidth <= 768) {
        sidebar.classList.add('collapsed');
      }
    });
  });
}

// Typewriter Effect Logic
const welcomeMessages = [
  "✨ Hello các cưng đã vào đây ôn tập cùng Nờ Nờ! ✨",
  "🔥 Môn này là Công nghệ DevOps và Ứng dụng nha! 🔥",
  "💖 Chúc các cưng 9+ hỉ! 💖",
  "💅 Cưng nào chê thì đi chỗ khác chơi nhe! 💅"
];
let msgIndex = 0;
let charIndex = 0;
let isDeleting = false;
const dynamicTextEl = document.getElementById('dynamic-welcome-text');

function typeWriter() {
  if (!dynamicTextEl) return;
  const currentMsg = welcomeMessages[msgIndex];
  
  if (isDeleting) {
    dynamicTextEl.textContent = currentMsg.substring(0, charIndex - 1);
    charIndex--;
  } else {
    dynamicTextEl.textContent = currentMsg.substring(0, charIndex + 1);
    charIndex++;
  }
  
  let typeSpeed = isDeleting ? 30 : 60;
  
  if (!isDeleting && charIndex === currentMsg.length) {
    typeSpeed = 3000; // Pause at end
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    msgIndex = (msgIndex + 1) % welcomeMessages.length;
    typeSpeed = 500; // Pause before next word
  }
  
  setTimeout(typeWriter, typeSpeed);
}
// Matrix Falling Background Logic
const matrixBg = document.getElementById('matrix-bg');
const devopsTech = ['Docker', 'K8s', 'Jenkins', 'Terraform', 'Ansible', 'Git', 'AWS', 'Azure', 'CI/CD', 'Helm', 'ArgoCD', 'Prometheus', 'Grafana'];

function createMatrixElement() {
  if (!matrixBg) return;
  const el = document.createElement('div');
  el.classList.add('matrix-element');
  // Random text
  el.textContent = devopsTech[Math.floor(Math.random() * devopsTech.length)];
  // Random horizontal position
  el.style.left = Math.random() * 100 + 'vw';
  // Random duration (5s to 15s)
  el.style.animationDuration = Math.random() * 10 + 5 + 's';
  // Random size
  el.style.fontSize = Math.random() * 1.5 + 0.8 + 'rem';
  
  matrixBg.appendChild(el);
  
  // Spawn firework at the end of fall
  el.addEventListener('animationend', () => {
    const rect = el.getBoundingClientRect();
    createFirework(rect.left, rect.bottom);
    el.remove();
  });
}

function createFirework(x, y) {
  if (!matrixBg) return;
  const colors = ['#5eead4', '#3b82f6', '#f43f5e', '#facc15', '#a855f7'];
  const particleCount = 8;
  for (let i = 0; i < particleCount; i++) {
    const p = document.createElement('div');
    p.classList.add('firework-particle');
    p.style.left = x + 'px';
    p.style.top = Math.min(y, window.innerHeight - 30) + 'px';
    p.style.color = colors[Math.floor(Math.random() * colors.length)];
    
    const angle = Math.random() * Math.PI * 2;
    const distance = Math.random() * 80 + 30;
    p.style.setProperty('--tx', Math.cos(angle) * distance + 'px');
    p.style.setProperty('--ty', Math.sin(angle) * distance + 'px');
    
    matrixBg.appendChild(p);
    setTimeout(() => p.remove(), 1000);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  typeWriter();
  // Spawn initial matrix elements
  for(let i=0; i<30; i++) {
    setTimeout(createMatrixElement, Math.random() * 5000);
  }
  // Keep spawning
  setInterval(createMatrixElement, 500);
});

// Sidebar Nav Elements
const navHome = document.getElementById('nav-home');
const navHistory = document.getElementById('nav-history');
const navLeaderboard = document.getElementById('nav-leaderboard');
const navEssay = document.getElementById('nav-essay');
const navStudy = document.getElementById('nav-study');

// Views
const viewMenu = document.getElementById('view-menu');
const viewHistory = document.getElementById('view-history');
const viewHistoryDetail = document.getElementById('view-history-detail');
const viewLeaderboard = document.getElementById('view-leaderboard');
const viewEssay = document.getElementById('view-essay');
const viewEssayDetail = document.getElementById('view-essay-detail');
const viewStudy = document.getElementById('view-study');
const viewStudyDetail = document.getElementById('view-study-detail');
const viewQuiz = document.getElementById('view-quiz');
const viewResult = document.getElementById('view-result');

// History Detail Elements
const btnBackHistory = document.getElementById('btn-back-history');
const detailSubtitle = document.getElementById('detail-subtitle');
const historyDetailContainer = document.getElementById('history-detail-container');

btnBackHistory.addEventListener('click', () => {
  switchView(viewHistory, navHistory);
});

// Essay Elements
const essayGrid = document.getElementById('essay-grid');
const essayDetailTitle = document.getElementById('essay-detail-title');
const essayDetailSubtitle = document.getElementById('essay-detail-subtitle');
const essayContainer = document.getElementById('essay-container');
const btnBackEssay = document.getElementById('btn-back-essay');

btnBackEssay.addEventListener('click', () => {
  switchView(viewEssay, navEssay);
});

// Study Elements
const studyGrid = document.getElementById('study-grid');
const studyDetailTitle = document.getElementById('study-detail-title');
const studyDetailSubtitle = document.getElementById('study-detail-subtitle');
const studyContentEl = document.getElementById('study-container');
const btnBackStudy = document.getElementById('btn-back-study');
const btnZoomIn = document.getElementById('btn-zoom-in');
const btnZoomOut = document.getElementById('btn-zoom-out');
const btnZoomReset = document.getElementById('btn-zoom-reset');

let currentZoom = 1;
btnZoomIn.addEventListener('click', () => {
  currentZoom += 0.1;
  studyContentEl.style.transform = `scale(${currentZoom})`;
});
btnZoomOut.addEventListener('click', () => {
  if (currentZoom > 0.5) currentZoom -= 0.1;
  studyContentEl.style.transform = `scale(${currentZoom})`;
});
btnZoomReset.addEventListener('click', () => {
  currentZoom = 1;
  studyContentEl.style.transform = `scale(${currentZoom})`;
});

let quizActiveContext = false;

btnBackStudy.addEventListener('click', () => {
  if (quizActiveContext) {
    switchView(viewQuiz); // Don't highlight nav, keeping current state
    quizActiveContext = false;
  } else {
    switchView(viewStudy, navStudy);
  }
});

// Elements - Menu & Stats
const deckGrid = document.getElementById('deck-grid');
const sidebarStats = document.getElementById('sidebar-stats');
const statSetName = document.getElementById('stat-set-name');
const statAnswered = document.getElementById('stat-answered');
const statTotal = document.getElementById('stat-total');
const statAccuracy = document.getElementById('stat-accuracy');

// Elements - Quiz
const currentQuestionNumEl = document.getElementById('current-question-num');
const totalQuestionsEl = document.getElementById('total-questions');
const progressFillEl = document.getElementById('progress-fill');
const questionTextEl = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');

// Elements - Explanations
const explanationContainer = document.getElementById('explanation-container');
const correctExplanationTextEl = document.getElementById('correct-explanation-text');
const wrongExplanationListEl = document.getElementById('wrong-explanation-list');
const referenceBadge = document.getElementById('reference-badge');
const referenceFileName = document.getElementById('reference-file-name');
const nextBtn = document.getElementById('next-btn');

referenceBadge.addEventListener('click', () => {
  const currentQ = currentQuizData[currentQuestionIndex];
  const refFile = currentQ.referenceFile;
  const sectionId = currentQ.referenceSectionId || referenceBadge.dataset.sectionId || null;
  quizActiveContext = true;
  openStudyFromQuiz(refFile, sectionId);
});

// Elements - Result
const finalScoreEl = document.getElementById('final-score');
const finalTotalEl = document.getElementById('final-total');
const scoreMessageEl = document.getElementById('score-message');
const restartBtn = document.getElementById('restart-btn');
const homeBtnResult = document.getElementById('home-btn-result');

// Elements - Tables
const historyTbody = document.getElementById('history-tbody');
const leaderboardTbody = document.getElementById('leaderboard-tbody');
const leaderboardFilter = document.getElementById('leaderboard-filter');

leaderboardFilter.addEventListener('change', loadLeaderboard);

// State
let currentUser = null;
let currentSetId = null;
let currentQuestionIndex = 0;
let score = 0;
let answered = false;
let currentQuizData = [];
let userAnswers = [];
let quizStartTime = 0;
let isMasterTestMode = false;
let selectedMasterTestSets = [];

// Master Test Elements
const masterTestToggle = document.getElementById('master-test-toggle');
const masterTestFab = document.getElementById('master-test-fab');
const masterTestTutorial = document.getElementById('master-test-tutorial');
const btnCloseTutorial = document.getElementById('btn-close-tutorial');
const masterTestActiveBanner = document.getElementById('master-test-active-banner');
const masterTestConfirm = document.getElementById('master-test-confirm');
const confirmSetsCount = document.getElementById('confirm-sets-count');
const btnCancelMasterTest = document.getElementById('btn-cancel-master-test');
const btnStartMasterTestConfirm = document.getElementById('btn-start-master-test-confirm');
let hasSeenMasterTestTutorial = false;

let timerInterval;
const statTimer = document.getElementById('stat-timer');

// ==========================================
// AUTHENTICATION
// ==========================================
onAuthStateChanged(auth, (user) => {
  if (user) {
    currentUser = user;
    userAvatar.src = user.photoURL || 'https://via.placeholder.com/40';
    userName.textContent = user.displayName || 'Người Dùng';
    loginOverlay.classList.add('hidden');
    mainApp.classList.remove('hidden');
    switchView(viewMenu, navHome);
    renderMenu();
  } else {
    currentUser = null;
    loginOverlay.classList.remove('hidden');
    mainApp.classList.add('hidden');
  }
});

btnLogin.addEventListener('click', async () => {
  try {
    if (!auth) throw new Error("Firebase chưa được cấu hình.");
    await signInWithPopup(auth, googleProvider);
  } catch (error) {
    console.error("Lỗi đăng nhập:", error);
    loginError.classList.remove('hidden');
  }
});

btnLogout.addEventListener('click', () => {
  if (confirm("Bạn có chắc chắn muốn đăng xuất?")) {
    signOut(auth);
  }
});

// ==========================================
// NAVIGATION & VIEWS
// ==========================================
function hideAllViews() {
  viewMenu.classList.add('hidden');
  viewHistory.classList.add('hidden');
  viewHistoryDetail.classList.add('hidden');
  viewLeaderboard.classList.add('hidden');
  viewEssay.classList.add('hidden');
  viewEssayDetail.classList.add('hidden');
  viewStudy.classList.add('hidden');
  viewStudyDetail.classList.add('hidden');
  viewQuiz.classList.add('hidden');
  viewResult.classList.add('hidden');
  sidebarStats.classList.add('hidden');
}

function clearNavActive() {
  navHome.classList.remove('active');
  navHistory.classList.remove('active');
  navLeaderboard.classList.remove('active');
  navEssay.classList.remove('active');
  navStudy.classList.remove('active');
}

function switchView(viewElement, navElement) {
  hideAllViews();
  if (navElement) {
    clearNavActive();
    navElement.classList.add('active');
  }
  viewElement.classList.remove('hidden');
}

navHome.addEventListener('click', () => {
  if (!viewQuiz.classList.contains('hidden')) {
    if (!confirm("Thoát bài thi hiện tại? Kết quả sẽ không được lưu.")) return;
  }
  switchView(viewMenu, navHome);
});

navHistory.addEventListener('click', () => {
  if (!viewQuiz.classList.contains('hidden')) {
    if (!confirm("Thoát bài thi hiện tại? Kết quả sẽ không được lưu.")) return;
  }
  switchView(viewHistory, navHistory);
  loadHistory();
});

navLeaderboard.addEventListener('click', () => {
  if (!viewQuiz.classList.contains('hidden')) {
    if (!confirm("Thoát bài thi hiện tại? Kết quả sẽ không được lưu.")) return;
  }
  switchView(viewLeaderboard, navLeaderboard);
  loadLeaderboard();
});

navEssay.addEventListener('click', () => {
  if (!viewQuiz.classList.contains('hidden')) {
    if (!confirm("Thoát bài thi hiện tại? Kết quả sẽ không được lưu.")) return;
  }
  switchView(viewEssay, navEssay);
  renderEssayMenu();
});

navStudy.addEventListener('click', () => {
  if (!viewQuiz.classList.contains('hidden')) {
    if (!confirm("Tho\u00e1t b\u00e0i thi hi\u1ec7n t\u1ea1i?")) return;
  }
  switchView(viewStudy, navStudy);
  renderStudyMenu();
});

// ==========================================
// MENU RENDER
// ==========================================
function renderMenu() {
  deckGrid.innerHTML = ''; 
  for (const [setId, setData] of Object.entries(quizSets)) {
    const card = document.createElement('div');
    card.className = 'deck-card';
    if (isMasterTestMode && selectedMasterTestSets.includes(setId)) {
      card.classList.add('selected');
    }
    card.innerHTML = `
      <span class="card-tag">BỘ ĐỀ ÔN TẬP</span>
      <h3>${setData.title}</h3>
      <p>${setData.description}</p>
      <p style="margin-top: 1rem; color: var(--teal-primary); font-size: 0.8rem; font-weight: 600; font-family: var(--font-mono);">[ ${setData.questions.length} CÂU HỎI ]</p>
    `;
    card.addEventListener('click', () => {
      if (isMasterTestMode) {
        if (selectedMasterTestSets.includes(setId)) {
          selectedMasterTestSets = selectedMasterTestSets.filter(id => id !== setId);
          card.classList.remove('selected');
        } else {
          selectedMasterTestSets.push(setId);
          card.classList.add('selected');
        }
        updateMasterTestFab();
      } else {
        startQuiz(setId);
      }
    });
    deckGrid.appendChild(card);
  }
}

function updateMasterTestFab() {
  if (selectedMasterTestSets.length > 0) {
    masterTestFab.classList.remove('hidden');
    masterTestFab.querySelector('span').textContent = `Bắt đầu Master Test (${selectedMasterTestSets.length})`;
    masterTestFab.disabled = selectedMasterTestSets.length < 3;
  } else {
    masterTestFab.classList.add('hidden');
  }
}

if (masterTestToggle) {
  masterTestToggle.addEventListener('change', (e) => {
    isMasterTestMode = e.target.checked;
    selectedMasterTestSets = [];
    updateMasterTestFab();
    renderMenu();
    
    if (isMasterTestMode) {
      if (masterTestActiveBanner) masterTestActiveBanner.classList.remove('hidden');
      if (!hasSeenMasterTestTutorial) {
        masterTestTutorial.classList.remove('hidden');
      }
    } else {
      if (masterTestActiveBanner) masterTestActiveBanner.classList.add('hidden');
    }
  });
}

if (btnCloseTutorial) {
  btnCloseTutorial.addEventListener('click', () => {
    masterTestTutorial.classList.add('hidden');
    hasSeenMasterTestTutorial = true;
  });
}

if (masterTestFab) {
  masterTestFab.addEventListener('click', () => {
    if (selectedMasterTestSets.length < 3) return;
    confirmSetsCount.textContent = selectedMasterTestSets.length;
    masterTestConfirm.classList.remove('hidden');
  });
}

if (btnCancelMasterTest) {
  btnCancelMasterTest.addEventListener('click', () => {
    masterTestConfirm.classList.add('hidden');
  });
}

if (btnStartMasterTestConfirm) {
  btnStartMasterTestConfirm.addEventListener('click', () => {
    masterTestConfirm.classList.add('hidden');
    startMasterTest();
  });
}

function startTimer() {
  if (timerInterval) clearInterval(timerInterval);
  statTimer.textContent = '00:00';
  quizStartTime = Date.now();
  timerInterval = setInterval(() => {
    const elapsedSeconds = Math.floor((Date.now() - quizStartTime) / 1000);
    const m = Math.floor(elapsedSeconds / 60);
    const s = elapsedSeconds % 60;
    statTimer.textContent = `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  }, 1000);
}

function startMasterTest() {
  if (selectedMasterTestSets.length < 3) return;
  startTimer();
  
  let combinedQuestions = [];
  selectedMasterTestSets.forEach(setId => {
    combinedQuestions = combinedQuestions.concat(quizSets[setId].questions);
  });
  
  // Shuffle all combined questions
  for (let i = combinedQuestions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [combinedQuestions[i], combinedQuestions[j]] = [combinedQuestions[j], combinedQuestions[i]];
  }
  
  // Take first 40
  const selectedQuestions = combinedQuestions.slice(0, 40);
  
  currentSetId = 'master_test';
  
  // Clone and randomize options
  currentQuizData = JSON.parse(JSON.stringify(selectedQuestions));
  currentQuizData.forEach(q => {
    const mapped = q.options.map((opt, idx) => ({
      text: opt,
      isCorrect: idx === q.correct,
      explanation: idx === q.correct ? q.explanation : (q.wrongExplanations ? q.wrongExplanations[idx] : "Sai")
    }));
    for (let i = mapped.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [mapped[i], mapped[j]] = [mapped[j], mapped[i]];
    }
    // Reassign shuffled values
    q.options = mapped.map(m => m.text);
    q.correct = mapped.findIndex(m => m.isCorrect);
    q.wrongExplanations = mapped.map(m => m.explanation);
  });
  
  currentQuestionIndex = 0;
  score = 0;
  userAnswers = [];
  
  statSetName.textContent = "MASTER TEST";
  switchView(viewQuiz);
  clearNavActive();
  sidebarStats.classList.remove('hidden');
  totalQuestionsEl.textContent = currentQuizData.length;
  
  updateSidebarStats();
  quizActiveContext = true;
  loadQuestion();
}

// ==========================================
// QUIZ LOGIC
// ==========================================
function updateSidebarStats() {
  statAnswered.textContent = currentQuestionIndex;
  statTotal.textContent = currentQuizData.length;
  if (currentQuestionIndex === 0) {
    statAccuracy.textContent = '0%';
  } else {
    statAccuracy.textContent = `${Math.round((score / currentQuestionIndex) * 100)}%`;
  }
}

function startQuiz(setId) {
  currentSetId = setId;
  startTimer();
  
  // Clone and randomize options
  currentQuizData = JSON.parse(JSON.stringify(quizSets[setId].questions));
  currentQuizData.forEach(q => {
    // Map options to keep track of correct answer and wrong explanations
    const mapped = q.options.map((opt, idx) => ({
      text: opt,
      isCorrect: idx === q.correct,
      explanation: idx === q.correct ? q.explanation : (q.wrongExplanations ? q.wrongExplanations[idx] : "Sai")
    }));
    
    // Shuffle mapped array
    for (let i = mapped.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [mapped[i], mapped[j]] = [mapped[j], mapped[i]];
    }
    
    // Reassign shuffled values
    q.options = mapped.map(m => m.text);
    q.correct = mapped.findIndex(m => m.isCorrect);
    q.wrongExplanations = mapped.map(m => m.explanation);
  });
  
  switchView(viewQuiz);
  clearNavActive();
  sidebarStats.classList.remove('hidden');
  
  statSetName.textContent = quizSets[setId].title;
  totalQuestionsEl.textContent = currentQuizData.length;
  currentQuestionIndex = 0;
  score = 0;
  userAnswers = [];
  
  loadQuestion();
}

function loadQuestion() {
  answered = false;
  explanationContainer.classList.add('hidden');
  updateSidebarStats();
  
  const currentQ = currentQuizData[currentQuestionIndex];
  currentQuestionNumEl.textContent = currentQuestionIndex + 1;
  questionTextEl.textContent = `${currentQuestionIndex + 1}. ${currentQ.question}`;
  
  progressFillEl.style.width = `${(currentQuestionIndex / currentQuizData.length) * 100}%`;
  optionsContainer.innerHTML = '';
  
  currentQ.options.forEach((optionText, index) => {
    const button = document.createElement('button');
    button.className = 'option-btn';
    button.innerHTML = `<strong>${String.fromCharCode(65 + index)}.</strong> ${optionText}`;
    button.addEventListener('click', () => selectOption(index, button));
    optionsContainer.appendChild(button);
  });
}

function selectOption(selectedIndex, selectedButton) {
  if (answered) return;
  answered = true;
  
  const currentQ = currentQuizData[currentQuestionIndex];
  userAnswers[currentQuestionIndex] = currentQ.options[selectedIndex];
  
  const buttons = optionsContainer.querySelectorAll('.option-btn');
  buttons.forEach(btn => btn.disabled = true);
  
  if (selectedIndex === currentQ.correct) {
    selectedButton.classList.add('correct');
    score++;
  } else {
    selectedButton.classList.add('wrong');
    buttons[currentQ.correct].classList.add('correct');
  }
  
  // Render Explanations
  function formatExplanation(text) {
    if (!text) return '';
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/`([^`]+)`/g, '<code>$1</code>');
  }

  // Render Explanations
  correctExplanationTextEl.innerHTML = `<strong>(${String.fromCharCode(65 + currentQ.correct)})</strong> ${formatExplanation(currentQ.explanation)}`;
  wrongExplanationListEl.innerHTML = '';
  let hasWrongExpl = false;
  
  if (currentQ.wrongExplanations) {
    currentQ.wrongExplanations.forEach((expl, idx) => {
      if (idx !== currentQ.correct && expl && expl.trim() !== '' && expl.trim().toLowerCase() !== 'sai' && expl.trim().toLowerCase() !== 'không hợp lệ' && expl.trim().toLowerCase() !== 'tùy chọn') {
        const li = document.createElement('li');
        li.innerHTML = `<strong>${String.fromCharCode(65 + idx)}:</strong> ${formatExplanation(expl)}`;
        wrongExplanationListEl.appendChild(li);
        hasWrongExpl = true;
      }
    });
  }
  
  document.querySelector('.wrong-box').style.display = hasWrongExpl ? 'block' : 'none';
  
  if (currentQ.referenceFile) {
    let refText = currentQ.referenceFile;
    if (currentQ.referenceSection) {
      refText += ` (Mục: ${currentQ.referenceSection})`;
    }
    referenceFileName.textContent = refText;
    if (currentQ.referenceSectionId) {
      referenceBadge.dataset.sectionId = currentQ.referenceSectionId;
    } else {
      delete referenceBadge.dataset.sectionId;
    }
    referenceBadge.classList.remove('hidden');
  } else {
    referenceBadge.classList.add('hidden');
  }
  
  explanationContainer.classList.remove('hidden');
  nextBtn.textContent = (currentQuestionIndex === currentQuizData.length - 1) ? 'XEM KẾT QUẢ TỔNG HỢP ➔' : 'CÂU TIẾP THEO ➔';
  
  statAnswered.textContent = currentQuestionIndex + 1;
  statAccuracy.textContent = `${Math.round((score / (currentQuestionIndex + 1)) * 100)}%`;
}

nextBtn.addEventListener('click', () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < currentQuizData.length) {
    loadQuestion();
  } else {
    showResults();
  }
});

// ==========================================
// RESULTS & DATABASE SAVING
// ==========================================
async function showResults() {
  if (timerInterval) clearInterval(timerInterval);
  switchView(viewResult);
  progressFillEl.style.width = '100%';
  finalScoreEl.textContent = score;
  finalTotalEl.textContent = currentQuizData.length;
  
  scoreMessageEl.textContent = 'Đang lưu điểm lên hệ thống...';
  
  try {
    if (db && currentUser) {
      const duration = Math.floor((Date.now() - quizStartTime) / 1000);
      
      await addDoc(collection(db, "quiz_results"), {
        uid: currentUser.uid,
        displayName: currentUser.displayName,
        photoURL: currentUser.photoURL,
        setId: currentSetId,
        setName: currentSetId === 'master_test' ? '🏆 Master Test Tổng Hợp' : quizSets[currentSetId].title,
        score: score,
        total: currentQuizData.length,
        duration: duration,
        combinedSets: currentSetId === 'master_test' ? selectedMasterTestSets : [],
        userAnswers: userAnswers,
        timestamp: serverTimestamp()
      });
      scoreMessageEl.textContent = 'Đã lưu điểm thành công! 🎉';
    } else {
      scoreMessageEl.textContent = 'Không có kết nối Database, điểm chưa được lưu trên mây. Bạn cần cấu hình Firebase.';
    }
  } catch (error) {
    console.error("Lỗi khi lưu điểm:", error);
    scoreMessageEl.textContent = 'Có lỗi xảy ra khi lưu điểm: ' + error.message;
  }
}

restartBtn.addEventListener('click', () => {
  if (currentSetId === 'master_test') {
    startMasterTest();
  } else {
    startQuiz(currentSetId);
  }
});
homeBtnResult.addEventListener('click', () => switchView(viewMenu, navHome));

// ==========================================
// DATABASE FETCHING (HISTORY & LEADERBOARD)
// ==========================================
async function loadHistory() {
  historyTbody.innerHTML = '<tr><td colspan="4" style="text-align: center;">Đang tải dữ liệu...</td></tr>';
  if (!db || !currentUser) {
    historyTbody.innerHTML = '<tr><td colspan="4" style="text-align: center; color: var(--error-color);">Chưa cấu hình Database.</td></tr>';
    return;
  }
  
  try {
    const q = query(
      collection(db, "quiz_results"), 
      where("uid", "==", currentUser.uid)
    );
    const querySnapshot = await getDocs(q);
    
    if (querySnapshot.empty) {
      historyTbody.innerHTML = '<tr><td colspan="4" style="text-align: center;">Bạn chưa làm bài kiểm tra nào.</td></tr>';
      return;
    }
    
    historyTbody.innerHTML = '';
    
    // Sắp xếp trên client để tránh lỗi require Composite Index
    const docsData = querySnapshot.docs.map(doc => doc.data());
    docsData.sort((a, b) => {
      const timeA = a.timestamp ? a.timestamp.toMillis() : 0;
      const timeB = b.timestamp ? b.timestamp.toMillis() : 0;
      return timeB - timeA;
    });
    
    docsData.slice(0, 20).forEach((data) => {
      const date = data.timestamp ? data.timestamp.toDate().toLocaleString('vi-VN') : 'Đang xử lý...';
      const percent = Math.round((data.score / data.total) * 100);
      
      const tr = document.createElement('tr');
      
      const actionTd = document.createElement('td');
      const detailBtn = document.createElement('button');
      detailBtn.textContent = "Chi tiết";
      detailBtn.className = "secondary-btn";
      detailBtn.style.padding = "0.3rem 0.6rem";
      detailBtn.style.fontSize = "0.8rem";
      if (!data.userAnswers) {
         detailBtn.disabled = true;
         detailBtn.textContent = "Không có DL";
         detailBtn.style.opacity = "0.5";
      } else {
         detailBtn.addEventListener('click', () => showHistoryDetails(data));
      }
      actionTd.appendChild(detailBtn);
      
      tr.innerHTML = `
        <td>${date}</td>
        <td>${data.setName}</td>
        <td style="font-family: var(--font-mono); font-weight: bold; color: var(--teal-primary);">${data.score} / ${data.total}</td>
        <td>${percent}%</td>
      `;
      tr.appendChild(actionTd);
      historyTbody.appendChild(tr);
    });
  } catch (error) {
    console.error("Lỗi tải lịch sử:", error);
    historyTbody.innerHTML = '<tr><td colspan="5" style="text-align: center; color: var(--error-color);">Lỗi Firebase: ' + error.message + '</td></tr>';
  }
}

function showHistoryDetails(data) {
  switchView(viewHistoryDetail, navHistory);
  detailSubtitle.textContent = `Bộ đề: ${data.setName} - Điểm: ${data.score}/${data.total}`;
  historyDetailContainer.innerHTML = '';
  
  const quizData = quizSets[data.setId].questions;
  const userAnswers = data.userAnswers || [];
  
  quizData.forEach((q, index) => {
    const qBox = document.createElement('div');
    qBox.className = 'history-q-box';
    
    const userChoice = userAnswers[index];
    
    let selectedOptIndex = -1;
    if (typeof userChoice === 'number') {
      selectedOptIndex = userChoice;
    } else if (typeof userChoice === 'string') {
      selectedOptIndex = q.options.findIndex(opt => opt === userChoice);
    }
    
    let optionsHtml = '';
    q.options.forEach((opt, optIndex) => {
      let optClass = 'history-opt';
      let icon = '';
      if (optIndex === q.correct) {
        optClass += ' correct';
        icon = '✅ ';
      } else if (optIndex === selectedOptIndex) {
        optClass += ' wrong';
        icon = '❌ ';
      }
      optionsHtml += `<div class="${optClass}">${icon}${String.fromCharCode(65 + optIndex)}. ${opt}</div>`;
    });
    
    qBox.innerHTML = `
      <div class="history-q-title">Câu ${index + 1}: ${q.question}</div>
      <div>${optionsHtml}</div>
      <div style="margin-top: 1rem; font-size: 0.9rem; color: var(--teal-primary);">
        <strong>Giải thích:</strong> ${q.explanation}
      </div>
    `;
    historyDetailContainer.appendChild(qBox);
  });
}

async function loadLeaderboard() {
  leaderboardTbody.innerHTML = '<tr><td colspan="4" style="text-align: center;">Đang tải dữ liệu...</td></tr>';
  if (!db) {
    leaderboardTbody.innerHTML = '<tr><td colspan="4" style="text-align: center; color: var(--error-color);">Chưa cấu hình Database.</td></tr>';
    return;
  }
  
  // Populate filter if empty
  if (leaderboardFilter.options.length === 0) {
    const masterOption = document.createElement('option');
    masterOption.value = 'master_test';
    masterOption.innerHTML = '🏆 Bảng Xếp Hạng Master Test';
    masterOption.style.fontWeight = 'bold';
    masterOption.style.color = 'var(--teal-primary)';
    leaderboardFilter.appendChild(masterOption);

    for (const [setId, setData] of Object.entries(quizSets)) {
      const option = document.createElement('option');
      option.value = setId;
      option.textContent = setData.title;
      leaderboardFilter.appendChild(option);
    }
  }
  const selectedSetId = leaderboardFilter.value;
  
  try {
    const q = query(
      collection(db, "quiz_results"), 
      where("setId", "==", selectedSetId)
    );
    const querySnapshot = await getDocs(q);
    
    if (querySnapshot.empty) {
      leaderboardTbody.innerHTML = '<tr><td colspan="4" style="text-align: center;">Chưa có ai hoàn thành bài kiểm tra này.</td></tr>';
      return;
    }
    
    let docsData = querySnapshot.docs.map(doc => doc.data());
    docsData.sort((a, b) => {
      if (b.score !== a.score) {
        return b.score - a.score;
      }
      // Fallback cho bài cũ không có duration (Infinity = rớt xuống đáy)
      const durationA = a.duration !== undefined ? a.duration : Infinity;
      const durationB = b.duration !== undefined ? b.duration : Infinity;
      return durationA - durationB;
    });
    docsData = docsData.slice(0, 10);
    
    leaderboardTbody.innerHTML = '';
    
    // Add Hall of Fame Banner if Master Test
    const existingBanner = document.getElementById('hall-of-fame-banner');
    if (existingBanner) existingBanner.remove();
    
    if (selectedSetId === 'master_test' && docsData.length > 0) {
      const banner = document.createElement('div');
      banner.id = 'hall-of-fame-banner';
      banner.className = 'hall-of-fame';
      banner.innerHTML = `
        <div class="hall-of-fame-title">HALL OF FAME</div>
        <p class="hall-of-fame-text">Vinh danh những DevOps Master xuất sắc nhất hệ mặt trời!</p>
      `;
      leaderboardTbody.parentElement.parentElement.insertBefore(banner, leaderboardTbody.parentElement);
    }

    let rank = 1;
    docsData.forEach((data) => {
      const tr = document.createElement('tr');
      let rankClass = '';
      if (selectedSetId === 'master_test') {
        if (rank === 1) rankClass = 'rank-gold';
        else if (rank === 2) rankClass = 'rank-silver';
        else if (rank === 3) rankClass = 'rank-bronze';
      } else {
        if (rank === 1) rankClass = 'rank-1';
        else if (rank === 2) rankClass = 'rank-2';
        else if (rank === 3) rankClass = 'rank-3';
      }
      
      // Format Duration
      let durationStr = '--:--';
      if (data.duration !== undefined) {
        const m = Math.floor(data.duration / 60);
        const s = data.duration % 60;
        durationStr = `${m}:${s.toString().padStart(2, '0')}`;
      }
      
      // Format Set Name for Master Test
      let displaySetName = data.setName;
      if (selectedSetId === 'master_test' && data.combinedSets && data.combinedSets.length > 0) {
        const setTitles = data.combinedSets.map(id => {
          return quizSets[id] ? quizSets[id].title.replace('Đề ', '').trim() : id;
        }).join(', ');
        displaySetName = `Gồm: ${setTitles}`;
      }
      
      tr.innerHTML = `
        <td class="${rankClass}">#${rank}</td>
        <td style="display: flex; align-items: center; gap: 10px;">
          <img src="${data.photoURL || 'https://via.placeholder.com/30'}" style="width:30px; height:30px; border-radius:50%;">
          ${data.displayName}
        </td>
        <td style="font-size: 0.85rem; color: var(--text-muted);">${displaySetName}</td>
        <td style="font-family: var(--font-mono);">${durationStr}</td>
        <td style="font-family: var(--font-mono); font-weight: bold; color: var(--teal-primary);">${data.score} / ${data.total}</td>
      `;
      leaderboardTbody.appendChild(tr);
      rank++;
    });
  } catch (error) {
    console.error("Lỗi tải Leaderboard:", error);
    leaderboardTbody.innerHTML = '<tr><td colspan="5" style="text-align: center; color: var(--error-color);">Lỗi Firebase: ' + error.message + '</td></tr>';
  }
}

// ==========================================
// ESSAY LOGIC
// ==========================================
function renderEssayMenu() {
  essayGrid.innerHTML = '';
  for (const [key, data] of Object.entries(essaySets)) {
    const card = document.createElement('div');
    card.className = 'deck-card';
    card.innerHTML = `
      <span class="card-tag">${data.icon || '📝'} ${data.questions.length} CÂU HỎI TỰ LUẬN</span>
      <h3>${data.title}</h3>
      <p>${data.description}</p>
    `;
    card.addEventListener('click', () => loadEssayDetail(key));
    essayGrid.appendChild(card);
  }
}

function loadEssayDetail(setId) {
  const data = essaySets[setId];
  essayDetailTitle.textContent = data.title;
  essayDetailSubtitle.textContent = `${data.questions.length} câu hỏi tự luận`;
  
  essayContainer.innerHTML = '';
  data.questions.forEach((q, index) => {
    const item = document.createElement('div');
    item.className = 'essay-item';
    
    const questionTextFormatted = q.question.replace(/\n/g, '<br>');
    
    item.innerHTML = `
      <div class="essay-question">
        <span class="q-text">Câu ${index + 1}: ${questionTextFormatted}</span>
        <button class="essay-toggle-btn">Xem Đáp Án</button>
      </div>
      <div class="essay-answer">
        ${q.answer}
        ${q.referenceFile ? `
        <div class="reference-badge" onclick="openStudyFromQuiz('${q.referenceFile}', '${q.referenceSectionId}')" style="margin-top: 1rem; margin-bottom: 0;">
          <span class="ref-label"><i class="fa-solid fa-book-open"></i> Nguồn ôn tập:</span>
          <span class="ref-file">${q.referenceFile.replace('.md', '')}</span>
          <span class="ref-label"><i class="fa-solid fa-chevron-right"></i></span>
          <span class="ref-section">${q.referenceSection}</span>
        </div>
        ` : ''}
      </div>
    `;
    
    const btn = item.querySelector('.essay-toggle-btn');
    const answer = item.querySelector('.essay-answer');
    
    btn.addEventListener('click', () => {
      answer.classList.toggle('open');
      btn.textContent = answer.classList.contains('open') ? 'Ẩn Đáp Án' : 'Xem Đáp Án';
    });
    
    essayContainer.appendChild(item);
  });
  
  switchView(viewEssayDetail, navEssay);
}

// ==========================================
// STUDY MATERIALS LOGIC
// ==========================================
function renderStudyMenu() {
  studyGrid.innerHTML = '';
  for (const [key, data] of Object.entries(studyMaterials)) {
    const card = document.createElement('div');
    card.className = 'deck-card';
    card.innerHTML = `
      <span class="card-tag">${data.icon} TÀI LIỆU</span>
      <h3>${data.title}</h3>
      <p style="font-size: 0.85rem; color: var(--text-muted);">${data.fileName}</p>
    `;
    card.addEventListener('click', () => loadStudyDetail(key));
    studyGrid.appendChild(card);
  }
}

function loadStudyDetail(materialId) {
  const data = studyMaterials[materialId];
  if (!data) return;
  studyDetailTitle.textContent = `${data.icon} ${data.title}`;
  studyDetailSubtitle.textContent = data.fileName;
  studyContentEl.innerHTML = data.content;
  
  if (window.mermaid) {
    try {
      mermaid.run({ nodes: document.querySelectorAll('.mermaid:not([data-processed])') });
    } catch(e) {
      console.error('Mermaid render error:', e);
    }
  }

  switchView(viewStudyDetail, navStudy);
  // Scroll to top
  const contentArea = document.querySelector('.content-area');
  if (contentArea) contentArea.scrollTop = 0;
}

// Open study material from quiz result (by referenceFile)
function openStudyFromQuiz(refFile, sectionId = null) {
  // Map referenceFile names to studyMaterials keys
  const fileMap = {
    '01_DevOps_Introduction.md': 'devops_intro',
    '02_Git_GitHub.md': 'git_github',
    '02_Git_va_GitHub.md': 'git_github',
    '03_Docker_Swarm.md': 'docker',
    '03_Docker_va_Docker_Swarm.md': 'docker',
    '04_Docker_Containers.md': 'docker',
    '04_Kubernetes.md': 'kubernetes',
    '05_Kubernetes.md': 'kubernetes',
    '05_Jenkins_CICD.md': 'jenkins',
    '05_Jenkins.md': 'jenkins',
    '06_CI_CD_Jenkins.md': 'jenkins',
    '06_GitHub_Actions.md': 'github_actions',
    '07_Azure_DevOps.md': 'azure_devops',
    '07_GitOps_ArgoCD.md': 'argocd',
    '08_Ansible.md': 'ansible',
    '08_IaC_Terraform.md': 'terraform',
    '09_Ansible.md': 'ansible',
    '09_ArgoCD_GitOps.md': 'argocd',
    '09_ArgoCD.md': 'argocd',
    '10_Monitoring_Prometheus.md': 'prometheus',
    '10_Terraform.md': 'terraform',
    '10_Terraform_CloudFormation.md': 'terraform',
    '11_Monitoring_Prometheus_Grafana.md': 'prometheus',
    '11_Prometheus_Grafana.md': 'prometheus',
    '11_Prometheus.md': 'prometheus',
    '12_Cloud_AWS_Azure.md': 'cloud_aws',
    '12_Cloud_AWS.md': 'cloud_aws',
  };
  
  const materialKey = fileMap[refFile];
  if (materialKey && studyMaterials[materialKey]) {
    loadStudyDetail(materialKey);
    
    if (sectionId) {
      setTimeout(() => {
        const targetEl = document.getElementById(sectionId);
        if (targetEl) {
          const contentArea = document.querySelector('.content-area');
          if (contentArea) {
            contentArea.scrollTo({
              top: targetEl.offsetTop - 20,
              behavior: 'smooth'
            });
            // highlight effect
            targetEl.style.transition = 'background-color 0.5s';
            targetEl.style.backgroundColor = 'rgba(94, 234, 212, 0.3)';
            setTimeout(() => targetEl.style.backgroundColor = 'transparent', 2000);
          }
        }
      }, 100);
    }
  }
}

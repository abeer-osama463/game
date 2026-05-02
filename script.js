// ================================
//   GAME DATA
// ================================

const levels = [
  {
    type: "MCQ",
    title: "المستوى 1️⃣ - الأساسيات",
    difficulty: "سهل",
    data: [
      {
        word: "مرحبا 👋",
        correct: "رفع اليد وتحريكها يمينا ويسارا",
        options: [
          "رفع اليد وتحريكها يمينا ويسارا",
          "وضع اليد على الرأس",
          "رفع القدم",
          "النظر للأسفل"
        ]
      },
      {
        word: "شكرا 🙏",
        correct: "وضع اليد على الصدر",
        options: [
          "وضع اليد على الصدر",
          "رفع اليدين للأعلى",
          "تحريك الرأس يمينا ويسارا",
          "النقر على الرأس"
        ]
      },
      {
        word: "نعم ✅",
        correct: "تحريك الرأس لأعلى وأسفل",
        options: [
          "تحريك الرأس لأعلى وأسفل",
          "تحريك الرأس يمينا ويسارا",
          "إشارة بالإبهام",
          "وضع اليد على القلب"
        ]
      }
    ]
  },
  {
    type: "MCQ",
    title: "المستوى 2️⃣ - المتوسط",
    difficulty: "متوسط",
    data: [
      {
        word: "أنا ❤️",
        correct: "وضع اليد على الصدر",
        options: [
          "وضع اليد على الصدر",
          "الإشارة للأمام",
          "رفع اليد العليا",
          "لمس الأنف"
        ]
      },
      {
        word: "أنت 👤",
        correct: "الإشارة للأمام بالإصبع",
        options: [
          "الإشارة للأمام بالإصبع",
          "وضع اليد على الصدر",
          "تحريك اليد للخلف",
          "النقر على الكتف"
        ]
      },
      {
        word: "حب ❤️",
        correct: "عمل قلب بالإصابع",
        options: [
          "عمل قلب بالإصابع",
          "رفع اليد",
          "الجلوس",
          "الدوران"
        ]
      },
      {
        word: "يوم 📅",
        correct: "تحريك اليد من اليسار لليمين",
        options: [
          "تحريك اليد من اليسار لليمين",
          "رفع اليدين",
          "النقر على الأرض",
          "تدوير الرأس"
        ]
      }
    ]
  },
  {
    type: "MCQ",
    title: "المستوى 3️⃣ - المتقدم",
    difficulty: "صعب",
    data: [
      {
        word: "الدراسة 📚",
        correct: "وضع اليدين أمام الوجه كأنها كتاب",
        options: [
          "وضع اليدين أمام الوجه كأنها كتاب",
          "تحريك الذراعين بسرعة",
          "النقر على الرأس",
          "الإشارة للأسفل"
        ]
      },
      {
        word: "المنزل 🏠",
        correct: "عمل سقف بالإصابع",
        options: [
          "عمل سقف بالإصابع",
          "تحريك اليدين للجانب",
          "رفع الرجل",
          "الدوران حول النفس"
        ]
      },
      {
        word: "الأصدقاء 👫",
        correct: "تحريك الإصبع الوسطى بشكل دائري",
        options: [
          "تحريك الإصبع الوسطى بشكل دائري",
          "رفع اليد للأعلى",
          "الإشارة للخلف",
          "النقر على الأرض"
        ]
      },
      {
        word: "السعادة 😊",
        correct: "تحريك الأصابع من الفم للأعلى",
        options: [
          "تحريك الأصابع من الفم للأعلى",
          "وضع اليد على الرأس",
          "تحريك الذراعين بسرعة",
          "القفز للأعلى"
        ]
      }
    ]
  },
  {
    type: "DELIVERY",
    title: "المستوى 4️⃣ - لعبة التوصيل",
    difficulty: "متوسط",
    data: [
      {
        message: "توصيل رسالة 'مرحبا' للصديق",
        sender: "أنت 👤",
        receiver: "الصديق 👫",
        correct: "رفع اليد وتحريكها يمينا ويسارا",
        options: [
          "رفع اليد وتحريكها يمينا ويسارا",
          "وضع اليد على الصدر",
          "رفع القدم",
          "النظر للأسفل"
        ]
      },
      {
        message: "توصيل رسالة 'شكرا' للمعلم",
        sender: "أنت 👤",
        receiver: "المعلم 👨‍🏫",
        correct: "وضع اليد على الصدر",
        options: [
          "وضع اليد على الصدر",
          "رفع اليدين للأعلى",
          "تحريك الرأس يمينا ويسارا",
          "النقر على الرأس"
        ]
      },
      {
        message: "توصيل رسالة 'أنا' للعائلة",
        sender: "أنت 👤",
        receiver: "العائلة 👨‍👩‍👧",
        correct: "وضع اليد على الصدر",
        options: [
          "وضع اليد على الصدر",
          "الإشارة للأمام بالإصبع",
          "تحريك اليد للخلف",
          "النقر على الكتف"
        ]
      },
      {
        message: "توصيل رسالة 'حب' للحبيب",
        sender: "أنت 👤",
        receiver: "الحبيب ❤️",
        correct: "عمل قلب بالإصابع",
        options: [
          "عمل قلب بالإصابع",
          "رفع اليد",
          "الجلوس",
          "الدوران"
        ]
      }
    ]
  },
  {
    type: "SEQUENCE",
    title: "المستوى 5️⃣ - ترتيب الحركات",
    difficulty: "إضافي",
    data: [
      {
        word: "أهلاً وسهلاً 👋",
        correct: "1. رفع اليد → 2. تحريك يمين ويسار → 3. وضع على الصدر",
        options: [
          "1. رفع اليد → 2. تحريك يمين ويسار → 3. وضع على الصدر",
          "1. وضع على الصدر → 2. رفع اليد → 3. تحريك يمين ويسار",
          "1. تحريك يمين ويسار → 2. وضع على الصدر → 3. رفع اليد",
          "1. وضع على الصدر → 2. تحريك يمين ويسار → 3. رفع اليد"
        ]
      },
      {
        word: "كيف حالك؟ 🤔",
        correct: "1. الإشارة للأمام → 2. تحريك الرأس لأعلى وأسفل → 3. وضع اليد على الصدر",
        options: [
          "1. الإشارة للأمام → 2. تحريك الرأس لأعلى وأسفل → 3. وضع اليد على الصدر",
          "1. وضع اليد على الصدر → 2. الإشارة للأمام → 3. تحريك الرأس لأعلى وأسفل",
          "1. تحريك الرأس لأعلى وأسفل → 2. وضع اليد على الصدر → 3. الإشارة للأمام",
          "1. وضع اليد على الصدر → 2. تحريك الرأس لأعلى وأسفل → 3. الإشارة للأمام"
        ]
      },
      {
        word: "أنا بخير 😊",
        correct: "1. وضع اليد على الصدر → 2. تحريك الأصابع من الفم للأعلى → 3. رفع اليدين",
        options: [
          "1. وضع اليد على الصدر → 2. تحريك الأصابع من الفم للأعلى → 3. رفع اليدين",
          "1. رفع اليدين → 2. وضع اليد على الصدر → 3. تحريك الأصابع من الفم للأعلى",
          "1. تحريك الأصابع من الفم للأعلى → 2. رفع اليدين → 3. وضع اليد على الصدر",
          "1. وضع اليد على الصدر → 2. رفع اليدين → 3. تحريك الأصابع من الفم للأعلى"
        ]
      },
      {
        word: "شكراً جزيلاً 🙏",
        correct: "1. وضع اليد على الصدر → 2. تحريك اليد للأمام → 3. رفع اليد للأعلى",
        options: [
          "1. وضع اليد على الصدر → 2. تحريك اليد للأمام → 3. رفع اليد للأعلى",
          "1. رفع اليد للأعلى → 2. وضع اليد على الصدر → 3. تحريك اليد للأمام",
          "1. تحريك اليد للأمام → 2. رفع اليد للأعلى → 3. وضع اليد على الصدر",
          "1. وضع اليد على الصدر → 2. رفع اليد للأعلى → 3. تحريك اليد للأمام"
        ]
      },
      {
        word: "أراك لاحقاً 👋",
        correct: "1. تحريك اليد يمين ويسار → 2. وضع اليد على الرأس → 3. الإشارة للأمام",
        options: [
          "1. تحريك اليد يمين ويسار → 2. وضع اليد على الرأس → 3. الإشارة للأمام",
          "1. الإشارة للأمام → 2. تحريك اليد يمين ويسار → 3. وضع اليد على الرأس",
          "1. وضع اليد على الرأس → 2. الإشارة للأمام → 3. تحريك اليد يمين ويسار",
          "1. تحريك اليد يمين ويسار → 2. الإشارة للأمام → 3. وضع اليد على الرأس"
        ]
      },
      {
        word: "أحبك ❤️",
        correct: "1. وضع اليد على الصدر → 2. عمل قلب بالإصابع → 3. تحريك اليد للأمام",
        options: [
          "1. وضع اليد على الصدر → 2. عمل قلب بالإصابع → 3. تحريك اليد للأمام",
          "1. عمل قلب بالإصابع → 2. وضع اليد على الصدر → 3. تحريك اليد للأمام",
          "1. تحريك اليد للأمام → 2. وضع اليد على الصدر → 3. عمل قلب بالإصابع",
          "1. وضع اليد على الصدر → 2. تحريك اليد للأمام → 3. عمل قلب بالإصابع"
        ]
      }
    ]
  }
];

// ================================
//   GAME STATE
// ================================

let gameState = {
  mode: 'login', // login or register
  currentUser: localStorage.getItem('currentUser') || null,
  currentLevel: 0,
  currentQuestion: 0,
  xp: 10, // بداية بـ 10 نقاط للتشجيع
  lives: 3,
};

// ================================
//   INITIALIZATION
// ================================

window.addEventListener('DOMContentLoaded', () => {
  if (gameState.currentUser) {
    loadUserData();
    showGameScreen();
  } else {
    showAuthScreen();
  }

  setupKeyboardShortcuts();
  updateLeaderboard();
});

// ================================
//   SCREEN MANAGEMENT
// ================================

function showAuthScreen() {
  document.getElementById('authScreen').classList.add('active');
  document.getElementById('gameScreen').classList.remove('active');
}

function showGameScreen() {
  document.getElementById('authScreen').classList.remove('active');
  document.getElementById('gameScreen').classList.add('active');
  updateGameUI();
}

// ================================
//   AUTHENTICATION FUNCTIONS
// ================================

function switchMode(mode) {
  gameState.mode = mode;
  const loginBtn = document.getElementById('loginBtn');
  const registerBtn = document.getElementById('registerBtn');
  const submitBtn = document.getElementById('authSubmitBtn');

  if (mode === 'login') {
    loginBtn.classList.add('active');
    registerBtn.classList.remove('active');
    submitBtn.textContent = '🔓 دخول';
  } else {
    loginBtn.classList.remove('active');
    registerBtn.classList.add('active');
    submitBtn.textContent = '➕ إنشاء الحساب';
  }

  document.getElementById('authError').style.display = 'none';
}

function handleAuth(event) {
  event.preventDefault();

  const username = document.getElementById('authInput').value.trim();
  const errorElement = document.getElementById('authError');

  if (!username) {
    showError('الرجاء إدخال اسم المستخدم');
    return;
  }

  let users = JSON.parse(localStorage.getItem('users') || '{}');

  if (gameState.mode === 'register') {
    if (users[username]) {
      showError('هذا الاسم موجود بالفعل');
      return;
    }
    users[username] = { xp: 0, levels_completed: 0 };
    localStorage.setItem('users', JSON.stringify(users));
    showError('', false);
    alert('✅ تم إنشاء الحساب بنجاح!');
    switchMode('login');
    document.getElementById('authInput').value = '';
    return;
  }

  if (!users[username]) {
    showError('الحساب غير موجود، قم بإنشاء حساب جديد');
    return;
  }

  gameState.currentUser = username;
  localStorage.setItem('currentUser', username);
  loadUserData();
  showGameScreen();
}

function showError(message, isError = true) {
  const errorElement = document.getElementById('authError');
  if (isError) {
    errorElement.textContent = '❌ ' + message;
    errorElement.style.display = 'block';
  } else {
    errorElement.style.display = 'none';
  }
}

function handleLogout() {
  if (confirm('هل تريد تسجيل الخروج؟')) {
    localStorage.removeItem('currentUser');
    gameState.currentUser = null;
    gameState.currentLevel = 0;
    gameState.currentQuestion = 0;
    gameState.xp = 0;
    gameState.lives = 3;
    document.getElementById('authInput').value = '';
    showAuthScreen();
  }
}

// ================================
//   USER DATA MANAGEMENT
// ================================

function loadUserData() {
  const users = JSON.parse(localStorage.getItem('users') || '{}');
  const user = users[gameState.currentUser];

  if (user) {
    gameState.xp = user.xp || 0;
    gameState.lives = 3; // Reset lives for new game
  }
}

function saveUserData() {
  let users = JSON.parse(localStorage.getItem('users') || '{}');
  users[gameState.currentUser] = {
    xp: gameState.xp,
    levels_completed: gameState.currentLevel
  };
  localStorage.setItem('users', JSON.stringify(users));
  updateLeaderboard();
}

function playSound(type) {
  if (!window.AudioContext && !window.webkitAudioContext) return;
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);
  gain.gain.value = 0.1;

  if (type === 'success') {
    osc.type = 'triangle';
    osc.frequency.value = 880;
  } else if (type === 'error') {
    osc.type = 'square';
    osc.frequency.value = 240;
  } else if (type === 'skip') {
    osc.type = 'sine';
    osc.frequency.value = 520;
  } else {
    osc.type = 'sine';
    osc.frequency.value = 440;
  }

  osc.start();
  osc.stop(ctx.currentTime + 0.12);
}

function launchConfetti() {
  const container = document.getElementById('confettiContainer');
  for (let i = 0; i < 18; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = Math.random() * 100 + 'vw';
    piece.style.background = `hsl(${Math.random() * 360}, 90%, 60%)`;
    piece.style.animation = `confettiFall ${1.6 + Math.random() * 0.8}s linear forwards`;
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;
    piece.style.opacity = `${0.7 + Math.random() * 0.3}`;
    piece.style.width = `${8 + Math.random() * 8}px`;
    piece.style.height = `${8 + Math.random() * 8}px`;
    container.appendChild(piece);
    setTimeout(() => {
      piece.remove();
    }, 2200);
  }
}

function updateAchievement(text) {
  const achievementText = document.getElementById('achievementText');
  achievementText.textContent = text;
}

function getLeaderboard() {
  const users = JSON.parse(localStorage.getItem('users') || '{}');
  return Object.entries(users)
    .map(([name, data]) => ({ name, xp: data.xp || 0 }))
    .sort((a, b) => b.xp - a.xp)
    .slice(0, 5);
}

function updateLeaderboard() {
  const leaderboardList = document.getElementById('leaderboardList');
  if (!leaderboardList) return;
  leaderboardList.innerHTML = '';
  const topUsers = getLeaderboard();
  if (!topUsers.length) {
    const li = document.createElement('li');
    li.textContent = 'لا يوجد متصدرون بعد. العب أولاً!';
    leaderboardList.appendChild(li);
    return;
  }
  topUsers.forEach((user, index) => {
    const li = document.createElement('li');
    li.textContent = `${index + 1}. ${user.name} — ${user.xp} نقطة`;
    if (user.name === gameState.currentUser) {
      li.style.color = '#00d4ff';
      li.style.fontWeight = 'bold';
    }
    leaderboardList.appendChild(li);
  });
}

function setupKeyboardShortcuts() {
  document.addEventListener('keydown', (event) => {
    const key = event.key;
    if (key >= '1' && key <= '4') {
      const buttons = document.querySelectorAll('.option-button');
      const index = Number(key) - 1;
      if (buttons[index]) buttons[index].click();
    }
    if (key.toLowerCase() === 's') {
      skipQuestion();
    }
    if (key.toLowerCase() === 'h') {
      showRules();
    }
  });
}

// ================================
//   GAME LOGIC
// ================================

function getCharLetter(index) {
  return String.fromCharCode(65 + index);
}

function updateGameUI() {
  // Update header
  document.getElementById('userName').textContent = gameState.currentUser;
  document.getElementById('xpDisplay').textContent = gameState.xp;
  updateLivesDisplay();

  // Update level info
  const currentLevel = levels[gameState.currentLevel];
  document.getElementById('levelTitle').textContent = currentLevel.title;
  document.getElementById('difficultyDisplay').textContent = currentLevel.difficulty;
  document.getElementById('difficultyDisplay').className = `difficulty-${currentLevel.difficulty}`;

  // Update progress
  const totalQuestions = currentLevel.data.length;
  const progress = ((gameState.currentQuestion + 1) / totalQuestions) * 100;
  document.getElementById('progressFill').style.width = progress + '%';
  document.getElementById('progressText').textContent = 
    `السؤال ${gameState.currentQuestion + 1} من ${totalQuestions}`;

  // Update question card
  const currentQuestion = currentLevel.data[gameState.currentQuestion];
  let questionLabel = "سؤال";
  if (currentLevel.type === 'DELIVERY') {
    questionLabel = "مهمة";
  } else if (currentLevel.type === 'SEQUENCE') {
    questionLabel = "ترتيب";
  }
  document.getElementById('questionNumber').textContent = `${questionLabel} #${gameState.currentQuestion + 1}`;

  if (currentLevel.type === 'DELIVERY') {
    document.getElementById('wordDisplay').innerHTML = `
      <div style="text-align: center; line-height: 1.6;">
        <div style="font-size: 24px; margin-bottom: 10px;">📦 ${currentQuestion.message}</div>
        <div style="font-size: 18px; color: #00d4ff;">من: ${currentQuestion.sender}</div>
        <div style="font-size: 18px; color: #ffca3a;">إلى: ${currentQuestion.receiver}</div>
      </div>
    `;
  } else if (currentLevel.type === 'SEQUENCE') {
    document.getElementById('wordDisplay').innerHTML = `
      <div style="text-align: center; line-height: 1.6;">
        <div style="font-size: 28px; margin-bottom: 15px;">🔄 ${currentQuestion.word}</div>
        <div style="font-size: 16px; color: #888;">رتب الحركات بالترتيب الصحيح:</div>
      </div>
    `;
  } else {
    document.getElementById('wordDisplay').textContent = currentQuestion.word;
  }

  // Update options
  const optionsContainer = document.getElementById('optionsContainer');
  optionsContainer.innerHTML = '';

  currentQuestion.options.forEach((option, index) => {
    const button = document.createElement('button');
    button.className = 'option-button';
    button.onclick = () => answerQuestion(option);

    const letterSpan = document.createElement('span');
    letterSpan.className = 'option-letter';
    letterSpan.textContent = getCharLetter(index);

    const textSpan = document.createElement('span');
    textSpan.className = 'option-text';
    textSpan.textContent = option;

    button.appendChild(letterSpan);
    button.appendChild(textSpan);
    optionsContainer.appendChild(button);
  });

  // Hide message
  const messageBox = document.getElementById('messageBox');
  messageBox.style.display = 'none';
  messageBox.className = 'message-box';
}

function updateLivesDisplay() {
  const livesDisplay = document.getElementById('livesDisplay');
  const lives = gameState.lives;

  if (lives === 3) {
    livesDisplay.textContent = '❤️ ❤️ ❤️';
  } else if (lives === 2) {
    livesDisplay.textContent = '❤️ ❤️ ';
  } else if (lives === 1) {
    livesDisplay.textContent = '❤️ ';
  } else {
    livesDisplay.textContent = '☠️';
  }
}

function answerQuestion(selectedOption) {
  const currentLevel = levels[gameState.currentLevel];
  const currentQuestion = currentLevel.data[gameState.currentQuestion];
  const messageBox = document.getElementById('messageBox');

  if (selectedOption === currentQuestion.correct) {
    gameState.xp += 10;
    let successMsg = '✔️ إجابة صحيحة! +10 نقاط';
    if (currentLevel.type === 'DELIVERY') {
      successMsg = '🚚 تم التوصيل بنجاح! +10 نقاط';
    } else if (currentLevel.type === 'SEQUENCE') {
      successMsg = '🔄 ترتيب صحيح! +10 نقاط';
    }
    messageBox.textContent = successMsg;
    messageBox.className = 'message-box correct';
    playSound('success');
    updateAchievement('عمل رائع! استمر في جمع النقاط.');
  } else {
    gameState.lives -= 1;
    let failMsg = '❌ إجابة خاطئة!';
    if (currentLevel.type === 'DELIVERY') {
      failMsg = '❌ فشل في التوصيل!';
    } else if (currentLevel.type === 'SEQUENCE') {
      failMsg = '❌ ترتيب خاطئ!';
    }
    messageBox.textContent = failMsg;
    messageBox.className = 'message-box wrong';
    playSound('error');
    updateAchievement('حاول مرة أخرى، التعلم يحتاج تجربة.');

    if (gameState.lives <= 0) {
      messageBox.style.display = 'block';
      setTimeout(() => {
        alert('😢 انتهت محاولاتك!\nاللعبة: انتهت\n\nالنقاط النهائية: ' + gameState.xp);
        handleLogout();
      }, 1500);
      return;
    }
  }

  messageBox.style.display = 'block';
  saveUserData();
  updateGameUI();

  setTimeout(() => {
    nextQuestion();
  }, 1500);
}

function nextQuestion() {
  const currentLevel = levels[gameState.currentLevel];
  const totalQuestions = currentLevel.data.length;

  if (gameState.currentQuestion < totalQuestions - 1) {
    gameState.currentQuestion++;
  } else {
    if (gameState.currentLevel < levels.length - 1) {
      gameState.currentLevel++;
      gameState.currentQuestion = 0;
      const messageBox = document.getElementById('messageBox');
      messageBox.textContent = '🎉 تم إكمال المستوى! انتقل للمستوى التالي';
      messageBox.className = 'message-box levelup';
      messageBox.style.display = 'block';
      launchConfetti();
      playSound('success');
      updateAchievement('لقد اجتزت هذا المستوى بنجاح! استمر في التألق.');

      setTimeout(() => {
        updateGameUI();
      }, 2000);

      return;
    } else {
      setTimeout(() => {
        launchConfetti();
        playSound('success');
        updateAchievement('مبروك! لقد أنهيت اللعبة بالكامل!');
        alert('🏆 مبروك! أكملت اللعبة بنجاح!\n\nالنقاط النهائية: ' + gameState.xp);
        handleLogout();
      }, 500);
      return;
    }
  }

  updateGameUI();
}

// ================================
//   RULES MODAL FUNCTIONS
// ================================

function showRules() {
  const modal = document.getElementById('rulesModal');
  modal.style.display = 'flex';
}

function hideRules() {
  const modal = document.getElementById('rulesModal');
  modal.style.display = 'none';
}

// ================================
//   TEST FUNCTIONS
// ================================

function testLevel4() {
  gameState.currentLevel = 3; // المستوى 4 (index 3)
  gameState.currentQuestion = 0;
  gameState.lives = 3; // إعادة الأرواح
  updateGameUI();
}

function testLevel5() {
  gameState.currentLevel = 4; // المستوى 5 (index 4)
  gameState.currentQuestion = 0;
  gameState.lives = 3; // إعادة الأرواح
  updateGameUI();
}

// ================================
//   SKIP FUNCTION
// ================================

function skipQuestion() {
  const messageBox = document.getElementById('messageBox');
  messageBox.textContent = '⏭️ تم التخطي بنجاح!';
  messageBox.className = 'message-box levelup';
  messageBox.style.display = 'block';
  playSound('skip');
  updateAchievement('تخطي ذكي! انت تتحكم في اللعبة.');
  saveUserData();
  setTimeout(() => {
    nextQuestion();
  }, 1500);
}

// Close modal when clicking outside
document.getElementById('rulesModal').addEventListener('click', function(event) {
  if (event.target === this) {
    hideRules();
  }
});

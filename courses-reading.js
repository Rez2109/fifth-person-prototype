/**
 * منطق تعاملی بخش «خواندن» در تب دوره‌ها: روز اول + پلیر با توقف سوال + فیلتر درصد و استمرار ۲۰ روزه
 */
document.addEventListener('DOMContentLoaded', () => {
  const STORAGE_KEY = 'reading_course_day1_v2';
  const STORAGE_KEY_DAY2 = 'reading_course_day2_v1';
  const STORAGE_KEY_DAY3 = 'reading_course_day3_v1';
  const STORAGE_KEY_DAY4 = 'reading_course_day4_v1';

  const defaultState = {
    warmupChoice: null,
    videoQuizzesAnswered: [false, false, false],
    readingDone: false,
    checklistValues: [],
    teacherNote: '',
    day1CompletedDate: null,
    activeStreakDays: 0
  };

  const defaultDay2State = {
    warmupChoice: null,
    openedAccordions: [false, false, false],
    experimentDone: false,
    selectedSigns: [],
    teacherNote: '',
    completedDate: null
  };

  const defaultDay3State = {
    recallQ1: null,
    recallQ2: null,
    videoQuizzesAnswered: [false, false, false],
    strategiesDone: false,
    checklistValues: [],
    teacherNote: '',
    completedDate: null
  };

  const defaultDay4State = {
    recallQ1: null,
    recallQ2: null,
    videoQuizzesAnswered: [false, false],
    scienceOpened: false,
    strategiesDone: false,
    checklistValues: [],
    teacherNote: '',
    completedDate: null
  };

  let state = loadState();
  let day2State = loadDay2State();
  let day3State = loadDay3State();
  let day4State = loadDay4State();

  function loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? { ...defaultState, ...JSON.parse(saved) } : { ...defaultState };
    } catch {
      return { ...defaultState };
    }
  }

  function loadDay2State() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_DAY2);
      return saved ? { ...defaultDay2State, ...JSON.parse(saved) } : { ...defaultDay2State };
    } catch {
      return { ...defaultDay2State };
    }
  }

  function loadDay3State() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_DAY3);
      return saved ? { ...defaultDay3State, ...JSON.parse(saved) } : { ...defaultDay3State };
    } catch {
      return { ...defaultDay3State };
    }
  }

  function loadDay4State() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_DAY4);
      return saved ? { ...defaultDay4State, ...JSON.parse(saved) } : { ...defaultDay4State };
    } catch {
      return { ...defaultDay4State };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues in restricted browsers
    }
  }

  function saveDay2State() {
    try {
      localStorage.setItem(STORAGE_KEY_DAY2, JSON.stringify(day2State));
    } catch {
      // Ignore storage quota issues in restricted browsers
    }
  }

  function saveDay3State() {
    try {
      localStorage.setItem(STORAGE_KEY_DAY3, JSON.stringify(day3State));
    } catch {
      // Ignore storage quota issues in restricted browsers
    }
  }

  function saveDay4State() {
    try {
      localStorage.setItem(STORAGE_KEY_DAY4, JSON.stringify(day4State));
    } catch {
      // Ignore storage quota issues in restricted browsers
    }
  }

  function toFarsi(val) {
    const map = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
    return val.toString().replace(/\d/g, d => map[d]);
  }

  function showCourseToast(msg) {
    const toast = document.getElementById('toastNotice');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3200);
  }

  // محاسبه درصد پیشرفت روز اول: ۱۵٪ آغازین + ۴۵٪ ویدیو و ۳ سوال + ۲۵٪ راهکارها + ۱۵٪ نظر و برنامه معلم
  function calculateDay1Percent() {
    let pct = 0;
    if (state.warmupChoice) pct += 15;
    const answeredCount = state.videoQuizzesAnswered.filter(Boolean).length;
    pct += Math.round((answeredCount / 3) * 45);
    if (state.readingDone) pct += 25;
    if (state.checklistValues.length > 0 || state.teacherNote.trim().length > 0) pct += 15;
    return Math.min(100, pct);
  }

  // محاسبه درصد پیشرفت روز دوم: ۱۵٪ آغازین + ۵۰٪ سه بخش بازشو + ۲۰٪ آزمایش ۵ ثانیه‌ای + ۱۵٪ مشاهده کلاس
  function calculateDay2Percent() {
    let pct = 0;
    if (day2State.warmupChoice) pct += 15;
    const openedCount = day2State.openedAccordions.filter(Boolean).length;
    pct += Math.round((openedCount / 3) * 50);
    if (day2State.experimentDone) pct += 20;
    if (day2State.selectedSigns.length > 0 || day2State.teacherNote.trim().length > 0) pct += 15;
    return Math.min(100, pct);
  }

  // محاسبه درصد پیشرفت درس سوم: ۱۵٪ یادآوری + ۴۵٪ ویدیو و ۳ سوال + ۲۵٪ راهکارها + ۱۵٪ نظر و برنامه معلم
  function calculateDay3Percent() {
    let pct = 0;
    if (day3State.recallQ1) pct += 7;
    if (day3State.recallQ2) pct += 8;
    const answeredCount = day3State.videoQuizzesAnswered.filter(Boolean).length;
    pct += Math.round((answeredCount / 3) * 45);
    if (day3State.strategiesDone) pct += 25;
    if (day3State.checklistValues.length > 0 || day3State.teacherNote.trim().length > 0) pct += 15;
    return Math.min(100, pct);
  }

  // محاسبه درصد پیشرفت درس چهارم: ۱۵٪ یادآوری + ۳۵٪ ویدیو و ۲ سوال + ۱۵٪ پشت صحنه علمی + ۲۰٪ راهکارها + ۱۵٪ نظر معلم
  function calculateDay4Percent() {
    let pct = 0;
    if (day4State.recallQ1) pct += 7;
    if (day4State.recallQ2) pct += 8;
    const answeredCount = day4State.videoQuizzesAnswered.filter(Boolean).length;
    pct += Math.round((answeredCount / 2) * 35);
    if (day4State.scienceOpened) pct += 15;
    if (day4State.strategiesDone) pct += 20;
    if (day4State.checklistValues.length > 0 || day4State.teacherNote.trim().length > 0) pct += 15;
    return Math.min(100, pct);
  }

  // ------------------------------------------------------------------------
  // ۱. ناوبری بین صفحه اصلی دوره و چهار درس
  // ------------------------------------------------------------------------
  const courseHub = document.getElementById('readingCourseHub');
  const day1View = document.getElementById('day1LessonView');
  const day2View = document.getElementById('day2LessonView');
  const day3View = document.getElementById('day3LessonView');
  const day4View = document.getElementById('day4LessonView');
  const day3VideoEl = document.getElementById('day3VideoPlayer');
  const day4VideoEl = document.getElementById('day4VideoPlayer');
  const btnStartDay1 = document.getElementById('btnStartDay1');
  const btnBackToHub = document.getElementById('btnBackToCourseHub');
  const btnBackToHubDay2 = document.getElementById('btnBackToCourseHubDay2');
  const btnBackToHubDay3 = document.getElementById('btnBackToCourseHubDay3');
  const btnBackToHubDay4 = document.getElementById('btnBackToCourseHubDay4');
  const openDay1Buttons = document.querySelectorAll('[data-open-day="1"]');
  const openDay2Buttons = document.querySelectorAll('[data-open-day="2"]');
  const openDay3Buttons = document.querySelectorAll('[data-open-day="3"]');
  const openDay4Buttons = document.querySelectorAll('[data-open-day="4"]');

  function pauseAllVideos() {
    if (typeof videoEl !== 'undefined' && videoEl && !videoEl.paused) videoEl.pause();
    if (day3VideoEl && !day3VideoEl.paused) day3VideoEl.pause();
    if (day4VideoEl && !day4VideoEl.paused) day4VideoEl.pause();
  }

  function openDay1() {
    if (courseHub) courseHub.style.display = 'none';
    if (day2View) day2View.style.display = 'none';
    if (day3View) day3View.style.display = 'none';
    if (day4View) day4View.style.display = 'none';
    if (day1View) day1View.style.display = 'block';
    if (day3VideoEl && !day3VideoEl.paused) day3VideoEl.pause();
    if (day4VideoEl && !day4VideoEl.paused) day4VideoEl.pause();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openDay2() {
    if (courseHub) courseHub.style.display = 'none';
    if (day1View) day1View.style.display = 'none';
    if (day3View) day3View.style.display = 'none';
    if (day4View) day4View.style.display = 'none';
    if (day2View) day2View.style.display = 'block';
    pauseAllVideos();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openDay3() {
    if (courseHub) courseHub.style.display = 'none';
    if (day1View) day1View.style.display = 'none';
    if (day2View) day2View.style.display = 'none';
    if (day4View) day4View.style.display = 'none';
    if (day3View) day3View.style.display = 'block';
    if (typeof videoEl !== 'undefined' && videoEl && !videoEl.paused) videoEl.pause();
    if (day4VideoEl && !day4VideoEl.paused) day4VideoEl.pause();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openDay4() {
    if (courseHub) courseHub.style.display = 'none';
    if (day1View) day1View.style.display = 'none';
    if (day2View) day2View.style.display = 'none';
    if (day3View) day3View.style.display = 'none';
    if (day4View) day4View.style.display = 'block';
    if (typeof videoEl !== 'undefined' && videoEl && !videoEl.paused) videoEl.pause();
    if (day3VideoEl && !day3VideoEl.paused) day3VideoEl.pause();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openHub() {
    if (day1View) day1View.style.display = 'none';
    if (day2View) day2View.style.display = 'none';
    if (day3View) day3View.style.display = 'none';
    if (day4View) day4View.style.display = 'none';
    if (courseHub) courseHub.style.display = 'block';
    pauseAllVideos();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (btnStartDay1) btnStartDay1.addEventListener('click', openDay1);
  openDay1Buttons.forEach(btn => btn.addEventListener('click', openDay1));
  openDay2Buttons.forEach(btn => btn.addEventListener('click', openDay2));
  openDay3Buttons.forEach(btn => btn.addEventListener('click', openDay3));
  openDay4Buttons.forEach(btn => btn.addEventListener('click', openDay4));
  if (btnBackToHub) btnBackToHub.addEventListener('click', openHub);
  if (btnBackToHubDay2) btnBackToHubDay2.addEventListener('click', openHub);
  if (btnBackToHubDay3) btnBackToHubDay3.addEventListener('click', openHub);
  if (btnBackToHubDay4) btnBackToHubDay4.addEventListener('click', openHub);

  // ------------------------------------------------------------------------
  // ۲. تقویم استمرار ۲۰ روزه و فیلترهای دوره
  // ------------------------------------------------------------------------
  const streakGrid = document.getElementById('streakCalendarGrid');
  const streakBadgePill = document.getElementById('streakBadgePill');
  const recognitionBanner = document.getElementById('recognitionBanner');

  function renderStreakCalendar() {
    if (!streakGrid) return;
    const pct1 = calculateDay1Percent();
    const pct2 = calculateDay2Percent();
    const pct3 = calculateDay3Percent();
    const pct4 = calculateDay4Percent();
    let activeDays = 0;
    if (pct1 >= 80) activeDays += 1;
    if (pct2 >= 80) activeDays += 1;
    if (pct3 >= 80) activeDays += 1;
    if (pct4 >= 80) activeDays += 1;
    state.activeStreakDays = activeDays;

    if (streakBadgePill) {
      streakBadgePill.textContent = `${toFarsi(activeDays)} از ۲۰ روز`;
    }

    streakGrid.innerHTML = '';
    for (let i = 1; i <= 20; i++) {
      const cell = document.createElement('div');
      cell.className = 'streak-day-cell';
      if (i <= activeDays) cell.classList.add('is-active');
      if (i === 20) cell.classList.add('is-milestone');
      cell.textContent = toFarsi(i);
      cell.title = `روز ${toFarsi(i)}`;
      streakGrid.appendChild(cell);
    }

    if (recognitionBanner) {
      if (activeDays >= 20) {
        recognitionBanner.textContent = 'تبریک! شما ۲۰ روز متوالی را با موفقیت تکمیل کردید و نشان «معلم پیشرو» برای شما ثبت شد.';
        recognitionBanner.classList.add('is-achieved');
      } else if (activeDays > 0) {
        recognitionBanner.textContent = `${toFarsi(activeDays)} روز فعال در کارنامه پیوستگی شما ثبت شد. ${toFarsi(20 - activeDays)} روز تا نشان تقدیر «معلم پیشرو».`;
        recognitionBanner.classList.remove('is-achieved');
      } else {
        recognitionBanner.textContent = 'با تکمیل پیوسته ۲۰ روز، گواهی و نشان تقدیر «معلم پیشرو» برای شما ثبت می‌شود.';
        recognitionBanner.classList.remove('is-achieved');
      }
    }
  }

  let activeCompletionFilter = 'all';
  let activeConsistencyFilter = 'all';

  function applyCourseFilters() {
    const cards = document.querySelectorAll('#courseDaysList .day-card');
    const emptyMsg = document.getElementById('emptyDaysMessage');
    let visibleCount = 0;

    cards.forEach(card => {
      const pct = Number(card.getAttribute('data-completion') || '0');
      const consistency = card.getAttribute('data-consistency') || 'needs_attention';

      let matchCompletion = true;
      if (activeCompletionFilter === 'completed') matchCompletion = pct === 100;
      else if (activeCompletionFilter === 'in_progress') matchCompletion = pct > 0 && pct < 100;
      else if (activeCompletionFilter === 'not_started') matchCompletion = pct === 0;

      let matchConsistency = true;
      if (activeConsistencyFilter !== 'all') matchConsistency = consistency === activeConsistencyFilter;

      const show = matchCompletion && matchConsistency;
      card.style.display = show ? 'flex' : 'none';
      if (show) visibleCount++;
    });

    if (emptyMsg) {
      emptyMsg.style.display = visibleCount === 0 ? 'block' : 'none';
    }
  }

  document.querySelectorAll('#completionFilterRow .filter-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('#completionFilterRow .filter-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      activeCompletionFilter = chip.getAttribute('data-completion-filter');
      applyCourseFilters();
    });
  });

  document.querySelectorAll('#consistencyFilterRow .filter-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('#consistencyFilterRow .filter-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      activeConsistencyFilter = chip.getAttribute('data-consistency-filter');
      applyCourseFilters();
    });
  });

  // ------------------------------------------------------------------------
  // ۳. پرسش آغازین روز اول
  // ------------------------------------------------------------------------
  const warmupFeedback = document.getElementById('warmupFeedback');
  const warmupButtons = document.querySelectorAll('#warmupOptions .option-btn');

  function renderWarmup() {
    warmupButtons.forEach(btn => {
      const val = btn.getAttribute('data-warmup');
      btn.classList.toggle('selected', val === state.warmupChoice);
    });
    if (state.warmupChoice && warmupFeedback) {
      warmupFeedback.style.display = 'block';
      warmupFeedback.textContent = state.warmupChoice === 'c'
        ? 'دقیقاً؛ گفتار و خواندن از دو مسیر متفاوت در ذهن شکل می‌گیرند و خواندن به آموزش گام‌به‌گام نیاز دارد. ویدیوی زیر را ببینید.'
        : 'پاسخ شما ثبت شد. در ویدیوی زیر می‌بینیم چرا گفتار و خواندن از دو مسیر متفاوت در ذهن شکل می‌گیرند.';
    }
  }

  warmupButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      state.warmupChoice = btn.getAttribute('data-warmup');
      saveState();
      renderWarmup();
      refreshAllUI();
    });
  });

  // ------------------------------------------------------------------------
  // ۴. پلیر ویدیو با توقف خودکار وسط ویدیو و سوالات ساده و غیرتخصصی
  // ------------------------------------------------------------------------
  const videoEl = document.getElementById('day1VideoPlayer');
  const quizOverlay = document.getElementById('inVideoQuizOverlay');
  const quizBadge = document.getElementById('quizCheckpointBadge');
  const quizQuestionEl = document.getElementById('quizModalQuestion');
  const quizOptionsEl = document.getElementById('quizModalOptions');
  const quizFeedbackEl = document.getElementById('quizModalFeedback');
  const btnResumeVideo = document.getElementById('btnResumeVideo');
  const checkpointPills = document.querySelectorAll('.checkpoint-pill');

  const IN_VIDEO_QUIZZES = [
    {
      timeSec: 135,
      timeLabel: '۰۲:۱۵',
      question: 'کودک یک‌ساله بدون کلاس حرف زدن را یاد می‌گیرد، اما دانش‌آموز هفت‌ساله برای خواندن به آموزش نیاز دارد. این تفاوت از کجا می‌آید؟',
      options: [
        'انسان به‌طور طبیعی برای حرف زدن آماده است، اما خواندن مهارتی است که ذهن باید از نو آن را بسازد.',
        'حافظه کودک در هفت‌سالگی هنوز برای نگه داشتن کلمات آماده نیست.',
        'حرف زدن فقط با گوش انجام می‌شود و ربطی به ذهن ندارد.'
      ],
      correctIndex: 0,
      feedback: 'دقیقاً همین‌طور است. به همین دلیل است که صرفاً کتاب خواندنِ اطرافیان برای همه بچه‌ها کافی نیست و برخی دانش‌آموزان به آموزش روشن‌تر و صبر بیشتری نیاز دارند.'
    },
    {
      timeSec: 182,
      timeLabel: '۰۳:۰۲',
      question: 'ذهن دانش‌آموز برای اینکه بتواند شکل حروف را بشناسد و آن‌ها را به صدا وصل کند، چه کار هوشمندانه‌ای انجام می‌دهد؟',
      options: [
        'بخش‌هایی را که قبلاً برای دیدن اشیا و تصویرها بوده، برای شناختن حروف و وصل کردن آن‌ها به صداها آماده می‌کند.',
        'از بخش‌هایی استفاده می‌کند که از بدو تولد فقط برای الفبا ساخته شده‌اند.',
        'کلمات را مثل یک عکس کامل حفظ می‌کند و نیازی به شناخت تک‌تک حروف ندارد.'
      ],
      correctIndex: 0,
      feedback: 'کاملاً درست است. وقتی به دانش‌آموز کمک می‌کنیم شکل هر حرف را به صدای آن وصل کند، دقیقاً همین مسیر را در ذهنش می‌سازیم.'
    },
    {
      timeSec: 239,
      timeLabel: '۰۳:۵۹',
      question: 'وقتی دانش‌آموزی با وجود تلاش، کلمات را آهسته و با مکث می‌خواند، کدام روش بیشترین کمک را به او می‌کند؟',
      options: [
        'نوشتن تکراری و بی‌صدای کلمات در چند صفحه دفتر',
        'تمرین منظم و کوتاه که در آن شکل حروف، صدای آن‌ها و معنی کلمه هم‌زمان با هم تمرین شوند.',
        'فشار برای سریع‌تر خواندن تا سرعتش به بقیه کلاس برسد.'
      ],
      correctIndex: 1,
      feedback: 'آفرین. تمرین کوتاه، آرام و هم‌زمان با صدا و معنا، خیلی مؤثرتر از تکرار زیاد و خسته‌کننده است.'
    }
  ];

  let activeQuizIndex = null;
  let lastTriggeredTime = -1;

  function openQuizAt(index) {
    const q = IN_VIDEO_QUIZZES[index];
    if (!q || !quizOverlay) return;
    activeQuizIndex = index;

    if (videoEl && !videoEl.paused) {
      videoEl.pause();
    }

    quizBadge.textContent = `توقف ${toFarsi(index + 1)} • ${q.timeLabel}`;
    quizQuestionEl.textContent = q.question;
    quizFeedbackEl.style.display = 'none';
    btnResumeVideo.style.display = state.videoQuizzesAnswered[index] ? 'inline-flex' : 'none';

    quizOptionsEl.innerHTML = '';
    q.options.forEach((optText, optIdx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-btn';
      btn.textContent = optText;
      btn.addEventListener('click', () => {
        quizOptionsEl.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected', 'is-correct', 'is-wrong'));
        btn.classList.add('selected');
        if (optIdx === q.correctIndex) {
          btn.classList.add('is-correct');
          quizFeedbackEl.textContent = q.feedback;
        } else {
          btn.classList.add('is-wrong');
          quizFeedbackEl.textContent = `پاسخ دقیق‌تر گزینه ${toFarsi(q.correctIndex + 1)} است: ${q.feedback}`;
        }
        quizFeedbackEl.style.display = 'block';
        btnResumeVideo.style.display = 'inline-flex';
        state.videoQuizzesAnswered[index] = true;
        saveState();
        refreshAllUI();
      });
      quizOptionsEl.appendChild(btn);
    });

    quizOverlay.style.display = 'flex';
  }

  if (videoEl) {
    videoEl.addEventListener('timeupdate', () => {
      const current = Math.floor(videoEl.currentTime);
      if (current === lastTriggeredTime) return;

      IN_VIDEO_QUIZZES.forEach((q, idx) => {
        if (current === q.timeSec && !state.videoQuizzesAnswered[idx] && activeQuizIndex !== idx) {
          lastTriggeredTime = current;
          openQuizAt(idx);
        }
      });
    });
  }

  if (btnResumeVideo) {
    btnResumeVideo.addEventListener('click', () => {
      if (quizOverlay) quizOverlay.style.display = 'none';
      activeQuizIndex = null;
      if (videoEl) {
        videoEl.play().catch(() => {});
      }
    });
  }

  checkpointPills.forEach(pill => {
    pill.addEventListener('click', () => {
      const idx = Number(pill.getAttribute('data-checkpoint'));
      const q = IN_VIDEO_QUIZZES[idx];
      if (videoEl && q) {
        videoEl.currentTime = q.timeSec;
      }
      openQuizAt(idx);
    });
  });

  // ------------------------------------------------------------------------
  // ۵. بخش راهکارها و نظر معلم
  // ------------------------------------------------------------------------
  const btnMarkReading = document.getElementById('btnMarkReadingDone');
  if (btnMarkReading) {
    btnMarkReading.addEventListener('click', () => {
      state.readingDone = !state.readingDone;
      saveState();
      refreshAllUI();
      if (state.readingDone) showCourseToast('مطالعه راهکارها با موفقیت ثبت شد.');
    });
  }

  const checklistInputs = document.querySelectorAll('.day1-action-check');
  checklistInputs.forEach(input => {
    input.checked = state.checklistValues.includes(input.value);
    input.addEventListener('change', () => {
      if (input.value === 'none' && input.checked) {
        checklistInputs.forEach(other => {
          if (other.value !== 'none') other.checked = false;
        });
      } else if (input.value !== 'none' && input.checked) {
        checklistInputs.forEach(other => {
          if (other.value === 'none') other.checked = false;
        });
      }
      state.checklistValues = Array.from(checklistInputs).filter(i => i.checked).map(i => i.value);
      saveState();
      refreshAllUI();
    });
  });

  const teacherNoteInput = document.getElementById('teacherDay1Note');
  if (teacherNoteInput) {
    teacherNoteInput.value = state.teacherNote || '';
    teacherNoteInput.addEventListener('input', () => {
      state.teacherNote = teacherNoteInput.value;
      saveState();
      refreshAllUI();
    });
  }

  const btnCompleteDay1 = document.getElementById('btnCompleteDay1');
  if (btnCompleteDay1) {
    btnCompleteDay1.addEventListener('click', () => {
      if (state.checklistValues.length === 0 && state.teacherNote.trim().length === 0) {
        showCourseToast('لطفاً یک گزینه را انتخاب کنید یا برنامه خودتان را بنویسید.');
        return;
      }
      const pct = calculateDay1Percent();
      if (pct >= 80) {
        state.day1CompletedDate = new Date().toISOString().slice(0, 10);
        state.activeStreakDays = Math.max(1, state.activeStreakDays);
        saveState();
      }
      refreshAllUI();
      showCourseToast(pct === 100
        ? 'این درس با ۱۰۰٪ پیشرفت تکمیل و در استمرار شما ثبت شد!'
        : `پیشرفت شما ${toFarsi(pct)}٪ ذخیره شد. برای ۱۰۰٪، بخش‌های باقی‌مانده را تکمیل کنید.`);
    });
  }

  // ------------------------------------------------------------------------
  // ۶. منطق تعاملی روز دوم: پرسش آغازین، کارت‌های بازشو، آزمایش ۵ ثانیه‌ای و نظر معلم
  // ------------------------------------------------------------------------
  const day2WarmupFeedback = document.getElementById('day2WarmupFeedback');
  const day2WarmupButtons = document.querySelectorAll('#day2WarmupOptions .option-btn');

  function renderDay2Warmup() {
    day2WarmupButtons.forEach(btn => {
      const val = btn.getAttribute('data-day2-warmup');
      btn.classList.toggle('selected', val === day2State.warmupChoice);
      btn.classList.remove('is-correct', 'is-wrong');
      if (val === day2State.warmupChoice) {
        btn.classList.add(val === 'b' ? 'is-correct' : 'is-wrong');
      }
    });
    if (day2State.warmupChoice && day2WarmupFeedback) {
      day2WarmupFeedback.style.display = 'block';
      day2WarmupFeedback.textContent = day2State.warmupChoice === 'b'
        ? 'دقیقاً؛ این دو دانش‌آموز به دو حمایت متفاوت نیاز دارند. در ادامه، روی فلش هر بخش بزنید تا جزئیات را قدم‌به‌قدم ببینید.'
        : 'پاسخ شما ثبت شد. در بخش‌های بازشوی پایین می‌بینیم چرا اولی به کنترل عجله و نگاه، و دومی به سبک کردن بار حافظه فعال نیاز دارد.';
    }
  }

  day2WarmupButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      day2State.warmupChoice = btn.getAttribute('data-day2-warmup');
      saveDay2State();
      renderDay2Warmup();
      refreshAllUI();
    });
  });

  // آکاردئون‌های فلش‌دار تمام بخش‌ها در هر دو درس
  const allAccordionCards = document.querySelectorAll('#tabView-courses .accordion-card');
  const trackedAccordionCards = document.querySelectorAll('#day2LessonView .accordion-card[data-accordion]');
  allAccordionCards.forEach(card => {
    const trigger = card.querySelector('.accordion-trigger');
    if (!trigger) return;

    trigger.addEventListener('click', () => {
      const isOpen = card.classList.toggle('is-open');
      trigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');

      if (!isOpen && card.id === 'blockVideo' && videoEl && !videoEl.paused) {
        videoEl.pause();
      }
      if (!isOpen && card.id === 'day3BlockVideo' && day3VideoEl && !day3VideoEl.paused) {
        day3VideoEl.pause();
      }
      if (!isOpen && card.id === 'day4BlockVideo' && day4VideoEl && !day4VideoEl.paused) {
        day4VideoEl.pause();
      }

      if (card.hasAttribute('data-accordion')) {
        const idx = Number(card.getAttribute('data-accordion'));
        if (isOpen && !day2State.openedAccordions[idx]) {
          day2State.openedAccordions[idx] = true;
          saveDay2State();
          refreshAllUI();
        }
      }

      if (card.hasAttribute('data-day4-science') && isOpen && !day4State.scienceOpened) {
        day4State.scienceOpened = true;
        saveDay4State();
        refreshAllUI();
      }
    });
  });

  // آزمایش ۵ ثانیه‌ای حافظه فعال
  const btnStartWmTest = document.getElementById('btnStartWmTest');
  const wmTokensDisplay = document.getElementById('wmTokensDisplay');
  const wmTimerFill = document.getElementById('wmTimerFill');
  const wmQuestionBox = document.getElementById('wmQuestionBox');
  const wmExperimentFeedback = document.getElementById('wmExperimentFeedback');
  const wmOrderButtons = document.querySelectorAll('#wmOrderOptions .option-btn');
  let wmInterval = null;

  if (btnStartWmTest) {
    btnStartWmTest.addEventListener('click', () => {
      if (wmInterval) clearInterval(wmInterval);
      btnStartWmTest.style.display = 'none';
      if (wmQuestionBox) wmQuestionBox.style.display = 'none';
      if (wmTokensDisplay) wmTokensDisplay.style.display = 'block';
      if (wmTimerFill) wmTimerFill.style.width = '100%';

      let remainingMs = 5000;
      const stepMs = 100;
      wmInterval = setInterval(() => {
        remainingMs -= stepMs;
        const widthPct = Math.max(0, (remainingMs / 5000) * 100);
        if (wmTimerFill) wmTimerFill.style.width = `${widthPct}%`;
        if (remainingMs <= 0) {
          clearInterval(wmInterval);
          wmInterval = null;
          if (wmTokensDisplay) wmTokensDisplay.style.display = 'none';
          if (wmQuestionBox) wmQuestionBox.style.display = 'block';
        }
      }, stepMs);
    });
  }

  wmOrderButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-wm-opt');
      wmOrderButtons.forEach(b => b.classList.remove('selected', 'is-correct', 'is-wrong'));
      btn.classList.add('selected', val === 'correct' ? 'is-correct' : 'is-wrong');
      if (wmExperimentFeedback) {
        wmExperimentFeedback.style.display = 'block';
        wmExperimentFeedback.textContent = val === 'correct'
          ? 'عالی! حتی برای ذهن بزرگسال، نگه داشتن ترتیب این پنج بخش کوتاه کار آسانی نیست. دقیقاً همین فشار را دانش‌آموز هنگام خواندن یک کلمه پنج‌حرفی ناآشنا تجربه می‌کند.'
          : 'دقیقاً همینه؛ ترتیب دقیق گزینه دوم بود: پَر • گُل • تاب • شَب • سَنگ. این فشار کوتاه نشان می‌دهد چرا دانش‌آموز کلاس اول هنگام رسیدن به آخر کلمه، اولش را فراموش می‌کند.';
      }
      day2State.experimentDone = true;
      saveDay2State();
      refreshAllUI();
    });
  });

  // چک‌لیست و یادداشت معلم در روز دوم
  const day2SignInputs = document.querySelectorAll('.day2-sign-check');
  day2SignInputs.forEach(input => {
    input.checked = day2State.selectedSigns.includes(input.value);
    input.addEventListener('change', () => {
      if (input.value === 'none' && input.checked) {
        day2SignInputs.forEach(other => {
          if (other.value !== 'none') other.checked = false;
        });
      } else if (input.value !== 'none' && input.checked) {
        day2SignInputs.forEach(other => {
          if (other.value === 'none') other.checked = false;
        });
      }
      day2State.selectedSigns = Array.from(day2SignInputs).filter(i => i.checked).map(i => i.value);
      saveDay2State();
      refreshAllUI();
    });
  });

  const teacherDay2NoteInput = document.getElementById('teacherDay2Note');
  if (teacherDay2NoteInput) {
    teacherDay2NoteInput.value = day2State.teacherNote || '';
    teacherDay2NoteInput.addEventListener('input', () => {
      day2State.teacherNote = teacherDay2NoteInput.value;
      saveDay2State();
      refreshAllUI();
    });
  }

  const btnCompleteDay2 = document.getElementById('btnCompleteDay2');
  if (btnCompleteDay2) {
    btnCompleteDay2.addEventListener('click', () => {
      if (day2State.selectedSigns.length === 0 && day2State.teacherNote.trim().length === 0) {
        showCourseToast('لطفاً یک نشانه را انتخاب کنید یا تجربه خودتان را بنویسید.');
        return;
      }
      const pct2 = calculateDay2Percent();
      if (pct2 >= 80) {
        day2State.completedDate = new Date().toISOString().slice(0, 10);
        saveDay2State();
      }
      refreshAllUI();
      showCourseToast(pct2 === 100
        ? 'این درس با ۱۰۰٪ پیشرفت تکمیل و در استمرار شما ثبت شد!'
        : `پیشرفت شما ${toFarsi(pct2)}٪ ذخیره شد. برای ۱۰۰٪، بخش‌های باقی‌مانده را تکمیل کنید.`);
    });
  }

  // ------------------------------------------------------------------------
  // ۷. منطق تعاملی درس سوم: یادآوری، ویدیوی دوم با ۳ توقف، راهکارها و نظر معلم
  // ------------------------------------------------------------------------
  const day3Q1Buttons = document.querySelectorAll('#day3RecallQ1Options .option-btn');
  const day3Q1Feedback = document.getElementById('day3RecallQ1Feedback');
  const day3Q2Buttons = document.querySelectorAll('#day3RecallQ2Options .option-btn');
  const day3Q2Feedback = document.getElementById('day3RecallQ2Feedback');

  function renderDay3Recall() {
    day3Q1Buttons.forEach(btn => {
      const val = btn.getAttribute('data-day3-q1');
      btn.classList.toggle('selected', val === day3State.recallQ1);
      btn.classList.remove('is-correct', 'is-wrong');
      if (val === day3State.recallQ1) {
        btn.classList.add(val === 'correct' ? 'is-correct' : 'is-wrong');
      }
    });
    if (day3State.recallQ1 && day3Q1Feedback) {
      day3Q1Feedback.style.display = 'block';
      day3Q1Feedback.textContent = 'دقیقاً. در خط فارسی به‌خاطر نقطه‌ها و کلمات هم‌آغاز، هدایت دقیق نگاه و صبر تا حرف آخر نقش کلیدی دارد.';
    }

    day3Q2Buttons.forEach(btn => {
      const val = btn.getAttribute('data-day3-q2');
      btn.classList.toggle('selected', val === day3State.recallQ2);
      btn.classList.remove('is-correct', 'is-wrong');
      if (val === day3State.recallQ2) {
        btn.classList.add(val === 'correct' ? 'is-correct' : 'is-wrong');
      }
    });
    if (day3State.recallQ2 && day3Q2Feedback) {
      day3Q2Feedback.style.display = 'block';
      day3Q2Feedback.textContent = 'کاملاً درست است. حالا در ویدیوی پایین می‌بینیم چطور در فضای خود کلاس می‌توانیم از این دو بخش حمایت کنیم.';
    }
  }

  day3Q1Buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      day3State.recallQ1 = btn.getAttribute('data-day3-q1');
      saveDay3State();
      renderDay3Recall();
      refreshAllUI();
    });
  });

  day3Q2Buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      day3State.recallQ2 = btn.getAttribute('data-day3-q2');
      saveDay3State();
      renderDay3Recall();
      refreshAllUI();
    });
  });

  // پلیر ویدیوی دوم با ۳ توقف خودکار
  const day3QuizOverlay = document.getElementById('day3InVideoQuizOverlay');
  const day3QuizBadge = document.getElementById('day3QuizCheckpointBadge');
  const day3QuizQuestionEl = document.getElementById('day3QuizModalQuestion');
  const day3QuizOptionsEl = document.getElementById('day3QuizModalOptions');
  const day3QuizFeedbackEl = document.getElementById('day3QuizModalFeedback');
  const btnResumeDay3Video = document.getElementById('btnResumeDay3Video');
  const day3CheckpointPills = document.querySelectorAll('.day3-checkpoint-pill');

  const DAY3_IN_VIDEO_QUIZZES = [
    {
      timeSec: 291,
      timeLabel: '۰۴:۵۱',
      question: 'دانش‌آموزی دو خط اول را خوب می‌خواند اما از خط سوم خسته می‌شود و کلمات را جا می‌اندازد؛ دانش‌آموز دیگری هم با دیدن حرف «آ» سریع به‌جای «آسمان» می‌گوید «آبی». هر کدام در چه بخشی به حمایت نیاز دارند؟',
      options: [
        'نفر اول در حفظ انرژی تمرکز در طول متن، و نفر دوم در صبر کردن و کامل دیدن کلمه پیش از خواندن',
        'هر دو نفر فقط به تذکر بیشتر برای سریع‌تر خواندن نیاز دارند.',
        'هر دو نفر باید از ابتدا الفبا را دوباره تمرین کنند.'
      ],
      correctIndex: 0,
      feedback: 'دقیقاً. توجه فقط یک کلید روشن و خاموش نیست؛ هر دانش‌آموز ممکن است در یک بخش مشخص آن به کمک نیاز داشته باشد.'
    },
    {
      timeSec: 371,
      timeLabel: '۰۶:۱۱',
      question: 'دانش‌آموزی تک‌تک صداهای یک کلمه پنج‌حرفی را بلد است، اما وقتی به صدای آخر می‌رسد، اول کلمه را فراموش می‌کند. دلیل اصلی چیست؟',
      options: [
        'حافظه بلندمدت او حروف را به‌کلی پاک کرده است.',
        'فضای موقت ذهن او که صداها را چند ثانیه کنار هم نگه می‌دارد، زود پر شده و صداهای اولی را از دست داده است.',
        'او با صدای بلند خواندن را دوست ندارد.'
      ],
      correctIndex: 1,
      feedback: 'درست است. حافظه فعال ظرفیت محدودی دارد و هرچه کلمه طولانی‌تر شود، سبک کردن بار آن کمک بزرگ‌تری به دانش‌آموز می‌کند.'
    },
    {
      timeSec: 451,
      timeLabel: '۰۷:۳۱',
      question: 'پژوهش‌ها نشان می‌دهند بسیاری از بازی‌های کامپیوتری تقویت تمرکز که جدا از کتاب و حروف هستند، به‌تنهایی باعث بهتر شدن روخوانی نمی‌شوند. بهترین مسیر کدام است؟',
      options: [
        'افزایش ساعت بازی‌های کامپیوتری در خانه',
        'تمرین تمرکز و حافظه دقیقاً در دل حروف، بخش‌ها و متن واقعی کتاب درسی',
        'متوقف کردن تمرین‌های خواندن تا زمان بهتر شدن تمرکز'
      ],
      correctIndex: 1,
      feedback: 'آفرین. تمرین شناختی زمانی به خواندن منتقل می‌شود که در بافت واقعی کلمات و متن کلاس انجام شود.'
    }
  ];

  let activeDay3QuizIndex = null;
  let lastDay3TriggeredTime = -1;

  function openDay3QuizAt(index) {
    const q = DAY3_IN_VIDEO_QUIZZES[index];
    if (!q || !day3QuizOverlay) return;
    activeDay3QuizIndex = index;

    if (day3VideoEl && !day3VideoEl.paused) {
      day3VideoEl.pause();
    }

    day3QuizBadge.textContent = `توقف ${toFarsi(index + 1)} • ${q.timeLabel}`;
    day3QuizQuestionEl.textContent = q.question;
    day3QuizFeedbackEl.style.display = 'none';
    btnResumeDay3Video.style.display = day3State.videoQuizzesAnswered[index] ? 'inline-flex' : 'none';

    day3QuizOptionsEl.innerHTML = '';
    q.options.forEach((optText, optIdx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-btn';
      btn.textContent = optText;
      btn.addEventListener('click', () => {
        day3QuizOptionsEl.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected', 'is-correct', 'is-wrong'));
        btn.classList.add('selected');
        if (optIdx === q.correctIndex) {
          btn.classList.add('is-correct');
          day3QuizFeedbackEl.textContent = q.feedback;
        } else {
          btn.classList.add('is-wrong');
          day3QuizFeedbackEl.textContent = `پاسخ دقیق‌تر گزینه ${toFarsi(q.correctIndex + 1)} است: ${q.feedback}`;
        }
        day3QuizFeedbackEl.style.display = 'block';
        btnResumeDay3Video.style.display = 'inline-flex';
        day3State.videoQuizzesAnswered[index] = true;
        saveDay3State();
        refreshAllUI();
      });
      day3QuizOptionsEl.appendChild(btn);
    });

    day3QuizOverlay.style.display = 'flex';
  }

  if (day3VideoEl) {
    day3VideoEl.addEventListener('timeupdate', () => {
      const current = Math.floor(day3VideoEl.currentTime);
      if (current === lastDay3TriggeredTime) return;

      DAY3_IN_VIDEO_QUIZZES.forEach((q, idx) => {
        if (current === q.timeSec && !day3State.videoQuizzesAnswered[idx] && activeDay3QuizIndex !== idx) {
          lastDay3TriggeredTime = current;
          openDay3QuizAt(idx);
        }
      });
    });
  }

  if (btnResumeDay3Video) {
    btnResumeDay3Video.addEventListener('click', () => {
      if (day3QuizOverlay) day3QuizOverlay.style.display = 'none';
      activeDay3QuizIndex = null;
      if (day3VideoEl) {
        day3VideoEl.play().catch(() => {});
      }
    });
  }

  day3CheckpointPills.forEach(pill => {
    pill.addEventListener('click', () => {
      const idx = Number(pill.getAttribute('data-day3-checkpoint'));
      const q = DAY3_IN_VIDEO_QUIZZES[idx];
      if (day3VideoEl && q) {
        day3VideoEl.currentTime = q.timeSec;
      }
      openDay3QuizAt(idx);
    });
  });

  // راهکارها و نظر معلم در درس سوم
  const btnMarkDay3Strategies = document.getElementById('btnMarkDay3StrategiesDone');
  if (btnMarkDay3Strategies) {
    btnMarkDay3Strategies.addEventListener('click', () => {
      day3State.strategiesDone = !day3State.strategiesDone;
      saveDay3State();
      refreshAllUI();
      if (day3State.strategiesDone) showCourseToast('مطالعه راهکارها با موفقیت ثبت شد.');
    });
  }

  const day3ActionInputs = document.querySelectorAll('.day3-action-check');
  day3ActionInputs.forEach(input => {
    input.checked = day3State.checklistValues.includes(input.value);
    input.addEventListener('change', () => {
      if (input.value === 'none' && input.checked) {
        day3ActionInputs.forEach(other => {
          if (other.value !== 'none') other.checked = false;
        });
      } else if (input.value !== 'none' && input.checked) {
        day3ActionInputs.forEach(other => {
          if (other.value === 'none') other.checked = false;
        });
      }
      day3State.checklistValues = Array.from(day3ActionInputs).filter(i => i.checked).map(i => i.value);
      saveDay3State();
      refreshAllUI();
    });
  });

  const teacherDay3NoteInput = document.getElementById('teacherDay3Note');
  if (teacherDay3NoteInput) {
    teacherDay3NoteInput.value = day3State.teacherNote || '';
    teacherDay3NoteInput.addEventListener('input', () => {
      day3State.teacherNote = teacherDay3NoteInput.value;
      saveDay3State();
      refreshAllUI();
    });
  }

  const btnCompleteDay3 = document.getElementById('btnCompleteDay3');
  if (btnCompleteDay3) {
    btnCompleteDay3.addEventListener('click', () => {
      if (day3State.checklistValues.length === 0 && day3State.teacherNote.trim().length === 0) {
        showCourseToast('لطفاً یک گزینه را انتخاب کنید یا برنامه خودتان را بنویسید.');
        return;
      }
      const pct3 = calculateDay3Percent();
      if (pct3 >= 80) {
        day3State.completedDate = new Date().toISOString().slice(0, 10);
        saveDay3State();
      }
      refreshAllUI();
      showCourseToast(pct3 === 100
        ? 'این درس با ۱۰۰٪ پیشرفت تکمیل و در استمرار شما ثبت شد!'
        : `پیشرفت شما ${toFarsi(pct3)}٪ ذخیره شد. برای ۱۰۰٪، بخش‌های باقی‌مانده را تکمیل کنید.`);
    });
  }

  // ------------------------------------------------------------------------
  // ۸. منطق تعاملی درس چهارم: یادآوری، ویدیوی سوم با ۲ توقف، پشت صحنه علمی، راهکارها و نظر معلم
  // ------------------------------------------------------------------------
  const day4Q1Buttons = document.querySelectorAll('#day4RecallQ1Options .option-btn');
  const day4Q1Feedback = document.getElementById('day4RecallQ1Feedback');
  const day4Q2Buttons = document.querySelectorAll('#day4RecallQ2Options .option-btn');
  const day4Q2Feedback = document.getElementById('day4RecallQ2Feedback');
  const day4ScienceCard = document.querySelector('#day4LessonView .accordion-card[data-day4-science="1"]');

  function renderDay4Recall() {
    day4Q1Buttons.forEach(btn => {
      const val = btn.getAttribute('data-day4-q1');
      btn.classList.toggle('selected', val === day4State.recallQ1);
      btn.classList.remove('is-correct', 'is-wrong');
      if (val === day4State.recallQ1) {
        btn.classList.add(val === 'correct' ? 'is-correct' : 'is-wrong');
      }
    });
    if (day4State.recallQ1 && day4Q1Feedback) {
      day4Q1Feedback.style.display = 'block';
      day4Q1Feedback.textContent = 'دقیقاً. تمرین زمانی به مهارت خواندن کمک می‌کند که در دل خود کلمات و متن واقعی کلاس انجام شود.';
    }

    day4Q2Buttons.forEach(btn => {
      const val = btn.getAttribute('data-day4-q2');
      btn.classList.toggle('selected', val === day4State.recallQ2);
      btn.classList.remove('is-correct', 'is-wrong');
      if (val === day4State.recallQ2) {
        btn.classList.add(val === 'correct' ? 'is-correct' : 'is-wrong');
      }
    });
    if (day4State.recallQ2 && day4Q2Feedback) {
      day4Q2Feedback.style.display = 'block';
      day4Q2Feedback.textContent = 'کاملاً درست است. سبک کردن بار حافظه فعال به دانش‌آموز فرصت می‌دهد با آرامش کلمه را کامل کند.';
    }
  }

  day4Q1Buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      day4State.recallQ1 = btn.getAttribute('data-day4-q1');
      saveDay4State();
      renderDay4Recall();
      refreshAllUI();
    });
  });

  day4Q2Buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      day4State.recallQ2 = btn.getAttribute('data-day4-q2');
      saveDay4State();
      renderDay4Recall();
      refreshAllUI();
    });
  });

  // پلیر ویدیوی سوم با ۲ توقف خودکار
  const day4QuizOverlay = document.getElementById('day4InVideoQuizOverlay');
  const day4QuizBadge = document.getElementById('day4QuizCheckpointBadge');
  const day4QuizQuestionEl = document.getElementById('day4QuizModalQuestion');
  const day4QuizOptionsEl = document.getElementById('day4QuizModalOptions');
  const day4QuizFeedbackEl = document.getElementById('day4QuizModalFeedback');
  const btnResumeDay4Video = document.getElementById('btnResumeDay4Video');
  const day4CheckpointPills = document.querySelectorAll('.day4-checkpoint-pill');

  const DAY4_IN_VIDEO_QUIZZES = [
    {
      timeSec: 125,
      timeLabel: '۰۲:۰۵',
      question: 'وقتی دانش‌آموزی موقع بلندخوانی جلوی کلاس نگران قضاوت شدن یا خنده هم‌کلاسی‌هاست، چرا حتی کلماتی را که قبلاً بلد بوده اشتباه می‌خواند؟',
      options: [
        'چون در آن لحظه عمداً نمی‌خواهد همکاری کند.',
        'چون ترس و نگرانی ذهن او را در حالت دفاعی قفل می‌کند و انرژی لازم برای تمرکز و خواندن را می‌گیرد.',
        'چون خواندن با صدای بلند ربطی به احساس امنیت در کلاس ندارد.'
      ],
      correctIndex: 1,
      feedback: 'دقیقاً. در فضای پراضطراب، بخش اصلی انرژی ذهن صرف محافظت از خود می‌شود و دیگر توانی برای خواندن باقی نمی‌ماند.'
    },
    {
      timeSec: 281,
      timeLabel: '۰۴:۴۱',
      question: 'دانش‌آموزی هنگام خواندن یک جمله سخت مکث می‌کند و در یک کلمه اشتباه دارد، اما تا آخر جمله ادامه می‌دهد. کدام واکنش معلم هم امنیت روانی می‌سازد و هم انگیزه او را حفظ می‌کند؟',
      options: [
        'مقایسه سریع با هم‌کلاسی که همان خط را بدون مکث خوانده است.',
        'توجه دادن به تلاشش و گفتن اینکه اشتباه بخشی طبیعی از یادگیری است، سپس همراهی آرام روی همان یک کلمه',
        'قطع کردن نوبتش برای اینکه وقت کلاس گرفته نشود.'
      ],
      correctIndex: 1,
      feedback: 'آفرین. بازخوردی که روی تلاش و مسیر یادگیری تکیه می‌کند، به دانش‌آموز جرئت می‌دهد دوباره امتحان کند.'
    }
  ];

  let activeDay4QuizIndex = null;
  let lastDay4TriggeredTime = -1;

  function openDay4QuizAt(index) {
    const q = DAY4_IN_VIDEO_QUIZZES[index];
    if (!q || !day4QuizOverlay) return;
    activeDay4QuizIndex = index;

    if (day4VideoEl && !day4VideoEl.paused) {
      day4VideoEl.pause();
    }

    day4QuizBadge.textContent = `توقف ${toFarsi(index + 1)} • ${q.timeLabel}`;
    day4QuizQuestionEl.textContent = q.question;
    day4QuizFeedbackEl.style.display = 'none';
    btnResumeDay4Video.style.display = day4State.videoQuizzesAnswered[index] ? 'inline-flex' : 'none';

    day4QuizOptionsEl.innerHTML = '';
    q.options.forEach((optText, optIdx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-btn';
      btn.textContent = optText;
      btn.addEventListener('click', () => {
        day4QuizOptionsEl.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected', 'is-correct', 'is-wrong'));
        btn.classList.add('selected');
        if (optIdx === q.correctIndex) {
          btn.classList.add('is-correct');
          day4QuizFeedbackEl.textContent = q.feedback;
        } else {
          btn.classList.add('is-wrong');
          day4QuizFeedbackEl.textContent = `پاسخ دقیق‌تر گزینه ${toFarsi(q.correctIndex + 1)} است: ${q.feedback}`;
        }
        day4QuizFeedbackEl.style.display = 'block';
        btnResumeDay4Video.style.display = 'inline-flex';
        day4State.videoQuizzesAnswered[index] = true;
        saveDay4State();
        refreshAllUI();
      });
      day4QuizOptionsEl.appendChild(btn);
    });

    day4QuizOverlay.style.display = 'flex';
  }

  if (day4VideoEl) {
    day4VideoEl.addEventListener('timeupdate', () => {
      const current = Math.floor(day4VideoEl.currentTime);
      if (current === lastDay4TriggeredTime) return;

      DAY4_IN_VIDEO_QUIZZES.forEach((q, idx) => {
        if (current === q.timeSec && !day4State.videoQuizzesAnswered[idx] && activeDay4QuizIndex !== idx) {
          lastDay4TriggeredTime = current;
          openDay4QuizAt(idx);
        }
      });
    });
  }

  if (btnResumeDay4Video) {
    btnResumeDay4Video.addEventListener('click', () => {
      if (day4QuizOverlay) day4QuizOverlay.style.display = 'none';
      activeDay4QuizIndex = null;
      if (day4VideoEl) {
        day4VideoEl.play().catch(() => {});
      }
    });
  }

  day4CheckpointPills.forEach(pill => {
    pill.addEventListener('click', () => {
      const idx = Number(pill.getAttribute('data-day4-checkpoint'));
      const q = DAY4_IN_VIDEO_QUIZZES[idx];
      if (day4VideoEl && q) {
        day4VideoEl.currentTime = q.timeSec;
      }
      openDay4QuizAt(idx);
    });
  });

  // راهکارها و نظر معلم در درس چهارم
  const btnMarkDay4Strategies = document.getElementById('btnMarkDay4StrategiesDone');
  if (btnMarkDay4Strategies) {
    btnMarkDay4Strategies.addEventListener('click', () => {
      day4State.strategiesDone = !day4State.strategiesDone;
      saveDay4State();
      refreshAllUI();
      if (day4State.strategiesDone) showCourseToast('مطالعه راهکارها با موفقیت ثبت شد.');
    });
  }

  const day4ActionInputs = document.querySelectorAll('.day4-action-check');
  day4ActionInputs.forEach(input => {
    input.checked = day4State.checklistValues.includes(input.value);
    input.addEventListener('change', () => {
      if (input.value === 'none' && input.checked) {
        day4ActionInputs.forEach(other => {
          if (other.value !== 'none') other.checked = false;
        });
      } else if (input.value !== 'none' && input.checked) {
        day4ActionInputs.forEach(other => {
          if (other.value === 'none') other.checked = false;
        });
      }
      day4State.checklistValues = Array.from(day4ActionInputs).filter(i => i.checked).map(i => i.value);
      saveDay4State();
      refreshAllUI();
    });
  });

  const teacherDay4NoteInput = document.getElementById('teacherDay4Note');
  if (teacherDay4NoteInput) {
    teacherDay4NoteInput.value = day4State.teacherNote || '';
    teacherDay4NoteInput.addEventListener('input', () => {
      day4State.teacherNote = teacherDay4NoteInput.value;
      saveDay4State();
      refreshAllUI();
    });
  }

  const btnCompleteDay4 = document.getElementById('btnCompleteDay4');
  if (btnCompleteDay4) {
    btnCompleteDay4.addEventListener('click', () => {
      if (day4State.checklistValues.length === 0 && day4State.teacherNote.trim().length === 0) {
        showCourseToast('لطفاً یک گزینه را انتخاب کنید یا برنامه خودتان را بنویسید.');
        return;
      }
      const pct4 = calculateDay4Percent();
      if (pct4 >= 80) {
        day4State.completedDate = new Date().toISOString().slice(0, 10);
        saveDay4State();
      }
      refreshAllUI();
      showCourseToast(pct4 === 100
        ? 'این درس با ۱۰۰٪ پیشرفت تکمیل و در استمرار شما ثبت شد!'
        : `پیشرفت شما ${toFarsi(pct4)}٪ ذخیره شد. برای ۱۰۰٪، بخش‌های باقی‌مانده را تکمیل کنید.`);
    });
  }

  // ------------------------------------------------------------------------
  // ۹. همگام‌سازی کامل رابط کاربری هر چهار درس
  // ------------------------------------------------------------------------
  function refreshAllUI() {
    const pct = calculateDay1Percent();
    const day1Card = document.querySelector('.day-card[data-day="1"]');
    const day1StatusPill = document.getElementById('day1StatusPill');
    const day1ProgressFill = document.getElementById('day1ProgressFill');
    const day1ConsistencyText = document.getElementById('day1ConsistencyText');
    const lessonProgressChip = document.getElementById('lessonProgressChip');
    const lessonHeaderProgressFill = document.getElementById('lessonHeaderProgressFill');

    if (day1Card) {
      day1Card.setAttribute('data-completion', String(pct));
      day1Card.setAttribute('data-consistency', pct >= 80 ? 'on_time' : 'needs_attention');
    }

    if (day1StatusPill) {
      day1StatusPill.textContent = `${toFarsi(pct)}٪ تکمیل`;
      day1StatusPill.className = `day-status-pill ${pct === 100 ? 'status-done' : 'status-pending'}`;
    }

    if (day1ProgressFill) day1ProgressFill.style.width = `${pct}%`;
    if (lessonHeaderProgressFill) lessonHeaderProgressFill.style.width = `${pct}%`;
    if (lessonProgressChip) lessonProgressChip.textContent = `${toFarsi(pct)}٪ تکمیل`;

    if (day1ConsistencyText) {
      day1ConsistencyText.textContent = pct >= 80 ? 'انجام‌شده در برنامه روزانه ✓' : 'در انتظار تکمیل';
    }

    checkpointPills.forEach((pill, idx) => {
      pill.classList.toggle('is-answered', Boolean(state.videoQuizzesAnswered[idx]));
    });

    if (btnMarkReading) {
      btnMarkReading.classList.toggle('is-done', state.readingDone);
      btnMarkReading.textContent = state.readingDone ? '✓ راهکارها ثبت شد' : 'راهکارها و مثال‌ها را دیدم ✓';
    }

    // همگام‌سازی روز دوم
    const pct2 = calculateDay2Percent();
    const day2Card = document.querySelector('.day-card[data-day="2"]');
    const day2StatusPill = document.getElementById('day2StatusPill');
    const day2ProgressFill = document.getElementById('day2ProgressFill');
    const day2ConsistencyText = document.getElementById('day2ConsistencyText');
    const day2LessonProgressChip = document.getElementById('day2LessonProgressChip');
    const day2HeaderProgressFill = document.getElementById('day2HeaderProgressFill');

    if (day2Card) {
      day2Card.setAttribute('data-completion', String(pct2));
      day2Card.setAttribute('data-consistency', pct2 >= 80 ? 'on_time' : 'needs_attention');
    }
    if (day2StatusPill) {
      day2StatusPill.textContent = `${toFarsi(pct2)}٪ تکمیل`;
      day2StatusPill.className = `day-status-pill ${pct2 === 100 ? 'status-done' : 'status-pending'}`;
    }
    if (day2ProgressFill) day2ProgressFill.style.width = `${pct2}%`;
    if (day2HeaderProgressFill) day2HeaderProgressFill.style.width = `${pct2}%`;
    if (day2LessonProgressChip) day2LessonProgressChip.textContent = `${toFarsi(pct2)}٪ تکمیل`;
    if (day2ConsistencyText) {
      day2ConsistencyText.textContent = pct2 >= 80 ? 'انجام‌شده در برنامه روزانه ✓' : 'در انتظار تکمیل';
    }

    trackedAccordionCards.forEach(card => {
      const idx = Number(card.getAttribute('data-accordion'));
      const isRead = Boolean(day2State.openedAccordions[idx]);
      card.classList.toggle('is-read', isRead);
    });

    if (day2State.experimentDone && wmExperimentFeedback && btnStartWmTest) {
      if (wmQuestionBox && wmQuestionBox.style.display === 'none' && wmTokensDisplay && wmTokensDisplay.style.display === 'none') {
        btnStartWmTest.textContent = 'تکرار آزمایش ۵ ثانیه‌ای';
        btnStartWmTest.style.display = 'inline-flex';
      }
    }

    // همگام‌سازی درس سوم
    const pct3 = calculateDay3Percent();
    const day3Card = document.querySelector('.day-card[data-day="3"]');
    const day3StatusPill = document.getElementById('day3StatusPill');
    const day3ProgressFill = document.getElementById('day3ProgressFill');
    const day3ConsistencyText = document.getElementById('day3ConsistencyText');
    const day3LessonProgressChip = document.getElementById('day3LessonProgressChip');
    const day3HeaderProgressFill = document.getElementById('day3HeaderProgressFill');

    if (day3Card) {
      day3Card.setAttribute('data-completion', String(pct3));
      day3Card.setAttribute('data-consistency', pct3 >= 80 ? 'on_time' : 'needs_attention');
    }
    if (day3StatusPill) {
      day3StatusPill.textContent = `${toFarsi(pct3)}٪ تکمیل`;
      day3StatusPill.className = `day-status-pill ${pct3 === 100 ? 'status-done' : 'status-pending'}`;
    }
    if (day3ProgressFill) day3ProgressFill.style.width = `${pct3}%`;
    if (day3HeaderProgressFill) day3HeaderProgressFill.style.width = `${pct3}%`;
    if (day3LessonProgressChip) day3LessonProgressChip.textContent = `${toFarsi(pct3)}٪ تکمیل`;
    if (day3ConsistencyText) {
      day3ConsistencyText.textContent = pct3 >= 80 ? 'انجام‌شده در برنامه روزانه ✓' : 'در انتظار تکمیل';
    }

    day3CheckpointPills.forEach((pill, idx) => {
      pill.classList.toggle('is-answered', Boolean(day3State.videoQuizzesAnswered[idx]));
    });

    if (btnMarkDay3Strategies) {
      btnMarkDay3Strategies.classList.toggle('is-done', day3State.strategiesDone);
      btnMarkDay3Strategies.textContent = day3State.strategiesDone ? '✓ راهکارها ثبت شد' : 'راهکارها و مثال‌ها را دیدم ✓';
    }

    // همگام‌سازی درس چهارم
    const pct4 = calculateDay4Percent();
    const day4Card = document.querySelector('.day-card[data-day="4"]');
    const day4StatusPill = document.getElementById('day4StatusPill');
    const day4ProgressFill = document.getElementById('day4ProgressFill');
    const day4ConsistencyText = document.getElementById('day4ConsistencyText');
    const day4LessonProgressChip = document.getElementById('day4LessonProgressChip');
    const day4HeaderProgressFill = document.getElementById('day4HeaderProgressFill');

    if (day4Card) {
      day4Card.setAttribute('data-completion', String(pct4));
      day4Card.setAttribute('data-consistency', pct4 >= 80 ? 'on_time' : 'needs_attention');
    }
    if (day4StatusPill) {
      day4StatusPill.textContent = `${toFarsi(pct4)}٪ تکمیل`;
      day4StatusPill.className = `day-status-pill ${pct4 === 100 ? 'status-done' : 'status-pending'}`;
    }
    if (day4ProgressFill) day4ProgressFill.style.width = `${pct4}%`;
    if (day4HeaderProgressFill) day4HeaderProgressFill.style.width = `${pct4}%`;
    if (day4LessonProgressChip) day4LessonProgressChip.textContent = `${toFarsi(pct4)}٪ تکمیل`;
    if (day4ConsistencyText) {
      day4ConsistencyText.textContent = pct4 >= 80 ? 'انجام‌شده در برنامه روزانه ✓' : 'در انتظار تکمیل';
    }

    if (day4ScienceCard) {
      day4ScienceCard.classList.toggle('is-read', Boolean(day4State.scienceOpened));
    }

    day4CheckpointPills.forEach((pill, idx) => {
      pill.classList.toggle('is-answered', Boolean(day4State.videoQuizzesAnswered[idx]));
    });

    if (btnMarkDay4Strategies) {
      btnMarkDay4Strategies.classList.toggle('is-done', day4State.strategiesDone);
      btnMarkDay4Strategies.textContent = day4State.strategiesDone ? '✓ راهکارها ثبت شد' : 'راهکارها و مثال‌ها را دیدم ✓';
    }

    renderWarmup();
    renderDay2Warmup();
    renderDay3Recall();
    renderDay4Recall();
    renderStreakCalendar();
    applyCourseFilters();
  }

  refreshAllUI();
});

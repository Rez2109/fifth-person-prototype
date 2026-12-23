/**
 * داشبورد هوشمند معلم | منطق تعاملی (علامت‌گذاری اطلاعیه‌ها و منوی ۵ گانه)
 * Teacher Dashboard Interactive Logic
 */

document.addEventListener('DOMContentLoaded', () => {
  // ------------------------------------------------------------------------
  // ۱. مدیریت وضعیت دکمه‌های «انجام شد» برای اطلاعیه‌ها
  // ------------------------------------------------------------------------
  const doneButtons = document.querySelectorAll('.btn-action-done');
  const pendingCounterChip = document.getElementById('pendingCounterChip');
  const notifBadge = document.getElementById('notifCountBadge');

  function updateCounters() {
    const totalCards = document.querySelectorAll('.announcement-card').length;
    const completedCards = document.querySelectorAll('.announcement-card.is-completed').length;
    const pendingCount = totalCards - completedCards;

    if (pendingCounterChip) {
      pendingCounterChip.textContent = `${toFarsiDigits(pendingCount)} اطلاعیه در انتظار بررسی`;
    }

    if (notifBadge) {
      if (pendingCount > 0) {
        notifBadge.style.display = 'flex';
        notifBadge.textContent = toFarsiDigits(pendingCount);
      } else {
        notifBadge.style.display = 'none';
      }
    }
  }

  function toFarsiDigits(num) {
    const farsiMap = ['۰','۱','۲','۳','۴','۵','۶','۷','۸','۹'];
    return num.toString().replace(/\d/g, d => farsiMap[d]);
  }

  doneButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const card = btn.closest('.announcement-card');
      if (!card) return;

      const isAlreadyDone = btn.classList.contains('is-done');

      if (!isAlreadyDone) {
        // علامت‌گذاری به عنوان انجام شده
        btn.classList.add('is-done');
        btn.innerHTML = `
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
          <span>✓ انجام شد</span>
        `;
        card.classList.add('is-completed');
        showToast('اطلاعیه با موفقیت به عنوان «انجام‌شده» ثبت گردید.');
      } else {
        // بازگرداندن به حالت در انتظار
        btn.classList.remove('is-done');
        btn.innerHTML = `<span>انجام شد ✓</span>`;
        card.classList.remove('is-completed');
        showToast('اطلاعیه مجدداً به لیست کارهای در انتظار بازگشت.');
      }

      updateCounters();
    });
  });

  // مقداردهی اولیه شمارنده‌ها
  updateCounters();

  // ------------------------------------------------------------------------
  // ۲. فیلتر کردن اطلاعیه‌ها (همه / در انتظار / انجام‌شده‌ها)
  // ------------------------------------------------------------------------
  const filterChips = document.querySelectorAll('.filter-chip');
  filterChips.forEach(chip => {
    chip.addEventListener('click', () => {
      filterChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');

      const filterType = chip.getAttribute('data-filter');
      const allCards = document.querySelectorAll('.announcement-card');

      allCards.forEach(card => {
        const isDone = card.classList.contains('is-completed');
        if (filterType === 'all') {
          card.style.display = 'flex';
        } else if (filterType === 'pending') {
          card.style.display = isDone ? 'none' : 'flex';
        } else if (filterType === 'done') {
          card.style.display = isDone ? 'flex' : 'none';
        }
      });
    });
  });

  // ------------------------------------------------------------------------
  // ۳. مدیریت منوی ۵ گانه ناوبری (دوره‌ها، دانش‌آموزان، چت‌بات، وبینارها، پروفایل)
  // ------------------------------------------------------------------------
  const navButtons = document.querySelectorAll('.nav-item-btn');
  const feedContainer = document.getElementById('announcementsFeed');
  const tabPanels = document.querySelectorAll('.tab-content-panel');
  const homeShortcuts = document.querySelectorAll('.btn-home-shortcut');

  function showSection(targetKey) {
    // اگر هدف بازگشت به اطلاعیه‌ها باشد
    if (targetKey === 'announcements') {
      if (feedContainer) feedContainer.style.display = 'block';
      tabPanels.forEach(panel => panel.classList.remove('active'));
      navButtons.forEach(btn => {
        if (btn.getAttribute('data-target') === 'announcements') {
          btn.classList.add('active');
        } else {
          btn.classList.remove('active');
        }
      });
      
      homeShortcuts.forEach(btn => btn.classList.add('active'));
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    homeShortcuts.forEach(btn => btn.classList.remove('active'));

    // پنهان کردن فید اطلاعیه‌ها
    if (feedContainer) feedContainer.style.display = 'none';

    // نمایش پنل مد نظر
    tabPanels.forEach(panel => {
      if (panel.id === `tabView-${targetKey}`) {
        panel.classList.add('active');
      } else {
        panel.classList.remove('active');
      }
    });

    // به‌روزرسانی وضعیت اکتیو در منوی پایین و سایدبار
    navButtons.forEach(btn => {
      if (btn.getAttribute('data-target') === targetKey) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  navButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const target = btn.getAttribute('data-target');
      showSection(target);
    });
  });

  // دکمه‌های بازگشت به اطلاعیه‌ها
  homeShortcuts.forEach(btn => {
    btn.addEventListener('click', () => {
      showSection('announcements');
    });
  });

  const backButtons = document.querySelectorAll('.btn-back-to-feed');
  backButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      showSection('announcements');
    });
  });

  // ------------------------------------------------------------------------
  // ۴. شبیه‌سازی دریافت پیام/آپدیت جدید
  // ------------------------------------------------------------------------
  const notifBellBtn = document.getElementById('notifBellBtn');
  if (notifBellBtn) {
    notifBellBtn.addEventListener('click', () => {
      showSection('announcements');
      showToast('تابلوی اعلانات به‌روز است. ۲ مورد نیازمند اقدام شماست.');
    });
  }

  // ------------------------------------------------------------------------
  // ۵. توابع نوتیفیکیشن پیام (Toast)
  // ------------------------------------------------------------------------
  const toast = document.getElementById('toastNotice');
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    if (toastTimer) clearTimeout(toastTimer);

    toast.textContent = message;
    toast.classList.add('show');
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 3200);
  }

  // ------------------------------------------------------------------------
  // ۶. چت‌بات شناور پایین سمت چپ (باز شدن + تمام‌صفحه هنگام نوشتن)
  // ------------------------------------------------------------------------
  const chatbotFab = document.getElementById('floatingChatbotFab');
  const chatbotOverlay = document.getElementById('chatbotOverlay');
  const chatbotCloseBtn = document.getElementById('chatbotCloseBtn');
  const chatbotToggleFullBtn = document.getElementById('chatbotToggleFullBtn');
  const chatbotForm = document.getElementById('chatbotForm');
  const chatbotInput = document.getElementById('chatbotInput');
  const chatbotMessages = document.getElementById('chatbotMessages');

  if (chatbotFab && chatbotOverlay) {
    chatbotFab.addEventListener('click', () => {
      chatbotOverlay.classList.add('is-open');
      chatbotOverlay.setAttribute('aria-hidden', 'false');
      chatbotFab.classList.add('is-hidden');
      if (chatbotInput) chatbotInput.focus();
    });

    if (chatbotCloseBtn) {
      chatbotCloseBtn.addEventListener('click', () => {
        chatbotOverlay.classList.remove('is-open', 'is-fullscreen');
        chatbotOverlay.setAttribute('aria-hidden', 'true');
        chatbotFab.classList.remove('is-hidden');
      });
    }

    if (chatbotToggleFullBtn) {
      chatbotToggleFullBtn.addEventListener('click', () => {
        chatbotOverlay.classList.toggle('is-fullscreen');
      });
    }

    if (chatbotInput) {
      chatbotInput.addEventListener('input', () => {
        if (chatbotInput.value.trim().length > 0) {
          chatbotOverlay.classList.add('is-fullscreen');
        }
      });
    }

    function sendChatMessage(text) {
      if (!text || !chatbotMessages) return;

      const userMsg = document.createElement('div');
      userMsg.className = 'chat-msg user';
      userMsg.textContent = text;
      chatbotMessages.appendChild(userMsg);
      chatbotMessages.scrollTop = chatbotMessages.scrollHeight;

      setTimeout(() => {
        const botMsg = document.createElement('div');
        botMsg.className = 'chat-msg bot';
        botMsg.textContent = 'پیام شما دریافت شد. در نسخه کامل، دستیار معلم پنجمین نفر به صورت هوشمند به این سوال پاسخ می‌دهد.';
        chatbotMessages.appendChild(botMsg);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
      }, 450);
    }

    document.querySelectorAll('.quick-reply-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const msg = btn.getAttribute('data-msg') || btn.textContent.trim();
        sendChatMessage(msg);
      });
    });

    if (chatbotForm && chatbotInput && chatbotMessages) {
      chatbotForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = chatbotInput.value.trim();
        if (!text) return;

        chatbotInput.value = '';
        sendChatMessage(text);
      });
    }
  }

  // ------------------------------------------------------------------------
  // ۷. تب دانش‌آموزان (ایجادشده از چت‌بات + تفکیک نمای معلم و والدین)
  // ------------------------------------------------------------------------
  const studentsData = {
    s1: {
      name: 'آرش محمدی',
      avatar: 'آ',
      avatarClass: 'st-lilac',
      grade: 'پایه سوم • ثبت‌شده از طریق چت‌بات',
      parentStatus: 'والدین متصل',
      parentStatusClass: 'status-connected',
      focus: 'تمرکز در خواندن متن‌های طولانی و درک مطلب.',
      privateNote: 'در خواندن گروهی مشارکت خوبی دارد؛ فقط در متن‌های بالای یک پاراگراف سریع خسته می‌شود.',
      parentSummary: 'آرش در کلاس بسیار باانگیزه است. تمرین‌های کوتاه روزانه در منزل کمک زیادی به تقویت خواندن او می‌کند.',
      worksheets: [
        { title: 'کاربرگ بخش‌بندی جملات کوتاه', shared: true },
        { title: 'تمرین خط‌کشی زیر کلمات کلیدی', shared: true },
        { title: 'چک‌لیست مشاهده معلم (خصوصی)', shared: false }
      ]
    },
    s2: {
      name: 'سارا کریمی',
      avatar: 'س',
      avatarClass: 'st-sage',
      grade: 'پایه چهارم • ثبت‌شده از طریق چت‌بات',
      parentStatus: 'در انتظار دعوت',
      parentStatusClass: 'status-pending',
      focus: 'تبدیل صورت مسئله ریاضی به مراحل ساده حل.',
      privateNote: 'محاسبات ذهنی خوبی دارد؛ نیاز به تمرین بیشتر در درک کلمات کلیدی مسائل کلامی دارد.',
      parentSummary: 'سارا در محاسبات دقت خوبی دارد. با تمرین‌های تصویری، حل مسائل کلامی برایش بسیار ساده‌تر می‌شود.',
      worksheets: [
        { title: 'کاربرگ تصویری حل مسئله دو مرحله‌ای', shared: false }
      ]
    },
    s3: {
      name: 'ماهان رضایی',
      avatar: 'م',
      avatarClass: 'st-lemon',
      grade: 'پایه دوم • ثبت‌شده از طریق چت‌بات',
      parentStatus: 'والدین متصل',
      parentStatusClass: 'status-connected',
      focus: 'هماهنگی دست و چشم و فاصله‌گذاری بین کلمات در نوشتن.',
      privateNote: 'از بازی‌های حرکتی کوچک قبل از املا استقبال می‌کند و خط خواناتری می‌نویسد.',
      parentSummary: 'ماهان با تشویق‌های کوتاه و تمرین‌های دست‌ورزی خانگی پیشرفت بسیار خوبی در نوشتن داشته است.',
      worksheets: [
        { title: 'تمرین فاصله‌گذاری با استیکر انگشتی', shared: true },
        { title: 'کاربرگ رونویسی کوتاه تصویری', shared: true },
        { title: 'فعالیت دست‌ورزی سرگرم‌کننده', shared: true }
      ]
    }
  };

  const studentsListView = document.getElementById('studentsListView');
  const studentDetailView = document.getElementById('studentDetailView');
  const backToStudentsBtn = document.getElementById('backToStudentsBtn');
  const openChatbotFromStudentsBtn = document.getElementById('openChatbotFromStudentsBtn');
  const studentSearchInput = document.getElementById('studentSearchInput');

  function renderStudentDetail(id) {
    const s = studentsData[id];
    if (!s || !studentsListView || !studentDetailView) return;

    document.getElementById('detailAvatar').textContent = s.avatar;
    document.getElementById('detailAvatar').className = `student-avatar ${s.avatarClass}`;
    document.getElementById('detailName').textContent = s.name;
    document.getElementById('detailGrade').textContent = s.grade;

    const statusEl = document.getElementById('detailParentStatus');
    statusEl.textContent = s.parentStatus;
    statusEl.className = `parent-status-badge ${s.parentStatusClass}`;

    document.getElementById('detailFocus').textContent = s.focus;
    document.getElementById('detailPrivateNote').textContent = s.privateNote;
    document.getElementById('detailParentSummary').textContent = s.parentSummary;

    const teacherList = document.getElementById('detailWorksheets');
    const parentList = document.getElementById('detailParentWorksheets');

    teacherList.innerHTML = s.worksheets.map(w => `
      <div class="worksheet-item">
        <span>${w.title}</span>
        <span class="worksheet-status-pill ${w.shared ? '' : 'is-draft'}">${w.shared ? 'ارسال‌شده برای والدین' : 'پیش‌نویس معلم'}</span>
      </div>
    `).join('');

    const sharedItems = s.worksheets.filter(w => w.shared);
    parentList.innerHTML = sharedItems.length
      ? sharedItems.map(w => `
          <div class="worksheet-item">
            <span>${w.title}</span>
            <span class="worksheet-status-pill">قابل مشاهده</span>
          </div>
        `).join('')
      : '<p style="font-size:0.78rem;color:#66666E;">هنوز کاربرگی برای والدین ارسال نشده است.</p>';

    studentsListView.style.display = 'none';
    studentDetailView.style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  document.querySelectorAll('.student-card').forEach(card => {
    card.addEventListener('click', () => {
      renderStudentDetail(card.getAttribute('data-student-id'));
    });
  });

  if (backToStudentsBtn && studentsListView && studentDetailView) {
    backToStudentsBtn.addEventListener('click', () => {
      studentDetailView.style.display = 'none';
      studentsListView.style.display = 'block';
    });
  }

  if (openChatbotFromStudentsBtn && chatbotFab) {
    openChatbotFromStudentsBtn.addEventListener('click', () => {
      chatbotFab.click();
    });
  }

  if (studentSearchInput) {
    studentSearchInput.addEventListener('input', () => {
      const q = studentSearchInput.value.trim();
      document.querySelectorAll('.student-card').forEach(card => {
        card.style.display = card.textContent.includes(q) ? 'flex' : 'none';
      });
    });
  }

  document.querySelectorAll('.student-view-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.student-view-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const view = tab.getAttribute('data-view');
      document.getElementById('studentTeacherPanel').classList.toggle('active', view === 'teacher');
      document.getElementById('studentParentPanel').classList.toggle('active', view === 'parent');
    });
  });
});

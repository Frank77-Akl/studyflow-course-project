"use strict";

const STORAGE_KEY = "studyflow:data:v1";
const FOCUS_SECONDS = 25 * 60;
const BREAK_SECONDS = 5 * 60;

const translations = {
  zh: {
    locale: "zh-CN",
    documentTitle: "StudyFlow · 学习计划与专注统计",
    skipLink: "跳到主要内容",
    brandHome: "StudyFlow 首页",
    brandTagline: "把今天的专注，变成看得见的进步",
    switchToEnglish: "切换为英文",
    switchToChinese: "切换为中文",
    switchToLightTheme: "切换浅色主题",
    switchToDarkTheme: "切换深色主题",
    welcomeEyebrow: "今日学习面板",
    welcomeTitle: "保持节奏，专注当下。",
    welcomeMessage: "从一件最重要的小事开始，让每一次专注都有记录。",
    addTask: "新建任务",
    summaryAria: "学习数据概览",
    todayFocus: "今日专注",
    pendingTasks: "待办任务",
    completedToday: "今日完成",
    studyStreak: "连续学习",
    zeroMinutes: "0 分钟",
    noFocusYet: "完成第一次专注后开始累计",
    focusProgressOne: "已完成 {count} 次专注",
    focusProgressMany: "已完成 {count} 次专注",
    pendingCaption: "从最重要的一项开始",
    allTasksDone: "任务已全部完成",
    completedCaption: "今天又向前走了一步",
    keepFocusing: "继续保持专注",
    streakActive: "连续专注，节奏正在形成",
    streakInactive: "今天完成专注即可点亮",
    taskPanelKicker: "计划清单",
    taskPanelTitle: "我的学习任务",
    searchPlaceholder: "搜索任务或课程",
    filterAria: "任务状态筛选",
    filterAll: "全部",
    filterTodo: "待完成",
    filterDone: "已完成",
    noTasksTitle: "还没有任务",
    noTasksCopy: "先添加一项今天想完成的学习任务。",
    addFirstTask: "添加第一项任务",
    noMatchesTitle: "没有匹配的任务",
    noMatchesCopy: "换一个关键词或筛选条件试试。",
    viewAllTasks: "查看全部任务",
    todayProgress: "今日进度",
    chartKicker: "数据回顾",
    chartTitle: "最近 7 天专注",
    weekTotal: "本周累计",
    chartCaption: "柱状高度代表当天累计完成的专注时长",
    chartAria: "最近七天专注时长柱状图",
    todayShort: "今天",
    timerKicker: "专注空间",
    timerTitle: "保持专注",
    timerReady: "准备开始",
    timerModeAria: "计时模式",
    focusMode: "专注",
    breakMode: "休息",
    focusModeShort: "专注",
    breakModeShort: "休息",
    durationLabel: "本次专注时长",
    durationOne: "1 分钟（演示）",
    durationFifteen: "15 分钟",
    durationTwentyFive: "25 分钟",
    durationFortyFive: "45 分钟",
    relatedTask: "关联学习任务",
    freeFocus: "自由专注",
    startFocus: "开始专注",
    startBreak: "开始休息",
    pause: "暂停",
    resume: "继续",
    resetTimer: "重置计时器",
    timerHintRunningFocus: "正在专注，保持当下",
    timerHintRunningBreak: "放松一下，准备继续",
    timerHintPaused: "已暂停，随时继续",
    timerHintReady: "准备好后开始",
    timerFocusing: "专注中",
    timerOnBreak: "休息中",
    timerPaused: "已暂停",
    recentKicker: "学习足迹",
    recentTitle: "最近专注",
    loadDemo: "载入示例",
    emptySession: "完成一次专注后，记录会出现在这里。",
    footerTech: "StudyFlow · 原生 HTML / CSS / JavaScript",
    footerStorage: "数据仅保存在当前浏览器中",
    dialogKicker: "学习计划",
    newTask: "新建任务",
    editTask: "编辑任务",
    close: "关闭",
    taskName: "任务名称",
    taskPlaceholder: "例如：复习 JavaScript 事件处理",
    course: "所属课程",
    courseFrontend: "Web 前端",
    courseJavaScript: "JavaScript",
    courseHtmlCss: "HTML & CSS",
    courseOther: "其他课程",
    courseSelf: "自主安排",
    priority: "优先级",
    priorityHigh: "高",
    priorityMedium: "中",
    priorityLow: "低",
    priorityHighLabel: "高优先级",
    priorityMediumLabel: "中优先级",
    priorityLowLabel: "低优先级",
    priorityDefaultLabel: "普通",
    dueDate: "截止日期",
    overdue: "已逾期",
    dueToday: "今天截止",
    dueTomorrow: "明天截止",
    dueOn: "{date} 截止",
    cancel: "取消",
    saveTask: "保存任务",
    markDone: "将“{title}”标记为完成",
    markTodo: "将“{title}”标记为待完成",
    editTaskAria: "编辑“{title}”",
    deleteTaskAria: "删除“{title}”",
    confirmDelete: "确定删除任务“{title}”吗？",
    taskUpdated: "任务已更新",
    taskAdded: "新任务已添加",
    taskCompleted: "任务已完成",
    taskRestored: "任务已恢复为待完成",
    taskDeleted: "任务已删除",
    timerReset: "计时器已重置",
    focusFinished: "专注完成，共 {duration}",
    breakFinished: "休息结束，准备继续专注",
    confirmDemo: "载入示例会追加演示任务和专注记录，是否继续？",
    demoLoaded: "示例数据已载入",
    demoExists: "示例数据已经存在",
    storageUnavailable: "浏览器暂时无法保存数据",
    taskUnitOne: "项",
    taskUnitMany: "项",
    dayUnitOne: "天",
    dayUnitMany: "天",
    minuteUnit: "{count} 分钟",
    minutesUnit: "{count} 分钟",
    sampleTaskEvents: "复习 JavaScript 事件委托",
    sampleTaskLayout: "完善响应式页面布局",
    sampleTaskNotes: "整理 StudyFlow 项目笔记",
    demoSessionLayout: "完善响应式页面布局",
    demoSessionEvents: "JavaScript 事件委托练习",
    demoSessionRequirements: "整理课程项目需求",
    demoSessionFree: "自由专注"
  },
  en: {
    locale: "en-US",
    documentTitle: "StudyFlow | Study Planning and Focus Tracking",
    skipLink: "Skip to main content",
    brandHome: "StudyFlow home",
    brandTagline: "Make focused study visible and trackable",
    switchToEnglish: "Switch to English",
    switchToChinese: "Switch to Chinese",
    switchToLightTheme: "Switch to light theme",
    switchToDarkTheme: "Switch to dark theme",
    welcomeEyebrow: "TODAY'S STUDY BOARD",
    welcomeTitle: "Keep your rhythm. Focus on what matters.",
    welcomeMessage: "Start with one important task and turn every focus session into a visible record.",
    addTask: "New task",
    summaryAria: "Study overview",
    todayFocus: "Focus today",
    pendingTasks: "Open tasks",
    completedToday: "Completed today",
    studyStreak: "Study streak",
    zeroMinutes: "0 min",
    noFocusYet: "Your first focus session starts the count",
    focusProgressOne: "Completed {count} focus session",
    focusProgressMany: "Completed {count} focus sessions",
    pendingCaption: "Start with the most important task",
    allTasksDone: "All tasks are complete",
    completedCaption: "You moved forward today",
    keepFocusing: "Keep building your focus",
    streakActive: "Your study rhythm is taking shape",
    streakInactive: "Complete a focus session to start",
    taskPanelKicker: "PLAN",
    taskPanelTitle: "My study tasks",
    searchPlaceholder: "Search tasks or courses",
    filterAria: "Filter tasks by status",
    filterAll: "All",
    filterTodo: "Open",
    filterDone: "Completed",
    noTasksTitle: "No tasks yet",
    noTasksCopy: "Add the first study task you want to complete today.",
    addFirstTask: "Add your first task",
    noMatchesTitle: "No matching tasks",
    noMatchesCopy: "Try a different keyword or filter.",
    viewAllTasks: "View all tasks",
    todayProgress: "Today's progress",
    chartKicker: "INSIGHTS",
    chartTitle: "Focus over the last 7 days",
    weekTotal: "Weekly total",
    chartCaption: "Bar height shows the total focus time completed each day",
    chartAria: "Bar chart of focus time over the last seven days",
    todayShort: "Today",
    timerKicker: "FOCUS ROOM",
    timerTitle: "Stay focused",
    timerReady: "Ready to start",
    timerModeAria: "Timer mode",
    focusMode: "Focus",
    breakMode: "Break",
    focusModeShort: "Focus",
    breakModeShort: "Break",
    durationLabel: "Session length",
    durationOne: "1 min (demo)",
    durationFifteen: "15 minutes",
    durationTwentyFive: "25 minutes",
    durationFortyFive: "45 minutes",
    relatedTask: "Linked task",
    freeFocus: "Free focus",
    startFocus: "Start focus",
    startBreak: "Start break",
    pause: "Pause",
    resume: "Resume",
    resetTimer: "Reset timer",
    timerHintRunningFocus: "Stay present and keep going",
    timerHintRunningBreak: "Take a short break",
    timerHintPaused: "Paused and ready to continue",
    timerHintReady: "Ready when you are",
    timerFocusing: "Focusing",
    timerOnBreak: "On break",
    timerPaused: "Paused",
    recentKicker: "ACTIVITY",
    recentTitle: "Recent focus",
    loadDemo: "Load demo",
    emptySession: "Completed focus sessions will appear here.",
    footerTech: "StudyFlow | Native HTML, CSS and JavaScript",
    footerStorage: "Data stays in this browser",
    dialogKicker: "STUDY PLAN",
    newTask: "New task",
    editTask: "Edit task",
    close: "Close",
    taskName: "Task name",
    taskPlaceholder: "For example: Review JavaScript event handling",
    course: "Course",
    courseFrontend: "Web Front-End",
    courseJavaScript: "JavaScript",
    courseHtmlCss: "HTML & CSS",
    courseOther: "Other course",
    courseSelf: "Self-directed study",
    priority: "Priority",
    priorityHigh: "High",
    priorityMedium: "Medium",
    priorityLow: "Low",
    priorityHighLabel: "High priority",
    priorityMediumLabel: "Medium priority",
    priorityLowLabel: "Low priority",
    priorityDefaultLabel: "Normal",
    dueDate: "Due date",
    overdue: "Overdue",
    dueToday: "Due today",
    dueTomorrow: "Due tomorrow",
    dueOn: "Due {date}",
    cancel: "Cancel",
    saveTask: "Save task",
    markDone: "Mark “{title}” as complete",
    markTodo: "Mark “{title}” as open",
    editTaskAria: "Edit “{title}”",
    deleteTaskAria: "Delete “{title}”",
    confirmDelete: "Delete the task “{title}”?",
    taskUpdated: "Task updated",
    taskAdded: "New task added",
    taskCompleted: "Task completed",
    taskRestored: "Task moved back to open",
    taskDeleted: "Task deleted",
    timerReset: "Timer reset",
    focusFinished: "Focus complete: {duration}",
    breakFinished: "Break finished. Ready to focus again",
    confirmDemo: "Add demo tasks and focus records to the current data?",
    demoLoaded: "Demo data loaded",
    demoExists: "Demo data is already present",
    storageUnavailable: "The browser could not save your changes",
    taskUnitOne: "task",
    taskUnitMany: "tasks",
    dayUnitOne: "day",
    dayUnitMany: "days",
    minuteUnit: "{count} min",
    minutesUnit: "{count} min",
    sampleTaskEvents: "Review JavaScript event delegation",
    sampleTaskLayout: "Improve the responsive layout",
    sampleTaskNotes: "Organize StudyFlow project notes",
    demoSessionLayout: "Responsive layout practice",
    demoSessionEvents: "JavaScript event delegation practice",
    demoSessionRequirements: "Organize course project requirements",
    demoSessionFree: "Free focus"
  }
};

const els = {
  todayLabel: document.querySelector("#today-label"),
  languageToggle: document.querySelector("#language-toggle"),
  languageToggleLabel: document.querySelector("#language-toggle-label"),
  themeToggle: document.querySelector("#theme-toggle"),
  todayFocus: document.querySelector("#today-focus-value"),
  todayFocusCaption: document.querySelector("#today-focus-caption"),
  pendingTasks: document.querySelector("#pending-task-value"),
  pendingCaption: document.querySelector("#pending-task-caption"),
  completedTasks: document.querySelector("#completed-task-value"),
  completedCaption: document.querySelector("#completed-task-caption"),
  streak: document.querySelector("#streak-value"),
  streakCaption: document.querySelector("#streak-caption"),
  taskCount: document.querySelector("#task-count"),
  taskList: document.querySelector("#task-list"),
  taskEmpty: document.querySelector("#task-empty-state"),
  emptyTitle: document.querySelector("#empty-state-title"),
  emptyCopy: document.querySelector("#empty-state-copy"),
  emptyAdd: document.querySelector("#empty-add-button"),
  search: document.querySelector("#task-search"),
  filterTabs: [...document.querySelectorAll(".filter-tab")],
  todayProgressLabel: document.querySelector("#today-progress-label"),
  todayProgressBar: document.querySelector("#today-progress-bar"),
  addTask: document.querySelector("#add-task-button"),
  chart: document.querySelector("#bar-chart"),
  weekFocus: document.querySelector("#week-focus-value"),
  chartMaxLabel: document.querySelector("#chart-max-label"),
  chartMidLabel: document.querySelector("#chart-mid-label"),
  timerRing: document.querySelector("#timer-ring"),
  timerDisplay: document.querySelector("#timer-display"),
  timerModeLabel: document.querySelector("#timer-mode-label"),
  timerHint: document.querySelector("#timer-hint"),
  timerStatus: document.querySelector("#timer-status"),
  timerToggle: document.querySelector("#timer-toggle"),
  timerReset: document.querySelector("#timer-reset"),
  focusDuration: document.querySelector("#focus-duration"),
  focusTask: document.querySelector("#focus-task"),
  modeButtons: [...document.querySelectorAll(".mode-button")],
  sessionList: document.querySelector("#session-list"),
  emptySession: document.querySelector("#empty-session"),
  loadDemo: document.querySelector("#load-demo-button"),
  dialog: document.querySelector("#task-dialog"),
  taskForm: document.querySelector("#task-form"),
  dialogTitle: document.querySelector("#dialog-title"),
  closeDialog: document.querySelector("#close-dialog-button"),
  cancelDialog: document.querySelector("#cancel-dialog-button"),
  taskId: document.querySelector("#task-id"),
  taskTitle: document.querySelector("#task-title"),
  taskCourse: document.querySelector("#task-course"),
  taskPriority: document.querySelector("#task-priority"),
  taskDueDate: document.querySelector("#task-due-date"),
  toast: document.querySelector("#toast")
};

const state = {
  tasks: [],
  sessions: [],
  settings: {
    theme: "light",
    focusMinutes: 25,
    language: "zh"
  },
  filter: {
    status: "all",
    keyword: ""
  }
};

const timer = {
  mode: "focus",
  durationSeconds: FOCUS_SECONDS,
  remainingSeconds: FOCUS_SECONDS,
  endAt: null,
  intervalId: null,
  running: false,
  selectedTaskId: ""
};

let toastTimeoutId = null;

function t(key, values = {}) {
  const dictionary = translations[state.settings.language] || translations.zh;
  const fallback = translations.zh[key] ?? key;
  const template = dictionary[key] ?? fallback;

  return String(template).replace(/\{(\w+)\}/g, (_, token) =>
    Object.prototype.hasOwnProperty.call(values, token) ? values[token] : `{${token}}`
  );
}

function formatUnit(value, singularKey, pluralKey) {
  return t(value === 1 ? singularKey : pluralKey, { count: value });
}

function formatTaskCount(count) {
  return `${count} ${formatUnit(count, "taskUnitOne", "taskUnitMany")}`;
}

function formatDayCount(count) {
  return `${count} ${formatUnit(count, "dayUnitOne", "dayUnitMany")}`;
}

function getCourseKey(course) {
  const aliases = {
    "Web 前端": "frontend",
    "Web Front-End": "frontend",
    JavaScript: "javascript",
    "HTML & CSS": "html-css",
    "其他课程": "other",
    "Other course": "other",
    "自主安排": "self",
    "Self-directed study": "self"
  };
  return aliases[course] || course;
}

function getCourseLabel(course) {
  const key = getCourseKey(course);
  const labelKeys = {
    frontend: "courseFrontend",
    javascript: "courseJavaScript",
    "html-css": "courseHtmlCss",
    other: "courseOther",
    self: "courseSelf"
  };
  return labelKeys[key] ? t(labelKeys[key]) : course;
}

const builtInTitleKeys = new Map([
  ["复习 JavaScript 事件委托", "sampleTaskEvents"],
  ["Review JavaScript event delegation", "sampleTaskEvents"],
  ["完善响应式页面布局", "sampleTaskLayout"],
  ["Improve the responsive layout", "sampleTaskLayout"],
  ["整理 StudyFlow 项目笔记", "sampleTaskNotes"],
  ["Organize StudyFlow project notes", "sampleTaskNotes"],
  ["JavaScript 事件委托练习", "demoSessionEvents"],
  ["JavaScript event delegation practice", "demoSessionEvents"],
  ["整理课程项目需求", "demoSessionRequirements"],
  ["Organize course project requirements", "demoSessionRequirements"],
  ["自由专注", "demoSessionFree"],
  ["Free focus", "demoSessionFree"]
]);

function normalizeTask(task) {
  const titleKey = task.titleKey || builtInTitleKeys.get(task.title) || null;
  return {
    ...task,
    course: getCourseKey(task.course),
    titleKey
  };
}

function normalizeSession(session) {
  return {
    ...session,
    course: getCourseKey(session.course),
    taskTitleKey: session.taskTitleKey || builtInTitleKeys.get(session.taskTitle) || null
  };
}

function getTaskTitle(task) {
  return task.titleKey ? t(task.titleKey) : task.title;
}

function getSessionTitle(session) {
  return session.taskTitleKey ? t(session.taskTitleKey) : (session.taskTitle || t("freeFocus"));
}

function createId(prefix) {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return `${prefix}_${crypto.randomUUID()}`;
  }
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

function startOfDay(date = new Date()) {
  const result = new Date(date);
  result.setHours(0, 0, 0, 0);
  return result;
}

function dateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function todayKey() {
  return dateKey(new Date());
}

function addDays(date, amount) {
  const result = new Date(date);
  result.setDate(result.getDate() + amount);
  return result;
}

function localDateFromInput(value) {
  if (!value) return null;
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function formatMinutes(totalSeconds) {
  const minutes = Math.round(totalSeconds / 60);
  return t(minutes === 1 ? "minuteUnit" : "minutesUnit", { count: minutes });
}

function formatTimer(seconds) {
  const safeSeconds = Math.max(0, seconds);
  const minutes = Math.floor(safeSeconds / 60);
  const rest = safeSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(rest).padStart(2, "0")}`;
}

function getDefaultTasks() {
  const now = Date.now();
  const today = new Date();
  return [
    {
      id: createId("task"),
      titleKey: "sampleTaskEvents",
      course: "javascript",
      priority: "high",
      dueDate: dateKey(addDays(today, 1)),
      completed: false,
      createdAt: now,
      completedAt: null
    },
    {
      id: createId("task"),
      titleKey: "sampleTaskLayout",
      course: "html-css",
      priority: "medium",
      dueDate: dateKey(addDays(today, 3)),
      completed: false,
      createdAt: now - 1500,
      completedAt: null
    },
    {
      id: createId("task"),
      titleKey: "sampleTaskNotes",
      course: "frontend",
      priority: "low",
      dueDate: dateKey(today),
      completed: false,
      createdAt: now - 3000,
      completedAt: null
    }
  ];
}

function saveState() {
  const persisted = {
    tasks: state.tasks,
    sessions: state.sessions,
    settings: state.settings
  };

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
  } catch (error) {
    console.warn("StudyFlow 本地数据保存失败：", error);
    showToast(t("storageUnavailable"));
  }
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      state.tasks = getDefaultTasks();
      saveState();
      return;
    }

    const data = JSON.parse(raw);
    state.tasks = Array.isArray(data.tasks) ? data.tasks.map(normalizeTask) : [];
    state.sessions = Array.isArray(data.sessions) ? data.sessions.map(normalizeSession) : [];
    state.settings = {
      ...state.settings,
      ...(data.settings || {})
    };
    if (!translations[state.settings.language]) {
      state.settings.language = "zh";
    }
  } catch (error) {
    console.warn("StudyFlow 本地数据读取失败：", error);
    state.tasks = getDefaultTasks();
  }
}

function applyTranslations() {
  const language = state.settings.language === "en" ? "en" : "zh";
  document.documentElement.lang = language === "en" ? "en" : "zh-CN";
  document.documentElement.dataset.language = language;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.setAttribute("placeholder", t(element.dataset.i18nPlaceholder));
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    element.setAttribute("aria-label", t(element.dataset.i18nAriaLabel));
  });

  els.languageToggleLabel.textContent = language === "zh" ? "EN" : "中文";
  els.languageToggle.setAttribute(
    "aria-label",
    language === "zh" ? t("switchToEnglish") : t("switchToChinese")
  );
  els.themeToggle.setAttribute(
    "aria-label",
    state.settings.theme === "dark" ? t("switchToLightTheme") : t("switchToDarkTheme")
  );
}

function setTheme(theme) {
  const resolvedTheme = theme === "dark" ? "dark" : "light";
  state.settings.theme = resolvedTheme;
  document.documentElement.dataset.theme = resolvedTheme;
  document.documentElement.style.colorScheme = resolvedTheme;
  els.themeToggle.setAttribute("aria-pressed", String(resolvedTheme === "dark"));
  els.themeToggle.setAttribute(
    "aria-label",
    resolvedTheme === "dark" ? t("switchToLightTheme") : t("switchToDarkTheme")
  );
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute("content", resolvedTheme === "dark" ? "#0e1421" : "#f3f6fb");
  }
}

function renderHeader() {
  const now = new Date();
  els.todayLabel.textContent = new Intl.DateTimeFormat(t("locale"), {
    month: "long",
    day: "numeric",
    weekday: "long"
  }).format(now);
}

function getTodaySessions() {
  const key = todayKey();
  return state.sessions.filter((session) => dateKey(new Date(session.finishedAt)) === key);
}

function getCompletedToday() {
  const key = todayKey();
  return state.tasks.filter(
    (task) => task.completed && task.completedAt && dateKey(new Date(task.completedAt)) === key
  ).length;
}

function getStreak() {
  const activeDays = new Set(
    state.sessions.map((session) => dateKey(new Date(session.finishedAt)))
  );

  let streak = 0;
  let cursor = startOfDay();

  if (!activeDays.has(dateKey(cursor))) {
    cursor = addDays(cursor, -1);
  }

  while (activeDays.has(dateKey(cursor))) {
    streak += 1;
    cursor = addDays(cursor, -1);
  }

  return streak;
}

function getTodayTaskProgress() {
  const key = todayKey();
  const todayTasks = state.tasks.filter((task) => !task.dueDate || task.dueDate <= key);
  const completed = todayTasks.filter((task) => task.completed).length;
  return { total: todayTasks.length, completed };
}

function renderSummary() {
  const todaySessions = getTodaySessions();
  const todaySeconds = todaySessions.reduce(
    (total, session) => total + Number(session.durationSeconds || 0),
    0
  );
  const pending = state.tasks.filter((task) => !task.completed).length;
  const completedToday = getCompletedToday();
  const streak = getStreak();
  const progress = getTodayTaskProgress();
  const progressPercent = progress.total ? (progress.completed / progress.total) * 100 : 0;

  els.todayFocus.textContent = formatMinutes(todaySeconds);
  els.todayFocusCaption.textContent = todaySessions.length
    ? t(todaySessions.length === 1 ? "focusProgressOne" : "focusProgressMany", {
        count: todaySessions.length
      })
    : t("noFocusYet");
  els.pendingTasks.textContent = formatTaskCount(pending);
  els.pendingCaption.textContent = pending ? t("pendingCaption") : t("allTasksDone");
  els.completedTasks.textContent = formatTaskCount(completedToday);
  els.completedCaption.textContent = completedToday ? t("completedCaption") : t("keepFocusing");
  els.streak.textContent = formatDayCount(streak);
  els.streakCaption.textContent = streak
    ? t("streakActive")
    : t("streakInactive");

  els.todayProgressLabel.textContent = `${progress.completed} / ${progress.total}`;
  els.todayProgressBar.style.width = `${progressPercent}%`;
}

function getFilteredTasks() {
  const keyword = state.filter.keyword.trim().toLowerCase();

  return state.tasks.filter((task) => {
    const matchesStatus =
      state.filter.status === "all" ||
      (state.filter.status === "todo" && !task.completed) ||
      (state.filter.status === "done" && task.completed);
    const searchableText = [
      task.title,
      getTaskTitle(task),
      task.course,
      getCourseLabel(task.course)
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    const matchesKeyword = !keyword || searchableText.includes(keyword);

    return matchesStatus && matchesKeyword;
  });
}

function getDueLabel(dueDate) {
  if (!dueDate) return { text: "", overdue: false };

  const today = todayKey();
  const tomorrow = dateKey(addDays(new Date(), 1));

  if (dueDate < today) {
    return { text: t("overdue"), overdue: true };
  }
  if (dueDate === today) {
    return { text: t("dueToday"), overdue: false };
  }
  if (dueDate === tomorrow) {
    return { text: t("dueTomorrow"), overdue: false };
  }

  return {
    text: t("dueOn", {
      date: new Intl.DateTimeFormat(t("locale"), {
      month: "numeric",
      day: "numeric"
      }).format(localDateFromInput(dueDate))
    }),
    overdue: false
  };
}

function createTaskElement(task) {
  const card = document.createElement("article");
  card.className = `task-card${task.completed ? " is-completed" : ""}`;
  card.dataset.id = task.id;
  const taskTitle = getTaskTitle(task);

  const check = document.createElement("button");
  check.className = "task-check";
  check.type = "button";
  check.dataset.action = "toggle";
  check.setAttribute(
    "aria-label",
    t(task.completed ? "markTodo" : "markDone", { title: taskTitle })
  );
  check.innerHTML =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg>';

  const content = document.createElement("div");
  content.className = "task-content";

  const title = document.createElement("h3");
  title.className = "task-title";
  title.textContent = taskTitle;
  title.title = taskTitle;

  const meta = document.createElement("div");
  meta.className = "task-meta";

  const course = document.createElement("span");
  course.className = "tag";
  course.textContent = getCourseLabel(task.course);

  const priorityKeys = {
    high: "priorityHighLabel",
    medium: "priorityMediumLabel",
    low: "priorityLowLabel"
  };
  const priority = document.createElement("span");
  priority.className = `priority priority--${task.priority}`;
  priority.textContent = t(priorityKeys[task.priority] || "priorityDefaultLabel");

  meta.append(course, priority);

  const due = getDueLabel(task.dueDate);
  if (due.text) {
    const dueElement = document.createElement("span");
    dueElement.className = `due-date${due.overdue && !task.completed ? " is-overdue" : ""}`;
    dueElement.textContent = due.text;
    meta.append(dueElement);
  }

  content.append(title, meta);

  const actions = document.createElement("div");
  actions.className = "task-actions";
  actions.innerHTML = `
    <button class="task-action" type="button" data-action="edit" aria-label="${escapeAttribute(
      t("editTaskAria", { title: taskTitle })
    )}">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="m14 6 4 4M5 19l3.8-.8L19 8a2.8 2.8 0 0 0-4-4L4.8 14.2 4 18l1 1Z"/>
      </svg>
    </button>
    <button class="task-action" type="button" data-action="delete" aria-label="${escapeAttribute(
      t("deleteTaskAria", { title: taskTitle })
    )}">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13M10 11v5M14 11v5"/>
      </svg>
    </button>
  `;

  card.append(check, content, actions);
  return card;
}

function escapeAttribute(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function renderTasks() {
  const filteredTasks = getFilteredTasks();
  const hasTasks = state.tasks.length > 0;
  const hasResults = filteredTasks.length > 0;

  els.taskList.replaceChildren();
  els.taskCount.textContent = formatTaskCount(state.tasks.length);
  els.taskEmpty.hidden = hasResults;
  els.taskList.hidden = !hasResults;

  if (!hasResults) {
    if (!hasTasks) {
      els.emptyTitle.textContent = t("noTasksTitle");
      els.emptyCopy.textContent = t("noTasksCopy");
      els.emptyAdd.textContent = t("addFirstTask");
    } else {
      els.emptyTitle.textContent = t("noMatchesTitle");
      els.emptyCopy.textContent = t("noMatchesCopy");
      els.emptyAdd.textContent = t("viewAllTasks");
    }
    return;
  }

  const fragment = document.createDocumentFragment();
  filteredTasks.forEach((task) => fragment.append(createTaskElement(task)));
  els.taskList.append(fragment);
}

function renderFocusTaskOptions() {
  const currentValue = els.focusTask.value || timer.selectedTaskId;
  const todoTasks = state.tasks.filter((task) => !task.completed);
  els.focusTask.replaceChildren();

  const freeOption = document.createElement("option");
  freeOption.value = "";
  freeOption.textContent = t("freeFocus");
  els.focusTask.append(freeOption);

  todoTasks.forEach((task) => {
    const option = document.createElement("option");
    option.value = task.id;
    option.textContent = getTaskTitle(task);
    els.focusTask.append(option);
  });

  const stillExists = todoTasks.some((task) => task.id === currentValue);
  els.focusTask.value = stillExists ? currentValue : "";
  timer.selectedTaskId = els.focusTask.value;
}

function renderChart() {
  const days = [];
  const today = startOfDay();

  for (let offset = 6; offset >= 0; offset -= 1) {
    const date = addDays(today, -offset);
    const key = dateKey(date);
    const seconds = state.sessions
      .filter((session) => dateKey(new Date(session.finishedAt)) === key)
      .reduce((total, session) => total + Number(session.durationSeconds || 0), 0);
    const minutes = Math.round(seconds / 60);
    days.push({ date, minutes, isToday: offset === 0 });
  }

  const maxMinutes = Math.max(...days.map((day) => day.minutes), 10);
  const roundedMax = Math.ceil(maxMinutes / 10) * 10;
  const weekMinutes = days.reduce((total, day) => total + day.minutes, 0);
  els.weekFocus.textContent = formatMinutes(weekMinutes * 60);
  els.chartMaxLabel.textContent = String(roundedMax);
  els.chartMidLabel.textContent = String(Math.round(roundedMax / 2));
  els.chart.replaceChildren();

  days.forEach((day) => {
    const column = document.createElement("div");
    column.className = `chart-column${day.isToday ? " is-today" : ""}`;

    const value = document.createElement("span");
    value.className = "chart-column__value";
    value.textContent = day.minutes ? `${day.minutes}` : "";
    value.title = formatMinutes(day.minutes * 60);

    const barWrap = document.createElement("div");
    barWrap.className = "chart-column__bar-wrap";
    const bar = document.createElement("div");
    const height = day.minutes ? Math.max((day.minutes / roundedMax) * 100, 5) : 2;
    bar.className = `chart-column__bar${day.minutes ? "" : " is-empty"}`;
    bar.style.setProperty("--bar-height", `${height}%`);
    barWrap.append(bar);

    const label = document.createElement("span");
    label.className = "chart-column__label";
    label.textContent = day.isToday
      ? t("todayShort")
      : new Intl.DateTimeFormat(t("locale"), { weekday: "short" }).format(day.date);

    column.append(value, barWrap, label);
    els.chart.append(column);
  });
}

function renderSessions() {
  const recentSessions = [...state.sessions]
    .sort((a, b) => b.finishedAt - a.finishedAt)
    .slice(0, 4);

  els.sessionList.replaceChildren();
  els.emptySession.hidden = recentSessions.length > 0;

  recentSessions.forEach((session) => {
    const item = document.createElement("article");
    item.className = "session-item";

    const icon = document.createElement("div");
    icon.className = "session-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.innerHTML =
      '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 8v5l3 2"/></svg>';

    const copy = document.createElement("div");
    copy.className = "session-copy";
    const title = document.createElement("strong");
    title.textContent = getSessionTitle(session);
    title.title = title.textContent;
    const time = document.createElement("span");
    time.textContent = new Intl.DateTimeFormat(t("locale"), {
      month: "numeric",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    }).format(new Date(session.finishedAt));
    copy.append(title, time);

    const duration = document.createElement("span");
    duration.className = "session-duration";
    duration.textContent = formatMinutes(session.durationSeconds);

    item.append(icon, copy, duration);
    els.sessionList.append(item);
  });
}

function updateTimerDisplay() {
  els.timerDisplay.textContent = formatTimer(timer.remainingSeconds);
  const progress =
    timer.durationSeconds === 0
      ? 0
      : ((timer.durationSeconds - timer.remainingSeconds) / timer.durationSeconds) * 360;
  els.timerRing.style.setProperty("--progress", `${progress}deg`);
  els.timerModeLabel.textContent =
    timer.mode === "focus" ? t("focusModeShort").toUpperCase() : t("breakModeShort").toUpperCase();
  els.timerHint.textContent = timer.running
    ? timer.mode === "focus"
      ? t("timerHintRunningFocus")
      : t("timerHintRunningBreak")
    : timer.remainingSeconds < timer.durationSeconds
      ? t("timerHintPaused")
      : t("timerHintReady");

  els.timerToggle.classList.toggle("is-running", timer.running);
  els.timerToggle.querySelector("span").textContent = timer.running
    ? t("pause")
    : timer.remainingSeconds < timer.durationSeconds
      ? t("resume")
      : timer.mode === "focus"
        ? t("startFocus")
        : t("startBreak");

  els.timerStatus.textContent = timer.running
    ? timer.mode === "focus"
      ? t("timerFocusing")
      : t("timerOnBreak")
    : timer.remainingSeconds < timer.durationSeconds
      ? t("timerPaused")
      : t("timerReady");
  els.timerStatus.classList.toggle("is-running", timer.running);

  els.focusDuration.disabled = timer.running || timer.remainingSeconds < timer.durationSeconds;
  els.focusTask.disabled = timer.running;
  els.modeButtons.forEach((button) =>
    button.classList.toggle("is-active", button.dataset.mode === timer.mode)
  );

  document.title = timer.running
    ? `${formatTimer(timer.remainingSeconds)} · ${
        timer.mode === "focus" ? t("timerFocusing") : t("timerOnBreak")
      } · StudyFlow`
    : t("documentTitle");
}

function renderAll() {
  applyTranslations();
  renderHeader();
  renderSummary();
  renderTasks();
  renderFocusTaskOptions();
  renderChart();
  renderSessions();
  updateTimerDisplay();
}

function openTaskDialog(task = null) {
  els.taskForm.reset();

  if (task) {
    els.dialogTitle.textContent = t("editTask");
    els.taskId.value = task.id;
    els.taskTitle.value = getTaskTitle(task);
    els.taskCourse.value = getCourseKey(task.course);
    els.taskPriority.value = task.priority;
    els.taskDueDate.value = task.dueDate || "";
  } else {
    els.dialogTitle.textContent = t("newTask");
    els.taskId.value = "";
    els.taskCourse.value = "frontend";
    els.taskPriority.value = "medium";
    els.taskDueDate.value = "";
  }

  els.dialog.showModal();
  requestAnimationFrame(() => els.taskTitle.focus());
}

function closeTaskDialog() {
  if (els.dialog.open) {
    els.dialog.close();
  }
}

function handleTaskSubmit(event) {
  event.preventDefault();
  if (!els.taskForm.reportValidity()) return;

  const formData = new FormData(els.taskForm);
  const id = String(formData.get("id") || "");
  const values = {
    title: String(formData.get("title") || "").trim(),
    course: getCourseKey(String(formData.get("course") || "other")),
    priority: String(formData.get("priority") || "medium"),
    dueDate: String(formData.get("dueDate") || "")
  };

  if (!values.title) {
    els.taskTitle.focus();
    return;
  }

  if (id) {
    const task = state.tasks.find((item) => item.id === id);
    if (task) {
      const previousLocalizedTitle = getTaskTitle(task);
      Object.assign(task, values);
      if (values.title !== previousLocalizedTitle) {
        delete task.titleKey;
      }
      showToast(t("taskUpdated"));
    }
  } else {
    state.tasks.unshift({
      id: createId("task"),
      ...values,
      completed: false,
      createdAt: Date.now(),
      completedAt: null
    });
    showToast(t("taskAdded"));
  }

  saveState();
  closeTaskDialog();
  renderAll();
}

function toggleTask(id) {
  const task = state.tasks.find((item) => item.id === id);
  if (!task) return;

  task.completed = !task.completed;
  task.completedAt = task.completed ? Date.now() : null;
  saveState();
  renderAll();
  showToast(t(task.completed ? "taskCompleted" : "taskRestored"));
}

function deleteTask(id) {
  const task = state.tasks.find((item) => item.id === id);
  if (!task) return;

  if (!window.confirm(t("confirmDelete", { title: getTaskTitle(task) }))) return;

  state.tasks = state.tasks.filter((item) => item.id !== id);
  saveState();
  renderAll();
  showToast(t("taskDeleted"));
}

function setFilter(status) {
  state.filter.status = status;
  els.filterTabs.forEach((tab) => {
    const active = tab.dataset.filter === status;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-pressed", String(active));
  });
  renderTasks();
}

function showToast(message) {
  window.clearTimeout(toastTimeoutId);
  els.toast.textContent = message;
  els.toast.classList.add("is-visible");
  toastTimeoutId = window.setTimeout(() => {
    els.toast.classList.remove("is-visible");
  }, 2400);
}

function setLanguage(language) {
  state.settings.language = language === "en" ? "en" : "zh";
  saveState();
  renderAll();
}

function setTimerMode(mode) {
  if (timer.running) {
    pauseTimer();
  }

  timer.mode = mode;
  timer.durationSeconds =
    mode === "focus" ? Number(els.focusDuration.value) * 60 : BREAK_SECONDS;
  timer.remainingSeconds = timer.durationSeconds;
  updateTimerDisplay();
}

function changeFocusDuration() {
  if (timer.running || timer.mode !== "focus") return;
  const minutes = Number(els.focusDuration.value) || 25;
  state.settings.focusMinutes = minutes;
  timer.durationSeconds = minutes * 60;
  timer.remainingSeconds = timer.durationSeconds;
  saveState();
  updateTimerDisplay();
}

function syncTimerFromClock() {
  if (!timer.running || !timer.endAt) return;
  timer.remainingSeconds = Math.max(0, Math.ceil((timer.endAt - Date.now()) / 1000));
  updateTimerDisplay();

  if (timer.remainingSeconds <= 0) {
    finishTimer();
  }
}

function startTimer() {
  if (timer.remainingSeconds <= 0) {
    timer.remainingSeconds = timer.durationSeconds;
  }

  timer.endAt = Date.now() + timer.remainingSeconds * 1000;
  timer.running = true;
  window.clearInterval(timer.intervalId);
  timer.intervalId = window.setInterval(syncTimerFromClock, 250);
  updateTimerDisplay();
}

function pauseTimer() {
  if (timer.running && timer.endAt) {
    timer.remainingSeconds = Math.max(0, Math.ceil((timer.endAt - Date.now()) / 1000));
  }
  timer.running = false;
  timer.endAt = null;
  window.clearInterval(timer.intervalId);
  timer.intervalId = null;
  updateTimerDisplay();
}

function resetTimer() {
  if (timer.running) {
    pauseTimer();
  }
  timer.durationSeconds =
    timer.mode === "focus" ? Number(els.focusDuration.value) * 60 : BREAK_SECONDS;
  timer.remainingSeconds = timer.durationSeconds;
  updateTimerDisplay();
  showToast(t("timerReset"));
}

function toggleTimer() {
  if (timer.running) {
    pauseTimer();
  } else {
    startTimer();
  }
}

function finishTimer() {
  const finishedMode = timer.mode;
  const finishedDuration = timer.durationSeconds;
  window.clearInterval(timer.intervalId);
  timer.intervalId = null;
  timer.running = false;
  timer.endAt = null;
  timer.remainingSeconds = 0;
  updateTimerDisplay();

  if (finishedMode === "focus") {
    const selectedTask = state.tasks.find((task) => task.id === timer.selectedTaskId);
    state.sessions.push({
      id: createId("session"),
      taskId: selectedTask?.id || null,
      taskTitle: selectedTask && !selectedTask.titleKey ? selectedTask.title : null,
      taskTitleKey: selectedTask?.titleKey || "demoSessionFree",
      course: selectedTask?.course || "self",
      durationSeconds: finishedDuration,
      finishedAt: Date.now()
    });
    saveState();
    renderSummary();
    renderChart();
    renderSessions();
    showToast(t("focusFinished", { duration: formatMinutes(finishedDuration) }));
    timer.mode = "break";
    timer.durationSeconds = BREAK_SECONDS;
    timer.remainingSeconds = BREAK_SECONDS;
  } else {
    showToast(t("breakFinished"));
    timer.mode = "focus";
    timer.durationSeconds = Number(els.focusDuration.value) * 60;
    timer.remainingSeconds = timer.durationSeconds;
  }

  updateTimerDisplay();
}

function loadDemoData() {
  if (
    (state.tasks.length || state.sessions.length) &&
    !window.confirm(t("confirmDemo"))
  ) {
    return;
  }

  const now = new Date();
  const demoTasks = getDefaultTasks();
  demoTasks[2].completed = true;
  demoTasks[2].completedAt = addDays(now, -1).getTime();
  const existingTaskKeys = new Set(
    state.tasks.map((task) => `${task.titleKey || getTaskTitle(task)}\u0000${task.course}`)
  );
  const uniqueDemoTasks = demoTasks.filter(
    (task) => !existingTaskKeys.has(`${task.titleKey || getTaskTitle(task)}\u0000${task.course}`)
  );

  const sessionTemplates = [
    { offset: 1, minutes: 25, titleKey: "demoSessionLayout", course: "html-css" },
    { offset: 2, minutes: 45, titleKey: "demoSessionEvents", course: "javascript" },
    { offset: 4, minutes: 25, titleKey: "demoSessionRequirements", course: "frontend" },
    { offset: 6, minutes: 15, titleKey: "demoSessionFree", course: "self" }
  ];

  const demoSessions = sessionTemplates.map((item) => {
    const date = new Date(now);
    date.setDate(date.getDate() - item.offset);
    date.setHours(20, 10, 0, 0);
    return {
      id: createId("session"),
      taskId: null,
      taskTitle: null,
      taskTitleKey: item.titleKey,
      course: item.course,
      durationSeconds: item.minutes * 60,
      finishedAt: date.getTime()
    };
  });

  const existingSessionKeys = new Set(
    state.sessions.map(
      (session) =>
        `${session.finishedAt}\u0000${session.taskTitleKey || getSessionTitle(session)}\u0000${session.durationSeconds}`
    )
  );
  const uniqueDemoSessions = demoSessions.filter(
    (session) =>
      !existingSessionKeys.has(
        `${session.finishedAt}\u0000${session.taskTitleKey || getSessionTitle(session)}\u0000${session.durationSeconds}`
      )
  );

  state.tasks.push(...uniqueDemoTasks);
  state.sessions.push(...uniqueDemoSessions);
  saveState();
  renderAll();
  showToast(
    uniqueDemoTasks.length || uniqueDemoSessions.length
      ? t("demoLoaded")
      : t("demoExists")
  );
}

function bindEvents() {
  els.languageToggle.addEventListener("click", () => {
    setLanguage(state.settings.language === "zh" ? "en" : "zh");
  });

  els.themeToggle.addEventListener("click", () => {
    setTheme(state.settings.theme === "dark" ? "light" : "dark");
    saveState();
  });

  els.addTask.addEventListener("click", () => openTaskDialog());
  els.emptyAdd.addEventListener("click", () => {
    if (state.tasks.length) {
      els.search.value = "";
      state.filter.keyword = "";
      setFilter("all");
    } else {
      openTaskDialog();
    }
  });

  els.taskList.addEventListener("click", (event) => {
    const actionButton = event.target.closest("[data-action]");
    if (!actionButton) return;
    const card = actionButton.closest(".task-card");
    if (!card) return;

    const { action } = actionButton.dataset;
    const { id } = card.dataset;

    if (action === "toggle") toggleTask(id);
    if (action === "edit") {
      const task = state.tasks.find((item) => item.id === id);
      if (task) openTaskDialog(task);
    }
    if (action === "delete") deleteTask(id);
  });

  els.search.addEventListener("input", () => {
    state.filter.keyword = els.search.value;
    renderTasks();
  });

  els.filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => setFilter(tab.dataset.filter));
  });

  els.taskForm.addEventListener("submit", handleTaskSubmit);
  els.closeDialog.addEventListener("click", closeTaskDialog);
  els.cancelDialog.addEventListener("click", closeTaskDialog);
  els.dialog.addEventListener("click", (event) => {
    if (event.target === els.dialog) closeTaskDialog();
  });

  els.timerToggle.addEventListener("click", toggleTimer);
  els.timerReset.addEventListener("click", resetTimer);
  els.focusDuration.addEventListener("change", changeFocusDuration);
  els.focusTask.addEventListener("change", () => {
    timer.selectedTaskId = els.focusTask.value;
  });
  els.modeButtons.forEach((button) => {
    button.addEventListener("click", () => setTimerMode(button.dataset.mode));
  });

  els.loadDemo.addEventListener("click", loadDemoData);

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) syncTimerFromClock();
  });
}

function initialize() {
  loadState();
  setTheme(state.settings.theme);
  els.focusDuration.value = String(state.settings.focusMinutes || 25);
  timer.durationSeconds = Number(els.focusDuration.value) * 60;
  timer.remainingSeconds = timer.durationSeconds;
  bindEvents();
  renderAll();
}

initialize();

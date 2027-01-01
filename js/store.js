// Centralized localStorage state management for HirePath
(function () {
  const STORAGE_KEY = 'hirepath_state_v1';

  const DEFAULT_STATE = {
    theme: 'light',
    savedJobs: ['job-2', 'job-5'],
    appliedJobs: {
      'job-1': {
        appliedAt: '2026-12-28',
        status: 'Interview Scheduled',
        fullName: '',
        email: '',
        phone: '',
        resume: 'Resume_2027.pdf',
        note: 'Completed online assessment with 2/2 coding solved.'
      }
    },
    dsaSolved: ['arr-1', 'arr-2', 'tp-1', 'bs-1', 'll-1'],
    dsaStarred: ['arr-5', 'dp-2', 'gr-1'],
    dsaNotes: {
      'arr-1': 'Use a hash map storing value -> index for single-pass O(n) lookup.'
    },
    readNotes: ['apt-num', 'tech-oop'],
    quizAnswers: {}, // { [questionId]: selectedIndex }
    hrReviewed: ['hr-1'],
    expandedTopics: ['arrays', 'two-pointers']
  };

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return Object.assign(structuredClone(DEFAULT_STATE), parsed);
    } catch (e) {
      return structuredClone(DEFAULT_STATE);
    }
  }

  let state = load();

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('Could not persist state:', e);
    }
  }

  window.Store = {
    get: () => state,
    save,
    setTheme(theme) {
      state.theme = theme;
      document.documentElement.setAttribute('data-theme', theme);
      save();
    },
    toggleSavedJob(jobId) {
      const i = state.savedJobs.indexOf(jobId);
      if (i >= 0) state.savedJobs.splice(i, 1);
      else state.savedJobs.push(jobId);
      save();
      return i < 0;
    },
    isJobSaved: (jobId) => state.savedJobs.includes(jobId),
    applyJob(jobId, payload) {
      state.appliedJobs[jobId] = Object.assign({
        appliedAt: new Date().toISOString().slice(0, 10),
        status: 'Applied'
      }, payload);
      save();
    },
    updateApplicationStatus(jobId, status) {
      if (state.appliedJobs[jobId]) {
        state.appliedJobs[jobId].status = status;
        save();
      }
    },
    isJobApplied: (jobId) => Boolean(state.appliedJobs[jobId]),
    withdrawApplication(jobId) {
      delete state.appliedJobs[jobId];
      save();
    },
    toggleDsaSolved(id) {
      const i = state.dsaSolved.indexOf(id);
      if (i >= 0) state.dsaSolved.splice(i, 1);
      else state.dsaSolved.push(id);
      save();
      return i < 0;
    },
    isDsaSolved: (id) => state.dsaSolved.includes(id),
    toggleDsaStarred(id) {
      const i = state.dsaStarred.indexOf(id);
      if (i >= 0) state.dsaStarred.splice(i, 1);
      else state.dsaStarred.push(id);
      save();
      return i < 0;
    },
    isDsaStarred: (id) => state.dsaStarred.includes(id),
    setDsaNote(id, text) {
      if (text && text.trim()) state.dsaNotes[id] = text;
      else delete state.dsaNotes[id];
      save();
    },
    getDsaNote: (id) => state.dsaNotes[id] || '',
    toggleReadNote(id) {
      const i = state.readNotes.indexOf(id);
      if (i >= 0) state.readNotes.splice(i, 1);
      else state.readNotes.push(id);
      save();
      return i < 0;
    },
    isNoteRead: (id) => state.readNotes.includes(id),
    setQuizAnswer(qId, optIdx) {
      state.quizAnswers[qId] = optIdx;
      save();
    },
    clearQuizAnswers(ids) {
      ids.forEach(id => delete state.quizAnswers[id]);
      save();
    },
    toggleHrReviewed(id) {
      const i = state.hrReviewed.indexOf(id);
      if (i >= 0) state.hrReviewed.splice(i, 1);
      else state.hrReviewed.push(id);
      save();
      return i < 0;
    },
    isHrReviewed: (id) => state.hrReviewed.includes(id),
    toggleExpandedTopic(topicId) {
      const i = state.expandedTopics.indexOf(topicId);
      if (i >= 0) state.expandedTopics.splice(i, 1);
      else state.expandedTopics.push(topicId);
      save();
    },
    setExpandedTopics(arr) {
      state.expandedTopics = arr;
      save();
    },
    exportJSON() {
      return JSON.stringify(state, null, 2);
    },
    importJSON(raw) {
      const parsed = JSON.parse(raw);
      state = Object.assign(structuredClone(DEFAULT_STATE), parsed);
      save();
      document.documentElement.setAttribute('data-theme', state.theme || 'light');
    },
    resetAll() {
      state = structuredClone(DEFAULT_STATE);
      state.savedJobs = [];
      state.appliedJobs = {};
      state.dsaSolved = [];
      state.dsaStarred = [];
      state.dsaNotes = {};
      state.readNotes = [];
      state.quizAnswers = {};
      state.hrReviewed = [];
      save();
    },
    getReadinessStats() {
      const allDsa = (window.DSA_TOPICS || []).flatMap(t => t.problems);
      const dsaPct = allDsa.length ? Math.round((state.dsaSolved.length / allDsa.length) * 100) : 0;

      const allNotes = ['aptitude', 'dsa', 'technical', 'hr'].flatMap(cat => (window.PREP_DATA?.[cat]?.notes || []));
      const notesPct = allNotes.length ? Math.round((state.readNotes.length / allNotes.length) * 100) : 0;

      const allQuiz = ['aptitude', 'dsa', 'technical'].flatMap(cat => (window.PREP_DATA?.[cat]?.questions || []));
      const quizCorrect = allQuiz.filter(q => state.quizAnswers[q.id] === q.answer).length;
      const quizPct = allQuiz.length ? Math.round((quizCorrect / allQuiz.length) * 100) : 0;

      const allHr = window.PREP_DATA?.hr?.scenarios || [];
      const hrPct = allHr.length ? Math.round((state.hrReviewed.length / allHr.length) * 100) : 0;

      const overall = Math.round(dsaPct * 0.4 + notesPct * 0.25 + quizPct * 0.25 + hrPct * 0.1);
      return {
        dsaSolved: state.dsaSolved.length,
        dsaTotal: allDsa.length,
        dsaPct,
        notesRead: state.readNotes.length,
        notesTotal: allNotes.length,
        notesPct,
        quizAttempted: Object.keys(state.quizAnswers).length,
        quizCorrect,
        quizTotal: allQuiz.length,
        quizPct,
        hrReviewed: state.hrReviewed.length,
        hrTotal: allHr.length,
        hrPct,
        overall
      };
    }
  };
})();

(function () {
  "use strict";

  const CHAPTERS = (window.THEORY_CHAPTERS || []).slice().sort((a, b) => a.id - b.id);
  const ALL_QUESTIONS = window.QUESTIONS_DATA || [];
  const QUESTION_MAP = new Map(ALL_QUESTIONS.map((q) => [q.uid, q]));

  const STORAGE_KEY = "it5651_exam_prep_v1";
  const PAGE_SIZE = 20;

  const defaultState = {
    theme: "light",
    tab: "theory",
    currentChapter: 1,
    completedChapters: [],
    answered: {}, // uid -> { selection: [...] | string, isCorrect: bool }
    bookmarks: [],
    quizMode: "practice", // 'practice' | 'review'
    sectionCollapsed: {}, // secId -> bool
    sectionMode: {}, // secId -> 'practice' | 'review'
    sectionShowExtra: {}, // secId -> bool
    filters: {
      chapter: "all",
      source: "all",
      type: "all",
      status: "all",
      search: ""
    },
    page: 1,
    shuffledOrder: null
  };

  let state = loadState();
  let mockSession = null;
  let mockTimerInterval = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(defaultState));
      const parsed = JSON.parse(raw);
      return {
        ...JSON.parse(JSON.stringify(defaultState)),
        ...parsed,
        filters: { ...defaultState.filters, ...(parsed.filters || {}) }
      };
    } catch {
      return JSON.parse(JSON.stringify(defaultState));
    }
  }

  function saveState() {
    try {
      const toSave = {
        theme: state.theme,
        currentChapter: state.currentChapter,
        completedChapters: state.completedChapters,
        answered: state.answered,
        bookmarks: state.bookmarks,
        quizMode: state.quizMode
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
    } catch {}
  }

  // ==================== HELPERS ====================
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatQuestionText(raw) {
    // Handle fenced ```...``` blocks and ASCII topology / routing table lines cleanly
    const text = String(raw || "");
    if (text.includes("```")) {
      const parts = text.split(/```/);
      return parts
        .map((part, idx) => {
          if (idx % 2 === 1) {
            return `<pre>${escapeHtml(part.replace(/^\n+|\n+$/g, ""))}</pre>`;
          }
          return formatInlineParagraphs(part);
        })
        .join("");
    }
    // Detect ASCII diagram or routing table blocks inside multi-line text
    const lines = text.split("\n");
    let out = "";
    let codeBuf = [];
    let paraBuf = [];

    function flushPara() {
      if (!paraBuf.length) return;
      out += formatInlineParagraphs(paraBuf.join("\n"));
      paraBuf = [];
    }
    function flushCode() {
      if (!codeBuf.length) return;
      out += `<pre>${escapeHtml(codeBuf.join("\n"))}</pre>`;
      codeBuf = [];
    }

    for (const line of lines) {
      const isDiagram =
        /(--{2,}|=={2,}|\\----|\/----|>>\s*R\d|next hop:|Kernel IP routing|B>\*|S>\*|C>\*|O>\*|Router#|show ip |Destination\s+Gateway|Network\s+Next Hop|^\s*\d+\.\s+\d+\.\d+\.\d+\.\d+\/)/.test(
          line
        );
      if (isDiagram) {
        flushPara();
        codeBuf.push(line);
      } else {
        if (codeBuf.length && line.trim() === "") {
          flushCode();
        } else if (codeBuf.length && /^\s{2,}/.test(line)) {
          codeBuf.push(line);
        } else {
          flushCode();
          paraBuf.push(line);
        }
      }
    }
    flushCode();
    flushPara();
    return out;
  }

  function formatInlineParagraphs(text) {
    return text
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean)
      .map((l) => {
        const safe = escapeHtml(l)
          .replace(/`([^`]+)`/g, "<code>$1</code>")
          .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
        return `<p>${safe}</p>`;
      })
      .join("");
  }

  function formatExplanation(text) {
    return escapeHtml(text || "")
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  }

  function renderSourceBadges(q) {
    const badges = [];
    for (const s of q.sources || []) {
      if (q.is_extra || s.includes("bổ sung")) {
        badges.push(`<span class="src-badge src-extra" title="Câu hỏi biên soạn thêm để mở rộng ôn tập">✨ Câu hỏi bổ sung (AI)</span>`);
      } else if (s.includes("20242")) {
        badges.push(`<span class="src-badge src-20242" title="${escapeHtml(s)}">📄 Quiz 20242</span>`);
      } else if (s.includes("20251")) {
        badges.push(`<span class="src-badge src-20251" title="${escapeHtml(s)}">📄 Quiz 20251</span>`);
      } else if (s.includes("20252")) {
        badges.push(`<span class="src-badge src-20252" title="${escapeHtml(s)}">📄 Quiz 20252</span>`);
      } else if (s.includes("MOOC")) {
        badges.push(`<span class="src-badge src-mooc" title="${escapeHtml(s)}">🎬 Video MOOC</span>`);
      } else {
        badges.push(`<span class="src-badge src-20251">${escapeHtml(s)}</span>`);
      }
    }
    if (!q.is_extra && (q.sources || []).length >= 2) {
      badges.push(`<span class="src-badge src-hot" title="Xuất hiện lặp lại trong ${q.sources.length} file đề thi">🔥 Tủ (${q.sources.length} file)</span>`);
    }
    return badges.join("");
  }

  function typeLabel(t) {
    if (t === "multi") return "Chọn nhiều đáp án";
    if (t === "boolean") return "Đúng / Sai";
    if (t === "short") return "Điền đáp án";
    return "Chọn 1 đáp án";
  }

  function normalizeShort(v) {
    return String(v || "").trim().toLowerCase().replace(/\s+/g, " ");
  }

  function checkShortAnswer(userVal, correctVal) {
    const u = normalizeShort(userVal);
    if (!u) return false;
    const accepted = String(correctVal)
      .split("/")
      .map((x) => normalizeShort(x))
      .filter(Boolean);
    return accepted.includes(u) || u === normalizeShort(correctVal);
  }

  function arraysEqual(a, b) {
    if (!Array.isArray(a) || !Array.isArray(b)) return false;
    if (a.length !== b.length) return false;
    const sa = a.slice().sort((x, y) => x - y);
    const sb = b.slice().sort((x, y) => x - y);
    return sa.every((v, i) => v === sb[i]);
  }

  // ==================== THEME & NAVIGATION ====================
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const btn = document.getElementById("themeToggle");
    if (btn) btn.textContent = state.theme === "dark" ? "☀️" : "🌙";
  }

  function switchTab(tabName) {
    state.tab = tabName;
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    const target = document.getElementById(`view-${tabName}`);
    if (target) target.classList.add("active");

    document.querySelectorAll(".tab-btn[data-tab]").forEach((b) => {
      const isAct = b.dataset.tab === tabName;
      b.classList.toggle("active", isAct);
      b.setAttribute("aria-selected", String(isAct));
    });
    if (tabName === "theory") renderTheory();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ==================== PART 1: THEORY ====================
  function renderTheorySidebar(searchTerm = "") {
    const nav = document.getElementById("chapterNavList");
    const pill = document.getElementById("theoryProgressPill");
    pill.textContent = `${state.completedChapters.length}/${CHAPTERS.length} xong`;

    const kw = searchTerm.trim().toLowerCase();
    nav.innerHTML = CHAPTERS.map((ch) => {
      const isDone = state.completedChapters.includes(ch.id);
      const isAct = ch.id === state.currentChapter;
      const matchesSearch =
        !kw ||
        ch.title.toLowerCase().includes(kw) ||
        ch.subtitle.toLowerCase().includes(kw) ||
        ch.sections.some((s) => (s.title + " " + s.essence + " " + s.html).toLowerCase().includes(kw));

      if (!matchesSearch) return "";
      return `
        <div class="chap-item ${isAct ? "active" : ""}" data-chid="${ch.id}">
          <input type="checkbox" class="chap-check" data-check-ch="${ch.id}" ${isDone ? "checked" : ""} title="Đánh dấu đã ôn xong chương này" />
          <div class="chap-meta">
            <div class="chap-code">${escapeHtml(ch.code)}</div>
            <div class="chap-name">${escapeHtml(ch.title)}</div>
          </div>
        </div>
      `;
    }).join("");

    // Bind events
    nav.querySelectorAll(".chap-item").forEach((el) => {
      el.addEventListener("click", (e) => {
        if (e.target.classList.contains("chap-check")) return;
        state.currentChapter = Number(el.dataset.chid);
        saveState();
        renderTheory();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    nav.querySelectorAll(".chap-check").forEach((cb) => {
      cb.addEventListener("change", (e) => {
        e.stopPropagation();
        const cid = Number(cb.dataset.checkCh);
        if (cb.checked) {
          if (!state.completedChapters.includes(cid)) state.completedChapters.push(cid);
        } else {
          state.completedChapters = state.completedChapters.filter((x) => x !== cid);
        }
        saveState();
        pill.textContent = `${state.completedChapters.length}/${CHAPTERS.length} xong`;
      });
    });

    // Render section TOC for current chapter
    const cur = CHAPTERS.find((c) => c.id === state.currentChapter) || CHAPTERS[0];
    const toc = document.getElementById("sectionTocList");
    if (cur && toc) {
      toc.innerHTML = cur.sections
        .map((s) => {
          const cnt = (s.relatedUids || []).length;
          return `<a href="#${s.id}">${escapeHtml(s.title)}${cnt ? `<span class="toc-q-count">(${cnt} câu)</span>` : ""}</a>`;
        })
        .join("");
    }
  }

  function getSectionQuestions(sec) {
    const pdfList = (sec.relatedUids || []).map((id) => QUESTION_MAP.get(id)).filter(Boolean);
    const extraList = (sec.relatedExtraUids || []).map((id) => QUESTION_MAP.get(id)).filter(Boolean);
    const showExtra = Boolean(state.sectionShowExtra[sec.id]);
    return { pdfList, extraList, activeList: showExtra ? pdfList.concat(extraList) : pdfList };
  }

  function buildSectionQuizHtml(sec) {
    const { pdfList, extraList, activeList } = getSectionQuestions(sec);
    if (!pdfList.length && !extraList.length) return "";

    const isCollapsed = Boolean(state.sectionCollapsed[sec.id]);
    const mode = state.sectionMode[sec.id] || "practice";
    const showExtra = Boolean(state.sectionShowExtra[sec.id]);
    const idPrefix = `sec_${sec.id}_`;

    const correctCnt = pdfList.filter((q) => state.answered[q.uid] && state.answered[q.uid].isCorrect).length;
    const allDone = pdfList.length > 0 && correctCnt === pdfList.length;

    const cardsHtml = activeList
      .map((q, idx) => buildQuestionCardHtml(q, idx + 1, mode, state.answered[q.uid], false, idPrefix))
      .join("");

    const extraBarHtml = extraList.length
      ? `
        <div class="extra-toggle-wrap">
          <span>${
            showExtra
              ? `✨ Đang hiển thị thêm <strong>${extraList.length}</strong> câu hỏi bổ sung (AI biên soạn)`
              : `💡 Mục này có thêm <strong>${extraList.length}</strong> câu hỏi bổ sung (AI biên soạn) để luyện sâu hơn`
          }</span>
          <button type="button" class="btn-mini ${showExtra ? "active" : ""}" data-sec-extra="${sec.id}">
            ${showExtra ? "Ẩn câu bổ sung" : `+ Xem ${extraList.length} câu bổ sung`}
          </button>
        </div>
      `
      : "";

    return `
      <div class="section-quiz-box ${isCollapsed ? "is-collapsed" : ""}" id="secquiz_${sec.id}">
        <div class="section-quiz-head">
          <div class="section-quiz-title-wrap">
            <span class="section-quiz-title">🧪 Vận dụng ngay (${pdfList.length} câu từ file PDF)</span>
            <span class="section-quiz-progress ${allDone ? "all-done" : ""}" id="secprog_${sec.id}">
              ${correctCnt}/${pdfList.length} đúng
            </span>
          </div>
          <div class="section-quiz-controls">
            <button type="button" class="btn-mini ${mode === "practice" ? "active" : ""}" data-sec-mode="practice" data-sec-id="${sec.id}">✏️ Tự làm</button>
            <button type="button" class="btn-mini ${mode === "review" ? "active" : ""}" data-sec-mode="review" data-sec-id="${sec.id}">👁️ Hiện đáp án</button>
            <button type="button" class="btn-mini" data-sec-toggle="${sec.id}">
              ${isCollapsed ? "▼ Mở câu hỏi" : "▲ Thu gọn"}
            </button>
          </div>
        </div>
        <div class="section-quiz-body">
          ${cardsHtml}
          ${extraBarHtml}
        </div>
      </div>
    `;
  }

  function updateSectionProgressBadge(sec) {
    const { pdfList } = getSectionQuestions(sec);
    const progEl = document.getElementById(`secprog_${sec.id}`);
    if (!progEl) return;
    const correctCnt = pdfList.filter((q) => state.answered[q.uid] && state.answered[q.uid].isCorrect).length;
    progEl.textContent = `${correctCnt}/${pdfList.length} đúng`;
    progEl.classList.toggle("all-done", pdfList.length > 0 && correctCnt === pdfList.length);
  }

  function refreshSectionQuizBox(sec) {
    const box = document.getElementById(`secquiz_${sec.id}`);
    if (!box) return;
    const temp = document.createElement("div");
    temp.innerHTML = buildSectionQuizHtml(sec);
    const newBox = temp.firstElementChild;
    box.replaceWith(newBox);
    bindSectionQuizBox(sec);
  }

  function bindSectionQuizBox(sec) {
    const box = document.getElementById(`secquiz_${sec.id}`);
    if (!box) return;

    const toggleBtn = box.querySelector(`[data-sec-toggle="${sec.id}"]`);
    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        state.sectionCollapsed[sec.id] = !state.sectionCollapsed[sec.id];
        box.classList.toggle("is-collapsed", Boolean(state.sectionCollapsed[sec.id]));
        toggleBtn.textContent = state.sectionCollapsed[sec.id] ? "▼ Mở câu hỏi" : "▲ Thu gọn";
      });
    }

    box.querySelectorAll(`[data-sec-mode][data-sec-id="${sec.id}"]`).forEach((btn) => {
      btn.addEventListener("click", () => {
        state.sectionMode[sec.id] = btn.dataset.secMode;
        state.sectionCollapsed[sec.id] = false;
        refreshSectionQuizBox(sec);
      });
    });

    const extraBtn = box.querySelector(`[data-sec-extra="${sec.id}"]`);
    if (extraBtn) {
      extraBtn.addEventListener("click", () => {
        state.sectionShowExtra[sec.id] = !state.sectionShowExtra[sec.id];
        refreshSectionQuizBox(sec);
      });
    }

    const { activeList } = getSectionQuestions(sec);
    const idPrefix = `sec_${sec.id}_`;
    activeList.forEach((q, idx) => {
      const card = document.getElementById(`${idPrefix}card_${q.uid}`);
      if (!card) return;
      bindQuestionCardEvents(
        card,
        q,
        idx + 1,
        idPrefix,
        () => state.sectionMode[sec.id] || "practice",
        () => {
          renderQuizStats();
          updateSectionProgressBadge(sec);
        }
      );
    });
  }

  function renderTheory() {
    const searchVal = (document.getElementById("theorySearch") || {}).value || "";
    renderTheorySidebar(searchVal);

    const ch = CHAPTERS.find((c) => c.id === state.currentChapter) || CHAPTERS[0];
    if (!ch) return;

    const chQuizCount = ALL_QUESTIONS.filter((q) => q.chapter === ch.id).length;
    const chInlinePdfCount = ch.sections.reduce((acc, s) => acc + (s.relatedUids || []).length, 0);
    const allCollapsed = ch.sections.every((s) => Boolean(state.sectionCollapsed[s.id]));
    const isDone = state.completedChapters.includes(ch.id);
    const prevCh = CHAPTERS.find((c) => c.id === ch.id - 1);
    const nextCh = CHAPTERS.find((c) => c.id === ch.id + 1);

    const container = document.getElementById("theoryContent");
    container.innerHTML = `
      <div class="chapter-hero">
        <div class="chapter-hero-top">
          <span class="q-type-tag">${escapeHtml(ch.code)} / 7</span>
          <span class="handout-pill">📑 Nguồn: ${escapeHtml(ch.sourcePdf)}</span>
        </div>
        <h1>${escapeHtml(ch.title)}</h1>
        <p class="subtitle">${escapeHtml(ch.subtitle)}</p>
        <div class="hero-actions">
          <button class="btn-primary" id="goChapterQuizBtn" type="button">
            📝 Ngân hàng ${chQuizCount} câu ${escapeHtml(ch.code)} →
          </button>
          <button class="btn-secondary" id="toggleAllSecQuizBtn" type="button">
            ${allCollapsed ? `📂 Mở ${chInlinePdfCount} câu hỏi vận dụng` : `📁 Thu gọn câu hỏi vận dụng (${chInlinePdfCount})`}
          </button>
          <button class="btn-secondary" id="toggleDoneChapterBtn" type="button">
            ${isDone ? "✅ Đã học xong chương này" : "☑️ Đánh dấu đã học xong"}
          </button>
        </div>
      </div>

      ${ch.sections
        .map(
          (sec) => `
        <article class="theory-section" id="${sec.id}">
          <h2>${escapeHtml(sec.title)}</h2>
          <div class="essence-box">
            <strong class="es-label">💡 Bản chất vấn đề</strong>
            ${escapeHtml(sec.essence)}
          </div>
          ${sec.html}
          ${buildSectionQuizHtml(sec)}
        </article>
      `
        )
        .join("")}

      <div class="chapter-pager">
        <div>
          ${
            prevCh
              ? `<button class="btn-secondary" id="prevChapBtn" type="button">← ${escapeHtml(prevCh.code)}: ${escapeHtml(prevCh.title)}</button>`
              : ""
          }
        </div>
        <div>
          ${
            nextCh
              ? `<button class="btn-primary" id="nextChapBtn" type="button">${escapeHtml(nextCh.code)}: ${escapeHtml(nextCh.title)} →</button>`
              : `<button class="btn-primary" id="finishTheoryQuizBtn" type="button">📝 Chuyển sang Ngân hàng Trắc nghiệm →</button>`
          }
        </div>
      </div>
    `;

    ch.sections.forEach((sec) => bindSectionQuizBox(sec));

    document.getElementById("toggleAllSecQuizBtn").addEventListener("click", () => {
      const targetCollapsed = !ch.sections.every((s) => Boolean(state.sectionCollapsed[s.id]));
      ch.sections.forEach((s) => {
        state.sectionCollapsed[s.id] = targetCollapsed;
      });
      renderTheory();
    });

    document.getElementById("goChapterQuizBtn").addEventListener("click", () => {
      state.filters.chapter = String(ch.id);
      state.page = 1;
      document.getElementById("filterChapter").value = String(ch.id);
      switchTab("quiz");
      renderQuizBank();
    });

    document.getElementById("toggleDoneChapterBtn").addEventListener("click", () => {
      if (state.completedChapters.includes(ch.id)) {
        state.completedChapters = state.completedChapters.filter((x) => x !== ch.id);
      } else {
        state.completedChapters.push(ch.id);
      }
      saveState();
      renderTheory();
    });

    const pBtn = document.getElementById("prevChapBtn");
    if (pBtn && prevCh) {
      pBtn.addEventListener("click", () => {
        state.currentChapter = prevCh.id;
        saveState();
        renderTheory();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
    const nBtn = document.getElementById("nextChapBtn");
    if (nBtn && nextCh) {
      nBtn.addEventListener("click", () => {
        state.currentChapter = nextCh.id;
        saveState();
        renderTheory();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
    const finBtn = document.getElementById("finishTheoryQuizBtn");
    if (finBtn) {
      finBtn.addEventListener("click", () => {
        switchTab("quiz");
        renderQuizBank();
      });
    }
  }

  // ==================== PART 2: QUIZ BANK ====================
  function getFilteredQuestions() {
    const f = state.filters;
    const kw = (f.search || "").trim().toLowerCase();

    const baseList = state.shuffledOrder
      ? state.shuffledOrder.map((i) => ALL_QUESTIONS[i]).filter(Boolean)
      : ALL_QUESTIONS;

    return baseList.filter((q) => {
      if (f.chapter !== "all" && String(q.chapter) !== String(f.chapter)) return false;

      if (f.source === "pdf_only" && q.is_extra) return false;
      else if (f.source === "extra_only" && !q.is_extra) return false;
      else if (f.source === "hot_only" && (q.is_extra || (q.sources || []).length < 2)) return false;
      else if (
        f.source !== "all" &&
        f.source !== "pdf_only" &&
        f.source !== "extra_only" &&
        f.source !== "hot_only"
      ) {
        if (!(q.sources || []).includes(f.source)) return false;
      }

      if (f.type !== "all" && q.type !== f.type) return false;

      const ans = state.answered[q.uid];
      if (f.status === "unanswered" && ans) return false;
      if (f.status === "wrong" && (!ans || ans.isCorrect)) return false;
      if (f.status === "correct" && (!ans || !ans.isCorrect)) return false;
      if (f.status === "bookmarked" && !state.bookmarks.includes(q.uid)) return false;

      if (kw) {
        const hay = [
          q.uid,
          ...(q.orig_ids || []),
          q.question,
          ...(q.options || []),
          q.explanation || "",
          ...(q.sources || [])
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });
  }

  function renderQuizStats() {
    const total = ALL_QUESTIONS.length;
    const pdfCount = ALL_QUESTIONS.filter((q) => !q.is_extra).length;
    const extraCount = ALL_QUESTIONS.filter((q) => q.is_extra).length;
    const answeredEntries = Object.values(state.answered);
    const correctCount = answeredEntries.filter((x) => x.isCorrect).length;
    const wrongCount = answeredEntries.filter((x) => !x.isCorrect).length;

    document.getElementById("navQuizCount").textContent = String(total);
    document.getElementById("quizStatsGrid").innerHTML = `
      <div class="stat-card c-blue">
        <div class="stat-val">${pdfCount}</div>
        <div class="stat-lbl">Câu gốc từ 4 file PDF</div>
      </div>
      <div class="stat-card c-purple">
        <div class="stat-val">${extraCount}</div>
        <div class="stat-lbl">Câu hỏi bổ sung (AI)</div>
      </div>
      <div class="stat-card c-green">
        <div class="stat-val">${correctCount}</div>
        <div class="stat-lbl">Bạn đã làm đúng</div>
      </div>
      <div class="stat-card c-red">
        <div class="stat-val">${wrongCount}</div>
        <div class="stat-lbl">Câu làm sai (cần ôn)</div>
      </div>
      <div class="stat-card">
        <div class="stat-val">${state.bookmarks.length}</div>
        <div class="stat-lbl">⭐ Đã đánh dấu</div>
      </div>
    `;
  }

  function renderPagination(container, totalPages) {
    if (totalPages <= 1) {
      container.innerHTML = "";
      return;
    }
    const cur = state.page;
    let html = `<button class="page-btn" data-p="${cur - 1}" ${cur === 1 ? "disabled" : ""}>‹</button>`;
    const pages = [];
    for (let p = 1; p <= totalPages; p++) {
      if (p === 1 || p === totalPages || Math.abs(p - cur) <= 2) {
        pages.push(p);
      } else if (pages[pages.length - 1] !== "...") {
        pages.push("...");
      }
    }
    for (const p of pages) {
      if (p === "...") {
        html += `<span style="padding:0 4px;">…</span>`;
      } else {
        html += `<button class="page-btn ${p === cur ? "active" : ""}" data-p="${p}">${p}</button>`;
      }
    }
    html += `<button class="page-btn" data-p="${cur + 1}" ${cur === totalPages ? "disabled" : ""}>›</button>`;
    container.innerHTML = html;

    container.querySelectorAll(".page-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const np = Number(btn.dataset.p);
        if (np >= 1 && np <= totalPages) {
          state.page = np;
          renderQuizBank();
          window.scrollTo({ top: 180, behavior: "smooth" });
        }
      });
    });
  }

  function buildQuestionCardHtml(q, displayIndex, mode, savedAns, isMock = false, idPrefix = "bank_") {
    const isReview = mode === "review";
    const isBm = state.bookmarks.includes(q.uid);
    const showResult = isReview || (savedAns && !isMock);

    let cardClass = "q-card";
    if (q.is_extra) cardClass += " is-extra";
    if (!isMock && savedAns) {
      cardClass += savedAns.isCorrect ? " answered-correct" : " answered-wrong";
    }

    const letters = "ABCDEFGHIJKLM";
    let bodyInputHtml = "";

    if (q.type === "short") {
      const val = savedAns ? savedAns.selection || "" : isReview ? q.correct : "";
      bodyInputHtml = `
        <div class="short-input-wrap">
          <input type="text" class="short-input" data-short="${idPrefix}${q.uid}" value="${escapeHtml(val)}" placeholder="Nhập đáp án của bạn..." ${isReview ? "readonly" : ""} />
          ${isReview ? `<span class="src-badge src-20252">Đáp án chuẩn: ${escapeHtml(q.correct)}</span>` : ""}
        </div>
      `;
    } else {
      const inputType = q.type === "multi" ? "checkbox" : "radio";
      const userSel = savedAns && Array.isArray(savedAns.selection) ? savedAns.selection : [];
      const corrArr = Array.isArray(q.correct) ? q.correct : [];

      bodyInputHtml = `<div class="q-options">`;
      q.options.forEach((opt, i) => {
        const checked = isReview ? corrArr.includes(i) : userSel.includes(i);
        let cls = "opt-label";
        if (showResult) {
          if (corrArr.includes(i) && (isReview || userSel.includes(i))) {
            cls += " opt-correct";
          } else if (corrArr.includes(i) && !userSel.includes(i)) {
            cls += " opt-missed";
          } else if (!corrArr.includes(i) && userSel.includes(i)) {
            cls += " opt-wrong";
          }
        }
        bodyInputHtml += `
          <label class="${cls}">
            <input type="${inputType}" name="${idPrefix}q_${q.uid}" value="${i}" ${checked ? "checked" : ""} ${isReview ? "disabled" : ""} />
            <span class="opt-letter">${letters[i] || i + 1}.</span>
            <span>${escapeHtml(opt)}</span>
          </label>
        `;
      });
      bodyInputHtml += `</div>`;
    }

    let feedbackHtml = "";
    if (showResult) {
      if (isReview) {
        const ansDisplay =
          q.type === "short"
            ? escapeHtml(q.correct)
            : (q.correct || []).map((i) => `${letters[i]}. ${escapeHtml(q.options[i] || "")}`).join(" ; ");
        feedbackHtml = `
          <div class="q-feedback fb-info">
            <div class="fb-title">✅ Đáp án đúng: ${ansDisplay}</div>
            <div>${formatExplanation(q.explanation)}</div>
          </div>
        `;
      } else if (savedAns) {
        const fbCls = savedAns.isCorrect ? "fb-ok" : "fb-bad";
        const fbTitle = savedAns.isCorrect
          ? "✅ Chính xác!"
          : q.type === "short"
          ? `❌ Chưa đúng — Đáp án chuẩn: ${escapeHtml(q.correct)}`
          : `❌ Chưa chính xác — Đáp án đúng: ${(q.correct || []).map((i) => letters[i]).join(", ")}`;
        feedbackHtml = `
          <div class="q-feedback ${fbCls}">
            <div class="fb-title">${fbTitle}</div>
            <div>${formatExplanation(q.explanation)}</div>
          </div>
        `;
      }
    }

    return `
      <div class="${cardClass}" id="${idPrefix}card_${q.uid}" data-uid="${q.uid}">
        <div class="q-header">
          <div class="q-tags">
            <span class="q-uid">#${displayIndex} (${escapeHtml(q.uid)})</span>
            <span class="q-chap-tag">Chương ${q.chapter}</span>
            <span class="q-type-tag">${typeLabel(q.type)}</span>
            ${renderSourceBadges(q)}
          </div>
          ${
            !isMock
              ? `<button type="button" class="bm-btn ${isBm ? "active" : ""}" data-bm="${q.uid}">${isBm ? "⭐ Đã lưu" : "☆ Đánh dấu"}</button>`
              : ""
          }
        </div>
        <div class="q-body">${formatQuestionText(q.question)}</div>
        ${bodyInputHtml}
        ${
          !isReview && !isMock
            ? `
          <div class="q-actions">
            <button type="button" class="btn-primary btn-check-q" data-check="${q.uid}">Kiểm tra đáp án</button>
            ${savedAns ? `<button type="button" class="btn-secondary btn-retry-q" data-retry="${q.uid}">Làm lại</button>` : ""}
          </div>
        `
            : ""
        }
        ${feedbackHtml}
      </div>
    `;
  }

  function bindQuestionCardEvents(cardEl, q, displayIdx, idPrefix, getModeFn, onStateChanged) {
    if (!cardEl || !q) return;
    const uid = q.uid;

    function replaceCard() {
      const temp = document.createElement("div");
      temp.innerHTML = buildQuestionCardHtml(q, displayIdx, getModeFn(), state.answered[uid], false, idPrefix);
      const newCard = temp.firstElementChild;
      cardEl.replaceWith(newCard);
      bindQuestionCardEvents(newCard, q, displayIdx, idPrefix, getModeFn, onStateChanged);
    }

    const bm = cardEl.querySelector(".bm-btn");
    if (bm) {
      bm.addEventListener("click", () => {
        if (state.bookmarks.includes(uid)) state.bookmarks = state.bookmarks.filter((x) => x !== uid);
        else state.bookmarks.push(uid);
        saveState();
        replaceCard();
        if (onStateChanged) onStateChanged();
      });
    }

    const retry = cardEl.querySelector(".btn-retry-q");
    if (retry) {
      retry.addEventListener("click", () => {
        delete state.answered[uid];
        saveState();
        replaceCard();
        if (onStateChanged) onStateChanged();
      });
    }

    const chk = cardEl.querySelector(".btn-check-q");
    if (chk) {
      chk.addEventListener("click", () => {
        let selection, isCorrect;
        if (q.type === "short") {
          const inp = cardEl.querySelector(`input[data-short="${idPrefix}${uid}"]`);
          selection = inp ? inp.value.trim() : "";
          if (!selection) {
            alert("Hãy nhập đáp án trước khi kiểm tra!");
            return;
          }
          isCorrect = checkShortAnswer(selection, q.correct);
        } else {
          const checked = Array.from(cardEl.querySelectorAll(`input[name="${idPrefix}q_${uid}"]:checked`)).map((el) =>
            Number(el.value)
          );
          if (!checked.length) {
            alert("Hãy chọn ít nhất 1 phương án trước khi kiểm tra!");
            return;
          }
          selection = checked;
          isCorrect = arraysEqual(checked, q.correct);
        }
        state.answered[uid] = { selection, isCorrect };
        saveState();
        replaceCard();
        if (onStateChanged) onStateChanged();
      });
    }
  }

  function renderQuizBank() {
    renderQuizStats();
    const list = getFilteredQuestions();
    const total = list.length;
    const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    if (state.page > totalPages) state.page = totalPages;

    const start = (state.page - 1) * PAGE_SIZE;
    const slice = list.slice(start, start + PAGE_SIZE);

    const infoText =
      total === 0
        ? "Không tìm thấy câu hỏi phù hợp với bộ lọc."
        : `Hiển thị <strong>${start + 1}–${Math.min(start + PAGE_SIZE, total)}</strong> / <strong>${total}</strong> câu hỏi phù hợp`;
    document.getElementById("quizMatchInfo").innerHTML = infoText;
    document.getElementById("quizMatchInfoBottom").innerHTML = infoText;

    renderPagination(document.getElementById("paginationTop"), totalPages);
    renderPagination(document.getElementById("paginationBottom"), totalPages);

    const listEl = document.getElementById("questionsList");
    if (total === 0) {
      listEl.innerHTML = `<div class="empty-state">🔍 Không có câu hỏi nào khớp với điều kiện lọc hiện tại. Hãy thử chọn "Tất cả" hoặc xóa từ khóa tìm kiếm!</div>`;
      return;
    }

    listEl.innerHTML = slice
      .map((q, idx) => buildQuestionCardHtml(q, start + idx + 1, state.quizMode, state.answered[q.uid], false, "bank_"))
      .join("");

    slice.forEach((q, idx) => {
      const card = document.getElementById(`bank_card_${q.uid}`);
      bindQuestionCardEvents(
        card,
        q,
        start + idx + 1,
        "bank_",
        () => state.quizMode,
        () => renderQuizStats()
      );
    });
  }

  // ==================== PART 3: MOCK EXAM ====================
  function shuffleArr(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function startMockExam(count, sourceMode, selectedChapters) {
    const pool = ALL_QUESTIONS.filter((q) => selectedChapters.includes(q.chapter));
    if (pool.length === 0) {
      alert("Không có câu hỏi nào trong các chương đã chọn!");
      return;
    }

    let picked = [];
    if (sourceMode === "pdf") {
      picked = shuffleArr(pool.filter((q) => !q.is_extra)).slice(0, count);
    } else if (sourceMode === "extra") {
      picked = shuffleArr(pool.filter((q) => q.is_extra)).slice(0, count);
    } else if (sourceMode === "hot") {
      const hot = shuffleArr(pool.filter((q) => !q.is_extra && q.sources.length >= 2));
      const rest = shuffleArr(pool.filter((q) => !hot.includes(q)));
      picked = hot.concat(rest).slice(0, count);
    } else {
      // Mix 75% PDF + 25% Extra
      const extraTarget = Math.min(Math.round(count * 0.25), pool.filter((q) => q.is_extra).length);
      const pdfTarget = count - extraTarget;
      const pdfPick = shuffleArr(pool.filter((q) => !q.is_extra)).slice(0, pdfTarget);
      const extraPick = shuffleArr(pool.filter((q) => q.is_extra)).slice(0, extraTarget);
      picked = shuffleArr(pdfPick.concat(extraPick));
    }

    const minutes = count <= 20 ? 25 : count <= 40 ? 45 : 60;
    mockSession = {
      questions: picked,
      answers: {}, // uid -> selection
      submitted: false,
      secondsLeft: minutes * 60,
      totalSeconds: minutes * 60
    };

    if (mockTimerInterval) clearInterval(mockTimerInterval);
    mockTimerInterval = setInterval(() => {
      if (!mockSession || mockSession.submitted) return;
      mockSession.secondsLeft--;
      updateMockTimerDisplay();
      if (mockSession.secondsLeft <= 0) {
        submitMockExam();
      }
    }, 1000);

    document.getElementById("mockModal").classList.add("hidden");
    switchTab("mock");
    renderMockView();
  }

  function formatTime(sec) {
    const s = Math.max(0, sec);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function updateMockTimerDisplay() {
    const el = document.getElementById("mockTimerVal");
    if (!el || !mockSession) return;
    el.textContent = formatTime(mockSession.secondsLeft);
    el.classList.toggle("low", mockSession.secondsLeft <= 300);
  }

  function submitMockExam() {
    if (!mockSession || mockSession.submitted) return;
    mockSession.submitted = true;
    if (mockTimerInterval) clearInterval(mockTimerInterval);

    // Save results into global progress too!
    for (const q of mockSession.questions) {
      const sel = mockSession.answers[q.uid];
      let isCorrect = false;
      if (q.type === "short") {
        isCorrect = checkShortAnswer(sel || "", q.correct);
      } else {
        isCorrect = arraysEqual(sel || [], q.correct);
      }
      if (sel !== undefined && (typeof sel === "string" ? sel.length > 0 : sel.length > 0)) {
        state.answered[q.uid] = { selection: sel, isCorrect };
      }
    }
    saveState();
    renderMockView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderMockView() {
    const container = document.getElementById("mockContainer");
    if (!mockSession) {
      container.innerHTML = `<div class="empty-state">Chưa có bài thi thử nào đang mở. Hãy nhấn nút <strong>🎯 Thi thử Cuối kỳ</strong> trên thanh điều hướng!</div>`;
      return;
    }

    const qs = mockSession.questions;
    const filledCount = Object.keys(mockSession.answers).filter((uid) => {
      const v = mockSession.answers[uid];
      return Array.isArray(v) ? v.length > 0 : String(v || "").trim().length > 0;
    }).length;

    let resultCardHtml = "";
    const resultsByUid = {};

    if (mockSession.submitted) {
      let correctTotal = 0;
      const byCh = {};
      for (const q of qs) {
        const sel = mockSession.answers[q.uid];
        const ok = q.type === "short" ? checkShortAnswer(sel || "", q.correct) : arraysEqual(sel || [], q.correct);
        resultsByUid[q.uid] = { selection: sel || (q.type === "short" ? "" : []), isCorrect: ok };
        if (ok) correctTotal++;
        if (!byCh[q.chapter]) byCh[q.chapter] = { total: 0, ok: 0 };
        byCh[q.chapter].total++;
        if (ok) byCh[q.chapter].ok++;
      }
      const score10 = ((correctTotal / qs.length) * 10).toFixed(2);
      const pct = Math.round((correctTotal / qs.length) * 100);
      const elapsed = formatTime(mockSession.totalSeconds - mockSession.secondsLeft);

      const chRows = Object.keys(byCh)
        .map(Number)
        .sort((a, b) => a - b)
        .map((cid) => {
          const info = byCh[cid];
          const p = Math.round((info.ok / info.total) * 100);
          const chMeta = CHAPTERS.find((c) => c.id === cid);
          return `
            <div class="ch-bar-row">
              <strong>Ch.${cid}: ${escapeHtml(chMeta ? chMeta.title.slice(0, 26) : "")}…</strong>
              <div class="bar-track"><div class="bar-fill" style="width:${p}%; background:${p >= 70 ? "var(--success)" : p >= 50 ? "var(--warn)" : "var(--danger)"}"></div></div>
              <span><strong>${info.ok}/${info.total}</strong> (${p}%)</span>
            </div>
          `;
        })
        .join("");

      resultCardHtml = `
        <div class="mock-result-card">
          <div class="score-hero">
            <div class="score-circle">
              <div class="score-big">${score10}</div>
              <div class="score-sub">thang 10</div>
            </div>
            <div>
              <h2 style="margin:0 0 6px;">Kết quả Thi thử: ${correctTotal}/${qs.length} câu đúng (${pct}%)</h2>
              <p class="muted" style="margin:0 0 12px;">Thời gian hoàn thành: <strong>${elapsed}</strong> • Các câu đã làm đã được đồng bộ vào tiến độ ôn tập của bạn.</p>
              <div style="display:flex; gap:10px; flex-wrap:wrap;">
                <button class="btn-primary" id="newMockBtn" type="button">🔄 Tạo đề thi mới</button>
                <button class="btn-secondary" id="backToBankBtn" type="button">📝 Về Ngân hàng câu hỏi</button>
              </div>
            </div>
          </div>
          <h4 style="margin:0 0 10px;">Phân tích độ chính xác theo từng Chương:</h4>
          <div class="ch-breakdown">${chRows}</div>
        </div>
      `;
    }

    const paletteHtml = qs
      .map((q, i) => {
        let cls = "pal-btn";
        if (mockSession.submitted) {
          cls += resultsByUid[q.uid].isCorrect ? " res-ok" : " res-bad";
        } else {
          const v = mockSession.answers[q.uid];
          if (Array.isArray(v) ? v.length > 0 : String(v || "").trim().length > 0) cls += " filled";
        }
        return `<button type="button" class="${cls}" data-jump="mock_card_${q.uid}">${i + 1}</button>`;
      })
      .join("");

    const cardsHtml = qs
      .map((q, i) => {
        if (mockSession.submitted) {
          return buildQuestionCardHtml(q, i + 1, "practice", resultsByUid[q.uid], false, "mock_");
        }
        const curSel = mockSession.answers[q.uid];
        const fakeSaved = curSel !== undefined ? { selection: curSel, isCorrect: false } : null;
        return buildQuestionCardHtml(q, i + 1, "practice", fakeSaved, true, "mock_");
      })
      .join("");

    container.innerHTML = `
      <div class="mock-topbar">
        <div>
          <strong>🎯 Đề thi thử IT5651</strong>
          <span class="muted"> — Đã trả lời: <strong id="mockFilledCount">${filledCount}</strong>/${qs.length} câu</span>
        </div>
        <div style="display:flex; align-items:center; gap:12px;">
          ${!mockSession.submitted ? `<div class="mock-timer" id="mockTimerVal">${formatTime(mockSession.secondsLeft)}</div>` : ""}
          ${
            !mockSession.submitted
              ? `<button class="btn-primary" id="submitMockBtn" type="button">✅ Nộp bài &amp; Chấm điểm</button>`
              : ""
          }
          <button class="btn-secondary" id="exitMockBtn" type="button">Thoát</button>
        </div>
      </div>

      ${resultCardHtml}

      <div class="mock-palette">${paletteHtml}</div>
      <div class="questions-list">${cardsHtml}</div>
    `;

    // Bind palette jump
    container.querySelectorAll(".pal-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.getElementById(btn.dataset.jump);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    });

    const exitBtn = document.getElementById("exitMockBtn");
    if (exitBtn) {
      exitBtn.addEventListener("click", () => {
        if (!mockSession.submitted && !confirm("Bạn có chắc muốn thoát đề thi đang làm?")) return;
        if (mockTimerInterval) clearInterval(mockTimerInterval);
        switchTab("quiz");
        renderQuizBank();
      });
    }

    const subBtn = document.getElementById("submitMockBtn");
    if (subBtn) {
      subBtn.addEventListener("click", () => {
        const unanswered = qs.length - Object.keys(mockSession.answers).filter((uid) => {
          const v = mockSession.answers[uid];
          return Array.isArray(v) ? v.length > 0 : String(v || "").trim().length > 0;
        }).length;
        if (unanswered > 0 && !confirm(`Còn ${unanswered} câu chưa trả lời. Bạn vẫn muốn nộp bài?`)) return;
        submitMockExam();
      });
    }

    const newBtn = document.getElementById("newMockBtn");
    if (newBtn) newBtn.addEventListener("click", () => document.getElementById("mockModal").classList.remove("hidden"));
    const backBtn = document.getElementById("backToBankBtn");
    if (backBtn) {
      backBtn.addEventListener("click", () => {
        switchTab("quiz");
        renderQuizBank();
      });
    }

    // Track live answers during active mock exam
    if (!mockSession.submitted) {
      qs.forEach((q, idx) => {
        const card = document.getElementById(`mock_card_${q.uid}`);
        if (!card) return;
        if (q.type === "short") {
          const inp = card.querySelector(`input[data-short="mock_${q.uid}"]`);
          if (inp) {
            inp.addEventListener("input", () => {
              mockSession.answers[q.uid] = inp.value;
              updateMockProgressUI(idx, inp.value.trim().length > 0);
            });
          }
        } else {
          card.querySelectorAll(`input[name="mock_q_${q.uid}"]`).forEach((inp) => {
            inp.addEventListener("change", () => {
              const checked = Array.from(card.querySelectorAll(`input[name="mock_q_${q.uid}"]:checked`)).map((el) =>
                Number(el.value)
              );
              mockSession.answers[q.uid] = checked;
              updateMockProgressUI(idx, checked.length > 0);
            });
          });
        }
      });
    } else {
      qs.forEach((q, idx) => {
        const card = document.getElementById(`mock_card_${q.uid}`);
        if (!card) return;
        const bm = card.querySelector(".bm-btn");
        if (bm) {
          bm.addEventListener("click", () => {
            if (state.bookmarks.includes(q.uid)) state.bookmarks = state.bookmarks.filter((x) => x !== q.uid);
            else state.bookmarks.push(q.uid);
            saveState();
            bm.classList.toggle("active", state.bookmarks.includes(q.uid));
            bm.textContent = state.bookmarks.includes(q.uid) ? "⭐ Đã lưu" : "☆ Đánh dấu";
          });
        }
      });
    }
  }

  function updateMockProgressUI(idx, isFilled) {
    const pal = document.querySelectorAll(".mock-palette .pal-btn")[idx];
    if (pal) pal.classList.toggle("filled", isFilled);
    const cntEl = document.getElementById("mockFilledCount");
    if (cntEl && mockSession) {
      const n = Object.keys(mockSession.answers).filter((uid) => {
        const v = mockSession.answers[uid];
        return Array.isArray(v) ? v.length > 0 : String(v || "").trim().length > 0;
      }).length;
      cntEl.textContent = String(n);
    }
  }

  // ==================== INIT & EVENT LISTENERS ====================
  function init() {
    applyTheme();
    renderTheory();
    renderQuizStats();

    // Main tab switching
    document.querySelectorAll(".tab-btn[data-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchTab(btn.dataset.tab);
        if (btn.dataset.tab === "quiz") renderQuizBank();
      });
    });

    document.getElementById("brandHome").addEventListener("click", () => switchTab("theory"));

    // Theme toggle
    document.getElementById("themeToggle").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      applyTheme();
      saveState();
    });

    // Reset progress
    document.getElementById("resetProgressBtn").addEventListener("click", () => {
      if (!confirm("Bạn có chắc muốn xóa toàn bộ tiến độ làm bài, câu đánh dấu và tiến độ đọc lý thuyết?")) return;
      state.answered = {};
      state.bookmarks = [];
      state.completedChapters = [];
      saveState();
      renderTheory();
      renderQuizBank();
    });

    // Theory search
    document.getElementById("theorySearch").addEventListener("input", (e) => {
      renderTheorySidebar(e.target.value);
    });

    // Quiz filters
    ["filterChapter", "filterSource", "filterType", "filterStatus"].forEach((id) => {
      const mapKey = id.replace("filter", "").toLowerCase();
      document.getElementById(id).addEventListener("change", (e) => {
        state.filters[mapKey] = e.target.value;
        state.page = 1;
        renderQuizBank();
      });
    });

    document.getElementById("quizSearch").addEventListener("input", (e) => {
      state.filters.search = e.target.value;
      state.page = 1;
      renderQuizBank();
    });

    // Mode switch (practice vs review)
    document.querySelectorAll(".mode-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.quizMode = btn.dataset.mode;
        document.querySelectorAll(".mode-btn").forEach((b) => b.classList.toggle("active", b === btn));
        saveState();
        renderQuizBank();
      });
    });

    // Shuffle
    document.getElementById("shuffleBtn").addEventListener("click", () => {
      const indices = ALL_QUESTIONS.map((_, i) => i);
      state.shuffledOrder = shuffleArr(indices);
      state.page = 1;
      renderQuizBank();
    });

    // Mock Modal
    const modal = document.getElementById("mockModal");
    let mockCount = 40;
    let mockSource = "mix";

    document.getElementById("openMockBtn").addEventListener("click", () => modal.classList.remove("hidden"));
    document.getElementById("closeMockModal").addEventListener("click", () => modal.classList.add("hidden"));
    document.getElementById("cancelMockBtn").addEventListener("click", () => modal.classList.add("hidden"));
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.add("hidden");
    });

    document.querySelectorAll("#mockCountChoices .pill-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        mockCount = Number(btn.dataset.val);
        document.querySelectorAll("#mockCountChoices .pill-opt").forEach((b) => b.classList.toggle("active", b === btn));
      });
    });

    document.querySelectorAll("#mockSourceChoices .pill-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        mockSource = btn.dataset.val;
        document.querySelectorAll("#mockSourceChoices .pill-opt").forEach((b) => b.classList.toggle("active", b === btn));
      });
    });

    document.getElementById("startMockBtn").addEventListener("click", () => {
      const chs = Array.from(document.querySelectorAll("#mockChapterChecks input:checked")).map((el) =>
        Number(el.value)
      );
      startMockExam(mockCount, mockSource, chs);
    });
  }

  init();
})();

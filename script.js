/* Gundu Smart Ward — Advanced Client-side Assistant
   Features: voice input, PDF checklist, categories, offline-ready
*/

(function () {
  "use strict";

  let currentLang = localStorage.getItem("gundu-lang") || "en";
  let currentCategory = "all";
  let isTyping = false;
  let recognition = null;
  let isListening = false;

  const chatBox = document.getElementById("chat-box");
  const input = document.getElementById("user-question");
  const sendBtn = document.getElementById("send-button");
  const clearBtn = document.getElementById("clear-chat");
  const serviceGrid = document.getElementById("service-buttons");
  const categoryFilter = document.getElementById("category-filter");
  const suggestionsEl = document.getElementById("suggested-questions");
  const langEn = document.getElementById("lang-en");
  const langNe = document.getElementById("lang-ne");
  const voiceBtn = document.getElementById("voice-btn");
  const voiceStatus = document.getElementById("voice-status");

  function ui(key) {
    const bag = KNOWLEDGE_BASE.ui[currentLang] || KNOWLEDGE_BASE.ui.en;
    return bag[key] || KNOWLEDGE_BASE.ui.en[key] || key;
  }

  function labels() {
    return (KNOWLEDGE_BASE.ui[currentLang] || KNOWLEDGE_BASE.ui.en).labels;
  }

  function scrollToBottom() {
    requestAnimationFrame(() => {
      chatBox.scrollTop = chatBox.scrollHeight;
    });
  }

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  // ---------- Categories ----------
  function renderCategories() {
    if (!categoryFilter) return;
    const cats = ["all", "civil", "recommendation", "social", "other"];
    const names = (KNOWLEDGE_BASE.ui[currentLang] || KNOWLEDGE_BASE.ui.en).categories;
    categoryFilter.innerHTML = "";
    cats.forEach((c) => {
      const btn = createEl("button", "cat-btn" + (c === currentCategory ? " active" : ""), names[c] || c);
      btn.type = "button";
      btn.dataset.cat = c;
      btn.addEventListener("click", () => {
        currentCategory = c;
        renderCategories();
        renderServices();
      });
      categoryFilter.appendChild(btn);
    });
  }

  // ---------- Services ----------
  function renderServices() {
    if (!serviceGrid) return;
    serviceGrid.innerHTML = "";
    KNOWLEDGE_BASE.services
      .filter((s) => currentCategory === "all" || s.category === currentCategory)
      .forEach((svc) => {
        const btn = createEl("button", "service-btn");
        btn.type = "button";
        btn.dataset.id = svc.id;
        const icon = createEl("span", "icon", svc.icon);
        const label = createEl("span", "", svc.name[currentLang]);
        btn.append(icon, label);
        btn.addEventListener("click", () => askAboutService(svc.id));
        serviceGrid.appendChild(btn);
      });
  }

  function renderSuggestions() {
    if (!suggestionsEl) return;
    suggestionsEl.innerHTML = "";
    (KNOWLEDGE_BASE.suggestions[currentLang] || []).forEach((q) => {
      const btn = createEl("button", "suggestion-btn", q);
      btn.type = "button";
      btn.addEventListener("click", () => {
        input.value = q;
        handleSend();
      });
      suggestionsEl.appendChild(btn);
    });
  }

  // ---------- Language ----------
  function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem("gundu-lang", lang);
    langEn.classList.toggle("active", lang === "en");
    langNe.classList.toggle("active", lang === "ne");

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = (KNOWLEDGE_BASE.ui[lang] || {})[key];
      if (!val) return;
      if (el.querySelector("span")) {
        el.childNodes[0].textContent = val + " ";
      } else {
        el.textContent = val;
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (KNOWLEDGE_BASE.ui[lang][key]) el.placeholder = KNOWLEDGE_BASE.ui[lang][key];
    });

    renderCategories();
    renderServices();
    renderSuggestions();
  }

  // ---------- Chat ----------
  function addUserMessage(text) {
    chatBox.appendChild(createEl("div", "message user-message", text));
    scrollToBottom();
  }

  function addBotMessage(htmlContent) {
    const div = createEl("div", "message bot-message");
    div.innerHTML = htmlContent;
    chatBox.appendChild(div);
    scrollToBottom();
  }

  function showTyping() {
    if (isTyping) return;
    isTyping = true;
    const div = createEl("div", "typing");
    div.id = "typing-indicator";
    div.innerHTML = "<span></span><span></span><span></span>";
    chatBox.appendChild(div);
    scrollToBottom();
  }

  function hideTyping() {
    isTyping = false;
    const el = document.getElementById("typing-indicator");
    if (el) el.remove();
  }

  // ---------- Matching ----------
  function normalize(str) {
    return String(str)
      .toLowerCase()
      .normalize("NFKC")
      .replace(/[^\w\u0900-\u097F\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function findService(question) {
    const q = normalize(question);
    let best = null;
    let bestScore = 0;

    for (const svc of KNOWLEDGE_BASE.services) {
      let score = 0;
      for (const kw of svc.keywords) {
        const k = normalize(kw);
        if (k && q.includes(k)) {
          score += k.length + (k.split(" ").length > 1 ? 4 : 1);
        }
      }
      if (q.includes(normalize(svc.name.en)) || q.includes(normalize(svc.name.ne))) {
        score += 12;
      }
      if (score > bestScore) {
        bestScore = score;
        best = svc;
      }
    }
    return bestScore >= 2 ? best : null;
  }

  // ---------- PDF Checklist ----------
  function downloadChecklist(svc) {
    if (!window.jspdf) {
      alert("PDF library not loaded yet. Please try again in a moment.");
      return;
    }
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    const name = svc.name[currentLang];
    const items = (svc.checklist && svc.checklist[currentLang]) || [];
    const s = svc.sections[currentLang];

    doc.setFontSize(16);
    doc.text("Gundu Smart Ward — Checklist", 14, 18);
    doc.setFontSize(12);
    doc.text(name, 14, 28);
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text("Ward No. 7 · Suryabinayak Municipality · DEMO", 14, 35);
    doc.setTextColor(0);

    let y = 48;
    doc.setFontSize(11);
    doc.text(currentLang === "ne" ? "कागजात चेकलिस्ट:" : "Document checklist:", 14, y);
    y += 8;

    if (items.length === 0) {
      doc.text("—", 18, y);
    } else {
      items.forEach((item, i) => {
        doc.rect(14, y - 3.5, 4, 4);
        doc.text(`${i + 1}.  ${item}`, 22, y);
        y += 8;
        if (y > 270) {
          doc.addPage();
          y = 20;
        }
      });
    }

    y += 6;
    doc.setFontSize(10);
    if (s.fee && s.fee !== "—") {
      doc.text((currentLang === "ne" ? "शुल्क: " : "Fee: ") + s.fee, 14, y);
      y += 7;
    }
    if (s.deadline && s.deadline !== "—") {
      doc.text((currentLang === "ne" ? "समयसीमा: " : "Deadline: ") + s.deadline, 14, y);
      y += 7;
    }

    y += 6;
    doc.setTextColor(120);
    doc.setFontSize(8);
    doc.text("Sample information only — confirm with Gundu Ward Office (01-5090155)", 14, y);

    doc.save(`gundu-${svc.id}-checklist.pdf`);
  }

  // ---------- Answer HTML ----------
  function buildAnswerHTML(svc) {
    const s = svc.sections[currentLang];
    const L = labels();
    const name = svc.name[currentLang];

    let html = `<div class="answer-card">
      <h3>${svc.icon} ${name}</h3>
      <p>${s.summary}</p>
      <div class="answer-meta">`;

    if (s.fee && s.fee !== "—") html += `<span class="badge fee">${L.fee}: ${s.fee}</span>`;
    if (s.deadline && s.deadline !== "—") html += `<span class="badge">${L.deadline}: ${s.deadline}</span>`;
    html += `</div>`;

    const blocks = [
      ["documents", s.documents],
      ["who", s.who],
      ["where", s.where],
      ["processing", s.processing],
      ["late", s.late]
    ];

    for (const [key, val] of blocks) {
      if (!val || val === "—") continue;
      html += `<div class="section-block">
        <div class="section-title">${L[key]}</div>
        <div class="section-body">${val}</div>
      </div>`;
    }

    const hasChecklist = svc.checklist && svc.checklist[currentLang] && svc.checklist[currentLang].length;
    if (hasChecklist) {
      html += `<button type="button" class="pdf-btn" data-pdf="${svc.id}">📄 ${ui("downloadPdf")}</button>`;
    }

    html += `<div class="source-line">${svc.source}</div></div>`;
    return html;
  }

  function respondTo(question) {
    const svc = findService(question);
    showTyping();
    setTimeout(() => {
      hideTyping();
      if (svc) {
        addBotMessage(buildAnswerHTML(svc));
        // Bind PDF button
        const btn = chatBox.querySelector(`.pdf-btn[data-pdf="${svc.id}"]`);
        if (btn) {
          btn.addEventListener("click", () => downloadChecklist(svc));
        }
      } else {
        addBotMessage(ui("notFound").replace(/\n/g, "<br>"));
      }
    }, 400 + Math.random() * 300);
  }

  function askAboutService(id) {
    const svc = KNOWLEDGE_BASE.services.find((s) => s.id === id);
    if (!svc) return;
    const question = svc.name[currentLang];
    addUserMessage(question);
    respondTo(question);
  }

  function handleSend() {
    const text = input.value.trim();
    if (!text || isTyping) return;
    addUserMessage(text);
    input.value = "";
    respondTo(text);
  }

  function clearChat() {
    chatBox.innerHTML = "";
    addBotMessage(ui("welcome").replace(/\n/g, "<br>"));
    renderSuggestions();
  }

  // ---------- Voice input ----------
  function initVoice() {
    if (!voiceBtn) return;
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      voiceBtn.style.display = "none";
      return;
    }

    recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      isListening = true;
      voiceBtn.classList.add("listening");
      voiceStatus.textContent = ui("listening");
    };

    recognition.onend = () => {
      isListening = false;
      voiceBtn.classList.remove("listening");
      voiceStatus.textContent = "";
    };

    recognition.onerror = () => {
      isListening = false;
      voiceBtn.classList.remove("listening");
      voiceStatus.textContent = "";
    };

    recognition.onresult = (event) => {
      const text = event.results[0][0].transcript;
      input.value = text;
      handleSend();
    };

    voiceBtn.addEventListener("click", () => {
      if (isListening) {
        recognition.stop();
        return;
      }
      recognition.lang = currentLang === "ne" ? "ne-NP" : "en-US";
      try {
        recognition.start();
      } catch (e) {
        // already started
      }
    });
  }

  // ---------- Events ----------
  sendBtn.addEventListener("click", handleSend);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  });
  clearBtn.addEventListener("click", clearChat);
  langEn.addEventListener("click", () => setLanguage("en"));
  langNe.addEventListener("click", () => setLanguage("ne"));

  // ---------- Init ----------
  function init() {
    setLanguage(currentLang);
    clearChat();
    initVoice();
    input.focus();
  }

  init();
})();

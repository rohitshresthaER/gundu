/* Gundu Smart Ward — Notice Board (client-side demo)
   Ward staff add/edit/delete notices behind a simple PIN.
   ⚠️ This PIN is demo-grade only — a real deployment needs a server login.
   Notices persist in localStorage. */

(function () {
  "use strict";

  const STORAGE_KEY = "gundu-notices";
  const WARD_PIN = "7777"; // ← change this for the demo

  const SEED_NOTICES = [
    {
      id: "seed-1",
      title: "📅 Ward Office closed on public holiday",
      category: "General",
      date: "2026-12-01",
      body: "The ward office will remain closed on the upcoming public holiday.
For emergencies, contact the municipality at 01-6619625.",
      pinned: false
    },
    {
      id: "seed-2",
      title: "💉 Free health camp at Gundu community hall",
      category: "Event",
      date: "2026-12-10",
      body: "A free health check-up camp will be held at the Gundu community hall from 10 AM to 3 PM.
Bring your citizenship certificate and any previous medical reports.",
      pinned: true
    },
    {
      id: "seed-3",
      title: "⏰ Social security allowance renewal — last date Bhadra end",
      category: "Deadline",
      date: "2026-11-20",
      body: "All senior citizen, single woman and disability allowance recipients must complete annual renewal at the ward office by the end of Bhadra.
Bring citizenship, bank details and the allowance ID card.",
      pinned: false
    }
  ];

  // ---------- storage ----------
  function loadNotices() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) { /* fall through to seed */ }
    saveNotices(SEED_NOTICES);
    return SEED_NOTICES.slice();
  }

  function saveNotices(list) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  }

  function esc(s) {
    const d = document.createElement("div");
    d.textContent = s;
    return d.innerHTML;
  }

  // ---------- DOM ----------
  const listEl = document.getElementById("notice-list");
  const searchEl = document.getElementById("notice-search");
  const filterEl = document.getElementById("notice-filter");
  const loginBtn = document.getElementById("ward-login-btn");
  const formCard = document.getElementById("notice-form-card");
  const form = document.getElementById("notice-form");
  const formTitle = document.getElementById("notice-form-title");
  const loggedNote = document.getElementById("ward-logged-note");

  let wardLoggedIn = false;

  const CAT_CLASS = {
    Urgent: "urgent",
    Deadline: "deadline",
    Event: "event",
    General: ""
  };

  // ---------- render ----------
  function render() {
    const q = searchEl.value.trim().toLowerCase();
    const cat = filterEl.value;

    const all = loadNotices()
      .filter((n) => cat === "all" || n.category === cat)
      .filter((n) => !q || (n.title + " " + n.body).toLowerCase().includes(q))
      .sort((a, b) => (b.pinned - a.pinned) || b.date.localeCompare(a.date));

    if (all.length === 0) {
      listEl.innerHTML = `<p class="empty-state">No notices found.</p>`;
      return;
    }

    listEl.innerHTML = all.map((n) => `
      <article class="notice-item ${CAT_CLASS[n.category] || ""}">
        <div class="notice-head">
          <h3>${n.pinned ? "📌 " : ""}${esc(n.title)}</h3>
          <span class="notice-date">${esc(n.date)} · ${esc(n.category)}</span>
          ${wardLoggedIn ? `
            <span class="notice-actions">
              <button type="button" class="mini-btn" data-edit="${n.id}">✏️ Edit</button>
              <button type="button" class="mini-btn" data-del="${n.id}">🗑️ Delete</button>
            </span>` : ""}
        </div>
        <p class="notice-body">${esc(n.body)}</p>
      </article>`).join("");

    listEl.querySelectorAll("[data-edit]").forEach((b) =>
      b.addEventListener("click", () => startEdit(b.dataset.edit)));
    listEl.querySelectorAll("[data-del]").forEach((b) =>
      b.addEventListener("click", () => removeNotice(b.dataset.del)));
  }

  // ---------- ward auth (demo PIN) ----------
  function checkPin() {
    const pin = prompt("Enter ward staff PIN / कर्मचारी PIN:");
    if (pin === null) return false;
    if (pin !== WARD_PIN) {
      alert("Incorrect PIN.");
      return false;
    }
    return true;
  }

  loginBtn.addEventListener("click", () => {
    if (!wardLoggedIn) {
      if (!checkPin()) return;
      wardLoggedIn = true;
      loginBtn.textContent = "➕ New Notice";
      loggedNote.textContent = "Ward mode active — you can add, edit and delete notices.";
    }
    form.reset();
    document.getElementById("n-id").value = "";
    document.getElementById("n-date").value = new Date().toISOString().slice(0, 10);
    formTitle.innerHTML = 'Publish New Notice <span>/ नयाँ सूचना</span>';
    formCard.style.display = "block";
    formCard.scrollIntoView({ behavior: "smooth", block: "start" });
    document.getElementById("n-title").focus();
  });

  document.getElementById("n-cancel").addEventListener("click", () => {
    formCard.style.display = "none";
  });

  // ---------- add / edit ----------
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;

    const id = document.getElementById("n-id").value;
    const notices = loadNotices();
    const data = {
      title: document.getElementById("n-title").value.trim(),
      category: document.getElementById("n-category").value,
      date: document.getElementById("n-date").value,
      body: document.getElementById("n-body").value.trim(),
      pinned: document.getElementById("n-pinned").checked
    };

    if (id) {
      const i = notices.findIndex((n) => n.id === id);
      if (i > -1) notices[i] = { ...notices[i], ...data };
    } else {
      notices.unshift({ id: "n-" + Date.now(), ...data });
    }

    saveNotices(notices);
    formCard.style.display = "none";
    render();
  });

  function startEdit(id) {
    const n = loadNotices().find((x) => x.id === id);
    if (!n) return;
    document.getElementById("n-id").value = n.id;
    document.getElementById("n-title").value = n.title;
    document.getElementById("n-category").value = n.category;
    document.getElementById("n-date").value = n.date;
    document.getElementById("n-body").value = n.body;
    document.getElementById("n-pinned").checked = !!n.pinned;
    formTitle.innerHTML = 'Edit Notice <span>/ सूचना सम्पादन</span>';
    formCard.style.display = "block";
    formCard.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function removeNotice(id) {
    if (!confirm("Delete this notice?")) return;
    saveNotices(loadNotices().filter((n) => n.id !== id));
    render();
  }

  // ---------- events ----------
  searchEl.addEventListener("input", render);
  filterEl.addEventListener("change", render);

  render();
})();
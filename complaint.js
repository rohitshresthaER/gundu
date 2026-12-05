/* Gundu Smart Ward — Complaint Portal (client-side demo, no server)
   Complaints persist in localStorage. Swap the storage layer for a real
   API endpoint when the ward backend is available. */

(function () {
  "use strict";

  const STORAGE_KEY = "gundu-complaints";

  function loadComplaints() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch (e) {
      return [];
    }
  }

  function saveComplaints(list) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  }

  function genId() {
    const year = new Date().getFullYear();
    const num = Math.floor(1000 + Math.random() * 9000);
    return `GW-${year}-${num}`;
  }

  function today() {
    return new Date().toISOString().slice(0, 10);
  }

  function esc(s) {
    const d = document.createElement("div");
    d.textContent = s;
    return d.innerHTML;
  }

  // ---------- Submit ----------
  const form = document.getElementById("complaint-form");
  const successBox = document.getElementById("complaint-success");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!form.reportValidity()) return;

    const anonymous = form.querySelector('input[name="c-anon"]:checked').value === "yes";

    const complaint = {
      id: genId(),
      date: today(),
      name: anonymous ? "Anonymous" : document.getElementById("c-name").value.trim(),
      phone: document.getElementById("c-phone").value.trim(),
      address: document.getElementById("c-address").value.trim(),
      category: document.getElementById("c-category").value,
      subject: document.getElementById("c-subject").value.trim(),
      details: document.getElementById("c-details").value.trim(),
      status: "Received"   // Received → Under Review → Resolved (ward updates)
    };

    const list = loadComplaints();
    list.unshift(complaint);
    saveComplaints(list);

    successBox.style.display = "block";
    successBox.innerHTML = `
      <p style="margin:0 0 6px">✅ Complaint registered. Save this ID to track progress:</p>
      <p class="complaint-id">${complaint.id}</p>
      <p style="margin:8px 0 0;font-size:13px;color:var(--muted)">
        Category: ${esc(complaint.category)} · Submitted: ${complaint.date}
      </p>
      <div class="form-actions" style="margin-top:10px">
        <button type="button" class="btn secondary" onclick="window.print()">🖨️ Print Copy</button>
        <button type="button" class="btn ghost" id="another-btn">Submit Another</button>
      </div>`;

    document.getElementById("another-btn").addEventListener("click", () => {
      form.reset();
      successBox.style.display = "none";
      document.getElementById("c-name").focus();
    });

    successBox.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  // ---------- Track ----------
  const trackBtn = document.getElementById("track-btn");
  const trackResult = document.getElementById("track-result");

  const STATUS_CLASS = {
    "Received": "status-received",
    "Under Review": "status-progress",
    "Resolved": "status-resolved"
  };

  function renderComplaint(c) {
    return `
      <div class="success-box">
        <p style="margin:0 0 4px">
          <strong>${esc(c.subject)}</strong>
          <span class="status-pill ${STATUS_CLASS[c.status] || "status-received"}">${esc(c.status)}</span>
        </p>
        <p style="margin:4px 0;font-size:13px">
          <strong>ID:</strong> ${esc(c.id)} · <strong>Date:</strong> ${esc(c.date)} ·
          <strong>Category:</strong> ${esc(c.category)} · <strong>By:</strong> ${esc(c.name)}
        </p>
        <p style="margin:4px 0 0;font-size:13.5px;white-space:pre-line">${esc(c.details)}</p>
      </div>`;
  }

  trackBtn.addEventListener("click", () => {
    const id = document.getElementById("track-id").value.trim();
    if (!id) {
      trackResult.innerHTML = `<p class="empty-state">Please enter a complaint ID.</p>`;
      return;
    }
    const found = loadComplaints().find((c) => c.id.toLowerCase() === id.toLowerCase());
    trackResult.innerHTML = found
      ? renderComplaint(found)
      : `<p class="empty-state">No complaint found with ID “${esc(id)}”. Check the ID or call 01-5090155.</p>`;
  });

  document.getElementById("track-id").addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      trackBtn.click();
    }
  });
})();
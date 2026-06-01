// WestMTA Penal Code Calculator 2026 - Main Logic

const MAX_FINE = 250000;
const MAX_PRISON = 120;
const LEVEL1_MAX_FINE = 20000;
const LEVEL1_MAX_PRISON = 45;

// Category color mapping
const CAT_COLORS = {
  "1": "#60a5fa", "2": "#a78bfa", "3": "#f472b6",
  "4": "#fb923c", "5": "#34d399", "6": "#facc15",
  "7": "#f87171", "8": "#c084fc", "9": "#38bdf8"
};

let selectedCharges = new Set(); // stores charge codes
let isLevel1 = false;
let searchQuery = "";

// ─── DOM REFS ──────────────────────────────────
const chargesListEl = document.getElementById("chargesList");
const summarySelectedEl = document.getElementById("summarySelected");
const minFineEl = document.getElementById("minFine");
const maxFineEl = document.getElementById("maxFine");
const prisonTimeEl = document.getElementById("prisonTime");
const btkTagsEl = document.getElementById("btkTags");
const capWarningEl = document.getElementById("capWarning");
const capWarningTextEl = document.getElementById("capWarningText");
const searchInput = document.getElementById("searchInput");
const clearSearchBtn = document.getElementById("clearSearch");
const level1Toggle = document.getElementById("level1Toggle");
const resetBtn = document.getElementById("resetBtn");

// ─── RENDER CHARGES ────────────────────────────
function renderCharges() {
  const query = searchQuery.toLowerCase().trim();
  chargesListEl.innerHTML = "";

  // Group by category
  const categories = {};
  CHARGES.forEach(charge => {
    const cat = charge.category;
    if (!categories[cat]) categories[cat] = [];
    categories[cat].push(charge);
  });

  let totalVisible = 0;

  Object.entries(categories).forEach(([catName, charges]) => {
    // Filter by search
    const filtered = query
      ? charges.filter(c =>
          c.name.toLowerCase().includes(query) ||
          c.code.toLowerCase().includes(query) ||
          c.description.toLowerCase().includes(query)
        )
      : charges;

    if (filtered.length === 0) return;
    totalVisible += filtered.length;

    const catCode = filtered[0].categoryCode;
    const color = CAT_COLORS[catCode] || "#94a3b8";

    // Category header
    const catHeader = document.createElement("div");
    catHeader.className = "category-header";
    catHeader.innerHTML = `
      <span class="category-dot" style="background:${color};box-shadow:0 0 8px ${color}55;"></span>
      <span class="category-name">${catName}</span>
    `;
    chargesListEl.appendChild(catHeader);

    // Charge items
    filtered.forEach(charge => {
      const isSelected = selectedCharges.has(charge.code);
      const prisonLabel = charge.prison > 0
        ? `${charge.prisonNote || charge.prison + " perc"}`
        : "Nincs börtön";

      const item = document.createElement("div");
      item.className = `charge-item${isSelected ? " selected" : ""}`;
      item.dataset.code = charge.code;

      const nameHtml = query
        ? highlightText(charge.name, query)
        : charge.name;

      item.innerHTML = `
        <div class="charge-checkbox">
          <svg class="check-icon" width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path d="M1.5 5L4 7.5L8.5 2.5" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <div class="charge-info">
          <div class="charge-name">${nameHtml}</div>
          <div class="charge-code-tag">BTK: ${charge.code}${charge.description ? ` · ${charge.description.slice(0,60)}${charge.description.length > 60 ? '…' : ''}` : ""}</div>
        </div>
        <div class="charge-meta">
          <span class="charge-fine">$${charge.minFine.toLocaleString("hu-HU")} – $${charge.maxFine.toLocaleString("hu-HU")}</span>
          <span class="charge-prison${charge.prison === 0 ? " none" : ""}">${prisonLabel}</span>
        </div>
      `;

      item.addEventListener("click", () => toggleCharge(charge.code));
      chargesListEl.appendChild(item);
    });
  });

  if (totalVisible === 0) {
    chargesListEl.innerHTML = `<div class="no-results">Nincs találat: "<strong>${escapeHtml(query)}</strong>"</div>`;
  }
}

function highlightText(text, query) {
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return text.replace(new RegExp(`(${escaped})`, "gi"),
    '<span class="highlight">$1</span>');
}

function escapeHtml(str) {
  return str.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
}

// ─── TOGGLE CHARGE ─────────────────────────────
function toggleCharge(code) {
  if (selectedCharges.has(code)) {
    selectedCharges.delete(code);
  } else {
    selectedCharges.add(code);
  }
  renderCharges();
  renderSummary();
  updateResults();
}

// ─── SUMMARY ───────────────────────────────────
function renderSummary() {
  summarySelectedEl.innerHTML = "";

  if (selectedCharges.size === 0) {
    summarySelectedEl.innerHTML = `<p class="empty-state">Válassz bűncselekményeket a listából...</p>`;
    return;
  }

  selectedCharges.forEach(code => {
    const charge = CHARGES.find(c => c.code === code);
    if (!charge) return;

    const tag = document.createElement("div");
    tag.className = "selected-tag";
    tag.innerHTML = `
      <span class="selected-tag-name">${charge.name}</span>
      <span class="selected-tag-code">${charge.code}</span>
      <button class="selected-tag-remove" data-code="${code}" title="Eltávolítás">✕</button>
    `;
    tag.querySelector(".selected-tag-remove").addEventListener("click", (e) => {
      e.stopPropagation();
      selectedCharges.delete(code);
      renderCharges();
      renderSummary();
      updateResults();
    });
    summarySelectedEl.appendChild(tag);
  });
}

// ─── CALCULATE & UPDATE RESULTS ────────────────
function updateResults() {
  if (selectedCharges.size === 0) {
    minFineEl.textContent = "$0";
    maxFineEl.textContent = "$0";
    prisonTimeEl.textContent = "0 perc";
    btkTagsEl.innerHTML = "—";
    capWarningEl.classList.add("hidden");
    return;
  }

  let rawMinFine = 0;
  let rawMaxFine = 0;
  let rawPrison = 0;
  const warnings = [];

  selectedCharges.forEach(code => {
    const charge = CHARGES.find(c => c.code === code);
    if (!charge) return;
    rawMinFine += charge.minFine;
    rawMaxFine += charge.maxFine;
    rawPrison += charge.prison;
  });

  // Effective caps
  let effectiveMaxFine = MAX_FINE;
  let effectiveMaxPrison = MAX_PRISON;

  if (isLevel1) {
    effectiveMaxFine = LEVEL1_MAX_FINE;
    effectiveMaxPrison = LEVEL1_MAX_PRISON;
  }

  const cappedMinFine = Math.min(rawMinFine, effectiveMaxFine);
  const cappedMaxFine = Math.min(rawMaxFine, effectiveMaxFine);
  const cappedPrison = Math.min(rawPrison, effectiveMaxPrison);

  // Cap warnings
  if (rawMaxFine > effectiveMaxFine) {
    warnings.push(`Bírság korlát elérve (${isLevel1 ? "1-es szintű játékos" : "általános"}): max $${effectiveMaxFine.toLocaleString("hu-HU")}`);
  }
  if (rawPrison > effectiveMaxPrison) {
    warnings.push(`Börtön korlát elérve: max ${effectiveMaxPrison} perc`);
  }

  // Update fine display
  minFineEl.textContent = `$${cappedMinFine.toLocaleString("hu-HU")}`;
  maxFineEl.textContent = `$${cappedMaxFine.toLocaleString("hu-HU")}`;

  // Prison
  prisonTimeEl.textContent = cappedPrison > 0 ? `${cappedPrison} perc` : "0 perc";

  // BTK codes
  const codes = Array.from(selectedCharges);
  btkTagsEl.innerHTML = codes.map(code =>
    `<span class="btk-tag">${code}</span>`
  ).join("");

  // Warnings
  if (warnings.length > 0) {
    capWarningEl.classList.remove("hidden");
    capWarningTextEl.textContent = warnings.join(" | ");
  } else {
    capWarningEl.classList.add("hidden");
  }
}

// ─── EVENTS ────────────────────────────────────
searchInput.addEventListener("input", () => {
  searchQuery = searchInput.value;
  clearSearchBtn.classList.toggle("visible", searchQuery.length > 0);
  renderCharges();
});

clearSearchBtn.addEventListener("click", () => {
  searchInput.value = "";
  searchQuery = "";
  clearSearchBtn.classList.remove("visible");
  searchInput.focus();
  renderCharges();
});

level1Toggle.addEventListener("change", () => {
  isLevel1 = level1Toggle.checked;
  updateResults();
});

resetBtn.addEventListener("click", () => {
  selectedCharges.clear();
  renderCharges();
  renderSummary();
  updateResults();
});

// ─── INIT ──────────────────────────────────────
renderCharges();
renderSummary();
updateResults();

// ─── ANTI-INSPECT PROTECTION ───────────────────
(function () {
  // Popup elem létrehozása
  const popup = document.createElement("div");
  popup.id = "anti-inspect-popup";
  popup.innerHTML = `
    <div class="aip-box">
      <div class="aip-icon">🚔</div>
      <div class="aip-title">Szép próbálkozás!</div>
      <div class="aip-sub">Ez az oldal a WestMTA Rendvédelem tulajdonosa.<br>Forráskód másolása tilos, mert Miles megb..!!</div>
      <button class="aip-close" onclick="document.getElementById('anti-inspect-popup').classList.remove('show')">Bezárás</button>
    </div>
  `;
  document.body.appendChild(popup);

  // Stílusok
  const style = document.createElement("style");
  style.textContent = `
    #anti-inspect-popup {
      display: none;
      position: fixed;
      inset: 0;
      z-index: 99999;
      background: rgba(0,0,0,0.75);
      backdrop-filter: blur(8px);
      align-items: center;
      justify-content: center;
    }
    #anti-inspect-popup.show { display: flex !important; }
    .aip-box {
      background: rgba(15, 20, 35, 0.97);
      border: 1px solid rgba(59,130,246,0.35);
      border-radius: 16px;
      padding: 40px 48px;
      text-align: center;
      box-shadow: 0 0 60px rgba(59,130,246,0.2), 0 20px 60px rgba(0,0,0,0.6);
      animation: aip-in 0.25s cubic-bezier(.34,1.56,.64,1);
      max-width: 360px;
      width: 90%;
    }
    @keyframes aip-in {
      from { opacity: 0; transform: scale(0.85) translateY(20px); }
      to   { opacity: 1; transform: scale(1) translateY(0); }
    }
    .aip-icon {
      font-size: 52px;
      margin-bottom: 14px;
      filter: drop-shadow(0 0 16px rgba(59,130,246,0.5));
    }
    .aip-title {
      font-family: 'Rajdhani', sans-serif;
      font-size: 28px;
      font-weight: 700;
      letter-spacing: 0.08em;
      color: #f1f5f9;
      margin-bottom: 10px;
    }
    .aip-sub {
      font-family: 'Barlow', sans-serif;
      font-size: 14px;
      color: #94a3b8;
      line-height: 1.6;
      margin-bottom: 24px;
    }
    .aip-close {
      background: rgba(59,130,246,0.15);
      border: 1px solid rgba(59,130,246,0.35);
      color: #93c5fd;
      font-family: 'Barlow', sans-serif;
      font-size: 14px;
      padding: 10px 28px;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.2s;
    }
    .aip-close:hover {
      background: rgba(59,130,246,0.28);
      border-color: rgba(59,130,246,0.6);
      color: #fff;
    }
  `;
  document.head.appendChild(style);

  function showPopup() {
    popup.classList.add("show");
  }

  // Ctrl+U, Ctrl+S, Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+Shift+C, F12
  document.addEventListener("keydown", function (e) {
    const key = e.key.toLowerCase();
    const ctrl = e.ctrlKey || e.metaKey;
    if (
      (ctrl && key === "u") ||
      (ctrl && key === "s") ||
      (ctrl && e.shiftKey && (key === "i" || key === "j" || key === "c")) ||
      key === "f12"
    ) {
      e.preventDefault();
      showPopup();
    }
  });

  // Jobb klikk blokkolás
  document.addEventListener("contextmenu", function (e) {
    e.preventDefault();
    showPopup();
  });
})();

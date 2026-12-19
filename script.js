// Detailed Shaded SVG Storefront Items
const STORE_ITEMS = {
  shampoo: {
    id: "shampoo",
    name: "Shampoo",
    askLabel: "shampoo",
    price: 8,
    bg: "#ec3f8f",
    svg: `
      <svg viewBox="0 0 80 56">
        <defs>
          <linearGradient id="palPink" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f65da4"/>
            <stop offset="100%" stop-color="#c91f6e"/>
          </linearGradient>
          <linearGradient id="palGreen" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#196b47"/>
            <stop offset="100%" stop-color="#0d4a30"/>
          </linearGradient>
        </defs>
        <rect x="2" y="4" width="54" height="48" rx="3" fill="url(#palPink)" stroke="#22170e" stroke-width="2"/>
        <rect x="56" y="4" width="22" height="48" rx="3" fill="#ffe600" stroke="#22170e" stroke-width="2"/>
        <text x="67" y="21" text-anchor="middle" font-size="9.5" font-weight="900" fill="#1b5e20">50%</text>
        <text x="67" y="30" text-anchor="middle" font-size="5" font-weight="900" fill="#1b5e20">MORE</text>
        <circle cx="67" cy="40" r="6" fill="#2e7d32"/>
        <text x="67" y="42" text-anchor="middle" font-size="4.2" font-weight="900" fill="#fff">PP</text>
        <rect x="20" y="10" width="32" height="10" rx="2" fill="url(#palGreen)"/>
        <text x="36" y="17.5" text-anchor="middle" font-size="5.5" font-weight="900" fill="#ffffff">PALMOLIVE</text>
        <rect x="20" y="20" width="32" height="5" fill="#9ccc65"/>
        <text x="36" y="24" text-anchor="middle" font-size="3.6" font-weight="900" fill="#1b5e20">NATURALS</text>
        <rect x="20" y="27" width="32" height="8" rx="1.5" fill="#5b1236"/>
        <text x="36" y="31.5" text-anchor="middle" font-size="3.1" font-weight="900" fill="#ffffff">INTENSIVE</text>
        <text x="36" y="34.2" text-anchor="middle" font-size="2.7" font-weight="700" fill="#f8bbd0">MOISTURE</text>
        <path d="M5 33 C4 23, 12 19, 17 24 C20 30, 17 42, 10 42 C6 42, 5 38, 5 33 Z"
              fill="#6d4c41" stroke="#3e2723" stroke-width="1.2"/>
        <ellipse cx="11.5" cy="32" rx="4.5" ry="6.5" fill="#f5f5f5"/>
        <path d="M11.5 28 C9 33, 13 38, 12 43" stroke="#ffffff" stroke-width="2" fill="none" stroke-linecap="round"/>
        <text x="45" y="47" text-anchor="middle" font-size="4.2" font-weight="800" fill="#ffe6f0">15mL</text>
      </svg>`
  },
  conditioner: {
    id: "conditioner",
    name: "Conditioner",
    askLabel: "conditioner",
    price: 8,
    bg: "#81c784",
    svg: `
      <svg viewBox="0 0 64 64">
        <defs>
          <linearGradient id="gCond" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#c8e6c9"/>
            <stop offset="55%" stop-color="#43a047"/>
            <stop offset="100%" stop-color="#1b5e20"/>
          </linearGradient>
        </defs>
        <rect x="13" y="8" width="38" height="48" rx="6" fill="url(#gCond)" stroke="#22170e" stroke-width="2.5"/>
        <path d="M16 14 L48 14" stroke="#1b5e20" stroke-width="2" stroke-dasharray="3 2"/>
        <rect x="21" y="20" width="22" height="25" rx="4" fill="#f4fbf4" stroke="#22170e" stroke-width="1.6"/>
        <path d="M25 33 Q32 24 39 33 Q32 42 25 33 Z" fill="#66bb6a" stroke="#2e7d32" stroke-width="1.2"/>
      </svg>`
  },
  coffee3in1: {
    id: "coffee3in1",
    name: "3-in-1 Coffee",
    askLabel: "3-in-1 coffee",
    price: 12,
    bg: "#a1887f",
    svg: `
      <svg viewBox="0 0 64 64">
        <defs>
          <linearGradient id="gCoffee" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#d7ccc8"/>
            <stop offset="55%" stop-color="#6d4c41"/>
            <stop offset="100%" stop-color="#3e2723"/>
          </linearGradient>
        </defs>
        <rect x="13" y="8" width="38" height="48" rx="6" fill="url(#gCoffee)" stroke="#22170e" stroke-width="2.5"/>
        <path d="M16 14 L48 14" stroke="#3e2723" stroke-width="2" stroke-dasharray="3 2"/>
        <circle cx="32" cy="30" r="10" fill="#fff8e1" stroke="#22170e" stroke-width="1.8"/>
        <path d="M27 31 C27 37, 37 37, 37 31 Z" fill="#6d4c41"/>
      </svg>`
  },
  choco: {
    id: "choco",
    name: "Choco Drink",
    askLabel: "choco drink",
    price: 14,
    bg: "#4caf50",
    svg: `
      <svg viewBox="0 0 64 64">
        <defs>
          <linearGradient id="gChoco" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#81c784"/>
            <stop offset="55%" stop-color="#2e7d32"/>
            <stop offset="100%" stop-color="#1b5e20"/>
          </linearGradient>
        </defs>
        <rect x="13" y="8" width="38" height="48" rx="6" fill="url(#gChoco)" stroke="#22170e" stroke-width="2.5"/>
        <path d="M16 14 L48 14" stroke="#1b5e20" stroke-width="2" stroke-dasharray="3 2"/>
        <rect x="20" y="21" width="24" height="23" rx="4" fill="#fffdf7" stroke="#22170e" stroke-width="1.6"/>
        <circle cx="32" cy="32" r="7" fill="#5d4037"/>
      </svg>`
  },
  chichirya: {
    id: "chichirya",
    name: "Chichirya",
    askLabel: "chichirya",
    price: 10,
    svg: `
      <svg viewBox="0 0 64 64">
        <defs>
          <linearGradient id="gJar1" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#ffe082"/>
            <stop offset="65%" stop-color="#ffb300"/>
            <stop offset="100%" stop-color="#e65100"/>
          </linearGradient>
        </defs>
        <rect x="16" y="7" width="32" height="8" rx="2.5" fill="#e53935" stroke="#22170e" stroke-width="2.2"/>
        <rect x="12" y="15" width="40" height="42" rx="8" fill="rgba(227,242,253,0.45)" stroke="#22170e" stroke-width="2.4"/>
        <path d="M16 34 L24 25 L32 35 L40 25 L48 35 L48 53 L16 53 Z" fill="url(#gJar1)" stroke="#22170e" stroke-width="1.6"/>
        <path d="M18 19 L18 51" stroke="rgba(255,255,255,0.75)" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`
  },
  candy: {
    id: "candy",
    name: "Candy",
    askLabel: "candy",
    price: 5,
    svg: `
      <svg viewBox="0 0 64 64">
        <rect x="16" y="7" width="32" height="8" rx="2.5" fill="#e53935" stroke="#22170e" stroke-width="2.2"/>
        <rect x="12" y="15" width="40" height="42" rx="8" fill="rgba(252,228,236,0.55)" stroke="#22170e" stroke-width="2.4"/>
        <circle cx="23" cy="34" r="5.5" fill="#ff5252" stroke="#22170e" stroke-width="1.6"/>
        <circle cx="34" cy="29" r="5.5" fill="#40c4ff" stroke="#22170e" stroke-width="1.6"/>
        <circle cx="42" cy="39" r="5.5" fill="#ffd740" stroke="#22170e" stroke-width="1.6"/>
        <circle cx="28" cy="45" r="5.5" fill="#69f0ae" stroke="#22170e" stroke-width="1.6"/>
        <path d="M18 19 L18 51" stroke="rgba(255,255,255,0.75)" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`
  },
  biscuit: {
    id: "biscuit",
    name: "Biscuit",
    askLabel: "biscuit",
    price: 10,
    svg: `
      <svg viewBox="0 0 64 64">
        <rect x="16" y="7" width="32" height="8" rx="2.5" fill="#e53935" stroke="#22170e" stroke-width="2.2"/>
        <rect x="12" y="15" width="40" height="42" rx="8" fill="rgba(255,248,225,0.55)" stroke="#22170e" stroke-width="2.4"/>
        <rect x="19" y="28" width="13" height="10" rx="2.5" fill="#f0b26a" stroke="#22170e" stroke-width="1.6"/>
        <rect x="33" y="32" width="13" height="10" rx="2.5" fill="#d48a42" stroke="#22170e" stroke-width="1.6"/>
        <rect x="23" y="42" width="14" height="9" rx="2.5" fill="#e6a15c" stroke="#22170e" stroke-width="1.6"/>
        <path d="M18 19 L18 51" stroke="rgba(255,255,255,0.75)" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`
  },
  canton: {
    id: "canton",
    name: "Pancit Canton",
    askLabel: "Pancit Canton",
    price: 18,
    svg: `
      <svg viewBox="0 0 64 64">
        <defs>
          <linearGradient id="gCanton" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#ffe082"/>
            <stop offset="55%" stop-color="#ffb300"/>
            <stop offset="100%" stop-color="#e65100"/>
          </linearGradient>
        </defs>
        <rect x="10" y="12" width="44" height="40" rx="5" fill="url(#gCanton)" stroke="#22170e" stroke-width="2.5"/>
        <rect x="15" y="20" width="34" height="15" rx="3" fill="#fff9e6" stroke="#22170e" stroke-width="1.6"/>
        <path d="M19 28 Q25 21 32 28 T45 28" stroke="#d84315" stroke-width="2.4" fill="none"/>
        <rect x="15" y="39" width="34" height="7" rx="2" fill="#d84315" stroke="#22170e" stroke-width="1.3"/>
      </svg>`
  },
  detergent: {
    id: "detergent",
    name: "Detergent",
    askLabel: "detergent",
    price: 12,
    svg: `
      <svg viewBox="0 0 64 64">
        <defs>
          <linearGradient id="gDet" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#b3e5fc"/>
            <stop offset="55%" stop-color="#29b6f6"/>
            <stop offset="100%" stop-color="#0277bd"/>
          </linearGradient>
        </defs>
        <rect x="11" y="12" width="42" height="40" rx="5" fill="url(#gDet)" stroke="#22170e" stroke-width="2.5"/>
        <circle cx="24" cy="25" r="4.5" fill="#ffffff" stroke="#0277bd" stroke-width="1.2"/>
        <circle cx="40" cy="36" r="5.5" fill="#ffffff" stroke="#0277bd" stroke-width="1.2"/>
        <circle cx="27" cy="42" r="3.5" fill="#ffe082"/>
      </svg>`
  },
  noodles: {
    id: "noodles",
    name: "Noodles",
    askLabel: "noodles",
    price: 15,
    svg: `
      <svg viewBox="0 0 64 64">
        <defs>
          <linearGradient id="gNood" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#fff59d"/>
            <stop offset="60%" stop-color="#fbc02d"/>
            <stop offset="100%" stop-color="#f57f17"/>
          </linearGradient>
        </defs>
        <rect x="10" y="12" width="44" height="40" rx="5" fill="url(#gNood)" stroke="#22170e" stroke-width="2.5"/>
        <rect x="16" y="22" width="32" height="20" rx="3" fill="#c62828" stroke="#22170e" stroke-width="1.6"/>
        <path d="M21 32 Q32 23 43 32" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      </svg>`
  },
  sardines: {
    id: "sardines",
    name: "Sardines",
    askLabel: "sardines",
    price: 24,
    svg: `
      <svg viewBox="0 0 64 64">
        <defs>
          <linearGradient id="gSard" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#ff8a80"/>
            <stop offset="55%" stop-color="#e53935"/>
            <stop offset="100%" stop-color="#8e0000"/>
          </linearGradient>
        </defs>
        <rect x="13" y="15" width="38" height="34" rx="4" fill="url(#gSard)" stroke="#22170e" stroke-width="2.5"/>
        <rect x="18" y="22" width="28" height="20" rx="2.5" fill="#fff8e1" stroke="#22170e" stroke-width="1.6"/>
        <ellipse cx="32" cy="32" rx="9" ry="4.5" fill="#ef5350" stroke="#b71c1c" stroke-width="1.2"/>
      </svg>`
  },
  corned: {
    id: "corned",
    name: "Corned Beef",
    askLabel: "corned beef",
    price: 38,
    svg: `
      <svg viewBox="0 0 64 64">
        <defs>
          <linearGradient id="gCorn" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#ffe082"/>
            <stop offset="55%" stop-color="#fb8c00"/>
            <stop offset="100%" stop-color="#bf360c"/>
          </linearGradient>
        </defs>
        <rect x="13" y="14" width="38" height="36" rx="4" fill="url(#gCorn)" stroke="#22170e" stroke-width="2.5"/>
        <rect x="17" y="22" width="30" height="20" rx="2.5" fill="#fffde7" stroke="#22170e" stroke-width="1.6"/>
        <circle cx="32" cy="32" r="5.5" fill="#e65100"/>
      </svg>`
  },
  soda: {
    id: "soda",
    name: "Softdrink",
    askLabel: "softdrink",
    price: 15,
    svg: `
      <svg viewBox="0 0 64 64">
        <defs>
          <linearGradient id="gSoda" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#ff8a80"/>
            <stop offset="45%" stop-color="#e53935"/>
            <stop offset="100%" stop-color="#7f0000"/>
          </linearGradient>
        </defs>
        <rect x="27" y="7" width="10" height="6" rx="1.5" fill="#cfd8dc" stroke="#22170e" stroke-width="1.9"/>
        <path d="M27 13 L37 13 L42 24 L42 54 C42 56, 40 57, 38 57 L26 57 C24 57, 22 56, 22 54 L22 24 Z"
              fill="url(#gSoda)" stroke="#22170e" stroke-width="2.4"/>
        <rect x="23" y="28" width="18" height="14" fill="#fff8e7" stroke="#22170e" stroke-width="1.3"/>
      </svg>`
  }
};

const SUKIS = [
  { name: "Kuya Jun", hair: "#2b1d16", shirt: "#8d8782", skin: "#e5a673", towel: true },
  { name: "Ate Mia", hair: "#1c1411", shirt: "#ef5350", skin: "#f2be94", towel: false },
  { name: "Lolo Bert", hair: "#cfd8dc", shirt: "#42a5f5", skin: "#dca070", towel: false },
  { name: "Bunso Carlo", hair: "#3e2723", shirt: "#66bb6a", skin: "#e9b082", towel: false }
];

const PESO_BILLS = [20, 50, 100, 200, 500, 1000];

let totalSales = 0;
let sukisServed = 0;
let activeSuki = null;
let initialOrder = [];
let remainingOrder = [];
let givenItems = [];
let subtotal = 0;
let paidAmount = 0;
let sukliDue = 0;
let selectedSukli = [];
let phase = "WALKING";

const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playBeep(freq = 950, dur = 0.08, type = "square", vol = 0.06) {
  if (audioCtx.state === "suspended") audioCtx.resume();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(vol, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + dur);
}

function fmtPeso(amount) {
  return `₱${amount.toFixed(2)}`;
}

function attachItemClick(el, item) {
  el.dataset.itemId = item.id;
  el.title = `${item.name} — Tap to give (₱${item.price})`;
  el.addEventListener("click", () => selectStoreItem(item));
}

function buildStorefrontShelves() {
  const sachetBoard = document.getElementById("sachetBoard");
  const sachetIds = ["shampoo", "conditioner", "coffee3in1", "choco"];
  sachetBoard.innerHTML = "";

  sachetIds.forEach(id => {
    const item = STORE_ITEMS[id];
    const col = document.createElement("div");
    col.className = "sachet-strip";
    for (let i = 0; i < 3; i++) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sachet-pack";
      btn.style.background = item.bg;
      btn.innerHTML = `${item.svg}<span class="sachet-lbl">₱${item.price}</span>`;
      attachItemClick(btn, item);
      col.appendChild(btn);
    }
    sachetBoard.appendChild(col);
  });

  const jarRow = document.getElementById("jarRow");
  const jarIds = ["chichirya", "candy", "biscuit"];
  jarRow.innerHTML = "";
  jarIds.forEach(id => {
    const item = STORE_ITEMS[id];
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "jar-btn";
    btn.innerHTML = `${item.svg}<span class="jar-tag">${item.name}</span>`;
    attachItemClick(btn, item);
    jarRow.appendChild(btn);
  });

  const topRack = document.getElementById("topRack");
  const topIds = ["canton", "detergent", "noodles"];
  topRack.innerHTML = "";
  topIds.forEach(id => {
    const item = STORE_ITEMS[id];
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "shelf-item-btn";
    btn.innerHTML = `${item.svg}<span class="shelf-mini-tag">₱${item.price}</span>`;
    attachItemClick(btn, item);
    topRack.appendChild(btn);
  });

  const cannedWall = document.getElementById("cannedWall");
  const canIds = ["sardines", "corned", "sardines", "corned", "sardines", "corned"];
  cannedWall.innerHTML = "";
  canIds.forEach(id => {
    const item = STORE_ITEMS[id];
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "shelf-item-btn";
    btn.innerHTML = `${item.svg}<span class="shelf-mini-tag">₱${item.price}</span>`;
    attachItemClick(btn, item);
    cannedWall.appendChild(btn);
  });

  const crateWall = document.getElementById("crateWall");
  const sodaItem = STORE_ITEMS.soda;
  crateWall.innerHTML = "";
  for (let i = 0; i < 4; i++) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "shelf-item-btn";
    btn.innerHTML = `${sodaItem.svg}<span class="shelf-mini-tag">₱${sodaItem.price}</span>`;
    attachItemClick(btn, sodaItem);
    crateWall.appendChild(btn);
  }
}

function buildSukiSVG(suki) {
  const towel = suki.towel
    ? `<path d="M74 96 C90 97, 96 115, 88 130 C80 130, 74 115, 72 99 Z"
             fill="#f8f9fa" stroke="#22170e" stroke-width="2.6"/>`
    : "";

  return `
    <svg viewBox="0 0 126 144">
      <defs>
        <radialGradient id="skinShade" cx="38%" cy="32%" r="68%">
          <stop offset="0%" stop-color="#ffe0c2"/>
          <stop offset="65%" stop-color="${suki.skin}"/>
          <stop offset="100%" stop-color="#b57648"/>
        </radialGradient>
        <linearGradient id="shirtShade" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="rgba(255,255,255,0.25)"/>
          <stop offset="60%" stop-color="${suki.shirt}"/>
          <stop offset="100%" stop-color="rgba(0,0,0,0.28)"/>
        </linearGradient>
      </defs>
      <path d="M22 141 C22 105, 39 95, 63 95 C87 95, 104 105, 104 141 Z"
            fill="${suki.shirt}" stroke="#22170e" stroke-width="3"/>
      <path d="M22 141 C22 105, 39 95, 63 95 C87 95, 104 105, 104 141 Z"
            fill="url(#shirtShade)"/>
      ${towel}
      <rect x="55" y="79" width="16" height="19" rx="5" fill="url(#skinShade)" stroke="#22170e" stroke-width="2.5"/>
      <circle cx="63" cy="53" r="29" fill="url(#skinShade)" stroke="#22170e" stroke-width="3"/>
      <path d="M34 49 C33 21, 93 21, 92 49 C85 34, 41 34, 34 49 Z"
            fill="${suki.hair}" stroke="#22170e" stroke-width="3"/>
      <circle cx="51" cy="53" r="3.4" fill="#22170e"/>
      <circle cx="75" cy="53" r="3.4" fill="#22170e"/>
      <circle cx="52.2" cy="51.8" r="1.2" fill="#fff"/>
      <circle cx="76.2" cy="51.8" r="1.2" fill="#fff"/>
      <ellipse cx="45" cy="61" rx="4.5" ry="2.4" fill="rgba(255, 105, 105, 0.42)"/>
      <ellipse cx="81" cy="61" rx="4.5" ry="2.4" fill="rgba(255, 105, 105, 0.42)"/>
      <path d="M55 65 Q63 72 71 65" stroke="#22170e" stroke-width="2.7" fill="none" stroke-linecap="round"/>
    </svg>`;
}

function renderOrderPills() {
  const pillsEl = document.getElementById("orderPills");
  pillsEl.innerHTML = "";

  const remCounts = {};
  remainingOrder.forEach(item => {
    remCounts[item.id] = (remCounts[item.id] || 0) + 1;
  });

  initialOrder.forEach(item => {
    const pill = document.createElement("span");
    const isDone = !(remCounts[item.id] > 0);
    if (!isDone) remCounts[item.id]--;
    pill.className = isDone ? "order-pill done" : "order-pill";
    pill.textContent = isDone ? `✓ ${item.name}` : `${item.name} (₱${item.price})`;
    pillsEl.appendChild(pill);
  });
}

function formatOrderSentence(items) {
  const names = items.map(i => i.askLabel);
  if (names.length === 1) return `Can I buy ${names[0]}?`;
  if (names.length === 2) return `Can I buy ${names[0]} and ${names[1]}?`;
  const last = names.pop();
  return `Can I buy ${names.join(", ")}, and ${last}?`;
}

function nextCustomer() {
  phase = "WALKING";
  initialOrder = [];
  remainingOrder = [];
  givenItems = [];
  subtotal = 0;
  paidAmount = 0;
  sukliDue = 0;
  selectedSukli = [];

  document.getElementById("counterTray").innerHTML = "";
  document.getElementById("orderPills").innerHTML = "";
  document.getElementById("posSubtotal").textContent = "₱0.00";
  document.getElementById("posPaid").textContent = "₱0.00";
  document.getElementById("posSukliDue").textContent = "₱0.00";
  document.getElementById("crtItems").textContent = "May paparating na suki...";
  renderSukliTray();
  setMessage("");

  activeSuki = SUKIS[Math.floor(Math.random() * SUKIS.length)];
  const catalogList = Object.values(STORE_ITEMS);
  const pickCount = Math.random() < 0.55 ? 1 : 2;
  for (let i = 0; i < pickCount; i++) {
    initialOrder.push(catalogList[Math.floor(Math.random() * catalogList.length)]);
  }
  remainingOrder = [...initialOrder];

  const sprite = document.getElementById("sukiSprite");
  sprite.className = "suki-sprite";
  sprite.innerHTML = buildSukiSVG(activeSuki);
  void sprite.offsetWidth;
  sprite.classList.add("walk-in");
  setSpeech("Naglalakad papunta sa tindahan...");

  setTimeout(() => {
    sprite.classList.remove("walk-in");
    sprite.classList.add("idle");
    phase = "ORDERING";
    setSpeech(`${formatOrderSentence(remainingOrder)} — Tap the item on the store!`);
    renderOrderPills();
    document.getElementById("crtItems").textContent = "";
  }, 920);
}

function selectStoreItem(item) {
  if (phase !== "ORDERING") {
    setMessage(
      phase === "SUKLI"
        ? "Kumpleto na ang items! Piliin ang sukli sa cash drawer."
        : "Hintayin munang makarating ang suki!"
    );
    shakeFrame();
    return;
  }

  const idx = remainingOrder.findIndex(req => req.id === item.id);
  if (idx === -1) {
    playBeep(190, 0.16, "sawtooth", 0.07);
    setMessage(`Hindi ${item.name} ang hinihingi! Piliin ang tama.`);
    shakeFrame();
    return;
  }

  // Give item: mark done, auto-add to POS subtotal, place on counter & into supot
  remainingOrder.splice(idx, 1);
  givenItems.push(item);
  subtotal += item.price;

  const scanner = document.getElementById("posScanner");
  scanner.classList.add("scanning-flash");
  playBeep(980, 0.08, "square", 0.06);
  setTimeout(() => scanner.classList.remove("scanning-flash"), 140);

  const bag = document.getElementById("supotBag");
  bag.classList.remove("bag-pop");
  void bag.offsetWidth;
  bag.classList.add("bag-pop");

  const tray = document.getElementById("counterTray");
  const chip = document.createElement("div");
  chip.className = "given-chip";
  chip.innerHTML = `${item.svg}<span>${item.name} ₱${item.price}</span>`;
  tray.appendChild(chip);

  const log = document.getElementById("crtItems");
  const row = document.createElement("div");
  row.textContent = `${item.name} ... ₱${item.price}`;
  log.appendChild(row);
  log.scrollTop = log.scrollHeight;
  document.getElementById("posSubtotal").textContent = fmtPeso(subtotal);

  renderOrderPills();

  if (remainingOrder.length === 0) {
    phase = "SUKLI";
    paidAmount = PESO_BILLS.find(b => b >= subtotal) || 1000;
    sukliDue = paidAmount - subtotal;

    document.getElementById("posPaid").textContent = fmtPeso(paidAmount);
    document.getElementById("posSukliDue").textContent = fmtPeso(sukliDue);

    if (sukliDue === 0) {
      setSpeech(`Nakuha ko na! Sakto ₱${paidAmount} bayad ko.`);
    } else {
      setSpeech(`Nakuha ko na! Eto ₱${paidAmount}—sukli ko po ${fmtPeso(sukliDue)}.`);
    }
    setMessage("Naibigay na ang items! Piliin ang sukli sa cash drawer.");
  } else {
    setSpeech(`Nice! Next: ${formatOrderSentence(remainingOrder)}`);
    setMessage("");
  }
}

function pickSukli(value, kind) {
  if (phase !== "SUKLI") {
    setMessage("Piliin at i-tap muna ang hinihinging item ng suki!");
    shakeFrame();
    return;
  }
  playBeep(kind === "coin" ? 1320 : 540, 0.06, "triangle", 0.07);
  selectedSukli.push({ value, kind });
  renderSukliTray();
  setMessage("");
}

function removeSukliAt(idx) {
  if (phase !== "SUKLI") return;
  selectedSukli.splice(idx, 1);
  playBeep(360, 0.05, "sine", 0.05);
  renderSukliTray();
}

function clearSukli() {
  selectedSukli = [];
  renderSukliTray();
  setMessage("");
}

function renderSukliTray() {
  const zone = document.getElementById("sukliDropzone");
  const total = selectedSukli.reduce((sum, m) => sum + m.value, 0);
  document.getElementById("sukliTrayTotal").textContent = fmtPeso(total);

  if (selectedSukli.length === 0) {
    zone.innerHTML = `<span class="sukli-hint">Tap bills or coins</span>`;
    return;
  }

  zone.innerHTML = "";
  selectedSukli.forEach((m, idx) => {
    const chip = document.createElement("div");
    if (m.kind === "bill") {
      chip.className = `sukli-chip sukli-bill-chip b-${m.value}`;
    } else {
      chip.className = `sukli-chip sukli-coin-chip c-${m.value}`;
    }
    chip.textContent = `₱${m.value}`;
    chip.title = "Tap to remove";
    chip.onclick = () => removeSukliAt(idx);
    zone.appendChild(chip);
  });
}

function giveSukli() {
  if (phase === "WALKING" || phase === "LEAVING") return;

  if (phase === "ORDERING") {
    setMessage("Ibigay muna lahat ng hinihinging item ng suki!");
    shakeFrame();
    return;
  }

  const totalSelected = selectedSukli.reduce((sum, m) => sum + m.value, 0);

  if (totalSelected === sukliDue) {
    phase = "LEAVING";
    sukisServed++;
    totalSales += subtotal;
    document.getElementById("servedDisplay").textContent = sukisServed;
    document.getElementById("salesDisplay").textContent = fmtPeso(totalSales);

    playBeep(659.25, 0.09, "sine", 0.08);
    setTimeout(() => playBeep(987.77, 0.16, "sine", 0.08), 85);

    const sprite = document.getElementById("sukiSprite");
    sprite.classList.remove("idle");
    sprite.classList.add("happy");
    setSpeech("Salamat po! Sa uulitin!");
    setMessage("Tamang sukli! Paparating na ang susunod na suki...");

    setTimeout(() => {
      sprite.classList.remove("happy");
      sprite.classList.add("walk-out");
      setTimeout(nextCustomer, 800);
    }, 500);
  } else {
    playBeep(185, 0.17, "sawtooth", 0.07);
    shakeFrame();
    if (totalSelected < sukliDue) {
      setMessage(`Kulang ng ${fmtPeso(sukliDue - totalSelected)} ang sukli!`);
    } else {
      setMessage(`Sobrang ${fmtPeso(totalSelected - sukliDue)} ang sukli! I-tap ang pera sa tray para tanggalin.`);
    }
  }
}

function setSpeech(msg) {
  document.getElementById("speechText").textContent = msg;
}

function setMessage(msg) {
  document.getElementById("messageBar").textContent = msg;
}

function shakeFrame() {
  const frame = document.getElementById("gameFrame");
  frame.classList.remove("frame-shake");
  void frame.offsetWidth;
  frame.classList.add("frame-shake");
}

buildStorefrontShelves();
nextCustomer();

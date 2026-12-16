// Shaded 2D/Pseudo-3D Sari-Sari Grocery Items (Philippine Peso prices)
const SARI_ITEMS = [
  {
    id: "canton",
    name: "Pancit Canton",
    price: 18,
    svg: `
      <svg viewBox="0 0 64 64">
        <defs>
          <linearGradient id="cantonGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#ffe082"/>
            <stop offset="60%" stop-color="#ffb300"/>
            <stop offset="100%" stop-color="#e65100"/>
          </linearGradient>
        </defs>
        <rect x="11" y="13" width="42" height="38" rx="5" fill="url(#cantonGrad)" stroke="#2b2118" stroke-width="2.4"/>
        <rect x="17" y="21" width="30" height="14" rx="3" fill="#fff8e1" stroke="#2b2118" stroke-width="1.6"/>
        <path d="M21 28 Q26 23 32 28 T43 28" stroke="#d84315" stroke-width="2.2" fill="none"/>
        <rect x="17" y="39" width="30" height="6" rx="2" fill="#d84315"/>
      </svg>`
  },
  {
    id: "apple",
    name: "Mansanas",
    price: 15,
    svg: `
      <svg viewBox="0 0 64 64">
        <defs>
          <radialGradient id="sariApple" cx="35%" cy="30%" r="65%">
            <stop offset="0%" stop-color="#ff8a80"/>
            <stop offset="50%" stop-color="#e53935"/>
            <stop offset="100%" stop-color="#7f0000"/>
          </radialGradient>
        </defs>
        <path d="M32 16 C32 9, 38 6, 42 7" stroke="#5d4037" stroke-width="3.2" fill="none" stroke-linecap="round"/>
        <path d="M33 14 C39 9, 48 11, 46 17 C42 19, 36 17, 33 14 Z" fill="#66bb6a" stroke="#2b2118" stroke-width="2"/>
        <path d="M32 19 C22 14, 11 21, 13 36 C15 50, 24 57, 32 54 C40 57, 49 50, 51 36 C53 21, 42 14, 32 19 Z"
              fill="url(#sariApple)" stroke="#2b2118" stroke-width="2.4"/>
        <ellipse cx="22" cy="28" rx="4" ry="7" transform="rotate(-20 22 28)" fill="rgba(255,255,255,0.45)"/>
      </svg>`
  },
  {
    id: "coffee",
    name: "3-in-1 Coffee",
    price: 12,
    svg: `
      <svg viewBox="0 0 64 64">
        <defs>
          <linearGradient id="coffeeGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#bcaaa4"/>
            <stop offset="55%" stop-color="#6d4c41"/>
            <stop offset="100%" stop-color="#3e2723"/>
          </linearGradient>
        </defs>
        <rect x="13" y="14" width="38" height="36" rx="4" fill="url(#coffeeGrad)" stroke="#2b2118" stroke-width="2.4"/>
        <circle cx="32" cy="30" r="10" fill="#efebe9" stroke="#2b2118" stroke-width="1.8"/>
        <path d="M27 31 C27 36, 37 36, 37 31 Z" fill="#6d4c41"/>
      </svg>`
  },
  {
    id: "skyflakes",
    name: "SkyFlakes",
    price: 10,
    svg: `
      <svg viewBox="0 0 64 64">
        <defs>
          <linearGradient id="skyGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#90caf9"/>
            <stop offset="65%" stop-color="#1e88e5"/>
            <stop offset="100%" stop-color="#0d47a1"/>
          </linearGradient>
        </defs>
        <rect x="12" y="15" width="40" height="34" rx="4" fill="url(#skyGrad)" stroke="#2b2118" stroke-width="2.4"/>
        <rect x="18" y="23" width="28" height="14" rx="3" fill="#fff" stroke="#2b2118" stroke-width="1.5"/>
        <circle cx="25" cy="30" r="2" fill="#1e88e5"/>
        <circle cx="32" cy="30" r="2" fill="#1e88e5"/>
        <circle cx="39" cy="30" r="2" fill="#1e88e5"/>
      </svg>`
  },
  {
    id: "c2",
    name: "Green Tea",
    price: 22,
    svg: `
      <svg viewBox="0 0 64 64">
        <defs>
          <linearGradient id="teaGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#a5d6a7"/>
            <stop offset="50%" stop-color="#43a047"/>
            <stop offset="100%" stop-color="#1b5e20"/>
          </linearGradient>
        </defs>
        <rect x="26" y="8" width="12" height="6" rx="2" fill="#e0e0e0" stroke="#2b2118" stroke-width="2"/>
        <rect x="20" y="14" width="24" height="40" rx="6" fill="url(#teaGrad)" stroke="#2b2118" stroke-width="2.4"/>
        <rect x="22" y="25" width="20" height="16" fill="#e8f5e9" stroke="#2b2118" stroke-width="1.5"/>
      </svg>`
  }
];

// Illustrated Suki Characters (with optional towel / cap / shades)
const SUKIS = [
  {
    name: "Kuya Jun",
    hair: "#2c1e16",
    shirt: "#8d8782",
    skin: "#e5a673",
    towel: true,
    line: "Pabili po! Barya lang po sana sukli ko."
  },
  {
    name: "Ate Mia",
    hair: "#1d1512",
    shirt: "#ef5350",
    skin: "#f2be94",
    towel: false,
    line: "Good afternoon, 'Nay! Pa-scan naman nito."
  },
  {
    name: "Lolo Bert",
    hair: "#cfd8dc",
    shirt: "#42a5f5",
    skin: "#dca070",
    towel: false,
    line: "Magandang hapon, iho/iha. Eto bayad ko."
  },
  {
    name: "Bunso Carlo",
    hair: "#3e2723",
    shirt: "#66bb6a",
    skin: "#e9b082",
    towel: false,
    line: "Pabili po! Ito po pera ko."
  }
];

const PESO_BILLS = [20, 50, 100, 200, 500, 1000];

let totalSales = 0;
let sukisServed = 0;
let activeSuki = null;
let basket = [];
let scannedTotal = 0;
let itemsScannedCount = 0;
let subtotal = 0;
let paidAmount = 0;
let sukliDue = 0;
let selectedSukli = [];
let gamePhase = "WALKING"; // WALKING | SCANNING | SUKLI | LEAVING

const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function beep(freq = 920, dur = 0.08, type = "square", vol = 0.06) {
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

function formatPeso(val) {
  return `₱${val.toFixed(2)}`;
}

function renderSukiSVG(suki) {
  const towelOverlay = suki.towel
    ? `<path d="M72 95 C88 96, 94 114, 86 128 C78 128, 72 114, 70 98 Z"
             fill="#f5f5f5" stroke="#2b2118" stroke-width="2.5"/>`
    : "";

  return `
    <svg viewBox="0 0 118 136">
      <path d="M20 134 C20 100, 36 90, 59 90 C82 90, 98 100, 98 134 Z"
            fill="${suki.shirt}" stroke="#2b2118" stroke-width="3"/>
      ${towelOverlay}
      <rect x="51" y="74" width="16" height="18" rx="5" fill="${suki.skin}" stroke="#2b2118" stroke-width="2.5"/>
      <circle cx="59" cy="50" r="28" fill="${suki.skin}" stroke="#2b2118" stroke-width="3"/>
      <path d="M31 46 C31 20, 87 20, 87 46 C81 32, 37 32, 31 46 Z"
            fill="${suki.hair}" stroke="#2b2118" stroke-width="3"/>
      <circle cx="48" cy="50" r="3.2" fill="#2b2118"/>
      <circle cx="70" cy="50" r="3.2" fill="#2b2118"/>
      <circle cx="49" cy="49" r="1.1" fill="#fff"/>
      <circle cx="71" cy="49" r="1.1" fill="#fff"/>
      <ellipse cx="42" cy="57" rx="4.2" ry="2.2" fill="rgba(255, 110, 110, 0.4)"/>
      <ellipse cx="76" cy="57" rx="4.2" ry="2.2" fill="rgba(255, 110, 110, 0.4)"/>
      <path d="M51 61 Q59 68 67 61" stroke="#2b2118" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    </svg>`;
}

function nextSuki() {
  gamePhase = "WALKING";
  basket = [];
  scannedTotal = 0;
  itemsScannedCount = 0;
  subtotal = 0;
  paidAmount = 0;
  sukliDue = 0;
  selectedSukli = [];

  document.getElementById("counterItems").innerHTML = "";
  document.getElementById("posSubtotal").textContent = "₱0.00";
  document.getElementById("posPaid").textContent = "₱0.00";
  document.getElementById("posSukliDue").textContent = "₱0.00";
  document.getElementById("posLog").textContent = "May paparating na suki...";
  renderSukliTray();
  setBanner("");

  activeSuki = SUKIS[Math.floor(Math.random() * SUKIS.length)];
  const count = Math.floor(Math.random() * 3) + 2; // 2 to 4 items
  for (let i = 0; i < count; i++) {
    basket.push(SARI_ITEMS[Math.floor(Math.random() * SARI_ITEMS.length)]);
  }

  const actor = document.getElementById("sukiActor");
  actor.className = "suki-actor";
  actor.innerHTML = renderSukiSVG(activeSuki);
  void actor.offsetWidth;
  actor.classList.add("walking-in");
  setSpeech("Naglalakad papunta sa tindahan...");

  setTimeout(() => {
    actor.classList.remove("walking-in");
    actor.classList.add("standing");
    gamePhase = "SCANNING";
    setSpeech(`${activeSuki.line} (I-click ang items para i-scan)`);
    document.getElementById("posLog").textContent = "";
    spawnItemsOnCounter();
  }, 960);
}

function spawnItemsOnCounter() {
  const area = document.getElementById("counterItems");
  area.innerHTML = "";

  basket.forEach((item, idx) => {
    const btn = document.createElement("button");
    btn.className = "item-card";
    btn.style.animationDelay = `${idx * 0.1}s`;
    btn.title = `${item.name} - ₱${item.price}`;
    btn.innerHTML = `
      ${item.svg}
      <span class="item-price-tag">₱${item.price}</span>
    `;
    btn.onclick = () => scanItem(btn, item);
    area.appendChild(btn);
  });
}

function scanItem(btn, item) {
  if (gamePhase !== "SCANNING" || btn.classList.contains("scanned")) return;

  btn.classList.add("scanned");
  itemsScannedCount++;
  subtotal += item.price;

  // Scanner laser flash + beep
  const scanner = document.getElementById("counterScanner");
  scanner.classList.add("active-scan");
  beep(980, 0.08, "square", 0.06);
  setTimeout(() => scanner.classList.remove("active-scan"), 140);

  // Supot bounce
  setTimeout(() => {
    const bag = document.getElementById("counterBag");
    bag.classList.remove("bump");
    void bag.offsetWidth;
    bag.classList.add("bump");
  }, 340);

  // POS log & subtotal
  const log = document.getElementById("posLog");
  const line = document.createElement("div");
  line.textContent = `${item.name} ... ₱${item.price}`;
  log.appendChild(line);
  log.scrollTop = log.scrollHeight;
  document.getElementById("posSubtotal").textContent = formatPeso(subtotal);

  // Once all items are scanned, suki hands over cash and POS calculates Sukli Due
  if (itemsScannedCount === basket.length) {
    gamePhase = "SUKLI";
    paidAmount = PESO_BILLS.find(b => b >= subtotal) || 1000;
    sukliDue = paidAmount - subtotal;

    document.getElementById("posPaid").textContent = formatPeso(paidAmount);
    document.getElementById("posSukliDue").textContent = formatPeso(sukliDue);

    if (sukliDue === 0) {
      setSpeech(`Sakto ₱${paidAmount} po! Pindutin ang I-ABOT ANG SUKLI.`);
    } else {
      setSpeech(`Eto ₱${paidAmount} ko. Sukli ko po ay ${formatPeso(sukliDue)}!`);
    }
  }
}

function addPeso(value, kind) {
  if (gamePhase !== "SUKLI") {
    setBanner("I-scan muna lahat ng items sa counter!");
    shakeFrame();
    return;
  }
  beep(kind === "coin" ? 1350 : 540, 0.06, "triangle", 0.07);
  selectedSukli.push({ value, kind });
  renderSukliTray();
  setBanner("");
}

function removePesoAt(idx) {
  if (gamePhase !== "SUKLI") return;
  selectedSukli.splice(idx, 1);
  beep(360, 0.05, "sine", 0.05);
  renderSukliTray();
}

function resetSukli() {
  selectedSukli = [];
  renderSukliTray();
  setBanner("");
}

function renderSukliTray() {
  const tray = document.getElementById("sukliTray");
  const sum = selectedSukli.reduce((acc, item) => acc + item.value, 0);
  document.getElementById("selectedSukliTotal").textContent = formatPeso(sum);

  if (selectedSukli.length === 0) {
    tray.innerHTML = `<span class="sukli-placeholder">Tap bills or coins</span>`;
    return;
  }

  tray.innerHTML = "";
  selectedSukli.forEach((item, idx) => {
    const el = document.createElement("div");
    if (item.kind === "bill") {
      el.className = `chip-token chip-bill bill-${item.value}`;
      el.textContent = `₱${item.value}`;
    } else {
      el.className = `chip-token chip-coin coin-${item.value}`;
      el.textContent = `₱${item.value}`;
    }
    el.title = "I-click para tanggalin";
    el.onclick = () => removePesoAt(idx);
    tray.appendChild(el);
  });
}

function handOverSukli() {
  if (gamePhase === "WALKING" || gamePhase === "LEAVING") return;

  if (gamePhase === "SCANNING") {
    setBanner("I-scan muna lahat ng items sa counter!");
    shakeFrame();
    return;
  }

  const totalSelected = selectedSukli.reduce((acc, item) => acc + item.value, 0);

  if (totalSelected === sukliDue) {
    gamePhase = "LEAVING";
    sukisServed++;
    totalSales += subtotal;
    document.getElementById("servedDisplay").textContent = sukisServed;
    document.getElementById("salesDisplay").textContent = formatPeso(totalSales);

    beep(659.25, 0.09, "sine", 0.08);
    setTimeout(() => beep(987.77, 0.16, "sine", 0.08), 85);

    const actor = document.getElementById("sukiActor");
    actor.classList.remove("standing");
    actor.classList.add("celebrate");
    setSpeech("Salamat po! Sa uulitin!");
    setBanner("Tamang sukli! Paparating na ang susunod na suki...");

    setTimeout(() => {
      actor.classList.remove("celebrate");
      actor.classList.add("walking-out");
      setTimeout(nextSuki, 820);
    }, 520);
  } else {
    beep(185, 0.17, "sawtooth", 0.07);
    shakeFrame();
    if (totalSelected < sukliDue) {
      setBanner(`Kulang ng ${formatPeso(sukliDue - totalSelected)} ang sukli!`);
    } else {
      setBanner(`Sobrang ${formatPeso(totalSelected - sukliDue)} ang sukli! I-click ang pera sa tray para alisin.`);
    }
  }
}

function setSpeech(msg) {
  document.getElementById("speechText").textContent = msg;
}

function setBanner(msg) {
  document.getElementById("statusBanner").textContent = msg;
}

function shakeFrame() {
  const frame = document.getElementById("gameFrame");
  frame.classList.remove("shake-frame");
  void frame.offsetWidth;
  frame.classList.add("shake-frame");
}

nextSuki();

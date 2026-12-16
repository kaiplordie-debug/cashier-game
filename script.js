// Custom 2D/Pseudo-3D Shaded SVG Grocery Artwork
const GROCERY_CATALOG = [
  {
    id: "apple",
    name: "Crisp Apple",
    price: 2,
    svg: `
      <svg viewBox="0 0 64 64">
        <defs>
          <radialGradient id="appleGrad" cx="35%" cy="30%" r="65%">
            <stop offset="0%" stop-color="#ff8a80"/>
            <stop offset="45%" stop-color="#e53935"/>
            <stop offset="100%" stop-color="#8e0000"/>
          </radialGradient>
        </defs>
        <path d="M32 16 C32 9, 37 6, 41 7" stroke="#5d4037" stroke-width="3.5" fill="none" stroke-linecap="round"/>
        <path d="M33 14 C39 9, 48 11, 46 17 C42 19, 36 17, 33 14 Z" fill="#66bb6a" stroke="#2b231d" stroke-width="2"/>
        <path d="M32 19 C22 14, 11 21, 13 36 C15 50, 24 57, 32 54 C40 57, 49 50, 51 36 C53 21, 42 14, 32 19 Z"
              fill="url(#appleGrad)" stroke="#2b231d" stroke-width="2.5"/>
        <ellipse cx="22" cy="28" rx="4" ry="7" transform="rotate(-20 22 28)" fill="rgba(255,255,255,0.45)"/>
      </svg>`
  },
  {
    id: "milk",
    name: "Fresh Milk",
    price: 4,
    svg: `
      <svg viewBox="0 0 64 64">
        <defs>
          <linearGradient id="milkFront" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="100%" stop-color="#dceeff"/>
          </linearGradient>
        </defs>
        <polygon points="20,16 36,16 44,23 20,23" fill="#90caf9" stroke="#2b231d" stroke-width="2.2"/>
        <rect x="20" y="11" width="16" height="5" rx="2" fill="#42a5f5" stroke="#2b231d" stroke-width="2"/>
        <rect x="18" y="23" width="22" height="33" rx="2" fill="url(#milkFront)" stroke="#2b231d" stroke-width="2.4"/>
        <polygon points="40,23 47,20 47,52 40,56" fill="#bbdefb" stroke="#2b231d" stroke-width="2.4"/>
        <rect x="21" y="32" width="16" height="12" rx="2" fill="#42a5f5"/>
        <circle cx="29" cy="38" r="3.5" fill="#fff"/>
      </svg>`
  },
  {
    id: "bread",
    name: "Brioche Loaf",
    price: 3,
    svg: `
      <svg viewBox="0 0 64 64">
        <defs>
          <linearGradient id="crustGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f6b96b"/>
            <stop offset="100%" stop-color="#c47829"/>
          </linearGradient>
        </defs>
        <path d="M12 31 C10 21, 20 15, 34 15 C48 15, 55 21, 53 31 L51 49 C51 52, 48 54, 45 54 L19 54 C16 54, 13 52, 13 49 Z"
              fill="url(#crustGrad)" stroke="#2b231d" stroke-width="2.5"/>
        <path d="M22 21 Q26 27 23 32 M32 20 Q36 27 33 32 M42 21 Q45 27 42 32"
              stroke="#8d4e14" stroke-width="2.5" stroke-linecap="round" fill="none"/>
        <path d="M18 22 C24 18, 36 18, 43 21" stroke="rgba(255,255,255,0.45)" stroke-width="2.5" stroke-linecap="round" fill="none"/>
      </svg>`
  },
  {
    id: "soda",
    name: "Berry Soda",
    price: 3,
    svg: `
      <svg viewBox="0 0 64 64">
        <defs>
          <linearGradient id="canGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#ff6e9c"/>
            <stop offset="35%" stop-color="#ff9ebb"/>
            <stop offset="100%" stop-color="#c2185b"/>
          </linearGradient>
        </defs>
        <rect x="20" y="14" width="24" height="39" rx="5" fill="url(#canGrad)" stroke="#2b231d" stroke-width="2.4"/>
        <ellipse cx="32" cy="14" rx="12" ry="3.5" fill="#cfd8dc" stroke="#2b231d" stroke-width="2"/>
        <path d="M20 30 Q32 36 44 28 L44 38 Q32 45 20 38 Z" fill="#ffffff" opacity="0.85"/>
        <circle cx="28" cy="23" r="2" fill="#fff" opacity="0.7"/>
      </svg>`
  },
  {
    id: "juice",
    name: "Orange Juice",
    price: 5,
    svg: `
      <svg viewBox="0 0 64 64">
        <defs>
          <linearGradient id="ojGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#ffd54f"/>
            <stop offset="100%" stop-color="#ef6c00"/>
          </linearGradient>
        </defs>
        <rect x="26" y="9" width="12" height="6" rx="2" fill="#43a047" stroke="#2b231d" stroke-width="2"/>
        <path d="M24 15 L40 15 L45 25 L45 53 C45 55, 43 56, 41 56 L23 56 C21 56, 19 55, 19 53 L19 25 Z"
              fill="url(#ojGrad)" stroke="#2b231d" stroke-width="2.4"/>
        <circle cx="32" cy="38" r="7" fill="#fff3e0" stroke="#2b231d" stroke-width="1.8"/>
        <circle cx="32" cy="38" r="4" fill="#fb8c00"/>
      </svg>`
  }
];

// Illustrated SVG Customers
const CUSTOMERS = [
  {
    name: "Maya",
    hair: "#3e2723",
    shirt: "#ff7043",
    skin: "#f6c39b",
    greeting: "Hey! Just grabbing a few things."
  },
  {
    name: "Leo",
    hair: "#1c2833",
    shirt: "#42a5f5",
    skin: "#e0a370",
    greeting: "Good day! Here's my stuff."
  },
  {
    name: "Nana Rose",
    hair: "#cfd8dc",
    shirt: "#ab47bc",
    skin: "#f8cfb2",
    greeting: "Hello dear, let's ring these up!"
  },
  {
    name: "Sam",
    hair: "#8d4e14",
    shirt: "#66bb6a",
    skin: "#c68652",
    greeting: "Hi there! Ready when you are."
  }
];

const PAYMENT_BILLS = [10, 20, 50];

let served = 0;
let totalSales = 0;
let currentCustomer = null;
let counterItems = [];
let scannedCount = 0;
let subtotal = 0;
let customerPaid = 0;
let expectedChange = 0;
let selectedDenominations = [];
let phase = "WALKING"; // WALKING | SCANNING | CHANGE | LEAVING

// Subtle Web Audio synthesizer for scanner beep & cash register chime
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playTone(freq, duration = 0.09, type = "sine", gainVal = 0.08) {
  if (audioCtx.state === "suspended") audioCtx.resume();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(gainVal, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + duration);
}

function buildCustomerSVG(c) {
  return `
    <svg viewBox="0 0 120 140">
      <!-- Shoulders / Torso -->
      <path d="M22 138 C22 104, 38 94, 60 94 C82 94, 98 104, 98 138 Z"
            fill="${c.shirt}" stroke="#2b231d" stroke-width="3"/>
      <!-- Collar detail -->
      <path d="M48 95 L60 110 L72 95" fill="#fff" stroke="#2b231d" stroke-width="2.5"/>
      <!-- Neck -->
      <rect x="52" y="78" width="16" height="18" rx="6" fill="${c.skin}" stroke="#2b231d" stroke-width="2.5"/>
      <!-- Head -->
      <circle cx="60" cy="52" r="29" fill="${c.skin}" stroke="#2b231d" stroke-width="3"/>
      <!-- Hair -->
      <path d="M31 48 C30 22, 90 22, 89 48 C84 34, 36 34, 31 48 Z"
            fill="${c.hair}" stroke="#2b231d" stroke-width="3"/>
      <!-- Eyes -->
      <circle cx="49" cy="52" r="3.3" fill="#2b231d"/>
      <circle cx="71" cy="52" r="3.3" fill="#2b231d"/>
      <circle cx="50" cy="51" r="1.1" fill="#fff"/>
      <circle cx="72" cy="51" r="1.1" fill="#fff"/>
      <!-- Blush -->
      <ellipse cx="42" cy="60" rx="4.5" ry="2.5" fill="rgba(255, 105, 97, 0.45)"/>
      <ellipse cx="78" cy="60" rx="4.5" ry="2.5" fill="rgba(255, 105, 97, 0.45)"/>
      <!-- Smile -->
      <path d="M52 63 Q60 71 68 63" stroke="#2b231d" stroke-width="2.8" fill="none" stroke-linecap="round"/>
    </svg>`;
}

function startNextCustomer() {
  phase = "WALKING";
  scannedCount = 0;
  subtotal = 0;
  customerPaid = 0;
  expectedChange = 0;
  selectedDenominations = [];

  // Reset UI
  document.getElementById("receiptList").innerHTML =
    `<div class="receipt-empty">Customer approaching...</div>`;
  document.getElementById("posSubtotal").textContent = "$0";
  document.getElementById("posPaid").textContent = "$0";
  document.getElementById("posChangeDue").textContent = "—";
  document.getElementById("counterItems").innerHTML = "";
  renderSelectedTray();
  setToast("");

  // Pick customer & random basket (2 to 4 items)
  currentCustomer = CUSTOMERS[Math.floor(Math.random() * CUSTOMERS.length)];
  const itemCount = Math.floor(Math.random() * 3) + 2;
  counterItems = [];
  for (let i = 0; i < itemCount; i++) {
    const pick = GROCERY_CATALOG[Math.floor(Math.random() * GROCERY_CATALOG.length)];
    counterItems.push(pick);
  }

  const actor = document.getElementById("customerActor");
  actor.className = "customer-actor";
  actor.innerHTML = buildCustomerSVG(currentCustomer);
  void actor.offsetWidth;
  actor.classList.add("walk-in");

  setSpeech("Footsteps approaching...");

  // When customer finishes walking to the counter, drop items onto the counter
  setTimeout(() => {
    actor.classList.remove("walk-in");
    actor.classList.add("idle");
    phase = "SCANNING";
    setSpeech(`${currentCustomer.greeting} Click each item to scan!`);
    document.getElementById("receiptList").innerHTML = "";
    spawnCounterItems();
  }, 960);
}

function spawnCounterItems() {
  const container = document.getElementById("counterItems");
  container.innerHTML = "";

  counterItems.forEach((item, index) => {
    const btn = document.createElement("button");
    btn.className = "grocery-item";
    btn.style.animationDelay = `${index * 0.11}s`;
    btn.setAttribute("aria-label", `${item.name} $${item.price}`);
    btn.innerHTML = `
      ${item.svg}
      <span class="item-tag">$${item.price}</span>
    `;
    btn.onclick = () => scanGroceryItem(btn, item);
    container.appendChild(btn);
  });
}

function scanGroceryItem(btn, item) {
  if (phase !== "SCANNING" || btn.classList.contains("scanned")) return;

  btn.classList.add("scanned");
  scannedCount++;
  subtotal += item.price;

  // Scanner laser flash + beep
  const scanner = document.getElementById("scannerPad");
  scanner.classList.add("flashing");
  playTone(980, 0.08, "square", 0.07);
  setTimeout(() => scanner.classList.remove("flashing"), 140);

  // Grocery bag bounce when item lands inside
  setTimeout(() => {
    const bag = document.getElementById("groceryBag");
    bag.classList.remove("bag-bounce");
    void bag.offsetWidth;
    bag.classList.add("bag-bounce");
  }, 360);

  // Append item line to POS receipt
  const receipt = document.getElementById("receiptList");
  const row = document.createElement("div");
  row.className = "receipt-row";
  row.innerHTML = `<span>${item.name}</span><span>$${item.price}</span>`;
  receipt.appendChild(row);
  receipt.scrollTop = receipt.scrollHeight;

  document.getElementById("posSubtotal").textContent = `$${subtotal}`;

  // Once all items are scanned, customer hands over a bill & POS shows Change Due
  if (scannedCount === counterItems.length) {
    phase = "CHANGE";
    customerPaid = PAYMENT_BILLS.find(b => b >= subtotal) || 50;
    expectedChange = customerPaid - subtotal;

    document.getElementById("posPaid").textContent = `$${customerPaid}`;
    document.getElementById("posChangeDue").textContent = `$${expectedChange}`;

    if (expectedChange === 0) {
      setSpeech(`Here's $${customerPaid} exact! Just click Hand Over.`);
    } else {
      setSpeech(`Here's $${customerPaid}! My change is $${expectedChange}.`);
    }
  }
}

function pickMoney(value, kind) {
  if (phase !== "CHANGE") {
    setToast("Finish scanning all items on the counter first!");
    shakeShell();
    return;
  }
  playTone(kind === "coin" ? 1320 : 520, 0.06, "triangle", 0.08);
  selectedDenominations.push({ value, kind });
  renderSelectedTray();
  setToast("");
}

function removeMoneyAt(index) {
  if (phase !== "CHANGE") return;
  selectedDenominations.splice(index, 1);
  playTone(340, 0.05, "sine", 0.06);
  renderSelectedTray();
}

function clearSelectedMoney() {
  selectedDenominations = [];
  renderSelectedTray();
  setToast("");
}

function renderSelectedTray() {
  const tray = document.getElementById("handoverTray");
  const totalSelected = selectedDenominations.reduce((sum, m) => sum + m.value, 0);
  document.getElementById("selectedChange").textContent = `$${totalSelected}`;

  if (selectedDenominations.length === 0) {
    tray.innerHTML = `<span class="tray-hint">Tap bills & coins below to build change</span>`;
    return;
  }

  tray.innerHTML = "";
  selectedDenominations.forEach((m, idx) => {
    const token = document.createElement("div");
    token.className =
      m.kind === "bill"
        ? `tray-token mini-bill b-${m.value}`
        : `tray-token mini-coin c-${m.value}`;
    token.textContent = `$${m.value}`;
    token.title = "Click to remove";
    token.onclick = () => removeMoneyAt(idx);
    tray.appendChild(token);
  });
}

function submitChange() {
  if (phase === "WALKING" || phase === "LEAVING") return;

  if (phase === "SCANNING") {
    setToast("Scan every item on the counter first!");
    shakeShell();
    return;
  }

  const totalSelected = selectedDenominations.reduce((sum, m) => sum + m.value, 0);

  if (totalSelected === expectedChange) {
    phase = "LEAVING";
    served++;
    totalSales += subtotal;
    document.getElementById("servedCount").textContent = served;
    document.getElementById("totalSales").textContent = `$${totalSales}`;

    // Happy chime
    playTone(587.33, 0.1, "sine", 0.09);
    setTimeout(() => playTone(880, 0.18, "sine", 0.09), 90);

    const actor = document.getElementById("customerActor");
    actor.classList.remove("idle");
    actor.classList.add("happy-bounce");
    setSpeech("Thank you so much! Have a great shift!");
    setToast("Exact change! Next customer coming in...");

    setTimeout(() => {
      actor.classList.remove("happy-bounce");
      actor.classList.add("walk-out");
      setTimeout(startNextCustomer, 820);
    }, 520);
  } else {
    playTone(190, 0.18, "sawtooth", 0.08);
    shakeShell();
    if (totalSelected < expectedChange) {
      setToast(`Short by $${expectedChange - totalSelected}! Add more change.`);
    } else {
      setToast(`Over by $${totalSelected - expectedChange}! Tap a bill/coin in the tray to remove it.`);
    }
  }
}

function setSpeech(text) {
  document.getElementById("speechText").textContent = text;
}

function setToast(msg) {
  document.getElementById("toastBar").textContent = msg;
}

function shakeShell() {
  const shell = document.getElementById("gameShell");
  shell.classList.remove("shake");
  void shell.offsetWidth;
  shell.classList.add("shake");
}

// Start first customer on load
startNextCustomer();

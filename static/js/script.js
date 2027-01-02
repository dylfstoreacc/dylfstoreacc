
// KONFIGURASI UTAMA DYLF STOREacc 
const ADMIN_WA_NUMBER = "6285266953530";
const QRIS_IMAGE_PATH = "static/img/produk/qris.png"; 
const REALTIME_INTERVAL_MS = 15000; 

// DATA PRICELIST TOP-UP, ITEM KHARISMA & PROMO
const TOPUP_CATALOG_DATA = {
    mlbb: {
        name: "Mobile Legends",
        icon: "fa-crown",
        placeholder: "Contoh: 123456789 (2345)",
        categories: [
            {
                title: "Promo Spesial Weekly Diamond Pass MLBB",
                icon: "fa-fire",
                items: [
                    { id: "ml-wdp1", name: "1x Weekly Diamond Pass (WDP)", note: "Total 220 DM + Bonus Item (Starlight Points, WDP Choice Bundle, Late Sign-In Card)", price: 29499, badge: "TERBATAS" },
                    { id: "ml-wdp2", name: "2x Weekly Diamond Pass (WDP)", note: "Aktif 14 Hari Berturut-turut", price: 58299, badge: "HEMAT" },
                    { id: "ml-wdp3", name: "3x Weakly Diamond Pass (WDP)", note: "Aktif 21 Hari Berturut-turut", price: 87599, badge: "PROMO" },
                    { id: "ml-wdp4", name: "4x Weakly Diamond Pass (WDP)", note: "Aktif 28 Hari Berturut-turut", price: 124999, badge: "PROMO SULTAN" },
                    { id: "ml-wdp5", name: "5x Weakly Diamond Pass (WDP)", note: "Aktif 35 Hari Berturut-turut", price: 155599, badge: "PROMO SULTAN BULANAN" }
                ]
            },
            {
                title: "Top-Up Diamond MLBB (Beberapa Terbatas)",
                icon: "fa-gem",
                items: [
                    { id: "ml-5", name: "5 Diamonds", price: 899 },
                    { id: "ml-12", name: "12 Diamonds", note: "11 + 1 Bonus DM", price: 3799 },
                    { id: "ml-19", name: "19 Diamonds", note: "17 + 2 Bonus DM", price: 5999 },
                    { id: "ml-28", name: "28 Diamonds", note: "25 + 3 Bonus DM", price: 8799 },
                    { id: "ml-54", name: "54 Diamonds", note: "50 + 4 Bonus DM", price: 15949 },
                    { id: "ml-85", name: "85 Diamonds", note: "77 + 8 Bonus DM", price: 24599 },
                    { id: "ml-110", name: "110 Diamonds", note: "101 + 9 Bonus DM", price: 32599 },
                    { id: "ml-222", name: "222 Diamonds", note: "201 + 21 Bonus DM", price: 65129 },
                    { id: "ml-300", name: "300 Diamonds", note: "270 + 30 Bonus DM", price: 87029 }
                ]
            },
            {
                title: "Point Charisma/Item Gift MLBB (Stok Belum Tersedia)",
                icon: "fa-heart",
                items: [
                    { id: "25k-point", name: "Random (Gift)", note: "+25.000 Poin Kharisma", price: 3000, badge: "POPULER" },
                    { id: "50k-point", name: "Random (Gift)", note: "+50.000 Poin Kharisma", price: 6000 },
                    { id: "100k-point", name: "Random Berdiamond (Gift)", note: "+100.000 Poin Kharisma", price: 10000 },
                    { id: "150k-point", name: "Random Berdiamond (Gift)", note: "+150.000 Poin Kharisma", price: 15999, badge: "SULTAN" },
                    { id: "200k-point", name: "Random Berdiamond (Gift)", note: "+200.000 Poin Kharisma", price: 24999 },
                    { id: "ml-starlight", name: "Starlight Card", note: "Via Gift (Pertemanan 7 Hari)", price: 31999 }
                ]
            }
        ]
    },
    ff: {
        name: "Free Fire",
        icon: "fa-fire-flame-curved",
        placeholder: "Contoh: 1234567890",
        categories: [
            {
                title: "Promo & Membership FF",
                icon: "fa-fire",
                items: [
                    { id: "ff-mm", name: "Membership Mingguan", note: "Total 450 Diamonds", price: 27999, badge: "PROMO" },
                    { id: "ff-mb", name: "Membership Bulanan", note: "Total 2.600 Diamonds", price: 90599, badge: "HEMAT" }
                ]
            },
            {
                title: "Top-Up Diamond FF",
                icon: "fa-gem",
                items: [
                    { id: "ff-5", name: "5 Diamonds", note: "Proses Kilat Via ID", price: 899 },
                    { id: "ff-12", name: "12 Diamonds", note: "Proses Kilat Via ID", price: 1829 },
                    { id: "ff-25", name: "25 Diamonds", note: "Proses Kilat Via ID", price: 3799 },
                    { id: "ff-50", name: "50 Diamonds", note: "Proses Kilat Via ID", price: 7129 },
                    { id: "ff-70", name: "70 Diamonds", note: "Proses Kilat Via ID", price: 9199 },
                    { id: "ff-140", name: "140 Diamonds", note: "Proses Kilat Via ID", price: 18329 },
                    { id: "ff-280", name: "280 Diamonds", note: "Proses Kilat Via ID", price: 39199 },
                    { id: "ff-355", name: "355 Diamonds", note: "Proses Kilat Via ID", price: 46999 }
                ]
            }
        ]
    },
    promo: {
        name: "Promo & Game Lain",
        icon: "fa-bolt",
        placeholder: "Masukkan User ID / Nickname Akun",
        categories: [
            {
                title: "Flash Promo & Game Populer",
                icon: "fa-bolt",
                items: [
                    { id: "pubg-60", name: "PUBG Mobile - 60 UC", price: 16999, badge: "FLASH" },
                    { id: "pubg-120", name: "PUBG Mobile - 120 UC", price: 29899 },
                    { id: "pubg-325", name: "PUBG Mobile - 325 UC", note: "300 + 25 Bonus UC", price: 79999, badge: "PROMO" },
                    { id: "pubg-660", name: "PUBG Mobile - 660 UC", note: "600 + 60 Bonus UC", price: 167999, badge: "PROMO" },
                    { id: "mcgg-12", name: "MCGG - 12 Diamonds", note: "11 + 1 Diamonds", price: 3499 },
                    { id: "mcgg-19", name: "MCGG - 19 Diamonds", note: "17 + 2 Diamonds", price: 7199 },
                    { id: "mcgg-28", name: "MCGG - 28 Diamonds", note: "25 + 3 Diamonds", price: 10129 },
                    { id: "mcgg-44", name: "MCGG - 44 Diamonds", note: "40 + 4 Diamonds", price: 12699 }
                ]
            }
        ]
    }
};

// STATE REAL-TIME STORE
const realtimeChannels = [
    { key: "testi-stok", previewId: "preview-testi-stok", fullId: "full-testi-stok", modalId: "modalTestiStok", folderName: "stok", isKatalog: false, waType: "", maxCheck: 300, label: "Testi Stok Akun", items: new Map(), descCache: new Map() },
    { key: "testi-rekber", previewId: "preview-testi-rekber", fullId: "full-testi-rekber", modalId: "modalTestiRekber", folderName: "rekber", isKatalog: false, waType: "", maxCheck: 300, label: "Testi Jasa Rekber", items: new Map(), descCache: new Map() },
    { key: "testi-topup", previewId: "preview-testi-topup", fullId: "full-testi-topup", modalId: "modalTestiTopup", folderName: "topup", isKatalog: false, waType: "", maxCheck: 200, label: "Testi Topup Item", items: new Map(), descCache: new Map() },
    { key: "testi-convert", previewId: "preview-testi-convert", fullId: "full-testi-convert", modalId: "modalTestiConvert", folderName: "convert", isKatalog: false, waType: "", maxCheck: 200, label: "Testi Convert Saldo", items: new Map(), descCache: new Map() },
    { key: "katalog-stok", previewId: null, fullId: "katalog-stok-grid", modalId: "modalKatalogStok", folderName: "stok", isKatalog: true, waType: "Stok Akun", maxCheck: 300, label: "Stok Akun Baru", items: new Map(), descCache: new Map() }
];

let selectedTopupGame = "mlbb";
let selectedTopupItem = null;
let realtimeTimer = null;
let isSyncingNow = false;

function googleTranslateElementInit() {
    new google.translate.TranslateElement({ pageLanguage: 'id', includedLanguages: 'id,en,ms', autoDisplay: false }, 'google_translate_element');
}

document.addEventListener("DOMContentLoaded", () => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
        const themeIcon = document.getElementById('themeIcon');
        if (themeIcon) { themeIcon.classList.remove('fa-moon'); themeIcon.classList.add('fa-sun'); }
    }

    const welcomeTextContainer = document.getElementById("welcomeText");
    if (welcomeTextContainer) {
        welcomeTextContainer.innerHTML = ""; 
        const textToAnimate = "Welcome To DYLF STOREacc"; 
        const words = textToAnimate.split(" ");
        let letterDelayCounter = 0;
        
        words.forEach((word) => {
            const wordContainer = document.createElement("span");
            wordContainer.className = "word-box";
            if (word === "DYLF") wordContainer.classList.add("text-logo-dylf");
            if (word === "STOREacc") wordContainer.classList.add("text-logo-store");
            word.split("").forEach((char) => {
                const charSpan = document.createElement("span");
                charSpan.className = "letter-box";
                charSpan.textContent = char;
                charSpan.style.animationDelay = `${letterDelayCounter * 0.1}s`;
                wordContainer.appendChild(charSpan);
                letterDelayCounter++;
            });
            welcomeTextContainer.appendChild(wordContainer);
        });

        setTimeout(() => {
            const preloader = document.getElementById("preloader");
            if (preloader) {
                preloader.style.opacity = "0";
                setTimeout(() => { preloader.style.visibility = "hidden"; }, 800);
            }
        }, 3000); 
    }

    new Swiper('.hero-carousel-container', { speed: 800, autoplay: { delay: 3000, disableOnInteraction: false }, pagination: { el: '.swiper-pagination', clickable: true }, loop: true });

    // Inisialisasi Katalog Top-Up & QRIS
    initTopupCatalog();

    // Muat data awal + mulai Real-Time Sync Engine
    setTimeout(async () => {
        await runRealtimeSync(false);
        startRealtimeEngine();
    }, 500);
    
    initScrollReveal();

    const menuBtn = document.getElementById('mobileMenuBtn');
    const closeBtn = document.getElementById('closeSidebarBtn');
    const sidebar = document.getElementById('sidebarMenu');
    const overlay = document.getElementById('sidebarOverlay');
    const sidebarLinks = document.querySelectorAll('.sidebar-link');

    function toggleSidebar() { sidebar.classList.toggle('active'); overlay.classList.toggle('active'); }

    if (menuBtn && closeBtn && overlay) {
        menuBtn.addEventListener('click', toggleSidebar);
        closeBtn.addEventListener('click', toggleSidebar);
        overlay.addEventListener('click', toggleSidebar);
        sidebarLinks.forEach(link => link.addEventListener('click', toggleSidebar));
    }
});

function toggleTheme() {
    document.body.classList.toggle('light-mode');
    const themeIcon = document.getElementById('themeIcon');
    if (document.body.classList.contains('light-mode')) {
        themeIcon.classList.remove('fa-moon'); themeIcon.classList.add('fa-sun');
        localStorage.setItem('theme', 'light');
    } else {
        themeIcon.classList.remove('fa-sun'); themeIcon.classList.add('fa-moon');
        localStorage.setItem('theme', 'dark');
    }
}

function changeLang(googleCode, langText, btnElement, flagCode) {
    document.getElementById('currentFlag').src = `https://flagcdn.com/w20/${flagCode}.png`;
    document.getElementById('currentLang').innerText = langText;
    const btns = document.querySelectorAll('.lang-btn');
    btns.forEach(btn => btn.classList.remove('active'));
    btnElement.classList.add('active');
    
    let selectField = document.querySelector(".goog-te-combo");
    if (selectField) { 
        selectField.value = googleCode; 
        selectField.dispatchEvent(new Event("change")); 
    } else {
        document.cookie = `googtrans=/id/${googleCode}; path=/`;
        document.cookie = `googtrans=/id/${googleCode}; domain=.${location.hostname}; path=/`;
        window.location.reload();
    }
    closeModal('langModal');
}

window.zoomImage = function(src) {
    document.getElementById('zoomedImageSrc').src = src;
    openModal('imageZoomModal');
}

// =========================================================================
// 1. SISTEM REAL-TIME AUTO-SYNC (TANPA REFRESH & TANPA FLICKER)
// =========================================================================
function startRealtimeEngine() {
    if (realtimeTimer) clearInterval(realtimeTimer);
    realtimeTimer = setInterval(() => {
        runRealtimeSync(true);
    }, REALTIME_INTERVAL_MS);

    document.addEventListener("visibilitychange", () => {
        if (!document.hidden) {
            runRealtimeSync(true);
        }
    });
}

async function manualLiveRefresh() {
    updateLiveBadgeText("CHECKING...");
    await runRealtimeSync(true);
    showLiveToast("Sinkronisasi selesai! Data sudah paling terbaru.", null);
}

function updateLiveBadgeText(statusText) {
    const el = document.getElementById("liveSyncText");
    if (el) el.textContent = statusText;
}

function formatCurrentClock() {
    const now = new Date();
    return now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

async function runRealtimeSync(isBackground) {
    if (isSyncingNow) return;
    isSyncingNow = true;

    try {
        await Promise.all(realtimeChannels.map(channel => syncSingleChannel(channel, isBackground)));
        updateLiveBadgeText(`LIVE • ${formatCurrentClock()}`);
    } finally {
        isSyncingNow = false;
    }
}

async function syncSingleChannel(channel, isBackground) {
    const preview = channel.previewId ? document.getElementById(channel.previewId) : null;
    const full = document.getElementById(channel.fullId);

    // Tampilkan spinner hanya saat muat pertama kali
    if (!isBackground && channel.items.size === 0) {
        if (preview && !channel.isKatalog) {
            preview.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 20px;"><i class="fa-solid fa-spinner fa-spin text-cyan" style="font-size: 1.5rem;"></i></div>`;
        }
        if (full) {
            full.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 40px;"><i class="fa-solid fa-spinner fa-spin text-cyan" style="font-size: 2rem;"></i><p class="text-muted" style="margin-top: 15px; font-size: 0.9rem;">Memuat Data...</p></div>`;
        }
    }

    const baseFolder = channel.isKatalog ? "katalog" : "testimoni";
    const cacheTag = isBackground ? `?rt=${Date.now()}` : "";

    function probeImage(id, bustCache = false) {
        const suffix = bustCache ? `?rt=${Date.now()}` : "";
        return new Promise(resolve => {
            const img = new Image();
            img.onload = () => resolve({ id: id, src: `static/img/${baseFolder}/${channel.folderName}/${id}.jpg${suffix}` });
            img.onerror = () => {
                const imgPng = new Image();
                imgPng.onload = () => resolve({ id: id, src: `static/img/${baseFolder}/${channel.folderName}/${id}.png${suffix}` });
                imgPng.onerror = () => resolve(null);
                imgPng.src = `static/img/${baseFolder}/${channel.folderName}/${id}.png${suffix}`;
            };
            img.src = `static/img/${baseFolder}/${channel.folderName}/${id}.jpg${suffix}`;
        });
    }

    let newlyAdded = [];
    let hasChanges = false;

    if (!isBackground) {
        // Scan awal menyeluruh
        let consecutiveEmpty = 0;
        const batchSize = 10;
        let i = 1;

        while (consecutiveEmpty < 10 && i <= channel.maxCheck) {
            const promises = [];
            for (let j = 0; j < batchSize; j++) {
                if (i + j <= channel.maxCheck) promises.push(probeImage(i + j, false));
            }
            const results = await Promise.all(promises);
            for (const res of results) {
                if (res) {
                    channel.items.set(res.id, res);
                    consecutiveEmpty = 0;
                } else {
                    consecutiveEmpty++;
                }
            }
            if (consecutiveEmpty >= 10) break;
            i += batchSize;
        }
        hasChanges = true;
    } else {
        // Pengecekan Real-Time Incremental (cek ID baru di atas ID tertinggi + cek ID kosong di bawahnya)
        const existingIds = Array.from(channel.items.keys());
        const currentMax = existingIds.length > 0 ? Math.max(...existingIds) : 0;
        const probeTargets = new Set();

        // Cek 15 slot nomor berikutnya di atas nomor tertinggi saat ini
        for (let nextId = currentMax + 1; nextId <= Math.min(currentMax + 15, channel.maxCheck); nextId++) {
            probeTargets.add(nextId);
        }
        // Cek juga celah nomor yang belum terisi di bawah currentMax (maks 10 celah)
        let gapChecked = 0;
        for (let g = currentMax; g >= 1 && gapChecked < 10; g--) {
            if (!channel.items.has(g)) {
                probeTargets.add(g);
                gapChecked++;
            }
        }

        if (probeTargets.size > 0) {
            const results = await Promise.all(Array.from(probeTargets).map(id => probeImage(id, true)));
            for (const res of results) {
                if (res && !channel.items.has(res.id)) {
                    channel.items.set(res.id, res);
                    newlyAdded.push(res);
                    hasChanges = true;
                }
            }
        }

        // Jika katalog stok, periksa apakah ada item lama yang dihapus (sold out) atau deskripsi .txt berubah
        if (channel.isKatalog && existingIds.length > 0) {
            const verifyResults = await Promise.all(existingIds.map(id => probeImage(id, true)));
            verifyResults.forEach((res, idx) => {
                const targetId = existingIds[idx];
                if (!res && channel.items.has(targetId)) {
                    channel.items.delete(targetId);
                    channel.descCache.delete(targetId);
                    hasChanges = true;
                }
            });
        }
    }

    if (hasChanges) {
        renderChannelDOM(channel, cacheTag);
    }

    // Jika ada pembaruan deskripsi .txt pada katalog stok saat background sync
    if (isBackground && channel.isKatalog && channel.items.size > 0) {
        for (const item of channel.items.values()) {
            fetchAndUpdateKatalogDesc(channel, item.id, `?rt=${Date.now()}`, true);
        }
    }

    // Munculkan notifikasi real-time jika ada data baru masuk saat user berada di halaman
    if (isBackground && newlyAdded.length > 0) {
        const count = newlyAdded.length;
        showLiveToast(`Update Baru: +${count} ${channel.label} baru saja masuk!`, channel.modalId);
    }
}

function renderChannelDOM(channel, cacheTag = "") {
    const preview = channel.previewId ? document.getElementById(channel.previewId) : null;
    const full = document.getElementById(channel.fullId);

    const sortedItems = Array.from(channel.items.values()).sort((a, b) => b.id - a.id);

    let fullHTML = "";
    let previewHTML = "";

    if (sortedItems.length === 0) {
        if (channel.isKatalog) {
            fullHTML = `<div style="grid-column: 1/-1; text-align:center; padding: 30px 10px; background: rgba(0,0,0,0.2); border-radius: 12px; border: 1px dashed rgba(255,255,255,0.1);"><i class="fa-solid fa-box-open text-muted" style="font-size: 3rem; margin-bottom: 15px;"></i><h4 style="color: var(--putih); margin-bottom: 5px;">Stok Belum Tersedia</h4><p class="text-muted" style="font-size:0.9rem;">Saat ini belum ada ${channel.waType} yang dipublikasikan. Silakan hubungi admin.</p></div>`;
        } else {
            fullHTML = `<div style="grid-column: 1/-1; text-align:center; padding: 20px;"><p class="text-muted" style="font-size:0.85rem;">Belum ada testimoni.</p></div>`;
            previewHTML = fullHTML;
        }
    } else {
        sortedItems.forEach((item, index) => {
            if (channel.isKatalog) {
                const imgClass = (channel.folderName === 'stok') ? 'katalog-img-stok' : 'katalog-img-topup';
                const msg = encodeURIComponent(`Halo Admin Dileppp, saya tertarik dengan [${channel.waType}] yang ada di Katalog Web (Gambar No. ${item.id}). Apakah masih tersedia?`);
                const cardId = `katalog-card-${channel.folderName}-${item.id}`;
                const cachedDesc = channel.descCache.get(item.id);

                fullHTML += `
                <div class="katalog-item-card">
                    <div class="katalog-img-box ${imgClass}" onclick="zoomImage('${item.src}')" style="cursor: zoom-in;" title="Klik untuk perbesar">
                        <img src="${item.src}" loading="lazy" style="width:100%; height:100%; object-fit:cover; display:block;">
                        <div class="zoom-hint"><i class="fa-solid fa-magnifying-glass-plus"></i></div>
                    </div>
                    <div class="katalog-desc" id="${cardId}-desc">
                        ${cachedDesc ? cachedDesc : '<i class="fa-solid fa-spinner fa-spin text-cyan"></i> Memuat keterangan...'}
                    </div>
                    <div class="katalog-action">
                        <a href="https://wa.me/${ADMIN_WA_NUMBER}?text=${msg}" target="_blank" class="btn-primary" style="width: 100%; padding: 10px; font-size: 0.85rem;"><i class="fa-brands fa-whatsapp"></i> Tanyakan Admin</a>
                    </div>
                </div>`;
            } else {
                const isTopup = (channel.folderName === 'topup');
                const testiPreviewHTML = `<div class="testi-item" onclick="zoomImage('${item.src}')"><img src="${item.src}" loading="lazy"></div>`;
                if (index < 4) previewHTML += testiPreviewHTML;

                if (isTopup) {
                    fullHTML += `<div class="testi-item-portrait" onclick="zoomImage('${item.src}')"><img src="${item.src}" loading="lazy"></div>`;
                } else {
                    fullHTML += `<div class="testi-item" onclick="zoomImage('${item.src}')"><img src="${item.src}" loading="lazy"></div>`;
                }
            }
        });
    }

    if (full) full.innerHTML = fullHTML;
    if (preview && !channel.isKatalog) preview.innerHTML = previewHTML;

    if (channel.isKatalog && sortedItems.length > 0) {
        sortedItems.forEach(item => {
            fetchAndUpdateKatalogDesc(channel, item.id, cacheTag, false);
        });
    }
}

function fetchAndUpdateKatalogDesc(channel, id, cacheTag = "", onlyIfChanged = false) {
    const cardId = `katalog-card-${channel.folderName}-${id}`;
    fetch(`static/img/katalog/${channel.folderName}/${id}.txt${cacheTag}`)
        .then(res => { if (res.ok) return res.text(); throw new Error('No desc'); })
        .then(text => {
            const formattedText = text.replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\n/g, "<br>");
            const htmlVal = `<div style="color: var(--putih);">${formattedText}</div>`;
            if (onlyIfChanged && channel.descCache.get(id) === htmlVal) return;
            channel.descCache.set(id, htmlVal);
            const descEl = document.getElementById(`${cardId}-desc`);
            if (descEl) descEl.innerHTML = htmlVal;
        })
        .catch(() => {
            const fallbackVal = `<span style="font-size:0.85rem; font-style:italic;">Detail spesifikasi & harga silakan tanyakan langsung ke admin via WhatsApp.</span>`;
            if (onlyIfChanged && channel.descCache.get(id) === fallbackVal) return;
            channel.descCache.set(id, fallbackVal);
            const descEl = document.getElementById(`${cardId}-desc`);
            if (descEl) descEl.innerHTML = fallbackVal;
        });
}

function showLiveToast(message, targetModalId) {
    const container = document.getElementById("liveToastContainer");
    if (!container) return;

    const toast = document.createElement("div");
    toast.className = "live-toast";
    toast.innerHTML = `
        <div style="display:flex; align-items:center; gap:8px;">
            <i class="fa-solid fa-bolt text-cyan"></i>
            <span>${message}</span>
        </div>
        ${targetModalId ? `<button type="button" class="live-toast-btn" onclick="openModal('${targetModalId}'); this.parentElement.remove();">Lihat</button>` : ""}
    `;
    container.appendChild(toast);

    setTimeout(() => {
        if (toast.parentElement) {
            toast.style.opacity = "0";
            toast.style.transition = "opacity 0.3s ease";
            setTimeout(() => toast.remove(), 300);
        }
    }, 5500);
}

// =========================================================================
// 2. FITUR FAQ INTERAKTIF (ACCORDION & FILTER)
// =========================================================================
function toggleFaq(btnElement) {
    const item = btnElement.parentElement;
    const isAlreadyOpen = item.classList.contains("open");
    document.querySelectorAll(".faq-item").forEach(el => el.classList.remove("open"));
    if (!isAlreadyOpen) {
        item.classList.add("open");
    }
}

function filterFaq(category, btnElement) {
    document.querySelectorAll(".faq-filter-btn").forEach(btn => btn.classList.remove("active"));
    btnElement.classList.add("active");

    document.querySelectorAll(".faq-item").forEach(item => {
        const itemCat = item.getAttribute("data-category");
        if (category === "all" || itemCat === category) {
            item.style.display = "block";
        } else {
            item.style.display = "none";
        }
    });
}

// =========================================================================
// 3. FITUR KATALOG TOP-UP PRICELIST (DIAMOND, KHARISMA, PROMO + QRIS -> WA)
// =========================================================================
function formatRupiah(angka) {
    return "Rp " + Number(angka).toLocaleString("id-ID");
}

function initTopupCatalog() {
    const tabsContainer = document.getElementById("topupGameTabs");
    if (!tabsContainer) return;

    const gameKeys = Object.keys(TOPUP_CATALOG_DATA);
    tabsContainer.innerHTML = gameKeys.map(key => {
        const game = TOPUP_CATALOG_DATA[key];
        const activeClass = key === selectedTopupGame ? "active" : "";
        return `
            <button type="button" class="topup-game-tab ${activeClass}" onclick="selectTopupGame('${key}')">
                <i class="fa-solid ${game.icon}"></i> ${game.name}
            </button>
        `;
    }).join("");

    // Setup fallback gambar QRIS jika ekstensi .jpg atau belum diupload
    const qrisImg = document.getElementById("topupQrisImg");
    if (qrisImg) {
        qrisImg.onerror = function() {
            if (!this.dataset.triedJpg) {
                this.dataset.triedJpg = "true";
                this.src = "static/img/produk/qris.jpg";
            } else {
                this.src = "https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=DYLF_STOREACC_QRIS_PAYMENT";
            }
        };
    }

    renderTopupGameContent(selectedTopupGame);
}

function selectTopupGame(gameKey) {
    selectedTopupGame = gameKey;
    selectedTopupItem = null;

    const tabsContainer = document.getElementById("topupGameTabs");
    if (tabsContainer) {
        const gameKeys = Object.keys(TOPUP_CATALOG_DATA);
        tabsContainer.innerHTML = gameKeys.map(key => {
            const game = TOPUP_CATALOG_DATA[key];
            const activeClass = key === selectedTopupGame ? "active" : "";
            return `
                <button type="button" class="topup-game-tab ${activeClass}" onclick="selectTopupGame('${key}')">
                    <i class="fa-solid ${game.icon}"></i> ${game.name}
                </button>
            `;
        }).join("");
    }

    renderTopupGameContent(gameKey);
    updateTopupCheckout();
}

function renderTopupGameContent(gameKey) {
    const gameData = TOPUP_CATALOG_DATA[gameKey];
    const container = document.getElementById("topupPricelistContainer");
    const userIdInput = document.getElementById("topupUserId");
    if (!gameData || !container) return;

    if (userIdInput) {
        userIdInput.placeholder = gameData.placeholder;
    }

    container.innerHTML = gameData.categories.map(cat => {
        const itemsHtml = cat.items.map(item => {
            const isSelected = selectedTopupItem && selectedTopupItem.id === item.id ? "selected" : "";
            return `
                <div class="topup-item-card ${isSelected}" onclick="selectTopupItem('${gameKey}', '${item.id}')">
                    ${item.badge ? `<span class="topup-item-badge">${item.badge}</span>` : ""}
                    <div>
                        <div class="topup-item-name">${item.name}</div>
                        <div class="topup-item-note">${item.note}</div>
                    </div>
                    <div class="topup-item-price">${formatRupiah(item.price)}</div>
                </div>
            `;
        }).join("");

        return `
            <div class="topup-category-group">
                <div class="topup-category-title"><i class="fa-solid ${cat.icon}"></i> ${cat.title}</div>
                <div class="topup-items-grid">${itemsHtml}</div>
            </div>
        `;
    }).join("");
}

function selectTopupItem(gameKey, itemId) {
    const gameData = TOPUP_CATALOG_DATA[gameKey];
    if (!gameData) return;

    let foundItem = null;
    for (const cat of gameData.categories) {
        const match = cat.items.find(i => i.id === itemId);
        if (match) {
            foundItem = { ...match, gameName: gameData.name, categoryTitle: cat.title };
            break;
        }
    }

    selectedTopupItem = foundItem;
    renderTopupGameContent(gameKey);
    updateTopupCheckout();

    const checkoutBox = document.getElementById("topupCheckoutBox");
    if (checkoutBox) {
        checkoutBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
}

function updateTopupCheckout() {
    const placeholder = document.getElementById("topupCheckoutPlaceholder");
    const activeBox = document.getElementById("topupCheckoutActive");
    if (!placeholder || !activeBox) return;

    if (!selectedTopupItem) {
        placeholder.style.display = "block";
        activeBox.style.display = "none";
        return;
    }

    placeholder.style.display = "none";
    activeBox.style.display = "grid";

    const rawId = (document.getElementById("topupUserId")?.value || "").trim();
    const rawNick = (document.getElementById("topupNickname")?.value || "").trim();
    const displayAccount = rawId
        ? (rawNick ? `${rawId} (${rawNick})` : rawId)
        : "Belum diisi (isi di atas)";

    document.getElementById("summaryGame").textContent = selectedTopupItem.gameName;
    document.getElementById("summaryItem").textContent = selectedTopupItem.name;
    document.getElementById("summaryAccount").textContent = displayAccount;
    document.getElementById("summaryPrice").textContent = formatRupiah(selectedTopupItem.price);
}

function zoomCurrentQris() {
    const qrisImg = document.getElementById("topupQrisImg");
    if (qrisImg && qrisImg.src) {
        zoomImage(qrisImg.src);
    }
}

function copyTopupNominal() {
    if (!selectedTopupItem) return;
    navigator.clipboard?.writeText(String(selectedTopupItem.price));
    showLiveToast(`Nominal ${formatRupiah(selectedTopupItem.price)} berhasil disalin!`, null);
}

function proceedTopupToWA() {
    if (!selectedTopupItem) return;

    const userIdInput = document.getElementById("topupUserId");
    const rawId = (userIdInput?.value || "").trim();
    const rawNick = (document.getElementById("topupNickname")?.value || "").trim();

    if (!rawId) {
        userIdInput?.focus();
        showLiveToast("Masukkan User ID / Server akun game terlebih dahulu ya!", null);
        return;
    }

    const qrisImgEl = document.getElementById("topupQrisImg");
    const qrisFullUrl = qrisImgEl ? qrisImgEl.src : new URL(QRIS_IMAGE_PATH, window.location.href).href;
    const accountLine = rawNick ? `${rawId} (Nick: ${rawNick})` : rawId;

    const waText = [
        "Halo Admin Dileppp, saya mau order Top-Up via Web DYLF STOREacc:",
        "",
        `• Game: ${selectedTopupItem.gameName}`,
        `• Item: ${selectedTopupItem.name} (${selectedTopupItem.note})`,
        `• ID Tujuan: ${accountLine}`,
        `• Nominal Bayar: ${formatRupiah(selectedTopupItem.price)}`,
        `• Metode: QRIS DYLF STOREacc`,
        "",
        `Link QRIS Pembayaran:`,
        `${qrisFullUrl}`,
        "",
        "Saya lampirkan bukti transfer QRIS-nya di bawah ini ya Min!"
    ].join("\n");

    const waUrl = `https://wa.me/${ADMIN_WA_NUMBER}?text=${encodeURIComponent(waText)}`;
    window.open(waUrl, "_blank");
}

// =========================================================================
// POP-UP & SCROLL REVEAL
// =========================================================================
function openModal(id) { 
    const el = document.getElementById(id);
    if (el) el.style.display = 'flex'; 
}
function closeModal(id) { 
    const el = document.getElementById(id);
    if (el) el.style.display = 'none'; 
}

window.onclick = function(event) {
    const modals = document.querySelectorAll('.modal-overlay');
    modals.forEach(modal => {
        if (event.target === modal) { modal.style.display = "none"; }
    });
}

function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => { 
            if (entry.isIntersecting) { entry.target.classList.add('active'); obs.unobserve(entry.target); } 
        });
    }, { root: null, threshold: 0.05 }); 
    reveals.forEach(reveal => observer.observe(reveal));
}

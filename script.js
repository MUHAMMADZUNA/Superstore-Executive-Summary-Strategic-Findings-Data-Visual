const width = 900;
const radius = width / 2;
let globalRoot;
let currentStoryIndex = -1; // -1 = Welcome Screen posisi awal
// ======================================================
// GLOBAL DATA HELPER
// ======================================================

function getYear(yearName) {

    return globalRoot.data.children.find(
        y => y.name === yearName
    );

}

function getQuarter(yearName, quarterName) {

    const year = getYear(yearName);

    return year.children.find(
        q => q.name === quarterName
    );

}

function getCategory(yearName, quarterName, categoryName) {

    const quarter = getQuarter(yearName, quarterName);

    return quarter.children.find(
        c => c.name === categoryName
    );

}

function getQuarterRevenue(yearName, quarterName) {

    const quarter = getQuarter(yearName, quarterName);

    return quarter.children.reduce(
        (sum, c) => sum + c.value,
        0
    );

}

function getYearRevenue(yearName) {

    const year = getYear(yearName);

    return year.children.reduce((sum, q) => {

        return sum + q.children.reduce(
            (s, c) => s + c.value,
            0
        );

    }, 0);

}

function getGrandTotalRevenue() {

    return globalRoot.data.children.reduce((sum, year) => {

        return sum + year.children.reduce((qSum, q) => {

            return qSum + q.children.reduce((cSum, c) => {

                return cSum + c.value;

            }, 0);

        }, 0);

    }, 0);

}

const storyDatabase = [
    {
        badge: "01 . HOOK OVERVIEW",

        heading:
        "Rekor Ekspansi Kumulatif Superstore",

        paragraph:
        "Selamat datang di Executive Control Panel. Sepanjang sirkulus evaluasi makro hingga tahun 2026, ekosistem Superstore berhasil mencatatkan rekor volume sebaran rantai distribusi terluas dengan performa stabilitas grafik yang sangat solid di tingkat korporasi global.",

        miniCardTitle:
        "Total Historical Node",

        miniCardValue:
        "65 Active Nodes",

        mainTitle:
        "Superstore Executive Corporate Overview",

        actionSubtitle:
        "🟢 Performa makro perusahaan berada pada jalur ekspansi terbaik sepanjang sejarah finansial.",

        // TAMBAHAN BARU
        insight:
        "Grafik radial menunjukkan ekspansi node bisnis yang terus bertambah secara konsisten dari tahun 2023 hingga 2026 tanpa adanya kontraksi besar pada struktur utama perusahaan.",

        chartExplanation:
        "Visualisasi radial memperlihatkan hubungan hierarki antara tahun, kuartal, dan kategori penjualan yang membentuk pola pertumbuhan stabil di seluruh ekosistem supply chain.",

        recommendation:
        "Pertahankan pola ekspansi distribusi dan lakukan monitoring performa setiap regional agar stabilitas pertumbuhan tetap terjaga.",

        focusDepth: 0,
        actionBtnText:
        "Tampilkan Grafik Radial"
    },

    {
        badge: "02 . CONTEXT ANALISIS",

        heading:
        "Peta Jejak Linimasa Multi-Tahun",

        paragraph:
        "Mari kita amati perluasan korporasi dari tahun 2023 hingga tahun 2026. Data hierarki menunjukkan struktur bercabang yang konsisten di mana setiap tahun baru berhasil mereplikasi kestabilan penetrasi pasar dari tahun-tahun sebelumnya secara presisi.",

        miniCardTitle:
        "Evaluasi Periode",

        miniCardValue:
        "4 Tahun Berjalan",

        mainTitle:
        "Historical Multi-Year Expansion Trend",

        actionSubtitle:
        "🔵 Struktur diagram radial menunjukkan keberhasilan replikasi model bisnis di seluruh tahun aktif.",

        insight:
        "Performa perusahaan menunjukkan pola pertumbuhan multi-tahun yang relatif stabil dengan distribusi transaksi yang merata pada seluruh cabang kategori.",

        chartExplanation:
        "Chart memperlihatkan bahwa setiap tahun memiliki struktur kuartal dan kategori yang konsisten, menandakan keberhasilan standardisasi model operasional perusahaan.",

        recommendation:
        "Perusahaan disarankan mempertahankan pola distribusi tahunan dan meningkatkan efisiensi monitoring antar kuartal.",

        focusDepth: 1,
        actionBtnText:
        "Kunci Fokus Lini Tahun"
    },

    {
        badge: "03 . TENSION IDENTIFICATION",

        heading:
        "Anomali Kontraksi Supply Chain Q1",

        paragraph:
        "PERHATIAN! Ketika kita melakukan investigasi lebih dalam pada level kuartal, ditemukan sebuah pola pelemahan berulang yang serius. Setiap memasuki Kuartal Pertama (Q1) di semua lini tahun, volume transaksi selalu mengalami kontraksi logistik yang signifikan.",

        miniCardTitle:
        "Isu Utama Kinerja",

        miniCardValue:
        "Q1 Seasonal Drop",

        mainTitle:
        "Identifikasi Deviasi Volume Transaksi Q1",

        actionSubtitle:
        "🟡 Peringatan Operasional: Terjadi pola pelemahan distribusi logistik musiman di setiap node Q1.",

        insight:
        "Grafik menunjukkan pola seasonal drop yang konsisten pada Q1 di seluruh periode evaluasi tahunan.",

        chartExplanation:
        "Penurunan node transaksi pada Q1 mengindikasikan adanya hambatan supply chain dan perlambatan distribusi pada awal tahun operasional.",

        recommendation:
        "Perusahaan perlu melakukan optimalisasi stok awal tahun dan memperkuat sistem distribusi Q1 untuk meminimalisir kontraksi penjualan.",

        focusIndexName: "Q1",
        actionBtnText:
        "Sorot Titik Lemah Q1"
    },

    {
        badge: "04 . CLIMAX DRILLDOWN",

        heading:
        "Krisis Profitabilitas Sektor Furniture",

        paragraph:
        "CRITICAL ALERT! Rantai masalah bermuara pada ujung cabang kategori. Sektor Furniture konsisten memberikan kontribusi omset yang tinggi, namun menghasilkan margin profit terendah akibat pembengkakan biaya pengiriman logistik barang berdimensi besar.",

        miniCardTitle:
        "Defisit Margin Sektor",

        miniCardValue:
        "Furniture Margin: 6.2%",

        mainTitle:
        "Analisis Profit Margin Kategori Furniture",

        actionSubtitle:
        "🔴 Climax Risk Fact: Kategori Furniture menguras efisiensi profitabilitas perusahaan akibat beban logistik.",

        insight:
        "Furniture menghasilkan revenue tinggi namun memiliki margin laba paling rendah dibanding kategori lain.",

        chartExplanation:
        "Visualisasi node kategori menunjukkan ketidakseimbangan antara volume transaksi Furniture dan efisiensi profit akibat tingginya shipping cost.",

        recommendation:
        "Optimalisasi jalur logistik dan sistem bundling pengiriman diperlukan untuk mengurangi beban operasional kategori Furniture.",

        focusIndexName: "Furniture",
        actionBtnText:
        "Kunci Isu Node Furniture"
    },

    {
        badge: "05 . STRATEGIC ACTION",

        heading:
        "Rencana Aksi & Cross-Selling Q4",

        paragraph:
        "Sebagai langkah penanggulangan taktis, manajemen senior merumuskan program akselerasi produk Office Supplies dan Technology di kuartal mendatang. Optimalisasi sektor margin tinggi ini ditargetkan mampu menutup celah defisit operasional dari Furniture.",

        miniCardTitle:
        "Target Solusi Pemulihan",

        miniCardValue:
        "Cross-Selling +15%",

        mainTitle:
        "Executive Strategic Actions Plan",

        actionSubtitle:
        "⚡ Rekomendasi Taktis: Alokasikan sumber daya pemasaran ke sektor bermargin prima.",

        insight:
        "Kategori Office Supplies dan Technology memiliki rasio margin yang lebih sehat dan stabil dibanding Furniture.",

        chartExplanation:
        "Chart menunjukkan potensi peningkatan profitabilitas apabila fokus penjualan dialihkan ke kategori dengan efisiensi margin tinggi.",

        recommendation:
        "Perusahaan disarankan meningkatkan strategi cross-selling dan promosi bundling pada kategori Technology dan Office Supplies.",

        focusDepth: 3,
        actionBtnText:
        "Tampilkan Semua Rencana Kerja"
    },

    {
        badge: "06 . FINAL CONCLUSION",

        heading:
        "Ringkasan Eksekutif & Temuan Utama",

        paragraph:
        "Seluruh bagan konklusi makro sirkulus data 2023-2026 kini telah dipetakan ke dalam panel pusat utama untuk proses evaluasi dan peninjauan sidang eksekutif akhir.",

        miniCardTitle:
        "Rekomendasi Utama",

        miniCardValue:
        "Fix Logistics & Bundling",

        mainTitle:
        "Superstore Executive Summary & Strategic Findings",

        actionSubtitle:
        "🏆 Audit Final: Rekor volume penjualan makro wajib dibarengi dengan efisiensi tata kelola pengiriman logistik.",

        insight:
        "Perusahaan berhasil mempertahankan pertumbuhan revenue multi-tahun namun masih menghadapi tantangan efisiensi logistik.",

        chartExplanation:
        "Keseluruhan visualisasi radial memperlihatkan hubungan langsung antara pola distribusi, performa kategori, dan stabilitas profit perusahaan.",

        recommendation:
        "Fokus utama perusahaan ke depan adalah optimalisasi logistics management, bundling produk, dan penguatan kategori bermargin tinggi.",

        focusDepth: 0,
        actionBtnText:
        "Reset Pandangan Global"
    }
];
const tree = d3.tree().size([2 * Math.PI, radius - 140]);

// LOAD DATA SAJA
d3.json("data.json").then(data => {

    // simpan root global
    globalRoot = d3.hierarchy(data);

    // render halaman pertama
    renderStoryState();
    

});
// =========================================================================
// SIDEBAR KIRI: TETAP BERSIH HANYA UNTUK PENGANTAR UMUM & IDENTITAS
// =========================================================================
function renderInitialWelcomeState() {
    const storyWrapper = document.getElementById("story-text-wrapper");
    storyWrapper.innerHTML = `
        <div class="story-badge">CORE DATABASE SYSTEM</div>
        <h3 class="story-heading">Analisis Alur Data Korporat Superstore</h3>
        <p class="story-paragraph">Guna memenuhi kriteria audit visual dan penyampaian data naratif yang efektif, sistem kontrol ini merangkum seluruh pergerakan supply chain perusahaan dari tahun 2023 hingga 2026 ke dalam 6 fase cerita utama.</p>
        <div class="story-mini-card" style="margin-top: 20px;">
            <h5>Penanggung Jawab Sistem</h5>
            <div class="value" style="font-size:1.1rem; color:#00f2fe">MUHAMMAD ZUNA - SI 23</div>
        </div>
    `;

    // Render Kontainer Khusus Kondisi Awal
    updateCentralWelcomeScreenWithContainers();
}

// =========================================================================
// RENDER KOTAK DINAMIS PADA WELCOME SCREEN (SISTEM INITIALIZATION / KESIMPULAN)
// =========================================================================
function updateCentralWelcomeScreenWithContainers() {
    const welcomeStoryboard = document.querySelector(".welcome-storyboard");
    if (!welcomeStoryboard) return;

    // Bersihkan penampung lama agar tidak tumpang tindih saat berpindah tab menu
    welcomeStoryboard.innerHTML = '';

    if (currentStoryIndex === -1) {
        // --- VIEW 1: STRATEGIC INITIALIZATION (KOTAK OVERVIEW & DIALOGUE GUIDE) ---
        
        // Buat Elemen Judul Bawaan Welcome Screen
        welcomeStoryboard.innerHTML = `
            <span class="system-status-tag">⚡ LIVE BACKEND ATTACHED (PORT 81403)</span>
            <h2 class="grand-story-title">Transformasi Bisnis <br>Superstore (2023 – 2026) <br><span>Strategic Overview</span></h2>
            <p class="story-executive-summary">Executive Summary: Sistem tata kelola berhasil diekstrak langsung dari berkas PostgreSQL database perusahaan. Melalui diagram radial interaktif, kita akan membedah kesehatan finansial korporat, melacak anomali supply chain, dan memulihkan rasio margin laba secara real-time.</p>
        `;

        // Kotak 1: Overview & KPI & Diagram Minimalis Cantik
        const overviewBox = document.createElement("div");
        overviewBox.className = "wide-overview-container";
       overviewBox.innerHTML = `

<!-- KPI GRID -->
<div style="
    display:grid;
    grid-template-columns:repeat(4,1fr);
    gap:0;
    border:1px solid rgba(120,140,255,0.18);
    margin-top:18px;
">

    <!-- CARD 1 -->
    <div style="
        padding:18px;
        background:#060b1a;
        border-right:1px solid rgba(120,140,255,0.18);
    ">
        <div style="
            font-size:10px;
            color:#5c6fb2;
            text-transform:uppercase;
            letter-spacing:1px;
            margin-bottom:10px;
        ">
            Total Revenue
        </div>

        <div style="
            font-size:42px;
            font-weight:900;
            color:#7f88ff;
            line-height:1;
        ">
            $312K
        </div>

        <div style="
            margin-top:8px;
            color:#00ff88;
            font-size:11px;
            font-weight:700;
        ">
            +8.3% vs Q2
        </div>
    </div>

    <!-- CARD 2 -->
    <div style="
        padding:18px;
        background:#060b1a;
        border-right:1px solid rgba(120,140,255,0.18);
    ">
        <div style="
            font-size:10px;
            color:#5c6fb2;
            text-transform:uppercase;
            letter-spacing:1px;
            margin-bottom:10px;
        ">
            Total Order
        </div>

        <div style="
            font-size:42px;
            font-weight:900;
            color:#5dffb2;
            line-height:1;
        ">
            247
        </div>

        <div style="
            margin-top:8px;
            color:#00ff88;
            font-size:11px;
            font-weight:700;
        ">
            +12 order vs Q2
        </div>
    </div>

    <!-- CARD 3 -->
    <div style="
        padding:18px;
        background:#060b1a;
        border-right:1px solid rgba(120,140,255,0.18);
    ">
        <div style="
            font-size:10px;
            color:#5c6fb2;
            text-transform:uppercase;
            letter-spacing:1px;
            margin-bottom:10px;
        ">
            Avg Order Value
        </div>

        <div style="
            font-size:42px;
            font-weight:900;
            color:#ffbf3f;
            line-height:1;
        ">
            $1,263
        </div>

        <div style="
            margin-top:8px;
            color:#ff5b5b;
            font-size:11px;
            font-weight:700;
        ">
            -3.1% vs Q2
        </div>
    </div>

    <!-- CARD 4 -->
    <div style="
        padding:18px;
        background:#060b1a;
    ">
        <div style="
            font-size:10px;
            color:#5c6fb2;
            text-transform:uppercase;
            letter-spacing:1px;
            margin-bottom:10px;
        ">
            Jumlah Customer
        </div>

        <div style="
            font-size:42px;
            font-weight:900;
            color:#d37dff;
            line-height:1;
        ">
            89
        </div>

        <div style="
            margin-top:8px;
            color:#00ff88;
            font-size:11px;
            font-weight:700;
        ">
            +5 customer baru
        </div>
    </div>

</div>

<!-- CHART BOX -->
<div style="
    margin-top:16px;
    background:#060b1a;
    border:1px solid rgba(120,140,255,0.18);
    padding:20px;
">

    <!-- TITLE -->
    <div style="margin-bottom:18px;">
        <div style="
            color:white;
            font-size:20px;
            font-weight:700;
        ">
            Revenue by Month -- Q3 2024
        </div>

        <div style="
            margin-top:4px;
            font-size:11px;
            color:#7284b8;
        ">
            dalam USD • Data internal Northwind
        </div>
    </div>

    <!-- JULI -->
    <div style="margin-bottom:16px;">

        <div style="
            display:flex;
            justify-content:space-between;
            margin-bottom:6px;
            font-size:11px;
        ">
            <span style="color:#8ea0d8;">Juli 2024</span>
            <span style="color:white;">$98K</span>
        </div>

        <div style="
            width:100%;
            height:20px;
            background:#11182e;
            overflow:hidden;
        ">
            <div style="
                width:72%;
                height:100%;
                background:linear-gradient(90deg,#6f7fff,#9099ff);
            "></div>
        </div>
    </div>

    <!-- AGUSTUS -->
    <div style="margin-bottom:16px;">

        <div style="
            display:flex;
            justify-content:space-between;
            margin-bottom:6px;
            font-size:11px;
        ">
            <span style="color:#8ea0d8;">Agustus 2024</span>
            <span style="color:white;">$110K</span>
        </div>

        <div style="
            width:100%;
            height:20px;
            background:#11182e;
            overflow:hidden;
        ">
            <div style="
                width:81%;
                height:100%;
                background:linear-gradient(90deg,#7f8cff,#9ea7ff);
            "></div>
        </div>
    </div>

    <!-- SEPTEMBER -->
    <div>

        <div style="
            display:flex;
            justify-content:space-between;
            margin-bottom:6px;
            font-size:11px;
        ">
            <span style="color:#8ea0d8;">September 2024</span>
            <span style="color:white;">$103K</span>
        </div>

        <div style="
            width:100%;
            height:20px;
            background:#11182e;
            overflow:hidden;
        ">
            <div style="
                width:75%;
                height:100%;
                background:linear-gradient(90deg,#7484ff,#909cff);
            "></div>
        </div>
    </div>

</div>

`;
        welcomeStoryboard.appendChild(overviewBox);

        // Kotak 2: Dialogue Guide Box (Panduan Dialog Presentasi)
        const guideBox = document.createElement("div");
        guideBox.style.marginTop = "20px";
        guideBox.style.padding = "22px";
        guideBox.style.background = "rgba(0, 242, 254, 0.02)";
        guideBox.style.border = "1px dashed rgba(0, 242, 254, 0.2)";
        guideBox.style.borderLeft = "5px solid #00f2fe";
        guideBox.style.borderRadius = "14px";
        guideBox.style.textAlign = "left";
        guideBox.innerHTML = `
            <span style="font-size: 0.72rem; font-weight: 800; color: #00f2fe; letter-spacing: 1.5px; text-transform: uppercase; display: block; margin-bottom: 10px;">📢 INDONESIAN PRESENTATION DIALOGUE GUIDE</span>
            <p style="font-size: 0.95rem; line-height: 1.6; color: rgba(255, 255, 255, 0.9); font-weight: 500; font-style: italic;">
                "Selamat pagi Bapak dan Ibu dosen penguji. Pada pemaparan eksekutif kali ini, saya akan membedah silsilah pergerakan supply chain Superstore dari tahun 2023 hingga 2026 yang diintegrasikan langsung dari database PostgreSQL lokal. <br><br>
                Melalui visualisasi hirarki radial di sebelah kanan, kita akan melacak ekspansi bisnis, mendeteksi anomali musiman yang terjadi pada setiap Kuartal Pertama (Q1), serta merumuskan aksi taktis untuk memulihkan krisis profit margin bersih secara real-time."
            </p>
            <div style="margin-top: 20px; display: flex; justify-content: flex-end;">
                <button class="story-action-btn" style="width: auto; padding: 12px 35px; font-size: 0.9rem;" onclick="jumpToStory(0)">Mulai Jalankan Investigasi Cerita Data ➔</button>
            </div>
        `;
        welcomeStoryboard.appendChild(guideBox);

} else if (currentStoryIndex === 5) {

        welcomeStoryboard.innerHTML = `

            <span class="system-status-tag"
                style="
                    color:#f355da;
                    border-color:rgba(243,85,218,0.3);
                    background:rgba(243,85,218,0.08);
                ">
                🏆 AUDIT FINAL EVALUASI SELESAI
            </span>

            <h2 class="grand-story-title">
                Superstore Executive Summary
                <br>
                <span>& Strategic Findings</span>
            </h2>

            <p class="story-executive-summary">

                Berdasarkan visualisasi radial analisis
                multi-tahun, berikut adalah konklusi akhir
                tata kelola ekosistem korporasi global.

            </p>

        `;

        const auditConclusionBox =
            document.createElement("div");

        auditConclusionBox.style.marginTop = "25px";
        auditConclusionBox.style.padding = "24px";
        auditConclusionBox.style.background =
            "rgba(15,10,45,0.65)";
        auditConclusionBox.style.border =
            "1px solid rgba(255,255,255,0.08)";
        auditConclusionBox.style.borderLeft =
            "5px solid #f355da";
        auditConclusionBox.style.borderRadius = "14px";
        auditConclusionBox.style.textAlign = "left";

        auditConclusionBox.innerHTML = `

            <span style="
                font-size:0.75rem;
                font-weight:800;
                color:#f355da;
                letter-spacing:1.5px;
                text-transform:uppercase;
                display:block;
                margin-bottom:15px;
            ">
                📢 FINAL EXECUTIVE AUDIT
            </span>

            <p style="
                font-size:0.95rem;
                line-height:1.8;
                color:rgba(255,255,255,0.92);
            ">

                <span style="
                    color:#00ff66;
                    font-weight:700;
                ">
                    🟢 POSITIVE FINDING:
                </span>

                Revenue perusahaan menunjukkan
                pertumbuhan konsisten dari tahun ke tahun
                dengan performa terbaik terjadi pada
                Q3 2024.

                <br><br>

                <span style="
                    color:#ffb703;
                    font-weight:700;
                ">
                    ⚠️ RISK IDENTIFICATION:
                </span>

                Ditemukan pola seasonal drop
                pada setiap Q1 akibat perlambatan
                supply chain dan distribusi awal tahun.

                <br><br>

                <span style="
                    color:#ff4d4d;
                    font-weight:700;
                ">
                    🔴 MAIN CRISIS:
                </span>

                Kategori Furniture menghasilkan
                revenue tinggi namun profit margin rendah
                akibat beban shipping cost yang besar.

                <br><br>

                <span style="
                    color:#00f2fe;
                    font-weight:700;
                ">
                    ⚡ STRATEGIC ACTION:
                </span>

                Fokus pertumbuhan dipindahkan
                ke kategori Office Supplies dan Technology
                melalui strategi cross-selling,
                bundling produk, dan optimasi logistik.

            </p>

            <div style="
                margin-top:25px;
                display:flex;
                justify-content:flex-end;
            ">

                <button
                    class="story-action-btn"
                    style="
                        width:auto;
                        padding:12px 35px;
                        font-size:0.9rem;
                        background:linear-gradient(
                            90deg,
                            #f355da 0%,
                            #7000ff 100%
                        );
                        box-shadow:
                            0 0 20px rgba(243,85,218,0.3);
                    "
                    onclick="jumpToStory(-1)"
                >

                    ➔ Reset ke Dashboard Awal

                </button>

            </div>

        `;

        welcomeStoryboard.appendChild(
            auditConclusionBox
        );

    }
     // ======================================================
    // NORMAL STORY PAGE
    // ======================================================

    else {

        const currentStory =
            storyDatabase[currentStoryIndex];

        welcomeStoryboard.innerHTML = `

            <span class="system-status-tag">
                📊 ACTIVE STORY MODE
            </span>

            <h2 class="grand-story-title">

                ${currentStory.mainTitle}

            </h2>

            <p class="story-executive-summary">

                ${currentStory.paragraph}

            </p>

            <div style="
                margin-top:25px;
                background:rgba(255,255,255,0.03);
                border:1px solid rgba(255,255,255,0.08);
                border-left:4px solid #7f8cff;
                padding:22px;
                border-radius:14px;
            ">

                <div style="
                    font-size:12px;
                    color:#7f8cff;
                    font-weight:700;
                    letter-spacing:1px;
                    text-transform:uppercase;
                    margin-bottom:12px;
                ">
                    Executive Insight
                </div>

                <div style="
                    color:white;
                    font-size:15px;
                    line-height:1.8;
                ">

                    ${currentStory.actionSubtitle}

                </div>

            </div>

        `;

    }

}

// LOGIKA JUMP DARI TOMBOL MENU LIST SIDEBAR KIRI
function jumpToStory(index) {
    currentStoryIndex = index;
    
    const menuButtons = document.querySelectorAll(".menu-item-link");
    menuButtons.forEach((btn, i) => {
        if (i === index + 1) btn.classList.add("active");
        else btn.classList.remove("active");
    });

    renderStoryState();
}

function renderStoryState() {
    const welcomeScreen = document.getElementById("welcome-screen");
    const chartArea = document.getElementById("chart-area");

    // Jika posisi awal (-1) ATAU posisi Tab Kesimpulan (5), kita aktifkan Welcome Screen Tengah
    if (currentStoryIndex === -1 || currentStoryIndex === 5) {
        welcomeScreen.classList.add("welcome-active");
        chartArea.className = "chart-hidden";
        
        if (currentStoryIndex === -1) {
            renderInitialWelcomeState();
            document.getElementById("main-title").textContent = "Superstore Narrative Initialization";
            document.getElementById("action-subtitle").textContent = "📡 System Standby: Silakan jalankan modul eksekusi investigasi.";
        } else {
            updateCentralWelcomeScreenWithContainers(); // Muat Kontainer Kesimpulan di Tengah
            document.getElementById("main-title").innerHTML = storyDatabase[5].mainTitle;
            document.getElementById("action-subtitle").textContent = storyDatabase[5].actionSubtitle;
        }
        executeChartFocus(); 
        return;
    }

    // Untuk cerita fase 01 s.d 05, sembunyikan Welcome Screen Tengah dan tampilkan D3 Radial Chart
    welcomeScreen.classList.remove("welcome-active");
    chartArea.className = "chart-visible";

    const activeStory = storyDatabase[currentStoryIndex];

    const storyWrapper = document.getElementById("story-text-wrapper");
    storyWrapper.classList.remove("fade-in-content");
    void storyWrapper.offsetWidth; 
    storyWrapper.classList.add("fade-in-content");

    storyWrapper.innerHTML = `
        <div class="story-badge">${activeStory.badge}</div>
        <h3 class="story-heading">${activeStory.heading}</h3>
        <p class="story-paragraph">${activeStory.paragraph}</p>
        <div class="story-mini-card">
            <h5>${activeStory.miniCardTitle}</h5>
            <div class="value">${activeStory.miniCardValue}</div>
        </div>
        <button class="story-action-btn" onclick="executeChartFocus()">${activeStory.actionBtnText}</button>
    `;

    document.getElementById("main-title").innerHTML = activeStory.mainTitle;
    document.getElementById("action-subtitle").textContent = activeStory.actionSubtitle;

    executeChartFocus();
}

function executeChartFocus() {

    const chartArea = document.getElementById("chart-area");
    if (!chartArea) return;

   // =========================
// =========================
// STORY 01 = HOOK OVERVIEW
// =========================
if (currentStoryIndex === 0) {

    // =========================
    // DATA
    // =========================
    const displayData = [

        {
            quarter: "Q4 2023",
            revenue: getQuarterRevenue("2023", "Q4"),
            growth: "-",
            color: "#7f8cff",
            note: "Baseline sebelum recovery"
        },

        {
            quarter: "Q1 2024",
            revenue: getQuarterRevenue("2024", "Q1"),
            growth: "-8%",
            color: "#ff5b5b",
            note: "Supply chain slowdown"
        },

        {
            quarter: "Q2 2024",
            revenue: getQuarterRevenue("2024", "Q2"),
            growth: "+14%",
            color: "#ffbf3f",
            note: "Recovery mulai stabil"
        },

        {
            quarter: "Q3 2024",
            revenue: getQuarterRevenue("2024", "Q3"),
            growth: "+22%",
            color: "#5dffb2",
            note: "Momentum tertinggi"
        }

    ];

    // =========================
    // HELPER
    // =========================
    const maxRevenue = Math.max(
        ...displayData.map(d => d.revenue)
    );

    const totalRevenue = displayData.reduce(
        (sum, d) => sum + d.revenue,
        0
    );

    const latestQuarter =
        displayData[displayData.length - 1];

    const formatCurrency = value =>
        `$${Math.round(value / 1000)}K`;

    chartArea.innerHTML = `

    <div style="
        width:100%;
        max-width:1100px;
    ">

        <!-- MAIN CONTAINER -->
        <div style="
            border:1px solid rgba(120,140,255,0.22);
            background:#050816;
            padding:28px;
            position:relative;
        ">

            <!-- LABEL -->
            <div style="
                position:absolute;
                top:-12px;
                left:18px;
                background:#050816;
                padding:0 10px;
                font-size:11px;
                color:#ffbf3f;
                letter-spacing:1px;
                border:1px dashed rgba(255,191,63,0.4);
            ">
                🚀 HOOK OVERVIEW • EXECUTIVE REVENUE SNAPSHOT
            </div>

            <!-- HEADER -->
            <div style="
                margin-bottom:28px;
            ">

                <div style="
                    color:white;
                    font-size:30px;
                    font-weight:800;
                    line-height:1.2;
                ">
                    Northwind Revenue Recovery 2024
                </div>

                <div style="
                    margin-top:8px;
                    color:#7284b8;
                    font-size:13px;
                    max-width:720px;
                    line-height:1.7;
                ">
                    Revenue perusahaan menunjukkan recovery bertahap sejak Q1 2024
                    setelah tekanan supply chain global dan kenaikan biaya distribusi.
                </div>

            </div>

            <!-- KPI GRID -->
            <div style="
                display:grid;
                grid-template-columns:repeat(auto-fit,minmax(220px,1fr));
                border:1px solid rgba(120,140,255,0.14);
                margin-bottom:28px;
            ">

                <!-- KPI 1 -->
                <div style="
                    padding:18px;
                    background:#060b1a;
                    border-right:1px solid rgba(120,140,255,0.14);
                ">

                    <div style="
                        font-size:10px;
                        color:#7284b8;
                        letter-spacing:1px;
                        text-transform:uppercase;
                        margin-bottom:10px;
                    ">
                        Total Revenue
                    </div>

                    <div style="
                        font-size:38px;
                        font-weight:900;
                        color:#7f8cff;
                        line-height:1;
                    ">
                        ${formatCurrency(totalRevenue)}
                    </div>

                    <div style="
                        margin-top:8px;
                        font-size:11px;
                        color:#7f8cff;
                        font-weight:700;
                    ">
                        Q4 2023 → Q3 2024
                    </div>

                </div>

                <!-- KPI 2 -->
                <div style="
                    padding:18px;
                    background:#060b1a;
                    border-right:1px solid rgba(120,140,255,0.14);
                ">

                    <div style="
                        font-size:10px;
                        color:#7284b8;
                        letter-spacing:1px;
                        text-transform:uppercase;
                        margin-bottom:10px;
                    ">
                        Lowest Quarter
                    </div>

                    <div style="
                        font-size:38px;
                        font-weight:900;
                        color:#ff5b5b;
                        line-height:1;
                    ">
                        Q1
                    </div>

                    <div style="
                        margin-top:8px;
                        font-size:11px;
                        color:#ff5b5b;
                        font-weight:700;
                    ">
                        Initial contraction
                    </div>

                </div>

                <!-- KPI 3 -->
                <div style="
                    padding:18px;
                    background:#060b1a;
                    border-right:1px solid rgba(120,140,255,0.14);
                ">

                    <div style="
                        font-size:10px;
                        color:#7284b8;
                        letter-spacing:1px;
                        text-transform:uppercase;
                        margin-bottom:10px;
                    ">
                        Strongest Growth
                    </div>

                    <div style="
                        font-size:38px;
                        font-weight:900;
                        color:#5dffb2;
                        line-height:1;
                    ">
                        +22%
                    </div>

                    <div style="
                        margin-top:8px;
                        font-size:11px;
                        color:#5dffb2;
                        font-weight:700;
                    ">
                        Q3 Recovery Momentum
                    </div>

                </div>

                <!-- KPI 4 -->
                <div style="
                    padding:18px;
                    background:#060b1a;
                ">

                    <div style="
                        font-size:10px;
                        color:#7284b8;
                        letter-spacing:1px;
                        text-transform:uppercase;
                        margin-bottom:10px;
                    ">
                        Latest Quarter
                    </div>

                    <div style="
                        font-size:38px;
                        font-weight:900;
                        color:#ffbf3f;
                        line-height:1;
                    ">
                        ${formatCurrency(latestQuarter.revenue)}
                    </div>

                    <div style="
                        margin-top:8px;
                        font-size:11px;
                        color:#ffbf3f;
                        font-weight:700;
                    ">
                        Q3 2024 Revenue
                    </div>

                </div>

            </div>

            <!-- CHART SECTION -->
            <div style="
                background:#060b1a;
                border:1px solid rgba(120,140,255,0.18);
                padding:24px;
            ">

                <!-- CHART TITLE -->
                <div style="margin-bottom:28px;">

                    <div style="
                        color:white;
                        font-size:22px;
                        font-weight:700;
                    ">
                        Quarterly Revenue Performance
                    </div>

                    <div style="
                        margin-top:4px;
                        font-size:11px;
                        color:#7284b8;
                    ">
                        Revenue comparison across business recovery phases
                    </div>

                </div>

                <!-- BARS -->
                ${displayData.map(d => `

                    <div style="
                        margin-bottom:24px;
                        padding-bottom:18px;
                        border-bottom:1px solid rgba(255,255,255,0.05);
                    ">

                        <!-- TOP -->
                        <div style="
                            display:flex;
                            justify-content:space-between;
                            align-items:center;
                            margin-bottom:10px;
                        ">

                            <div>

                                <div style="
                                    color:white;
                                    font-size:14px;
                                    font-weight:700;
                                ">
                                    ${d.quarter}
                                </div>

                                <div style="
                                    margin-top:3px;
                                    color:#7284b8;
                                    font-size:10px;
                                ">
                                    ${d.note}
                                </div>

                            </div>

                            <div style="
                                color:${d.color};
                                font-size:18px;
                                font-weight:900;
                            ">
                                ${d.growth}
                            </div>

                        </div>

                        <!-- BAR -->
                        <div style="
                            width:100%;
                            height:30px;
                            background:#11182e;
                            position:relative;
                            overflow:hidden;
                            border-radius:8px;
                            border:1px solid rgba(255,255,255,0.05);
                        ">

                            <!-- FILL -->
                            <div style="
                                width:${(d.revenue / maxRevenue) * 100}%;
                                height:100%;
                                background:${d.color};
                                border-radius:8px;
                                box-shadow:0 0 14px ${d.color};
                                transition:width 1s ease;
                            "></div>

                            <!-- VALUE -->
                            <div style="
                                position:absolute;
                                left:12px;
                                top:6px;
                                font-size:11px;
                                color:#050816;
                                font-weight:900;
                                letter-spacing:0.5px;
                            ">
                                ${formatCurrency(d.revenue)}
                            </div>

                        </div>

                        <!-- FOOT -->
                        <div style="
                            margin-top:8px;
                            display:flex;
                            justify-content:space-between;
                            font-size:10px;
                            color:#7284b8;
                        ">

                            <span>
                                Revenue:
                                <span style="color:white;">
                                    ${d.revenue.toLocaleString()}
                                </span>
                            </span>

                            <span>
                                Growth:
                                <span style="
                                    color:${d.color};
                                    font-weight:700;
                                ">
                                    ${d.growth}
                                </span>
                            </span>

                        </div>

                    </div>

                `).join("")}

            </div>

        </div>

        <!-- EXECUTIVE INSIGHT -->
        <div style="
            margin-top:20px;
            border-left:3px solid #7f8cff;
            background:rgba(255,255,255,0.03);
            padding:20px;
            color:#8ea0d8;
            line-height:1.8;
            font-size:13px;
        ">

            <span style="
                color:#7f8cff;
                font-weight:700;
            ">
                Executive Insight:
            </span>

            Performa revenue menunjukkan fase kontraksi pada Q1 2024 akibat
            gangguan supply chain dan peningkatan biaya distribusi global.
            Namun sejak Q2, recovery mulai terlihat dengan peningkatan demand
            dan efisiensi operasional yang lebih stabil.
            Momentum tertinggi terjadi pada Q3 2024 dengan pertumbuhan revenue
            mencapai +22%, menjadi sinyal kuat bahwa strategi recovery perusahaan
            mulai memberikan dampak signifikan terhadap performa bisnis.

        </div>

    </div>

    `;

    return;
}
// =========================
// STORY 02 = CONTEXT ANALYSIS
// =========================
if (currentStoryIndex === 1) {

    // =========================
    // DATA
    // =========================
    const monthlyData = [

        { month: "Jan", revenue: 64000 },
        { month: "Feb", revenue: 61000 },
        { month: "Mar", revenue: 79000 },
        { month: "Apr", revenue: 72000 },
        { month: "Mei", revenue: 82000 },
        { month: "Jun", revenue: 76000 },
        { month: "Jul", revenue: 94000 },
        { month: "Agu", revenue: 101000 },
        { month: "Sep", revenue: 108000 }

    ];

    const targetRevenue = 90000;

    // =========================
    // HELPER
    // =========================
    const maxRevenue = Math.max(
        ...monthlyData.map(d => d.revenue)
    );

    const chartWidth = 900;
    const chartHeight = 260;

    const pointSpacing =
        chartWidth / (monthlyData.length - 1);

    // =========================
    // BUILD LINE PATH
    // =========================
    const linePoints = monthlyData.map((d, i) => {

        const x = i * pointSpacing;

        const y =
            chartHeight -
            ((d.revenue / maxRevenue) * 180) -
            20;

        return { x, y };

    });

    const linePath = linePoints
        .map((p, i) =>
            `${i === 0 ? "M" : "L"}${p.x},${p.y}`
        )
        .join(" ");

    const areaPath = `
        ${linePath}
        L${chartWidth},${chartHeight}
        L0,${chartHeight}
        Z
    `;

    // =========================
    // TARGET POSITION
    // =========================
    const targetY =
        chartHeight -
        ((targetRevenue / maxRevenue) * 180) -
        20;

    chartArea.innerHTML = `

    <div style="
        width:100%;
        max-width:1100px;
    ">

        <!-- OUTER BOX -->
        <div style="
            border:1px solid rgba(120,140,255,0.22);
            background:#050816;
            padding:28px;
            position:relative;
        ">

            <!-- LABEL -->
            <div style="
                position:absolute;
                top:-12px;
                left:18px;
                background:#050816;
                padding:0 10px;
                font-size:11px;
                color:#ffbf3f;
                letter-spacing:1px;
                border:1px dashed rgba(255,191,63,0.4);
            ">
                📈 CONTEXT ANALYSIS • MONTHLY REVENUE PERFORMANCE
            </div>

            <!-- TITLE -->
            <div style="
                margin-bottom:24px;
            ">

                <div style="
                    color:white;
                    font-size:28px;
                    font-weight:800;
                ">
                    Monthly Revenue Trend — 2024
                </div>

                <div style="
                    margin-top:6px;
                    color:#7284b8;
                    font-size:12px;
                ">
                    Analisis pertumbuhan revenue bulanan Jan — Sep 2024
                </div>

            </div>

            <!-- KPI GRID -->
            <div style="
                display:grid;
                grid-template-columns:repeat(auto-fit,minmax(220px,1fr));
                border:1px solid rgba(120,140,255,0.14);
                margin-bottom:24px;
            ">

                <!-- KPI 1 -->
                <div style="
                    padding:18px;
                    background:#060b1a;
                    border-right:1px solid rgba(120,140,255,0.14);
                ">

                    <div style="
                        font-size:10px;
                        color:#7284b8;
                        letter-spacing:1px;
                        text-transform:uppercase;
                        margin-bottom:10px;
                    ">
                        Lowest Revenue
                    </div>

                    <div style="
                        font-size:38px;
                        font-weight:900;
                        color:#ff5b5b;
                        line-height:1;
                    ">
                        $61K
                    </div>

                    <div style="
                        margin-top:8px;
                        font-size:11px;
                        color:#ff5b5b;
                        font-weight:700;
                    ">
                        February 2024
                    </div>

                </div>

                <!-- KPI 2 -->
                <div style="
                    padding:18px;
                    background:#060b1a;
                    border-right:1px solid rgba(120,140,255,0.14);
                ">

                    <div style="
                        font-size:10px;
                        color:#7284b8;
                        letter-spacing:1px;
                        text-transform:uppercase;
                        margin-bottom:10px;
                    ">
                        Monthly Target
                    </div>

                    <div style="
                        font-size:38px;
                        font-weight:900;
                        color:#ffbf3f;
                        line-height:1;
                    ">
                        $90K
                    </div>

                    <div style="
                        margin-top:8px;
                        font-size:11px;
                        color:#ffbf3f;
                        font-weight:700;
                    ">
                        Strategic Benchmark
                    </div>

                </div>

                <!-- KPI 3 -->
                <div style="
                    padding:18px;
                    background:#060b1a;
                    border-right:1px solid rgba(120,140,255,0.14);
                ">

                    <div style="
                        font-size:10px;
                        color:#7284b8;
                        letter-spacing:1px;
                        text-transform:uppercase;
                        margin-bottom:10px;
                    ">
                        Highest Revenue
                    </div>

                    <div style="
                        font-size:38px;
                        font-weight:900;
                        color:#5dffb2;
                        line-height:1;
                    ">
                        $108K
                    </div>

                    <div style="
                        margin-top:8px;
                        font-size:11px;
                        color:#5dffb2;
                        font-weight:700;
                    ">
                        September 2024
                    </div>

                </div>

                <!-- KPI 4 -->
                <div style="
                    padding:18px;
                    background:#060b1a;
                ">

                    <div style="
                        font-size:10px;
                        color:#7284b8;
                        letter-spacing:1px;
                        text-transform:uppercase;
                        margin-bottom:10px;
                    ">
                        Growth Momentum
                    </div>

                    <div style="
                        font-size:38px;
                        font-weight:900;
                        color:#7f8cff;
                        line-height:1;
                    ">
                        +68%
                    </div>

                    <div style="
                        margin-top:8px;
                        font-size:11px;
                        color:#7f8cff;
                        font-weight:700;
                    ">
                        Feb → Sep Recovery
                    </div>

                </div>

            </div>

            <!-- CHART AREA -->
            <div style="
                background:#060b1a;
                border:1px solid rgba(120,140,255,0.18);
                padding:22px;
            ">

                <!-- HEADER -->
                <div style="margin-bottom:24px;">

                    <div style="
                        color:white;
                        font-size:22px;
                        font-weight:700;
                    ">
                        Monthly Revenue Performance
                    </div>

                    <div style="
                        margin-top:4px;
                        font-size:11px;
                        color:#7284b8;
                    ">
                        Revenue trend vs strategic target benchmark
                    </div>

                </div>

                <!-- CHART -->
                <div style="
                    position:relative;
                    height:300px;
                    border-left:1px solid rgba(255,255,255,0.08);
                    border-bottom:1px solid rgba(255,255,255,0.08);
                    margin-left:40px;
                    margin-right:20px;
                ">

                    <!-- TARGET LINE -->
                    <div style="
                        position:absolute;
                        top:${targetY}px;
                        left:0;
                        width:100%;
                        border-top:2px dashed rgba(255,191,63,0.45);
                        z-index:1;
                    "></div>

                    <!-- TARGET LABEL -->
                    <div style="
                        position:absolute;
                        right:0;
                        top:${targetY - 18}px;
                        font-size:10px;
                        color:#ffbf3f;
                        background:#050816;
                        padding:2px 8px;
                    ">
                        TARGET $90K
                    </div>

                    <!-- SVG -->
                    <svg
                        width="100%"
                        height="100%"
                        viewBox="0 0 900 260"
                        preserveAspectRatio="none"
                    >

                        <defs>

                            <linearGradient
                                id="areaGradient"
                                x1="0"
                                x2="0"
                                y1="0"
                                y2="1"
                            >

                                <stop
                                    offset="0%"
                                    stop-color="#7c8cff"
                                    stop-opacity="0.45"
                                />

                                <stop
                                    offset="100%"
                                    stop-color="#7c8cff"
                                    stop-opacity="0"
                                />

                            </linearGradient>

                        </defs>

                        <!-- AREA -->
                        <path
                            d="${areaPath}"
                            fill="url(#areaGradient)"
                        ></path>

                        <!-- LINE -->
                        <path
                            d="${linePath}"
                            fill="none"
                            stroke="#7f8cff"
                            stroke-width="4"
                            stroke-linecap="round"
                        ></path>

                        <!-- DOTS -->
                        ${linePoints.map((p, i) => {

                            const revenue =
                                monthlyData[i].revenue;

                            const color =
                                revenue < targetRevenue
                                    ? "#ff5b5b"
                                    : revenue >= 100000
                                    ? "#5dffb2"
                                    : "#7f8cff";

                            return `
                                <circle
                                    cx="${p.x}"
                                    cy="${p.y}"
                                    r="6"
                                    fill="${color}"
                                />
                            `;

                        }).join("")}

                    </svg>

                    <!-- Y AXIS -->
                    <div style="
                        position:absolute;
                        left:-38px;
                        top:-6px;
                        color:#7c8cff;
                        font-size:11px;
                    ">
                        $120K
                    </div>

                    <div style="
                        position:absolute;
                        left:-34px;
                        top:60px;
                        color:#7c8cff;
                        font-size:11px;
                    ">
                        $80K
                    </div>

                    <div style="
                        position:absolute;
                        left:-18px;
                        bottom:-8px;
                        color:#7c8cff;
                        font-size:11px;
                    ">
                        $0
                    </div>

                    <!-- X LABELS -->
                    <div style="
                        position:absolute;
                        bottom:-30px;
                        left:0;
                        width:100%;
                        display:flex;
                        justify-content:space-between;
                        color:#7c8cff;
                        font-size:11px;
                    ">

                        ${monthlyData.map(d => `
                            <span>${d.month}</span>
                        `).join("")}

                    </div>

                </div>

                <!-- ANNOTATION -->
                <div style="
                    margin-top:48px;
                    display:flex;
                    gap:12px;
                    flex-wrap:wrap;
                ">

                    <div style="
                        padding:10px 16px;
                        border:1px solid rgba(255,91,91,0.4);
                        color:#ff5b5b;
                        font-size:12px;
                        background:rgba(255,91,91,0.05);
                    ">
                        Feb: revenue terendah $61K
                    </div>

                    <div style="
                        padding:10px 16px;
                        border:1px solid rgba(255,191,63,0.4);
                        color:#ffbf3f;
                        font-size:12px;
                        background:rgba(255,191,63,0.05);
                    ">
                        Target bulanan: $90K
                    </div>

                    <div style="
                        padding:10px 16px;
                        border:1px solid rgba(93,255,178,0.4);
                        color:#5dffb2;
                        font-size:12px;
                        background:rgba(93,255,178,0.05);
                    ">
                        Agu–Sep konsisten above target
                    </div>

                </div>

            </div>

        </div>

        <!-- FOOTNOTE -->
        <div style="
            margin-top:20px;
            border-left:3px solid #7f8cff;
            background:rgba(255,255,255,0.03);
            padding:20px;
            color:#8ea0d8;
            line-height:1.8;
            font-size:13px;
        ">

            <span style="
                color:#7f8cff;
                font-weight:700;
            ">
                Context Insight:
            </span>

            Revenue bulanan menunjukkan pola recovery yang stabil setelah kontraksi
            supply chain di awal tahun. Sejak Juli 2024, performa revenue mulai
            melampaui target strategis bulanan sebesar $90K dan terus meningkat
            hingga mencapai puncak tertinggi pada September 2024 sebesar $108K.
            Momentum ini menjadi indikasi awal pemulihan demand dan efisiensi
            distribusi operasional Northwind.

        </div>

    </div>

    `;

    return;
}
// =========================
// STORY 03 = TENSION SPOT Q1
// =========================
if (currentStoryIndex === 2) {

    const q1Data = getQuarter("2024", "Q1")
        .children
        .sort((a, b) => b.value - a.value);

    // =========================
    // HELPERS
    // =========================
    const maxRevenue = Math.max(
        ...q1Data.map(d => d.value)
    );

    const maxMargin = Math.max(
        ...q1Data.map(d => d.margin)
    );

    const formatCurrency = value =>
        `$${value.toLocaleString()}`;

    // =========================
    // SEMANTIC COLORS
    // =========================
    const getMarginColor = margin => {

        if (margin < 20) {
            return "#ff5b5b";
        }

        if (margin < 30) {
            return "#ffbf3f";
        }

        return "#5dffb2";
    };

    const getMarginStatus = margin => {

        if (margin < 20) {
            return "Critical";
        }

        if (margin < 30) {
            return "Warning";
        }

        return "Healthy";
    };

    chartArea.innerHTML = `

    <div style="
        width:100%;
        max-width:1150px;
    ">

        <!-- MAIN BOX -->
        <div style="
            border:1px solid rgba(120,140,255,0.22);
            background:#050816;
            padding:28px;
            position:relative;
        ">

            <!-- LABEL -->
            <div style="
                position:absolute;
                top:-12px;
                left:18px;
                background:#050816;
                padding:0 10px;
                font-size:11px;
                color:#ffbf3f;
                letter-spacing:1px;
                border:1px dashed rgba(255,191,63,0.4);
            ">
                ⚠ TENSION SPOT Q1 • IDENTIFIKASI TITIK PROFITABILITAS
            </div>

            <!-- TITLE -->
            <div style="margin-bottom:28px;">

                <div style="
                    color:white;
                    font-size:28px;
                    font-weight:800;
                ">
                    Revenue & Profit Margin Q1 2024
                </div>

                <div style="
                    margin-top:6px;
                    color:#7284b8;
                    font-size:12px;
                ">
                    Investigasi kontraksi margin dan efisiensi supply chain musiman
                </div>

            </div>

            <!-- KPI GRID -->
            <div style="
                display:grid;
                grid-template-columns:repeat(auto-fit,minmax(220px,1fr));
                border:1px solid rgba(120,140,255,0.14);
                margin-bottom:24px;
            ">

                <!-- KPI 1 -->
                <div style="
                    padding:18px;
                    background:#060b1a;
                    border-right:1px solid rgba(120,140,255,0.14);
                ">

                    <div style="
                        font-size:10px;
                        color:#7284b8;
                        letter-spacing:1px;
                        text-transform:uppercase;
                        margin-bottom:10px;
                    ">
                        Highest Revenue
                    </div>

                    <div style="
                        font-size:38px;
                        font-weight:900;
                        color:#7f8cff;
                        line-height:1;
                    ">
                        $68K
                    </div>

                    <div style="
                        margin-top:8px;
                        font-size:11px;
                        color:#7f8cff;
                        font-weight:700;
                    ">
                        Beverages Category
                    </div>

                </div>

                <!-- KPI 2 -->
                <div style="
                    padding:18px;
                    background:#060b1a;
                    border-right:1px solid rgba(120,140,255,0.14);
                ">

                    <div style="
                        font-size:10px;
                        color:#7284b8;
                        letter-spacing:1px;
                        text-transform:uppercase;
                        margin-bottom:10px;
                    ">
                        Lowest Margin
                    </div>

                    <div style="
                        font-size:38px;
                        font-weight:900;
                        color:#ff5b5b;
                        line-height:1;
                    ">
                        18.9%
                    </div>

                    <div style="
                        margin-top:8px;
                        font-size:11px;
                        color:#ff5b5b;
                        font-weight:700;
                    ">
                        Operational Pressure
                    </div>

                </div>

                <!-- KPI 3 -->
                <div style="
                    padding:18px;
                    background:#060b1a;
                    border-right:1px solid rgba(120,140,255,0.14);
                ">

                    <div style="
                        font-size:10px;
                        color:#7284b8;
                        letter-spacing:1px;
                        text-transform:uppercase;
                        margin-bottom:10px;
                    ">
                        Best Margin
                    </div>

                    <div style="
                        font-size:38px;
                        font-weight:900;
                        color:#5dffb2;
                        line-height:1;
                    ">
                        38.2%
                    </div>

                    <div style="
                        margin-top:8px;
                        font-size:11px;
                        color:#5dffb2;
                        font-weight:700;
                    ">
                        Meat/Poultry
                    </div>

                </div>

                <!-- KPI 4 -->
                <div style="
                    padding:18px;
                    background:#060b1a;
                ">

                    <div style="
                        font-size:10px;
                        color:#7284b8;
                        letter-spacing:1px;
                        text-transform:uppercase;
                        margin-bottom:10px;
                    ">
                        Risk Level
                    </div>

                    <div style="
                        font-size:38px;
                        font-weight:900;
                        color:#ffbf3f;
                        line-height:1;
                    ">
                        Q1
                    </div>

                    <div style="
                        margin-top:8px;
                        font-size:11px;
                        color:#ffbf3f;
                        font-weight:700;
                    ">
                        Seasonal Contraction
                    </div>

                </div>

            </div>

            <!-- GRID -->
            <div style="
                display:grid;
                grid-template-columns:1fr 1fr;
                gap:20px;
            ">

                <!-- ===================== -->
                <!-- BOX 1 = REVENUE -->
                <!-- ===================== -->
                <div style="
                    background:#060b1a;
                    border:1px solid rgba(120,140,255,0.18);
                    padding:22px;
                ">

                    <div style="
                        color:white;
                        font-size:22px;
                        font-weight:700;
                        margin-bottom:6px;
                    ">
                        Revenue per Category
                    </div>

                    <div style="
                        font-size:11px;
                        color:#7284b8;
                        margin-bottom:24px;
                    ">
                        Distribusi revenue tertinggi Q1 2024
                    </div>

                    ${q1Data.map(d => `

                        <div style="
                            margin-bottom:18px;
                        ">

                            <!-- TOP -->
                            <div style="
                                display:flex;
                                justify-content:space-between;
                                align-items:center;
                                margin-bottom:8px;
                            ">

                                <div style="
                                    color:#8ea0d8;
                                    font-size:12px;
                                    font-weight:700;
                                ">
                                    ${d.name}
                                </div>

                                <div style="
                                    color:white;
                                    font-size:11px;
                                    font-weight:700;
                                ">
                                    ${formatCurrency(d.value)}
                                </div>

                            </div>

                            <!-- BAR -->
                            <div style="
                                width:100%;
                                height:22px;
                                background:#11182e;
                                position:relative;
                                overflow:hidden;
                                border-radius:8px;
                                border:1px solid rgba(255,255,255,0.05);
                            ">

                                <div style="
                                    width:${(d.value / maxRevenue) * 100}%;
                                    height:100%;
                                    background:linear-gradient(
                                        90deg,
                                        #7484ff,
                                        #98a1ff
                                    );
                                    border-radius:8px;
                                    box-shadow:0 0 14px rgba(127,140,255,0.4);
                                "></div>

                                <div style="
                                    position:absolute;
                                    left:12px;
                                    top:3px;
                                    font-size:10px;
                                    color:#050816;
                                    font-weight:900;
                                    letter-spacing:0.5px;
                                ">
                                    ${Math.round(d.value / 1000)}K USD
                                </div>

                            </div>

                        </div>

                    `).join("")}

                </div>

                <!-- ===================== -->
                <!-- BOX 2 = MARGIN -->
                <!-- ===================== -->
                <div style="
                    background:#060b1a;
                    border:1px solid rgba(120,140,255,0.18);
                    padding:22px;
                ">

                    <div style="
                        color:white;
                        font-size:22px;
                        font-weight:700;
                        margin-bottom:6px;
                    ">
                        Profit Margin Analysis
                    </div>

                    <div style="
                        font-size:11px;
                        color:#7284b8;
                        margin-bottom:24px;
                    ">
                        Tingkat efisiensi profitabilitas operasional
                    </div>

                    ${q1Data.map(d => `

                        <div style="
                            margin-bottom:18px;
                        ">

                            <!-- TOP -->
                            <div style="
                                display:flex;
                                justify-content:space-between;
                                align-items:center;
                                margin-bottom:8px;
                            ">

                                <div>

                                    <div style="
                                        color:#8ea0d8;
                                        font-size:12px;
                                        font-weight:700;
                                    ">
                                        ${d.name}
                                    </div>

                                    <div style="
                                        margin-top:2px;
                                        font-size:10px;
                                        color:#7284b8;
                                    ">
                                        ${getMarginStatus(d.margin)}
                                    </div>

                                </div>

                                <div style="
                                    color:${getMarginColor(d.margin)};
                                    font-size:14px;
                                    font-weight:900;
                                ">
                                    ${d.margin}%
                                </div>

                            </div>

                            <!-- BAR -->
                            <div style="
                                width:100%;
                                height:22px;
                                background:#11182e;
                                position:relative;
                                overflow:hidden;
                                border-radius:8px;
                                border:1px solid rgba(255,255,255,0.05);
                            ">

                                <div style="
                                    width:${(d.margin / maxMargin) * 100}%;
                                    height:100%;
                                    background:${getMarginColor(d.margin)};
                                    border-radius:8px;
                                    box-shadow:0 0 14px ${getMarginColor(d.margin)};
                                "></div>

                                <div style="
                                    position:absolute;
                                    left:12px;
                                    top:3px;
                                    font-size:10px;
                                    color:#050816;
                                    font-weight:900;
                                    letter-spacing:0.5px;
                                ">
                                    ${d.margin}% NET MARGIN
                                </div>

                            </div>

                        </div>

                    `).join("")}

                </div>

            </div>

            <!-- TABLE -->
            <div style="
                margin-top:22px;
                background:#060b1a;
                border:1px solid rgba(120,140,255,0.18);
                overflow-x:auto;
            ">

                <!-- HEAD -->
                <div style="
                    display:grid;
                    grid-template-columns:1.5fr 1fr 1fr 1fr;
                    padding:14px 18px;
                    border-bottom:1px solid rgba(120,140,255,0.12);
                    font-size:10px;
                    letter-spacing:1px;
                    color:#7f8cff;
                    text-transform:uppercase;
                    font-weight:700;
                    min-width:700px;
                ">

                    <div>Category</div>
                    <div>Revenue</div>
                    <div>Profit Margin</div>
                    <div>Status</div>

                </div>

                ${q1Data.map(d => `

                    <div style="
                        display:grid;
                        grid-template-columns:1.5fr 1fr 1fr 1fr;
                        padding:16px 18px;
                        border-bottom:1px solid rgba(120,140,255,0.08);
                        font-size:12px;
                        color:#8ea0d8;
                        align-items:center;
                        min-width:700px;
                    ">

                        <div style="
                            color:white;
                            font-weight:700;
                        ">
                            ${d.name}
                        </div>

                        <div>
                            ${formatCurrency(d.value)}
                        </div>

                        <div style="
                            color:${getMarginColor(d.margin)};
                            font-weight:700;
                        ">
                            ${d.margin}%
                        </div>

                        <div>

                            <span style="
                                padding:4px 10px;
                                font-size:10px;
                                font-weight:700;
                                letter-spacing:1px;

                                background:${d.margin < 20
                                    ? "rgba(255,91,91,0.08)"
                                    : d.margin < 30
                                    ? "rgba(255,191,63,0.08)"
                                    : "rgba(93,255,178,0.08)"
                                };

                                border:1px solid ${d.margin < 20
                                    ? "rgba(255,91,91,0.3)"
                                    : d.margin < 30
                                    ? "rgba(255,191,63,0.3)"
                                    : "rgba(93,255,178,0.3)"
                                };

                                color:${getMarginColor(d.margin)};
                            ">

                                ${getMarginStatus(d.margin).toUpperCase()}

                            </span>

                        </div>

                    </div>

                `).join("")}

            </div>

        </div>

        <!-- INSIGHT -->
        <div style="
            margin-top:18px;
            background:rgba(255,255,255,0.03);
            border-left:3px solid #ffbf3f;
            padding:20px;
            color:#8ea0d8;
            line-height:1.8;
            font-size:13px;
        ">

            <div>

                <span style="
                    color:#ffbf3f;
                    font-weight:700;
                ">
                    Insight:
                </span>

                Beverages menjadi kontributor revenue terbesar namun
                menghasilkan profit margin paling rendah dibanding kategori utama lainnya.

            </div>

            <div style="margin-top:12px;">

                Sebaliknya Meat/Poultry menunjukkan kombinasi paling sehat
                antara revenue tinggi dan profit margin terbaik,
                mengindikasikan efisiensi supply chain yang lebih optimal.

            </div>

            <div style="margin-top:12px;">

                Kondisi ini memperlihatkan bahwa volume penjualan tinggi
                tidak selalu menghasilkan profitabilitas operasional yang sehat.

            </div>

        </div>

    </div>

    `;

    return;
}
// =========================
// STORY 04 = CLIMAX FURNITURE
// =========================
if (currentStoryIndex === 3) {

    const furnitureData = [

        {
            name: "Chairs",
            revenue: 112400,
            target: 120000,
            profit: 6.2,
            shipping: 39880,
            status: "critical",
            color: "#ff5b5b",
            note: "Biaya logistik sangat tinggi"
        },

        {
            name: "Tables",
            revenue: 89620,
            target: 95000,
            profit: 9.8,
            shipping: 28140,
            status: "warning",
            color: "#ffbf3f",
            note: "Margin masih di bawah target"
        },

        {
            name: "Bookcases",
            revenue: 61840,
            target: 65000,
            profit: 12.4,
            shipping: 16220,
            status: "moderate",
            color: "#7f8cff",
            note: "Profit mulai stabil"
        },

        {
            name: "Furnishings",
            revenue: 36220,
            target: 38000,
            profit: 18.6,
            shipping: 4820,
            status: "healthy",
            color: "#5dffb2",
            note: "Margin sehat"
        },

        {
            name: "Storage",
            revenue: 11840,
            target: 15000,
            profit: 22.1,
            shipping: 1240,
            status: "excellent",
            color: "#5dffb2",
            note: "Efisiensi logistik terbaik"
        }

    ];

    // =========================
    // HELPER
    // =========================
    const maxRevenue = Math.max(
        ...furnitureData.map(d => d.revenue)
    );

    const formatCurrency = value =>
        `$${value.toLocaleString()}`;

    chartArea.innerHTML = `

    <div style="
        width:100%;
        max-width:1150px;
    ">

        <!-- MAIN BOX -->
        <div style="
            border:1px solid rgba(120,140,255,0.22);
            background:#050816;
            padding:28px;
            position:relative;
        ">

            <!-- LABEL -->
            <div style="
                position:absolute;
                top:-12px;
                left:18px;
                background:#050816;
                padding:0 10px;
                font-size:11px;
                color:#ffbf3f;
                letter-spacing:1px;
                border:1px dashed rgba(255,191,63,0.4);
            ">
                ⚠ PROFITABILITY CRISIS • FURNITURE DIVISION • Q3 2024
            </div>

            <!-- TITLE -->
            <div style="margin-bottom:28px;">

                <div style="
                    color:white;
                    font-size:28px;
                    font-weight:800;
                ">
                    Furniture Profitability Crisis — Q3 2024
                </div>

                <div style="
                    margin-top:6px;
                    color:#7284b8;
                    font-size:12px;
                ">
                    Analisis revenue vs profit margin seluruh furniture sub-category
                </div>

            </div>

            <!-- KPI GRID -->
            <div style="
                display:grid;
                grid-template-columns:repeat(auto-fit,minmax(220px,1fr));
                border:1px solid rgba(120,140,255,0.14);
                margin-bottom:24px;
            ">

                <!-- KPI 1 -->
                <div style="
                    padding:18px;
                    background:#060b1a;
                    border-right:1px solid rgba(120,140,255,0.14);
                ">

                    <div style="
                        font-size:10px;
                        color:#7284b8;
                        letter-spacing:1px;
                        text-transform:uppercase;
                        margin-bottom:10px;
                    ">
                        Highest Revenue
                    </div>

                    <div style="
                        font-size:38px;
                        font-weight:900;
                        color:#ff5b5b;
                        line-height:1;
                    ">
                        $112K
                    </div>

                    <div style="
                        margin-top:8px;
                        font-size:11px;
                        color:#ff5b5b;
                        font-weight:700;
                    ">
                        Chairs Category
                    </div>

                </div>

                <!-- KPI 2 -->
                <div style="
                    padding:18px;
                    background:#060b1a;
                    border-right:1px solid rgba(120,140,255,0.14);
                ">

                    <div style="
                        font-size:10px;
                        color:#7284b8;
                        letter-spacing:1px;
                        text-transform:uppercase;
                        margin-bottom:10px;
                    ">
                        Lowest Margin
                    </div>

                    <div style="
                        font-size:38px;
                        font-weight:900;
                        color:#ff5b5b;
                        line-height:1;
                    ">
                        6.2%
                    </div>

                    <div style="
                        margin-top:8px;
                        font-size:11px;
                        color:#ffbf3f;
                        font-weight:700;
                    ">
                        Critical Threshold
                    </div>

                </div>

                <!-- KPI 3 -->
                <div style="
                    padding:18px;
                    background:#060b1a;
                    border-right:1px solid rgba(120,140,255,0.14);
                ">

                    <div style="
                        font-size:10px;
                        color:#7284b8;
                        letter-spacing:1px;
                        text-transform:uppercase;
                        margin-bottom:10px;
                    ">
                        Shipping Cost
                    </div>

                    <div style="
                        font-size:38px;
                        font-weight:900;
                        color:#ffbf3f;
                        line-height:1;
                    ">
                        $39K
                    </div>

                    <div style="
                        margin-top:8px;
                        font-size:11px;
                        color:#ffbf3f;
                        font-weight:700;
                    ">
                        Chairs Logistics
                    </div>

                </div>

                <!-- KPI 4 -->
                <div style="
                    padding:18px;
                    background:#060b1a;
                ">

                    <div style="
                        font-size:10px;
                        color:#7284b8;
                        letter-spacing:1px;
                        text-transform:uppercase;
                        margin-bottom:10px;
                    ">
                        Best Margin
                    </div>

                    <div style="
                        font-size:38px;
                        font-weight:900;
                        color:#5dffb2;
                        line-height:1;
                    ">
                        22%
                    </div>

                    <div style="
                        margin-top:8px;
                        font-size:11px;
                        color:#5dffb2;
                        font-weight:700;
                    ">
                        Storage Category
                    </div>

                </div>

            </div>

            <!-- CHART -->
            <div style="
                background:#060b1a;
                border:1px solid rgba(120,140,255,0.18);
                padding:22px;
            ">

                <!-- HEADER -->
                <div style="margin-bottom:26px;">

                    <div style="
                        color:white;
                        font-size:22px;
                        font-weight:700;
                    ">
                        Revenue vs Profit Margin
                    </div>

                    <div style="
                        margin-top:4px;
                        font-size:11px;
                        color:#7284b8;
                    ">
                        Revenue comparison against profitability health
                    </div>

                </div>

                ${furnitureData.map(d => `

                    <div style="
                        margin-bottom:24px;
                        padding-bottom:18px;
                        border-bottom:1px solid rgba(255,255,255,0.05);
                    ">

                        <!-- TOP -->
                        <div style="
                            display:flex;
                            justify-content:space-between;
                            align-items:center;
                            margin-bottom:10px;
                        ">

                            <div>

                                <div style="
                                    color:white;
                                    font-size:14px;
                                    font-weight:700;
                                ">
                                    ${d.name}
                                </div>

                                <div style="
                                    margin-top:3px;
                                    color:#7284b8;
                                    font-size:10px;
                                ">
                                    ${d.note}
                                </div>

                            </div>

                            <div style="
                                color:${d.color};
                                font-size:18px;
                                font-weight:900;
                            ">
                                ${d.profit}%
                            </div>

                        </div>

                        <!-- BAR AREA -->
                        <div style="
                            width:100%;
                            height:28px;
                            background:#11182e;
                            position:relative;
                            overflow:hidden;
                            border-radius:8px;
                            border:1px solid rgba(255,255,255,0.05);
                        ">

                            <!-- TARGET -->
                            <div style="
                                position:absolute;
                                left:0;
                                top:0;
                                width:${(d.target / maxRevenue) * 100}%;
                                height:100%;
                                background:rgba(255,255,255,0.08);
                                border-radius:8px;
                                z-index:1;
                            "></div>

                            <!-- REVENUE -->
                            <div style="
                                position:absolute;
                                left:0;
                                top:0;
                                width:${(d.revenue / maxRevenue) * 100}%;
                                height:100%;
                                background:${d.color};
                                border-radius:8px;
                                z-index:2;
                                box-shadow:0 0 10px ${d.color};
                                transition:width 1s ease;
                            "></div>

                            <!-- LABEL -->
                            <div style="
                                position:absolute;
                                left:12px;
                                top:5px;
                                font-size:10px;
                                color:#050816;
                                font-weight:900;
                                z-index:3;
                                min-width:120px;
                                letter-spacing:0.5px;
                            ">
                                ${formatCurrency(d.revenue)}
                            </div>

                        </div>

                        <!-- FOOT -->
                        <div style="
                            margin-top:8px;
                            display:flex;
                            justify-content:space-between;
                            font-size:10px;
                            color:#7284b8;
                        ">

                            <span>
                                Revenue:
                                <span style="color:white;">
                                    ${formatCurrency(d.revenue)}
                                </span>
                            </span>

                            <span>
                                Target:
                                <span style="color:${d.color}; font-weight:700;">
                                    ${formatCurrency(d.target)}
                                </span>
                            </span>

                        </div>

                        <!-- STATUS -->
                        <div style="
                            margin-top:10px;
                            display:flex;
                            gap:10px;
                            align-items:center;
                            flex-wrap:wrap;
                        ">

                            <div style="
                                padding:4px 10px;
                                font-size:10px;
                                font-weight:700;
                                letter-spacing:1px;

                                background:${d.status === "critical"
                                    ? "rgba(255,91,91,0.08)"
                                    : d.status === "warning"
                                    ? "rgba(255,191,63,0.08)"
                                    : "rgba(93,255,178,0.08)"
                                };

                                border:1px solid ${d.status === "critical"
                                    ? "rgba(255,91,91,0.3)"
                                    : d.status === "warning"
                                    ? "rgba(255,191,63,0.3)"
                                    : "rgba(93,255,178,0.3)"
                                };

                                color:${d.status === "critical"
                                    ? "#ff5b5b"
                                    : d.status === "warning"
                                    ? "#ffbf3f"
                                    : "#5dffb2"
                                };
                            ">

                                PROFIT MARGIN ${d.profit}%

                            </div>

                            <div style="
                                color:#7284b8;
                                font-size:11px;
                            ">
                                ${d.note}
                            </div>

                        </div>

                    </div>

                `).join("")}

            </div>

            <!-- TABLE -->
            <div style="
                margin-top:20px;
                background:#060b1a;
                border:1px solid rgba(120,140,255,0.18);
                overflow-x:auto;
            ">

                <!-- HEAD -->
                <div style="
                    display:grid;
                    grid-template-columns:1.4fr 1fr 1fr 1fr 1fr;
                    padding:14px 18px;
                    border-bottom:1px solid rgba(120,140,255,0.12);
                    font-size:10px;
                    letter-spacing:1px;
                    color:#ff5b5b;
                    text-transform:uppercase;
                    font-weight:700;
                    min-width:850px;
                ">

                    <div>Sub Category</div>
                    <div>Revenue</div>
                    <div>Shipping Cost</div>
                    <div>Margin</div>
                    <div>Status</div>

                </div>

                ${furnitureData.map(d => `

                    <div style="
                        display:grid;
                        grid-template-columns:1.4fr 1fr 1fr 1fr 1fr;
                        padding:16px 18px;
                        border-bottom:1px solid rgba(120,140,255,0.08);
                        font-size:12px;
                        color:#8ea0d8;
                        align-items:center;
                        min-width:850px;
                    ">

                        <div style="
                            color:white;
                            font-weight:700;
                        ">
                            ${d.name}
                        </div>

                        <div>
                            ${formatCurrency(d.revenue)}
                        </div>

                        <div style="
                            color:#ffbf3f;
                        ">
                            ${formatCurrency(d.shipping)}
                        </div>

                        <div style="
                            color:${d.status === "critical"
                                ? "#ff5b5b"
                                : d.status === "warning"
                                ? "#ffbf3f"
                                : "#5dffb2"
                            };
                            font-weight:700;
                        ">
                            ${d.profit}%
                        </div>

                        <div>

                            <span style="
                                color:${d.status === "critical"
                                    ? "#ff5b5b"
                                    : d.status === "warning"
                                    ? "#ffbf3f"
                                    : "#5dffb2"
                                };
                                font-weight:700;
                            ">

                                ${d.status.toUpperCase()}

                            </span>

                        </div>

                    </div>

                `).join("")}

            </div>

        </div>

        <!-- INSIGHT -->
        <div style="
            margin-top:18px;
            background:rgba(255,255,255,0.03);
            border-left:3px solid #ff5b5b;
            padding:20px;
            color:#8ea0d8;
            line-height:1.8;
            font-size:13px;
        ">

            <div>

                <span style="
                    color:#ff5b5b;
                    font-weight:700;
                ">
                    Critical Insight:
                </span>

                Chairs menjadi penyumbang revenue terbesar dengan kontribusi lebih dari
                $112K, namun hanya menghasilkan profit margin sebesar 6.2%.

            </div>

            <div style="margin-top:12px;">

                Investigasi menunjukkan tingginya biaya shipping barang berdimensi besar
                menjadi penyebab utama erosi profitabilitas furniture division.

            </div>

            <div style="margin-top:12px;">

                Sebaliknya kategori Storage memiliki volume kecil namun profit margin
                paling sehat karena efisiensi biaya logistik jauh lebih optimal.

            </div>

        </div>

    </div>

    `;

    return;
}
// =========================
// STORY 05 = STRATEGIC ACTION
// =========================
if (currentStoryIndex === 4) {

    const strategyData = [

        {
            name: "Office Supplies",

            current: getCategory(
                "2024",
                "Q3",
                "Office Supplies"
            ).value,

            projected: Math.round(
                getCategory(
                    "2024",
                    "Q3",
                    "Office Supplies"
                ).value * 1.15
            ),

            growth: "+15%",
            color: "#5dffb2",
            note: "Cross-selling paling efektif"
        },

        {
            name: "Technology",

            current: getCategory(
                "2024",
                "Q3",
                "Technology"
            ).value,

            projected: Math.round(
                getCategory(
                    "2024",
                    "Q3",
                    "Technology"
                ).value * 1.12
            ),

            growth: "+12%",
            color: "#7f8cff",
            note: "Demand enterprise meningkat"
        },

        {
            name: "Furniture",

            current: getCategory(
                "2024",
                "Q3",
                "Furniture"
            ).value,

            projected: Math.round(
                getCategory(
                    "2024",
                    "Q3",
                    "Furniture"
                ).value * 1.05
            ),

            growth: "+5%",
            color: "#ffbf3f",
            note: "Recovery masih bertahap"
        }

    ];

    // =========================
    // FIX IMPORTANT
    // =========================
    const maxProjected = Math.max(
        ...strategyData.map(d => d.projected)
    );

    chartArea.innerHTML = `

    <div style="
        width:100%;
        max-width:1150px;
    ">

        <!-- MAIN BOX -->
        <div style="
            border:1px solid rgba(120,140,255,0.22);
            background:#050816;
            padding:28px;
            position:relative;
        ">

            <!-- LABEL -->
            <div style="
                position:absolute;
                top:-12px;
                left:18px;
                background:#050816;
                padding:0 10px;
                font-size:11px;
                color:#ffbf3f;
                letter-spacing:1px;
                border:1px dashed rgba(255,191,63,0.4);
            ">
                ⚡ STRATEGIC EXECUTION PLAN • Q4 2024
            </div>

            <!-- TITLE -->
            <div style="margin-bottom:28px;">

                <div style="
                    color:white;
                    font-size:28px;
                    font-weight:800;
                ">
                    Strategic Recovery Plan — Q4 2024
                </div>

                <div style="
                    margin-top:6px;
                    color:#7284b8;
                    font-size:12px;
                ">
                    Fokus pemulihan margin melalui cross-selling & efisiensi logistik
                </div>

            </div>

            <!-- KPI GRID -->
            <div style="
                display:grid;
                grid-template-columns:repeat(4,1fr);
                border:1px solid rgba(120,140,255,0.14);
                margin-bottom:24px;
            ">

                <!-- KPI 1 -->
                <div style="
                    padding:18px;
                    background:#060b1a;
                    border-right:1px solid rgba(120,140,255,0.14);
                ">

                    <div style="
                        font-size:10px;
                        color:#7284b8;
                        letter-spacing:1px;
                        text-transform:uppercase;
                        margin-bottom:10px;
                    ">
                        Target Cross-Selling
                    </div>

                    <div style="
                        font-size:38px;
                        font-weight:900;
                        color:#7f8cff;
                        line-height:1;
                    ">
                        +15%
                    </div>

                    <div style="
                        margin-top:8px;
                        font-size:11px;
                        color:#5dffb2;
                        font-weight:700;
                    ">
                        Office + Technology
                    </div>

                </div>

                <!-- KPI 2 -->
                <div style="
                    padding:18px;
                    background:#060b1a;
                    border-right:1px solid rgba(120,140,255,0.14);
                ">

                    <div style="
                        font-size:10px;
                        color:#7284b8;
                        letter-spacing:1px;
                        text-transform:uppercase;
                        margin-bottom:10px;
                    ">
                        Shipping Reduction
                    </div>

                    <div style="
                        font-size:38px;
                        font-weight:900;
                        color:#5dffb2;
                        line-height:1;
                    ">
                        -12%
                    </div>

                    <div style="
                        margin-top:8px;
                        font-size:11px;
                        color:#5dffb2;
                        font-weight:700;
                    ">
                        Furniture Logistics
                    </div>

                </div>

                <!-- KPI 3 -->
                <div style="
                    padding:18px;
                    background:#060b1a;
                    border-right:1px solid rgba(120,140,255,0.14);
                ">

                    <div style="
                        font-size:10px;
                        color:#7284b8;
                        letter-spacing:1px;
                        text-transform:uppercase;
                        margin-bottom:10px;
                    ">
                        Target Margin
                    </div>

                    <div style="
                        font-size:38px;
                        font-weight:900;
                        color:#ffbf3f;
                        line-height:1;
                    ">
                        14%
                    </div>

                    <div style="
                        margin-top:8px;
                        font-size:11px;
                        color:#ffbf3f;
                        font-weight:700;
                    ">
                        Furniture Category
                    </div>

                </div>

                <!-- KPI 4 -->
                <div style="
                    padding:18px;
                    background:#060b1a;
                ">

                    <div style="
                        font-size:10px;
                        color:#7284b8;
                        letter-spacing:1px;
                        text-transform:uppercase;
                        margin-bottom:10px;
                    ">
                        Timeline
                    </div>

                    <div style="
                        font-size:38px;
                        font-weight:900;
                        color:#d37dff;
                        line-height:1;
                    ">
                        90D
                    </div>

                    <div style="
                        margin-top:8px;
                        font-size:11px;
                        color:#d37dff;
                        font-weight:700;
                    ">
                        Execution Window
                    </div>

                </div>

            </div>

            <!-- CHART -->
            <div style="
                background:#060b1a;
                border:1px solid rgba(120,140,255,0.18);
                padding:22px;
            ">

                <!-- HEADER -->
                <div style="margin-bottom:26px;">

                    <div style="
                        color:white;
                        font-size:22px;
                        font-weight:700;
                    ">
                        Strategic Revenue Recovery Projection
                    </div>

                    <div style="
                        margin-top:4px;
                        font-size:11px;
                        color:#7284b8;
                    ">
                        Simulasi revenue setelah implementasi strategi recovery
                    </div>

                </div>

                ${strategyData.map(d => `

                    <div style="
                        margin-bottom:24px;
                        padding-bottom:18px;
                        border-bottom:1px solid rgba(255,255,255,0.05);
                    ">

                        <!-- HEADER -->
                        <div style="
                            display:flex;
                            justify-content:space-between;
                            align-items:center;
                            margin-bottom:10px;
                        ">

                            <div>

                                <div style="
                                    color:white;
                                    font-size:14px;
                                    font-weight:700;
                                ">
                                    ${d.name}
                                </div>

                                <div style="
                                    margin-top:3px;
                                    color:#7284b8;
                                    font-size:10px;
                                ">
                                    ${d.note}
                                </div>

                            </div>

                            <div style="
                                color:${d.color};
                                font-size:18px;
                                font-weight:900;
                            ">
                                ${d.growth}
                            </div>

                        </div>

                        <!-- BAR AREA -->
                        <div style="
                            position:relative;
                            width:100%;
                            height:28px;
                            background:#11182e;
                            overflow:hidden;
                            border:1px solid rgba(255,255,255,0.05);
                        ">

                            <!-- CURRENT -->
                            <div style="
                                position:absolute;
                                left:0;
                                top:0;
                                width:${(d.current / maxProjected) * 100}%;
                                height:100%;
                                background:rgba(255,255,255,0.14);
                            "></div>

                            <!-- PROJECTED -->
                            <div style="
                                position:absolute;
                                left:0;
                                top:0;
                                width:${(d.projected / maxProjected) * 100}%;
                                height:100%;
                                background:${d.color};
                                box-shadow:0 0 18px ${d.color};
                            "></div>

                            <!-- LABEL -->
                            <div style="
                                position:absolute;
                                left:12px;
                                top:5px;
                                font-size:10px;
                                color:#050816;
                                font-weight:900;
                                letter-spacing:0.5px;
                            ">
                                $${d.projected.toLocaleString()}
                            </div>

                        </div>

                        <!-- FOOT -->
                        <div style="
                            margin-top:8px;
                            display:flex;
                            justify-content:space-between;
                            font-size:10px;
                            color:#7284b8;
                        ">

                            <span>
                                Current:
                                <span style="color:white;">
                                    $${d.current.toLocaleString()}
                                </span>
                            </span>

                            <span>
                                Projected:
                                <span style="color:${d.color}; font-weight:700;">
                                    $${d.projected.toLocaleString()}
                                </span>
                            </span>

                        </div>

                    </div>

                `).join("")}

            </div>

            <!-- ACTION TABLE -->
            <div style="
                margin-top:20px;
                background:#060b1a;
                border:1px solid rgba(120,140,255,0.18);
                overflow:hidden;
            ">

                <!-- HEAD -->
                <div style="
                    display:grid;
                    grid-template-columns:1.5fr 1fr 1fr 1fr;
                    padding:14px 18px;
                    border-bottom:1px solid rgba(120,140,255,0.12);
                    font-size:10px;
                    letter-spacing:1px;
                    color:#5dffb2;
                    text-transform:uppercase;
                    font-weight:700;
                ">
                    <div>Strategic Initiative</div>
                    <div>Owner</div>
                    <div>Expected Impact</div>
                    <div>Status</div>
                </div>

                ${[
                    {
                        action:"Bundling Office + Technology",
                        owner:"Marketing",
                        impact:"+15% Cross-Selling",
                        status:"High Priority"
                    },
                    {
                        action:"Negotiate Shipping Vendor",
                        owner:"Operations",
                        impact:"-12% Shipping Cost",
                        status:"In Progress"
                    },
                    {
                        action:"Premium Furniture Pricing",
                        owner:"Sales",
                        impact:"+4% Margin",
                        status:"Planning"
                    },
                    {
                        action:"Q1 Seasonal Campaign",
                        owner:"Commercial",
                        impact:"+9% Revenue Stability",
                        status:"Ready"
                    }
                ].map(d => `

                    <div style="
                        display:grid;
                        grid-template-columns:1.5fr 1fr 1fr 1fr;
                        padding:16px 18px;
                        border-bottom:1px solid rgba(120,140,255,0.08);
                        font-size:12px;
                        color:#8ea0d8;
                        align-items:center;
                    ">

                        <div style="
                            color:white;
                            font-weight:700;
                        ">
                            ${d.action}
                        </div>

                        <div>${d.owner}</div>

                        <div style="
                            color:#5dffb2;
                            font-weight:700;
                        ">
                            ${d.impact}
                        </div>

                        <div>

                            <span style="
                                padding:5px 10px;
                                font-size:10px;
                                font-weight:700;
                                letter-spacing:1px;

                                background:
                                    ${d.status === "High Priority"
                                        ? "rgba(255,91,91,0.08)"
                                        : d.status === "In Progress"
                                        ? "rgba(255,191,63,0.08)"
                                        : "rgba(93,255,178,0.08)"
                                    };

                                border:1px solid
                                    ${d.status === "High Priority"
                                        ? "rgba(255,91,91,0.3)"
                                        : d.status === "In Progress"
                                        ? "rgba(255,191,63,0.3)"
                                        : "rgba(93,255,178,0.3)"
                                    };

                                color:
                                    ${d.status === "High Priority"
                                        ? "#ff5b5b"
                                        : d.status === "In Progress"
                                        ? "#ffbf3f"
                                        : "#5dffb2"
                                    };
                            ">
                                ${d.status}
                            </span>

                        </div>

                    </div>

                `).join("")}

            </div>

        </div>

        <!-- INSIGHT -->
        <div style="
            margin-top:18px;
            background:rgba(255,255,255,0.03);
            border-left:3px solid #5dffb2;
            padding:20px;
            color:#8ea0d8;
            line-height:1.8;
            font-size:13px;
        ">

            <span style="
                color:#5dffb2;
                font-weight:700;
            ">
                Strategic Recommendation:
            </span>

            Fokus utama pemulihan Q4 adalah meningkatkan kontribusi revenue dari kategori
            Office Supplies dan Technology yang memiliki profit margin lebih sehat.
            Efisiensi biaya logistik Furniture diproyeksikan meningkatkan margin bersih
            dari 6.2% menjadi minimal 14% dalam 90 hari operasional.
            Strategi cross-selling dan bundling diperkirakan mampu menghasilkan
            tambahan revenue sebesar +15% pada akhir Q4 2024.

        </div>

    </div>

    `;

    return;
}
    // =========================
    // STORY LAIN = D3 RADIAL
    // =========================
    chartArea.innerHTML = `
        <svg width="900" height="900"></svg>
    `;

    renderRadialChart();

}
function renderRadialChart() {

    const svg = d3
        .select("#chart-area svg")
        .attr("viewBox", [-width / 2, -width / 2, width, width]);

    svg.selectAll("*").remove();

    const g = svg.append("g");

    tree(globalRoot);

   // LINK
g.append("g")
    .selectAll("path")
    .data(globalRoot.links())
    .join("path")
    .attr("class", "link")
    .attr(
        "d",
        d3.linkRadial()
            .angle(d => d.x)
            .radius(d => d.y)
    )
    .attr("fill", "none")
    .attr("stroke", "rgba(255,255,255,0.15)")
    .attr("stroke-width", 1.2)
    .attr("opacity", 0)
    .transition()
    .duration(1200)
    .attr("opacity", 1);
    // NODE
    const node = g.append("g")
        .selectAll("g")
        .data(globalRoot.descendants())
        .join("g")
        .attr("class", "node")
        .attr(
            "transform",
            d => `
                rotate(${(d.x * 180 / Math.PI) - 90})
                translate(${d.y},0)
            `
        );

    // COLOR
    function getNodeColor(depth) {

        if (depth === 0) return "#ff4d4d";

        if (depth === 1) return "#00f2fe";

        if (depth === 2) return "#f355da";

        return "#ff9f43";
    }

   // CIRCLE
node.append("circle")
    .attr("r", d => d.depth ===0 ? 12 : 6)
    .attr("fill", d => getNodeColor(d.depth))
    .style("cursor", "pointer")
    .attr("opacity", 0)
    .transition()
    .duration(800)
    .attr("opacity", 1);

node.selectAll("circle")
    .on("mouseover", function () {

        d3.select(this)
            .transition()
            .duration(200)
            .attr("r", 12)
            .attr("stroke", "white")
            .attr("stroke-width", 2);

    })
    .on("mouseout", function (event, d) {

        d3.select(this)
            .transition()
            .duration(200)
            .attr("r", d.depth === 0 ? 12 : 6)
            .attr("stroke", "none");

    });

    // TEXT
    node.append("text")
        .attr("dy", "0.31em")
        .attr("x", d => d.x < Math.PI ? 14 : -14)
        .attr("text-anchor", d => d.x < Math.PI ? "start" : "end")
        .attr(
            "transform",
            d => d.x >= Math.PI ? "rotate(180)" : null
        )
        .text(d => d.data.name);

    // TOOLTIP
    node.append("title")
        .text(d => {

            if (d.depth === 3) {

                return `
Kategori: ${d.data.name}
Revenue: $${d.data.value.toLocaleString()}
Profit Margin: ${d.data.margin}%
                `;
            }

            if (d.depth === 2) {

                const totalSales =
                    d.data.children.reduce(
                        (sum, c) => sum + c.value,
                        0
                    );

                return `
Kuartal: ${d.data.name}
Total Sales: $${totalSales.toLocaleString()}
                `;
            }

            return `Node: ${d.data.name}`;
        });

}
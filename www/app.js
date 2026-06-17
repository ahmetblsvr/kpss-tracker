// --- STATE MANAGEMENT ---
let appState = {
    userName: "Ahmet",
    currentDay: 1,
    dailyQuestionTarget: 120,
    dailyStudyTargetHours: 7,
    completedTasks: {}, // { dayNum: [taskIndices] }
    solvedQuestions: {}, // { dayNum: { turkce: 0, matematik: 0, geometri: 0, tarih: 0, cografya: 0, vatandaslik: 0 } }
    completedTopics: {
        tarih: {},       // { topicId: { studied: false, summary: false, questions: false } }
        cografya: {},
        vatandaslik: {},
        turkce: {},
        matematik: {},
        geometri: {}
    },
    studyTime: {} // { dayNum: minutes }
};

// --- STATIC DATA ---
const TOPICS_DATA = {
    tarih: [
        { id: "t1", title: "İslamiyet Öncesi Türk Tarihi" },
        { id: "t2", title: "İlk Türk İslam Devletleri" },
        { id: "t3", title: "Osmanlı Devleti Kuruluş ve Yükselme Dönemi" },
        { id: "t4", title: "Osmanlı Devleti Duraklama, Gerileme ve Dağılma" },
        { id: "t5", title: "Osmanlı Kültür ve Medeniyeti" },
        { id: "t6", title: "20. Yüzyılda Osmanlı Devleti (Savaşlar & Dağılma)" },
        { id: "t7", title: "Kurtuluş Savaşı Hazırlık Dönemi" },
        { id: "t8", title: "Kurtuluş Savaşı Muharebeler ve Antlaşmalar" },
        { id: "t9", title: "Atatürk İlke ve İnkılapları" },
        { id: "t10", title: "Atatürk Dönemi Türk Dış Politikası" },
        { id: "t11", title: "Çağdaş Türk ve Dünya Tarihi" }
    ],
    cografya: [
        { id: "c1", title: "Türkiye'nin Coğrafi Konumu ve Etkileri" },
        { id: "c2", title: "Türkiye'nin Fiziki Özellikleri (Yerşekilleri, Dağlar, Ovalar)" },
        { id: "c3", title: "Türkiye'nin İklimi, Toprak Yapısı ve Bitki Örtüsü" },
        { id: "c4", title: "Türkiye'de Nüfus, Göçler ve Yerleşme" },
        { id: "c5", title: "Türkiye'de Tarım, Hayvancılık ve Ormancılık" },
        { id: "c6", title: "Türkiye'de Madenler ve Enerji Kaynakları" },
        { id: "c7", title: "Türkiye'de Sanayi, Ulaşım ve Ticaret" },
        { id: "c8", title: "Türkiye'de Turizm ve Coğrafi Bölgelerin Özellikleri" }
    ],
    vatandaslik: [
        { id: "v1", title: "Hukukun Temel Kavramları" },
        { id: "v2", title: "Devlet Türleri ve Hükümet Sistemleri" },
        { id: "v3", title: "Anayasa Tarihi ve 1982 Anayasası Temel Esaslar" },
        { id: "v4", title: "Temel Haklar ve Ödevler" },
        { id: "v5", title: "Yasama Organı (TBMM)" },
        { id: "v6", title: "Yürütme Organı (Cumhurbaşkanı & Kabine)" },
        { id: "v7", title: "Yargı Organı (Yüksek Mahkemeler, HSK)" },
        { id: "v8", title: "İdare Hukuku (Devlet İdari Yapısı)" }
    ],
    turkce: [
        { id: "tu1", title: "Sözcükte Anlam" },
        { id: "tu2", title: "Cümlede Anlam" },
        { id: "tu3", title: "Paragrafta Anlam (Ana Düşünce, Yardımcı Düşünce, Yapı)" },
        { id: "tu4", title: "Ses Bilgisi" },
        { id: "tu5", title: "Yazım Kuralları" },
        { id: "tu6", title: "Noktalama İşaretleri" },
        { id: "tu7", title: "Sözcükte Yapı ve Ekler" },
        { id: "tu8", title: "Sözcük Türleri (İsim, Sıfat, Zamir, Zarf)" },
        { id: "tu9", title: "Sözcük Türleri (Edat, Bağlaç, Ünlem, Eylem)" },
        { id: "tu10", title: "Fiil Çatısı ve Fiilimsiler" },
        { id: "tu11", title: "Cümlenin Ögeleri" },
        { id: "tu12", title: "Anlatım Bozuklukları" },
        { id: "tu13", title: "Sözel Mantık" }
    ],
    matematik: [
        { id: "m1", title: "Temel Kavramlar (Sayı Kümeleri, Tek/Çift, Ardışık Sayılar)" },
        { id: "m2", title: "Sayı Basamakları ve Çözümleme" },
        { id: "m3", title: "Bölme ve Bölünebilme Kuralları" },
        { id: "m4", title: "Asal Çarpanlara Ayırma, EBOB - EKOK" },
        { id: "m5", title: "Rasyonel ve Ondalık Sayılar" },
        { id: "m6", title: "Birinci Dereceden Denklemler ve Eşitsizlikler" },
        { id: "m7", title: "Mutlak Değer" },
        { id: "m8", title: "Üslü Sayılar" },
        { id: "m9", title: "Köklü Sayılar" },
        { id: "m10", title: "Çarpanlara Ayırma" },
        { id: "m11", title: "Oran - Orantı" },
        { id: "m12", title: "Sayı, Kesir ve Yaş Problemleri" },
        { id: "m13", title: "İşçi, Hız ve Kar-Zarar Problemleri" },
        { id: "m14", title: "Karışım, Faiz ve Grafik Problemleri" },
        { id: "m15", title: "Kümeler ve Fonksiyonlar" },
        { id: "m16", title: "Permütasyon, Kombinasyon ve Olasılık" },
        { id: "m17", title: "Sayısal Mantık ve Şekil Yetenek" }
    ],
    geometri: [
        { id: "g1", title: "Doğruda ve Üçgende Açılar" },
        { id: "g2", title: "Özel Üçgenler (Dik, İkizkenar, Eşkenar)" },
        { id: "g3", title: "Üçgende Açıortay, Kenarortay ve Benzerlik" },
        { id: "g4", title: "Üçgende Alan" },
        { id: "g5", title: "Çokgenler ve Dörtgenler (Kare, Dikdörtgen, Paralelkenar, Yamuk)" },
        { id: "g6", title: "Çember ve Daire" },
        { id: "g7", title: "Analitik Geometri" },
        { id: "g8", title: "Katı Cisimler (Prizma, Piramit, Silindir, Koni, Küre)" }
    ]
};

// Helper to format minutes as HH:MM
function formatTime(startMinutes) {
    const h = Math.floor(startMinutes / 60) % 24;
    const m = Math.floor(startMinutes % 60);
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

// Dynamically allocate time slots based on weights and target study hours
function allocateTimeSlots(weights, targetHours, startHour = 8, startMin = 30) {
    const totalWeight = weights.reduce((a, b) => a + b, 0);
    const totalMinutes = targetHours * 60;

    // Distribute minutes based on weights, rounded to nearest 5 minutes
    let allocatedMinutes = weights.map(w => {
        let mins = (w / totalWeight) * totalMinutes;
        return Math.max(15, Math.round(mins / 5) * 5); // at least 15 mins per slot
    });

    // Adjust total to match exactly totalMinutes
    let diff = totalMinutes - allocatedMinutes.reduce((a, b) => a + b, 0);
    let attempts = 0;
    while (diff !== 0 && attempts < 100) {
        attempts++;
        const sign = Math.sign(diff);
        // Distribute diff in 5 minute increments to largest slots
        const targetIdx = allocatedMinutes.indexOf(Math.max(...allocatedMinutes));
        allocatedMinutes[targetIdx] += sign * 5;
        diff -= sign * 5;
    }

    // Construct timeslot strings
    let currentMin = startHour * 60 + startMin;
    const slots = [];

    for (let i = 0; i < allocatedMinutes.length; i++) {
        const duration = allocatedMinutes[i];

        // Add a 45-minute lunch break after about 3 hours of study
        if (i === 2) {
            currentMin += 45;
        }

        const startStr = formatTime(currentMin);
        const endStr = formatTime(currentMin + duration);
        slots.push({
            time: `${startStr} - ${endStr}`,
            duration: duration
        });
        currentMin += duration + 15; // 15 mins break between tasks
    }

    return slots;
}

// Helper to get specific topic for a given day in Phase 1
function getTopicForDay(subject, dayNum) {
    if (dayNum < 1 || dayNum > 30) return "";

    const oddIndex = Math.floor((dayNum - 1) / 2); // 0 to 14
    const evenIndex = Math.floor(dayNum / 2) - 1; // 0 to 14

    if (subject === 'tarih') {
        if (dayNum % 2 === 0) return ""; // Tarih on Odd Days only
        const topics = [
            "İslamiyet Öncesi Türk Tarihi",
            "İlk Türk İslam Devletleri",
            "Osmanlı Devleti Kuruluş ve Yükselme Dönemi",
            "Osmanlı Devleti Duraklama, Gerileme ve Dağılma",
            "Osmanlı Kültür ve Medeniyeti",
            "20. Yüzyılda Osmanlı Devleti (Savaşlar & Dağılma)",
            "Kurtuluş Savaşı Hazırlık Dönemi",
            "Kurtuluş Savaşı Muharebeler ve Antlaşmalar",
            "Atatürk İlke ve İnkılapları",
            "Atatürk Dönemi Türk Dış Politikası",
            "Çağdaş Türk ve Dünya Tarihi"
        ];
        return topics[oddIndex] || "Genel Tekrar & Soru Çözümü";
    }

    if (subject === 'cografya') {
        if (dayNum % 2 !== 0) return ""; // Coğrafya on Even Days only
        const topics = [
            "Türkiye'nin Coğrafi Konumu ve Etkileri",
            "Türkiye'nin Fiziki Özellikleri (Yerşekilleri, Dağlar, Ovalar)",
            "Türkiye'nin İklimi, Toprak Yapısı ve Bitki Örtüsü",
            "Türkiye'de Nüfus, Göçler ve Yerleşme",
            "Türkiye'de Tarım, Hayvancılık ve Ormancılık",
            "Türkiye'de Madenler ve Enerji Kaynakları",
            "Türkiye'de Sanayi, Ulaşım ve Ticaret",
            "Türkiye'de Turizm ve Coğrafi Bölgelerin Özellikleri"
        ];
        return topics[evenIndex] || "Genel Tekrar & Soru Çözümü";
    }

    if (subject === 'vatandaslik') {
        if (dayNum % 2 === 0) return ""; // Vatandaşlık on Odd Days only
        const topics = [
            "Hukukun Temel Kavramları",
            "Devlet Türleri ve Hükümet Sistemleri",
            "Anayasa Tarihi ve 1982 Anayasası Temel Esaslar",
            "Temel Haklar ve Ödevler",
            "Yasama Organı (TBMM)",
            "Yürütme Organı (Cumhurbaşkanı & Kabine)",
            "Yargı Organı (Yüksek Mahkemeler, HSK)",
            "İdare Hukuku (Devlet İdari Yapısı)"
        ];
        return topics[oddIndex] || "Genel Tekrar & Soru Çözümü";
    }

    if (subject === 'geometri') {
        if (dayNum % 2 !== 0) return ""; // Geometri Konu on Even Days only
        const topics = [
            "Doğruda ve Üçgende Açılar",
            "Özel Üçgenler (Dik, İkizkenar, Eşkenar)",
            "Üçgende Açıortay, Kenarortay ve Benzerlik",
            "Üçgende Alan",
            "Çokgenler ve Dörtgenler",
            "Çember ve Daire",
            "Analitik Geometri",
            "Katı Cisimler"
        ];
        return topics[evenIndex] || "Genel Tekrar & Soru Çözümü";
    }

    return "";
}

// Routine template generator by day index
function getDaySchedule(dayNum) {
    const H = appState.dailyStudyTargetHours || 7;

    if (dayNum >= 1 && dayNum <= 30) {
        const startHour = 8;
        const startMin = 30;
        const weights = [1, 2, 1.5, 1.5, 1];
        const slots = allocateTimeSlots(weights, H, startHour, startMin);

        if (dayNum % 2 !== 0) { // Odd Day
            const tarihTopic = getTopicForDay('tarih', dayNum);
            const vatandaslikTopic = getTopicForDay('vatandaslik', dayNum);

            return [
                { time: slots[0].time, title: "Türkçe Soru Çözümü", desc: `Paragraf ve dil bilgisi pratik (${slots[0].duration} dk)` },
                { time: slots[1].time, title: "Tarih Konu & Soru", desc: `Konu: ${tarihTopic} | Çalışma ve soru çözümü (${slots[1].duration} dk)`, subject: "tarih" },
                { time: slots[2].time, title: "Matematik Soru Çözümü", desc: `Problem ve sayılar pratik (${slots[2].duration} dk)` },
                { time: slots[3].time, title: "Vatandaşlık Konu Okuması", desc: `Konu: ${vatandaslikTopic} | Kavram ve anayasa okuma (${slots[3].duration} dk)`, subject: "vatandaslik" },
                { time: slots[4].time, title: "Günlük Tekrar ve Hata Analizi", desc: `Bugünün yanlış yapılan sorularını çözme (${slots[4].duration} dk)` }
            ];
        } else { // Even Day
            const cografyaTopic = getTopicForDay('cografya', dayNum);
            const geometriTopic = getTopicForDay('geometri', dayNum);

            return [
                { time: slots[0].time, title: "Türkçe Soru Çözümü", desc: `Dil bilgisi ve paragraf pratik (${slots[0].duration} dk)` },
                { time: slots[1].time, title: "Coğrafya Konu & Soru", desc: `Konu: ${cografyaTopic} | Harita çalışması ve soru (${slots[1].duration} dk)`, subject: "cografya" },
                { time: slots[2].time, title: "Matematik & Geometri Soru Çözümü", desc: `Geometri ve matematik soru pratik (${slots[2].duration} dk)` },
                { time: slots[3].time, title: "Geometri Konu Çalışması", desc: `Konu: ${geometriTopic} | Formüller ve ispatlar (${slots[3].duration} dk)`, subject: "geometri" },
                { time: slots[4].time, title: "Günlük Tekrar ve Hata Analizi", desc: `Bugünün yanlış yapılan sorularını çözme (${slots[4].duration} dk)` }
            ];
        }
    } else if (dayNum >= 31 && dayNum <= 60) { // Phase 2: Branş Denemeleri
        const startHour = 8;
        const startMin = 30;
        const weights = [1, 2, 1.5, 1.5, 1];
        const slots = allocateTimeSlots(weights, H, startHour, startMin);

        if (dayNum % 2 !== 0) { // Odd Day
            return [
                { time: slots[0].time, title: "Türkçe + Geometri Karma Soru", desc: `Zamana karşı 30 Paragraf + 15 Geometri (${slots[0].duration} dk)` },
                { time: slots[1].time, title: "Tarih Branş Denemesi & Tekrar", desc: `1 Branş denemesi çöz, eksik konu oku (${slots[1].duration} dk)`, subject: "tarih" },
                { time: slots[2].time, title: "Matematik Soru Çözümü", desc: `Zor problem tipleri ve pratik (${slots[2].duration} dk)` },
                { time: slots[3].time, title: "Vatandaşlık Soru & Tekrar", desc: `Hukuk soru çözümü ve anayasa tekrar (${slots[3].duration} dk)`, subject: "vatandaslik" },
                { time: slots[4].time, title: "GKGY Karma Soru Kampı", desc: `Zayıf konulara özel soru avı (${slots[4].duration} dk)` }
            ];
        } else { // Even Day
            return [
                { time: slots[0].time, title: "Türkçe + Geometri Karma Soru", desc: `Zamana karşı 30 Paragraf + 15 Geometri (${slots[0].duration} dk)` },
                { time: slots[1].time, title: "Coğrafya Branş Denemesi & Harita", desc: `1 Branş denemesi + Dilsiz harita çalışması (${slots[1].duration} dk)`, subject: "cografya" },
                { time: slots[2].time, title: "Matematik Soru Çözümü", desc: `Zor problem tipleri ve pratik (${slots[2].duration} dk)` },
                { time: slots[3].time, title: "Geometri Soru & Tekrar", desc: `Geometri soru çözümü ve formül tekrar (${slots[3].duration} dk)`, subject: "geometri" },
                { time: slots[4].time, title: "GKGY Karma Soru Kampı", desc: `Zayıf konulara özel soru avı (${slots[4].duration} dk)` }
            ];
        }
    } else { // Phase 3: Deneme Marathon (Days 61 to 85)
        const examBaseMinutes = 15 + 130 + 90; // 235 minutes (~3.9 hours)
        const remainingMinutes = Math.max(60, H * 60 - examBaseMinutes);

        const mathMinutes = Math.round((remainingMinutes * 0.6) / 5) * 5;
        const gkMinutes = remainingMinutes - mathMinutes;

        return [
            { time: "10:00 - 10:15", title: "Sınav Masası Hazırlığı", desc: "Optik form, kalem ve sessiz ortamı organize et (15 dk)" },
            { time: "10:15 - 12:25", title: "KPSS GKGY Tam Deneme Sınavı", desc: "Gerçek sınav süresiyle kesintisiz deneme çözümü (130 dk)" },
            { time: "14:00 - 15:30", title: "Detaylı Deneme Analizi", desc: "Yanlış ve boş soruların çözümlerini öğren ve kaydet (90 dk)" },
            { time: `16:00 - ${formatTime(960 + mathMinutes)}`, title: "Matematik & Geometri Soru Çözümü", desc: `Analiz sonuçlarına göre özel soru çözümü (${mathMinutes} dk)` },
            { time: `${formatTime(1140)} - ${formatTime(1140 + gkMinutes)}`, title: "Tarih + Coğrafya + Vatandaşlık Kampı", desc: `Tekrar notları ve hızlı branş denemesi (${gkMinutes} dk)` }
        ];
    }
}

// --- INIT APP ---
window.addEventListener('DOMContentLoaded', () => {
    loadState();

    // Instantiate and initialize the study module
    window.studyModule = new StudyModule();
    window.studyModule.init();

    initNavigation();
    initSubjectTabs();
    initSettingsOptions();
    renderDashboard();
    renderTimeline();
    renderTopics();
    renderStats();
    renderBadges();
});

// --- LOCAL STORAGE FUNCTIONS ---
function saveState() {
    localStorage.setItem('kpss_tracker_state', JSON.stringify(appState));
}

function loadState() {
    const saved = localStorage.getItem('kpss_tracker_state');
    if (saved) {
        try {
            appState = JSON.parse(saved);
            // Ensure compatibility for newly added subjects
            if (!appState.completedTopics) {
                appState.completedTopics = {};
            }
            ['tarih', 'cografya', 'vatandaslik', 'turkce', 'matematik', 'geometri'].forEach(sub => {
                if (!appState.completedTopics[sub]) {
                    appState.completedTopics[sub] = {};
                }
            });
            // Ensure compatibility for studyTime stopwatch tracking
            if (!appState.studyTime) {
                appState.studyTime = {};
            }
            if (appState.dailyStudyTargetHours === undefined) {
                appState.dailyStudyTargetHours = 7;
            }
            if (!appState.badges) {
                appState.badges = [];
            }
        } catch (e) {
            console.error("State loading error, resetting storage", e);
        }
    }
}

// --- NAVIGATION LOGIC ---
function initNavigation() {
    const navItems = document.querySelectorAll('.app-nav .nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');

            const tabId = item.getAttribute('data-tab');
            document.querySelectorAll('.tab-pane').forEach(pane => {
                pane.classList.remove('active');
            });
            document.getElementById(tabId).classList.add('active');

            // Scroll back to top on tab change
            document.getElementById('app-content').scrollTop = 0;

            // Re-render target content if needed
            if (tabId === 'tab-dashboard') renderDashboard();
            if (tabId === 'tab-timeline') renderTimeline();
            if (tabId === 'tab-topics') renderTopics();
            if (tabId === 'tab-timer' && window.studyModule) {
                window.studyModule.renderStudyBreakdown();
            }
            if (tabId === 'tab-questions') renderStats();
        });
    });
}

// --- SUBJECT TABS LOGIC ---
function initSubjectTabs() {
    const subButtons = document.querySelectorAll('.sub-toggle-btn');
    subButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            subButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const targetId = btn.getAttribute('data-target');
            document.querySelectorAll('.subject-topics-content').forEach(content => {
                content.classList.remove('active-content');
            });
            document.getElementById(targetId).classList.add('active-content');
        });
    });
}

// --- SETTINGS INITIALIZER ---
function initSettingsOptions() {
    const select = document.getElementById('active-day-select');
    select.innerHTML = '';
    for (let i = 1; i <= 85; i++) {
        const opt = document.createElement('option');
        opt.value = i;
        opt.textContent = `${i}. Gün`;
        select.appendChild(opt);
    }

    // Bind change events
    document.getElementById('user-name-input').addEventListener('input', (e) => {
        appState.userName = e.target.value || "Ahmet";
        saveState();
    });

    document.getElementById('daily-target-input').addEventListener('input', (e) => {
        appState.dailyQuestionTarget = parseInt(e.target.value) || 120;
        saveState();
    });

    const studyHoursInput = document.getElementById('daily-study-hours-input');
    if (studyHoursInput) {
        studyHoursInput.value = appState.dailyStudyTargetHours || 7;
        studyHoursInput.addEventListener('input', (e) => {
            appState.dailyStudyTargetHours = parseInt(e.target.value) || 7;
            saveState();
            renderDashboard();
        });
    }

    select.value = appState.currentDay;
    select.addEventListener('change', (e) => {
        appState.currentDay = parseInt(e.target.value);
        saveState();
        showToast(`Mevcut gün ${appState.currentDay}. Gün olarak güncellendi!`);
    });

    const apiKeyInput = document.getElementById('gemini-api-key-input');
    if (apiKeyInput) {
        apiKeyInput.value = appState.geminiApiKey || '';
        apiKeyInput.addEventListener('input', (e) => {
            appState.geminiApiKey = e.target.value.trim();
            saveState();
        });
    }
}

// --- RENDER FUNCTIONS ---

// Toast Alert Helper
function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2500);
}

// Render Dashboard
function renderDashboard() {
    document.getElementById('header-countdown').textContent = 86 - appState.currentDay;
    document.getElementById('welcome-text').textContent = `İyi Çalışmalar, ${appState.userName}!`;
    document.getElementById('welcome-subtitle').textContent = `Bugün 85 günlük maratonun ${appState.currentDay}. günündesin. Haydi başlayalım!`;

    // Phase calculation
    let phaseText = "";
    if (appState.currentDay <= 30) phaseText = "Evre 1: Konu Ağırlıklı";
    else if (appState.currentDay <= 60) phaseText = "Evre 2: Tekrar & Hızlanma";
    else phaseText = "Evre 3: Deneme Kampı";
    document.getElementById('current-phase-badge').textContent = phaseText;

    // Calc Overall Progress
    const totalDays = 85;
    const completedDaysCount = Object.keys(appState.completedTasks).filter(day => {
        const schedule = getDaySchedule(parseInt(day));
        const completed = appState.completedTasks[day] || [];
        return completed.length === schedule.length;
    }).length;
    const overallPercent = ((completedDaysCount / totalDays) * 100).toFixed(1);
    document.getElementById('overall-progress-bar').style.width = `${Math.max(1.5, parseFloat(overallPercent))}%`;
    document.getElementById('overall-progress-percent').textContent = `${overallPercent}%`;

    // Solve Question Data for Current Day
    const qData = appState.solvedQuestions[appState.currentDay] || { turkce: 0, matematik: 0, geometri: 0, tarih: 0, cografya: 0, vatandaslik: 0 };
    const totalToday = (qData.turkce || 0) + (qData.matematik || 0) + (qData.geometri || 0) + (qData.tarih || 0) + (qData.cografya || 0) + (qData.vatandaslik || 0);
    document.getElementById('today-total-questions').textContent = `${totalToday} / ${appState.dailyQuestionTarget}`;

    // Quick question label counters
    document.getElementById('quick-q-turkce').textContent = qData.turkce;
    document.getElementById('quick-q-matematik').textContent = qData.matematik;
    document.getElementById('quick-q-geometri').textContent = qData.geometri;
    document.getElementById('quick-q-tarih').textContent = qData.tarih;
    document.getElementById('quick-q-cografya').textContent = qData.cografya;
    document.getElementById('quick-q-vatandaslik').textContent = qData.vatandaslik;

    // Render Today's tasks list
    const schedule = getDaySchedule(appState.currentDay);
    const completedIndices = appState.completedTasks[appState.currentDay] || [];
    const listContainer = document.getElementById('today-routine-list');
    listContainer.innerHTML = '';

    let studyTimeEntry = appState.studyTime ? appState.studyTime[appState.currentDay] : 0;
    let totalMinutes = 0;
    if (studyTimeEntry) {
        if (typeof studyTimeEntry === 'number') {
            totalMinutes = studyTimeEntry;
        } else {
            totalMinutes = studyTimeEntry.total || 0;
        }
    }
    schedule.forEach((task, index) => {
        const isDone = completedIndices.includes(index);

        // Calc studied time
        if (isDone) {
            // approximation of task minutes
            const timeParts = task.time.split(" - ");
            if (timeParts.length === 2) {
                const parseMin = (tStr) => {
                    const [h, m] = tStr.split(":").map(Number);
                    return h * 60 + m;
                };
                totalMinutes += (parseMin(timeParts[1]) - parseMin(timeParts[0]));
            } else {
                totalMinutes += 60; // default 1 hour
            }
        }

        const itemDiv = document.createElement('div');
        itemDiv.className = `routine-item ${isDone ? 'completed' : ''}`;
        itemDiv.innerHTML = `
            <div class="routine-item-info">
                <div class="time-slot">${task.time}</div>
                <div class="routine-title-desc">
                    <span class="routine-title">${task.title}</span>
                    <span class="routine-desc">${task.desc}</span>
                </div>
            </div>
            <div class="routine-checkbox" onclick="toggleTask(${appState.currentDay}, ${index})">
                <i class="fa-solid fa-check"></i>
            </div>
        `;
        listContainer.appendChild(itemDiv);
    });

    document.getElementById('today-study-time').textContent = totalMinutes > 0 ? `${totalMinutes} dk` : "0 dk";
    if (window.studyModule) window.studyModule.renderStudyBreakdown();
}

// Toggle task item completion status
window.toggleTask = function (dayNum, taskIndex) {
    if (!appState.completedTasks[dayNum]) {
        appState.completedTasks[dayNum] = [];
    }
    const idx = appState.completedTasks[dayNum].indexOf(taskIndex);
    if (idx > -1) {
        appState.completedTasks[dayNum].splice(idx, 1);
    } else {
        appState.completedTasks[dayNum].push(taskIndex);
    }
    saveState();
    renderDashboard();

    // Check if day completed and trigger confetti & badge
    const schedule = getDaySchedule(dayNum);
    if (appState.completedTasks[dayNum].length === schedule.length && schedule.length > 0) {
        triggerConfetti();
        showToast("Tebrikler! Bugünün tüm görevlerini başarıyla tamamladın! 🎉");
        checkAndUnlockBadge('badge_disiplin');
        checkSeriesAchievements();
    }
    // Maratoncu: program görevleri tamamlandıkça süreyi kontrol et
    checkStudyTimeAchievements(0, false);
    checkQuestionAchievements();
}

// Adjust daily questions fast counters
window.adjustQuestions = function (subject, value) {
    const day = appState.currentDay;
    if (!appState.solvedQuestions[day]) {
        appState.solvedQuestions[day] = { turkce: 0, matematik: 0, geometri: 0, tarih: 0, cografya: 0, vatandaslik: 0 };
    }
    const newVal = Math.max(0, (appState.solvedQuestions[day][subject] || 0) + value);
    appState.solvedQuestions[day][subject] = newVal;
    saveState();
    checkQuestionAchievements();
    renderDashboard();
}

// Render Timeline / Calendar
let activeTimelineFilter = 'all';
window.filterDays = function (filter) {
    activeTimelineFilter = filter;
    document.querySelectorAll('.day-filter-bar .filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    const clickedBtn = Array.from(document.querySelectorAll('.day-filter-bar .filter-btn')).find(b =>
        b.getAttribute('onclick').includes(filter)
    );
    if (clickedBtn) clickedBtn.classList.add('active');
    renderTimeline();
}

function renderTimeline() {
    const grid = document.getElementById('days-grid');
    grid.innerHTML = '';

    for (let i = 1; i <= 85; i++) {
        // Apply filter
        if (activeTimelineFilter === 'phase1' && i > 30) continue;
        if (activeTimelineFilter === 'phase2' && (i <= 30 || i > 60)) continue;
        if (activeTimelineFilter === 'phase3' && i <= 60) continue;

        const schedule = getDaySchedule(i);
        const completed = appState.completedTasks[i] || [];
        const isCompletedDay = completed.length === schedule.length && schedule.length > 0;
        const isActiveDay = appState.currentDay === i;

        const block = document.createElement('div');
        block.className = `day-block ${isCompletedDay ? 'completed-day' : ''} ${isActiveDay ? 'active-day' : ''}`;
        block.onclick = () => openDayModal(i);

        block.innerHTML = `
            <span class="day-num">${i}</span>
            <span class="day-lbl">GÜN</span>
            <div class="day-status-dot"></div>
        `;
        grid.appendChild(block);
    }
}

// Render Topic Tracker
function renderTopics() {
    Object.keys(TOPICS_DATA).forEach(subject => {
        const listContainer = document.getElementById(`${subject}-topics-list`);
        listContainer.innerHTML = '';

        let checkedCount = 0;
        const topics = TOPICS_DATA[subject];

        topics.forEach(topic => {
            const status = appState.completedTopics[subject][topic.id] || { studied: false, summary: false, questions: false };

            const card = document.createElement('div');
            card.className = 'topic-card';

            // Increment total completions
            if (status.studied && status.summary && status.questions) {
                checkedCount++;
            }

            card.innerHTML = `
                <div class="topic-header-row">
                    <span class="topic-title">${topic.title}</span>
                </div>
                <div class="topic-checkboxes">
                    <div class="action-badge topics-${subject}-badge ${status.studied ? 'checked' : ''}" 
                         onclick="toggleTopicAction('${subject}', '${topic.id}', 'studied')">
                        <i class="fa-solid ${status.studied ? 'fa-circle-check' : 'fa-circle'}"></i> Konu Çalışıldı
                    </div>
                    <div class="action-badge topics-${subject}-badge ${status.summary ? 'checked' : ''}" 
                         onclick="toggleTopicAction('${subject}', '${topic.id}', 'summary')">
                        <i class="fa-solid ${status.summary ? 'fa-circle-check' : 'fa-circle'}"></i> Özet Çıkarıldı
                    </div>
                    <div class="action-badge topics-${subject}-badge ${status.questions ? 'checked' : ''}" 
                         onclick="toggleTopicAction('${subject}', '${topic.id}', 'questions')">
                        <i class="fa-solid ${status.questions ? 'fa-circle-check' : 'fa-circle'}"></i> 100 Soru Çözüldü
                    </div>
                </div>
            `;
            listContainer.appendChild(card);
        });

        // Update subject progress
        const percent = topics.length > 0 ? Math.round((checkedCount / topics.length) * 100) : 0;
        document.getElementById(`${subject}-progress-bar`).style.width = `${percent}%`;
        document.getElementById(`${subject}-progress-text`).textContent = `${checkedCount}/${topics.length} Konu`;
    });
}

window.toggleTopicAction = function (subject, topicId, action) {
    if (!appState.completedTopics[subject][topicId]) {
        appState.completedTopics[subject][topicId] = { studied: false, summary: false, questions: false };
    }
    appState.completedTopics[subject][topicId][action] = !appState.completedTopics[subject][topicId][action];
    saveState();
    renderTopics();
    checkTopicMasteryBadges();
}

// --- ACHIEVEMENTS & AI STUDY COACH SYSTEM ---
const BADGES_LIST = [
    // Zaman bazlı
    { id: "badge_sabah",    name: "Sabah Şekeri",      desc: "Sabah 05:00-09:00 arası 30+ dk çalış.",          icon: "fa-mug-hot" },
    { id: "badge_gece",    name: "Gece Kuşu",          desc: "Gece 23:00-04:00 arası 30+ dk çalış.",           icon: "fa-moon" },
    { id: "badge_maraton", name: "Maratoncu",           desc: "Bir günde toplam 4+ saat (240 dk) çalış.",        icon: "fa-bolt" },
    { id: "badge_sprint",  name: "Sprint Ustası",       desc: "Bir günde toplam 6+ saat (360 dk) çalış.",        icon: "fa-stopwatch" },
    { id: "badge_ultra",   name: "Ultra Çalışan",       desc: "Bir günde toplam 8+ saat (480 dk) çalış.",        icon: "fa-fire-flame-curved" },
    // Program bazlı
    { id: "badge_disiplin", name: "Disiplin Abidesi",  desc: "Günün tüm ders programını tamamla.",              icon: "fa-circle-check" },
    { id: "badge_serisi3", name: "3 Günlük Seri",       desc: "3 gün üst üste tüm programı tamamla.",            icon: "fa-calendar-check" },
    { id: "badge_serisi7", name: "Haftalık Demir",       desc: "7 gün üst üste tüm programı tamamla.",            icon: "fa-crown" },
    // Soru bazlı
    { id: "badge_canavar", name: "Soru Canavarı",       desc: "Bir günde 150+ soru çöz.",                       icon: "fa-fire" },
    { id: "badge_elite",   name: "Elite Çözücü",        desc: "Bir günde 250+ soru çöz.",                       icon: "fa-star" },
    { id: "badge_sor500",  name: "Soru Fabrikası",      desc: "Toplam 500+ soru çöz.",                          icon: "fa-industry" },
    { id: "badge_sor2500", name: "Soru Savaşçısı",      desc: "Toplam 2500+ soru çöz.",                         icon: "fa-shield-halved" },
    // Konu bazlı
    { id: "badge_tarih",   name: "Tarih Ustası",        desc: "Tüm Tarih konularını tamamla.",                  icon: "fa-landmark" },
    { id: "badge_cografya", name: "Coğrafya Ustası",   desc: "Tüm Coğrafya konularını tamamla.",               icon: "fa-earth-europe" },
    // Genel ilerleme
    { id: "badge_gun30",   name: "30. Günde",           desc: "85 günlük yolculuğun 30. gününe ulaş.",          icon: "fa-rocket" },
];

function checkAndUnlockBadge(badgeId) {
    if (!appState.badges) appState.badges = [];
    if (appState.badges.includes(badgeId)) return;

    appState.badges.push(badgeId);
    saveState();

    triggerConfetti();
    const badge = BADGES_LIST.find(b => b.id === badgeId);
    const badgeName = badge ? badge.name : badgeId;
    showToast(`🏆 YENİ ROZET KAZANILDI: "${badgeName}"!`);

    renderBadges();
}

function renderBadges() {
    const container = document.getElementById('badges-grid');
    if (!container) return;

    const unlocked = appState.badges || [];
    container.innerHTML = '';

    BADGES_LIST.forEach(b => {
        const isUnlocked = unlocked.includes(b.id);
        const card = document.createElement('div');
        card.className = `badge-card ${isUnlocked ? 'unlocked' : 'locked'}`;
        card.innerHTML = `
            <div class="badge-icon-wrap">
                <i class="fa-solid ${b.icon}"></i>
            </div>
            <span class="badge-title">${b.name}</span>
            <span class="badge-desc">${b.desc}</span>
            <span class="badge-status">${isUnlocked ? 'Kazanıldı' : 'Kilitli'}</span>
        `;
        container.appendChild(card);
    });
}



function checkStudyTimeAchievements(minutesAdded, isBreak = false) {
    if (isBreak) return;
    if (minutesAdded <= 0) return;

    const now = new Date();
    const hr = now.getHours();

    if (hr >= 5 && hr < 9 && minutesAdded >= 30) {
        checkAndUnlockBadge('badge_sabah');
    }

    if ((hr >= 23 || hr < 4) && minutesAdded >= 30) {
        checkAndUnlockBadge('badge_gece');
    }

    // Toplam günlük çalışma süresi: kayıtlı + tamamlanan program görevleri
    const day = appState.currentDay;
    let totalMinutes = 0;
    const todayData = appState.studyTime ? appState.studyTime[day] : null;
    if (todayData) {
        totalMinutes = typeof todayData === 'number' ? todayData : (todayData.total || 0);
    }
    // Tamamlanan program görevlerinden dakika ekle
    const schedule = getDaySchedule(day);
    const completedIndices = appState.completedTasks[day] || [];
    schedule.forEach((task, index) => {
        if (completedIndices.includes(index)) {
            const parts = task.time.split(' - ');
            if (parts.length === 2) {
                const toMin = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
                totalMinutes += toMin(parts[1]) - toMin(parts[0]);
            } else {
                totalMinutes += 60;
            }
        }
    });

    if (totalMinutes >= 240) checkAndUnlockBadge('badge_maraton');
    if (totalMinutes >= 360) checkAndUnlockBadge('badge_sprint');
    if (totalMinutes >= 480) checkAndUnlockBadge('badge_ultra');
}


function checkQuestionAchievements() {
    const day = appState.currentDay;
    const qData = appState.solvedQuestions[day];
    if (qData) {
        const total = (qData.turkce || 0) + (qData.matematik || 0) + (qData.geometri || 0) + (qData.tarih || 0) + (qData.cografya || 0) + (qData.vatandaslik || 0);
        if (total >= 150) checkAndUnlockBadge('badge_canavar');
        if (total >= 250) checkAndUnlockBadge('badge_elite');
    }

    // Toplam soru sayısı tüm günler
    let grandTotal = 0;
    Object.values(appState.solvedQuestions || {}).forEach(d => {
        grandTotal += (d.turkce || 0) + (d.matematik || 0) + (d.geometri || 0) + (d.tarih || 0) + (d.cografya || 0) + (d.vatandaslik || 0);
    });
    if (grandTotal >= 500)  checkAndUnlockBadge('badge_sor500');
    if (grandTotal >= 2500) checkAndUnlockBadge('badge_sor2500');

    // İlerleme rozeti
    if (appState.currentDay >= 30) checkAndUnlockBadge('badge_gun30');
}

function checkSeriesAchievements() {
    // Ardışık gün seri kontrolü
    const day = appState.currentDay;
    let streak = 0;
    for (let d = day; d >= 1; d--) {
        const sched = getDaySchedule(d);
        const comp = appState.completedTasks[d] || [];
        if (sched.length > 0 && comp.length === sched.length) {
            streak++;
        } else {
            break;
        }
    }
    if (streak >= 3) checkAndUnlockBadge('badge_serisi3');
    if (streak >= 7) checkAndUnlockBadge('badge_serisi7');
}

function checkTopicMasteryBadges() {
    if (!appState.completedTopics) return;
    const tarihTopics = TOPICS_DATA['tarih'] || [];
    const cografyaTopics = TOPICS_DATA['cografya'] || [];
    const allTarih = tarihTopics.every(t => {
        const s = appState.completedTopics['tarih']?.[t.id];
        return s && s.studied && s.summary && s.questions;
    });
    const allCografya = cografyaTopics.every(t => {
        const s = appState.completedTopics['cografya']?.[t.id];
        return s && s.studied && s.summary && s.questions;
    });
    if (allTarih && tarihTopics.length > 0) checkAndUnlockBadge('badge_tarih');
    if (allCografya && cografyaTopics.length > 0) checkAndUnlockBadge('badge_cografya');
}

// Render Stats tab
function renderStats() {
    const qData = appState.solvedQuestions[appState.currentDay] || { turkce: 0, matematik: 0, geometri: 0, tarih: 0, cografya: 0, vatandaslik: 0 };
    const totalToday = (qData.turkce || 0) + (qData.matematik || 0) + (qData.geometri || 0) + (qData.tarih || 0) + (qData.cografya || 0) + (qData.vatandaslik || 0);

    document.getElementById('stats-total-today').textContent = totalToday;
    document.getElementById('stats-daily-target').textContent = `${appState.dailyQuestionTarget} Soru`;

    // Circular SVG Progress calculation
    const circle = document.getElementById('weekly-goal-circle');
    const radius = circle.r.baseVal.value;
    const circumference = 2 * Math.PI * radius; // 251.2
    circle.style.strokeDasharray = `${circumference} ${circumference}`;

    const percentage = Math.min(100, (totalToday / appState.dailyQuestionTarget) * 100);
    const offset = circumference - (percentage / 100) * circumference;
    circle.style.strokeDashoffset = offset;

    // Weekly Bar Chart: past 7 days up to current day
    const chart = document.getElementById('weekly-bar-chart');
    chart.innerHTML = '';

    const maxValForChart = 200; // base scale

    for (let i = Math.max(1, appState.currentDay - 6); i <= appState.currentDay; i++) {
        const dayQ = appState.solvedQuestions[i] || { turkce: 0, matematik: 0, geometri: 0, tarih: 0, cografya: 0, vatandaslik: 0 };
        const total = (dayQ.turkce || 0) + (dayQ.matematik || 0) + (dayQ.geometri || 0) + (dayQ.tarih || 0) + (dayQ.cografya || 0) + (dayQ.vatandaslik || 0);

        const pctHeight = Math.min(100, Math.max(5, (total / maxValForChart) * 100));

        const barWrap = document.createElement('div');
        barWrap.className = 'chart-bar-wrap';
        barWrap.innerHTML = `
            <span class="bar-val">${total}</span>
            <div class="bar-fill" style="height: ${pctHeight}%;"></div>
            <span class="bar-day-label">${i}. Gün</span>
        `;
        chart.appendChild(barWrap);
    }

    // History Log List
    const logList = document.getElementById('history-log-list');
    logList.innerHTML = '';

    let daysWithData = Object.keys(appState.solvedQuestions).map(Number).sort((a, b) => b - a);
    if (daysWithData.length === 0) {
        logList.innerHTML = '<div style="text-align:center; padding: 20px; color: var(--text-muted); font-size: 0.8rem;">Henüz soru verisi girilmemiş.</div>';
    } else {
        daysWithData.forEach(day => {
            const dayQ = appState.solvedQuestions[day];
            const total = (dayQ.turkce || 0) + (dayQ.matematik || 0) + (dayQ.geometri || 0) + (dayQ.tarih || 0) + (dayQ.cografya || 0) + (dayQ.vatandaslik || 0);

            const isCompletedGoal = total >= appState.dailyQuestionTarget;

            const item = document.createElement('div');
            item.className = 'log-item';
            item.innerHTML = `
                <span class="log-day">${day}. Gün</span>
                <span class="log-q-count">${total} Soru Çözüldü</span>
                <span class="log-status-badge ${isCompletedGoal ? 'success' : 'warning'}">
                    ${isCompletedGoal ? 'Hedef Aşıldı' : 'Hedef Altında'}
                </span>
            `;
            logList.appendChild(item);
        });
    }
    renderBadges();
}


// --- MODAL DAY DETAILS DIALOG ---
let activeModalDay = null;
window.openDayModal = function (dayNum) {
    activeModalDay = dayNum;
    document.getElementById('modal-day-title').textContent = `${dayNum}. Gün Çalışma Programı`;

    // Render Day schedule in modal
    const schedule = getDaySchedule(dayNum);
    const completedIndices = appState.completedTasks[dayNum] || [];
    const list = document.getElementById('modal-routine-list');
    list.innerHTML = '';

    schedule.forEach((task, idx) => {
        const isDone = completedIndices.includes(idx);
        const item = document.createElement('div');
        item.className = 'modal-routine-item';
        item.innerHTML = `
            <div style="flex: 1; padding-right: 12px;">
                <div class="time-slot" style="display:inline-block; margin-right:8px; margin-bottom: 4px;">${task.time}</div>
                <div style="display: flex; flex-direction: column; gap: 2px;">
                    <span class="item-text" style="font-weight: 600; font-size: 0.85rem; color: var(--text-primary);">${task.title}</span>
                    <span class="item-desc" style="font-size: 0.72rem; color: var(--text-secondary); line-height: 1.3;">${task.desc}</span>
                </div>
            </div>
            <div class="routine-checkbox" onclick="toggleModalTask(${idx}, this)">
                <i class="fa-solid fa-check" style="color: ${isDone ? '#101216' : 'transparent'}"></i>
            </div>
        `;
        if (isDone) {
            item.querySelector('.routine-checkbox').style.backgroundColor = 'var(--color-cografya)';
            item.querySelector('.routine-checkbox').style.borderColor = 'var(--color-cografya)';
        }
        list.appendChild(item);
    });

    // Render Q inputs
    const q = appState.solvedQuestions[dayNum] || { turkce: 0, matematik: 0, geometri: 0, tarih: 0, cografya: 0, vatandaslik: 0 };
    const inputs = document.getElementById('modal-q-inputs');
    inputs.innerHTML = `
        <div class="modal-q-input-wrap">
            <label>Türkçe</label>
            <input type="number" id="mq-turkce" value="${q.turkce}" min="0">
        </div>
        <div class="modal-q-input-wrap">
            <label>Matematik</label>
            <input type="number" id="mq-matematik" value="${q.matematik}" min="0">
        </div>
        <div class="modal-q-input-wrap">
            <label>Geometri</label>
            <input type="number" id="mq-geometri" value="${q.geometri}" min="0">
        </div>
        <div class="modal-q-input-wrap">
            <label>Tarih</label>
            <input type="number" id="mq-tarih" value="${q.tarih}" min="0">
        </div>
        <div class="modal-q-input-wrap">
            <label>Coğrafya</label>
            <input type="number" id="mq-cografya" value="${q.cografya}" min="0">
        </div>
        <div class="modal-q-input-wrap">
            <label>Vatandaşlık</label>
            <input type="number" id="mq-vatandaslik" value="${q.vatandaslik}" min="0">
        </div>
    `;

    document.getElementById('day-modal').style.display = 'flex';
}

window.toggleModalTask = function (idx, element) {
    if (!appState.completedTasks[activeModalDay]) {
        appState.completedTasks[activeModalDay] = [];
    }
    const position = appState.completedTasks[activeModalDay].indexOf(idx);
    const icon = element.querySelector('i');
    if (position > -1) {
        appState.completedTasks[activeModalDay].splice(position, 1);
        element.style.backgroundColor = 'var(--bg-input)';
        element.style.borderColor = 'var(--border-color)';
        icon.style.color = 'transparent';
    } else {
        appState.completedTasks[activeModalDay].push(idx);
        element.style.backgroundColor = 'var(--color-cografya)';
        element.style.borderColor = 'var(--color-cografya)';
        icon.style.color = '#101216';

        const schedule = getDaySchedule(activeModalDay);
        if (appState.completedTasks[activeModalDay].length === schedule.length && schedule.length > 0) {
            checkAndUnlockBadge('badge_disiplin');
        }
    }
    saveState();
}

window.saveModalChanges = function () {
    if (!activeModalDay) return;

    // Save Q values
    if (!appState.solvedQuestions[activeModalDay]) {
        appState.solvedQuestions[activeModalDay] = {};
    }
    appState.solvedQuestions[activeModalDay].turkce = parseInt(document.getElementById('mq-turkce').value) || 0;
    appState.solvedQuestions[activeModalDay].matematik = parseInt(document.getElementById('mq-matematik').value) || 0;
    appState.solvedQuestions[activeModalDay].geometri = parseInt(document.getElementById('mq-geometri').value) || 0;
    appState.solvedQuestions[activeModalDay].tarih = parseInt(document.getElementById('mq-tarih').value) || 0;
    appState.solvedQuestions[activeModalDay].cografya = parseInt(document.getElementById('mq-cografya').value) || 0;
    appState.solvedQuestions[activeModalDay].vatandaslik = parseInt(document.getElementById('mq-vatandaslik').value) || 0;

    saveState();
    checkQuestionAchievements();
    closeModal();
    renderTimeline();
    renderDashboard();
    renderStats();
    showToast(`${activeModalDay}. Gün kayıtları güncellendi!`);
}

window.closeModal = function () {
    document.getElementById('day-modal').style.display = 'none';
    activeModalDay = null;
}


// --- IMPORT / EXPORT / RESET ---
window.exportData = function () {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(appState, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `kpss_tracker_data_day_${appState.currentDay}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
}

window.importData = function (event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (e) {
        try {
            const parsed = JSON.parse(e.target.result);
            if (parsed.userName && parsed.completedTopics) {
                appState = parsed;
                saveState();
                location.reload();
            } else {
                alert("Geçersiz yedekleme dosyası!");
            }
        } catch (error) {
            alert("Dosya okuma hatası!");
        }
    };
    reader.readAsText(file);
}

window.resetAllData = function () {
    if (confirm("Tüm çalışmanı, çözdüğün soru sayılarını ve konu ilerlemelerini sıfırlamak istediğine emin misin? Bu işlem geri alınamaz!")) {
        localStorage.removeItem('kpss_tracker_state');
        location.reload();
    }
}

// --- CONFETTI EFFECT ---
function triggerConfetti() {
    const canvas = document.createElement('canvas');
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100vw';
    canvas.style.height = '100vh';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '9999';
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particles = [];
    const colors = ['#f59e0b', '#10b981', '#3b82f6', '#ef4444', '#8b5cf6', '#c29958'];

    for (let i = 0; i < 100; i++) {
        particles.push({
            x: canvas.width / 2,
            y: canvas.height + 20,
            angle: Math.random() * Math.PI - Math.PI,
            speed: 10 + Math.random() * 12,
            radius: 4 + Math.random() * 4,
            color: colors[Math.floor(Math.random() * colors.length)],
            opacity: 1,
            gravity: 0.15,
            rotation: Math.random() * 360,
            rotationSpeed: Math.random() * 10 - 5
        });
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        let active = false;

        particles.forEach(p => {
            if (p.opacity > 0) {
                active = true;
                p.x += Math.cos(p.angle) * p.speed;
                p.y += Math.sin(p.angle) * p.speed;
                p.speed *= 0.98;
                p.y += p.gravity;
                p.opacity -= 0.008;
                p.rotation += p.rotationSpeed;

                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate(p.rotation * Math.PI / 180);
                ctx.fillStyle = p.color;
                ctx.globalAlpha = p.opacity;
                ctx.fillRect(-p.radius, -p.radius, p.radius * 2, p.radius * 2);
                ctx.restore();
            }
        });

        if (active) {
            requestAnimationFrame(animate);
        } else {
            canvas.remove();
        }
    }

    animate();
}

// --- STUDY MODULE CLASS DEFINITION ---
class StudyModule {
    constructor() {
        this.timerInterval = null;
        this.timerStartTime = 0;
        this.timerElapsedTime = 0; // in milliseconds
        this.timerIsRunning = false;

        this.sessionType = 'study'; // 'study' or 'break'

        this.countdownInterval = null;
        this.countdownPresetMinutes = 25;
        this.countdownTimeRemaining = 25 * 60; // in seconds
        this.countdownIsRunning = false;
        this.countdownTotalSecondsSpent = 0;

        this.alarmAudioInterval = null;
        this.alarmAudioCtx = null;

        // Pomodoro and Ambient Sound properties
        this.pomodoroRound = 1;
        this.ambientPlaying = null; // 'rain', 'wind', 'focus', or null
        this.audioCtx = null;
        this.audioSource = null;
        this.audioLfo = null;
        this.audioGain = null;
        this.audioOscs = [];
        this.audioFilter = null;
    }

    init() {
        this.renderPresets();
        this.updateCountdownDisplay();
        this.updateSaveButtonsVisibility();
        this.updatePomodoroRoundsDisplay();
    }

    updateSaveButtonsVisibility() {
        const displayVal = this.sessionType === 'study' ? 'inline-flex' : 'none';
        const timerSave = document.getElementById('btn-timer-save');
        const countdownSave = document.getElementById('btn-countdown-save');
        if (timerSave) timerSave.style.display = displayVal;
        if (countdownSave) countdownSave.style.display = displayVal;
    }

    renderPresets() {
        const container = document.getElementById('preset-timer-row');
        if (!container) return;

        let presets = [];
        if (this.sessionType === 'study') {
            presets = [25, 40, 60, 90];
        } else {
            presets = [5, 10, 15, 20];
        }

        let html = '';
        presets.forEach((mins) => {
            const isActive = mins === this.countdownPresetMinutes;
            html += `<button class="preset-btn ${isActive ? 'active' : ''}" onclick="studyModule.setCountdownPreset(${mins})">${mins} dk</button>`;
        });
        container.innerHTML = html;
    }

    setSessionType(type) {
        if (this.countdownIsRunning || this.timerIsRunning) {
            showToast("Lütfen önce aktif sayacı veya kronometreyi durdurun!");
            return;
        }

        this.sessionType = type;

        // Update presets according to session type
        if (type === 'study') {
            this.countdownPresetMinutes = 25;
            this.countdownTimeRemaining = 25 * 60;
        } else {
            this.countdownPresetMinutes = 5;
            this.countdownTimeRemaining = 5 * 60;
        }
        this.countdownTotalSecondsSpent = 0;

        // Toggle active buttons styling
        document.querySelectorAll('.timer-type-toggle .toggle-btn').forEach(btn => {
            btn.classList.remove('active');
        });

        if (type === 'study') {
            document.getElementById('session-type-study').classList.add('active');
            document.getElementById('subject-select-container').style.display = 'flex';
        } else {
            document.getElementById('session-type-break').classList.add('active');
            document.getElementById('subject-select-container').style.display = 'none';
        }

        this.renderPresets();
        this.updateCountdownDisplay();
        this.updateSaveButtonsVisibility();
        document.getElementById('btn-countdown-save').disabled = true;
    }

    setManualCountdownMinutes() {
        if (this.countdownIsRunning) {
            showToast("Lütfen önce çalışan geri sayımı durdurun!");
            return;
        }
        const inputEl = document.getElementById('countdown-manual-minutes');
        if (!inputEl) return;
        const mins = parseInt(inputEl.value);
        if (isNaN(mins) || mins < 1 || mins > 600) {
            showToast("Lütfen 1 ile 600 arasında geçerli bir dakika girin!");
            return;
        }

        this.countdownPresetMinutes = mins;
        this.countdownTimeRemaining = mins * 60;
        this.countdownTotalSecondsSpent = 0;

        // Remove active class from preset buttons
        document.querySelectorAll('.preset-timer-row .preset-btn').forEach(btn => {
            btn.classList.remove('active');
        });

        this.updateCountdownDisplay();
        document.getElementById('btn-countdown-save').disabled = true;
        inputEl.value = ''; // clear input
        showToast(`Geri sayım ${mins} dakika olarak ayarlandı! ⏱️`);
    }

    switchWidgetTab(tabName) {
        document.querySelectorAll('.widget-tabs .w-tab-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        const activeBtn = Array.from(document.querySelectorAll('.widget-tabs .w-tab-btn')).find(btn =>
            btn.getAttribute('onclick').includes(tabName)
        );
        if (activeBtn) activeBtn.classList.add('active');

        document.querySelectorAll('.timer-counter-card .widget-content').forEach(content => {
            content.classList.remove('active');
        });
        document.getElementById(`widget-${tabName}-content`).classList.add('active');
    }

    requestNotificationPermission() {
        if (typeof Notification !== 'undefined' && Notification.permission === 'default') {
            Notification.requestPermission();
        }
    }

    saveStudyTimeEntry(minutesToAdd) {
        const day = appState.currentDay;
        if (!appState.studyTime) appState.studyTime = {};

        let entry = appState.studyTime[day];
        if (!entry || typeof entry === 'number') {
            const oldVal = typeof entry === 'number' ? entry : 0;
            appState.studyTime[day] = {
                total: oldVal,
                turkce: 0,
                matematik: 0,
                geometri: 0,
                tarih: 0,
                cografya: 0,
                vatandaslik: 0,
                mola: 0,
                general: 0
            };
        }

        if (this.sessionType === 'break') {
            appState.studyTime[day].mola = (appState.studyTime[day].mola || 0) + minutesToAdd;
        } else {
            const subject = document.getElementById('session-subject-select').value;
            appState.studyTime[day][subject] = (appState.studyTime[day][subject] || 0) + minutesToAdd;
            appState.studyTime[day].total = (appState.studyTime[day].total || 0) + minutesToAdd;
        }

        saveState();
        checkStudyTimeAchievements(minutesToAdd, this.sessionType === 'break');
    }

    toggleTimer() {
        this.requestNotificationPermission();
        const btn = document.getElementById('btn-timer-toggle');
        const saveBtn = document.getElementById('btn-timer-save');

        if (this.timerIsRunning) {
            clearInterval(this.timerInterval);
            this.timerElapsedTime += Date.now() - this.timerStartTime;
            this.timerIsRunning = false;
            btn.innerHTML = '<i class="fa-solid fa-play"></i> Başlat';
            saveBtn.disabled = this.timerElapsedTime < 60000;
        } else {
            this.timerStartTime = Date.now();
            this.timerInterval = setInterval(() => this.updateTimerDisplay(), 100);
            this.timerIsRunning = true;
            btn.innerHTML = '<i class="fa-solid fa-pause"></i> Durdur';
            saveBtn.disabled = true;
        }
    }

    resetTimer() {
        clearInterval(this.timerInterval);
        this.timerInterval = null;
        this.timerElapsedTime = 0;
        this.timerIsRunning = false;
        document.getElementById('timer-display').textContent = '00:00:00';
        document.getElementById('btn-timer-toggle').innerHTML = '<i class="fa-solid fa-play"></i> Başlat';
        document.getElementById('btn-timer-save').disabled = true;
    }

    updateTimerDisplay() {
        const totalMs = this.timerElapsedTime + (this.timerIsRunning ? Date.now() - this.timerStartTime : 0);
        const totalSecs = Math.floor(totalMs / 1000);
        const hours = Math.floor(totalSecs / 3600);
        const minutes = Math.floor((totalSecs % 3600) / 60);
        const seconds = totalSecs % 60;

        const pad = (num) => String(num).padStart(2, '0');
        document.getElementById('timer-display').textContent = `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
    }

    saveTimerTime() {
        if (this.timerElapsedTime === 0) return;

        const totalMs = this.timerElapsedTime + (this.timerIsRunning ? Date.now() - this.timerStartTime : 0);
        const totalSecs = Math.floor(totalMs / 1000);
        const minutesToAdd = Math.floor(totalSecs / 60);

        if (minutesToAdd < 1) {
            showToast("En az 1 dakikalık çalışma ekleyebilirsiniz!");
            return;
        }

        this.saveStudyTimeEntry(minutesToAdd);
        this.resetTimer();
        renderDashboard();

        const msg = this.sessionType === 'break'
            ? `${minutesToAdd} dakika mola süresi kaydedildi! ☕`
            : `${minutesToAdd} dakika ${this.getSubjectDisplayName(document.getElementById('session-subject-select').value)} çalışması eklendi! 🎯`;
        showToast(msg);
    }

    setCountdownPreset(mins) {
        if (this.countdownIsRunning) {
            showToast("Lütfen önce çalışan geri sayımı durdurun!");
            return;
        }
        this.countdownPresetMinutes = mins;
        this.countdownTimeRemaining = mins * 60;
        this.countdownTotalSecondsSpent = 0;

        this.renderPresets();
        this.updateCountdownDisplay();
        document.getElementById('btn-countdown-save').disabled = true;
    }

    toggleCountdown() {
        this.requestNotificationPermission();
        const btn = document.getElementById('btn-countdown-toggle');
        const saveBtn = document.getElementById('btn-countdown-save');

        if (this.countdownIsRunning) {
            clearInterval(this.countdownInterval);
            this.countdownIsRunning = false;
            btn.innerHTML = '<i class="fa-solid fa-play"></i> Başlat';
            saveBtn.disabled = this.countdownTotalSecondsSpent < 60;
        } else {
            this.countdownInterval = setInterval(() => {
                if (this.countdownTimeRemaining <= 0) {
                    clearInterval(this.countdownInterval);
                    this.countdownIsRunning = false;
                    btn.innerHTML = '<i class="fa-solid fa-play"></i> Başlat';
                    saveBtn.disabled = false;
                    this.triggerAlarm();

                    // Increment Pomodoro round!
                    if (this.sessionType === 'study') {
                        this.pomodoroRound = (this.pomodoroRound % 4) + 1;
                        this.updatePomodoroRoundsDisplay();
                    }
                } else {
                    this.countdownTimeRemaining--;
                    this.countdownTotalSecondsSpent++;
                    this.updateCountdownDisplay();
                }
            }, 1000);
            this.countdownIsRunning = true;
            btn.innerHTML = '<i class="fa-solid fa-pause"></i> Durdur';
            saveBtn.disabled = true;
        }
    }

    resetCountdown() {
        clearInterval(this.countdownInterval);
        this.countdownIsRunning = false;
        this.countdownTimeRemaining = this.countdownPresetMinutes * 60;
        this.countdownTotalSecondsSpent = 0;
        this.updateCountdownDisplay();
        document.getElementById('btn-countdown-toggle').innerHTML = '<i class="fa-solid fa-play"></i> Başlat';
        document.getElementById('btn-countdown-save').disabled = true;
    }

    updateCountdownDisplay() {
        const mins = Math.floor(this.countdownTimeRemaining / 60);
        const secs = this.countdownTimeRemaining % 60;
        const pad = (num) => String(num).padStart(2, '0');
        document.getElementById('countdown-display').textContent = `${pad(mins)}:${pad(secs)}`;
    }

    saveCountdownTime() {
        const minutesToAdd = Math.floor(this.countdownTotalSecondsSpent / 60);
        if (minutesToAdd < 1) {
            showToast("En az 1 dakikalık çalışma ekleyebilirsiniz!");
            return;
        }

        this.saveStudyTimeEntry(minutesToAdd);
        this.resetCountdown();
        renderDashboard();

        const msg = this.sessionType === 'break'
            ? `${minutesToAdd} dakika mola süresi kaydedildi! ☕`
            : `${minutesToAdd} dakika ${this.getSubjectDisplayName(document.getElementById('session-subject-select').value)} çalışması eklendi! 🎯`;
        showToast(msg);
    }

    triggerAlarm() {
        this.startAlarmSound();

        const title = "KPSS Hedef - Süre Doldu!";
        const sessionLabel = this.sessionType === 'break' ? "Mola süreniz bitti!" : "Ders çalışma süreniz bitti!";
        const body = `${sessionLabel} Hak ettiğiniz başarılar sizi bekliyor.`;

        if (document.visibilityState !== 'visible') {
            if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
                new Notification(title, {
                    body: body,
                    tag: "kpss-alarm",
                    requireInteraction: true
                });
            }
        }

        const msgEl = document.getElementById('alarm-modal-message');
        if (msgEl) {
            msgEl.textContent = `${this.sessionType === 'break' ? 'Mola' : 'Çalışma'} süreniz başarıyla tamamlandı!`;
        }
        document.getElementById('alarm-modal').style.display = 'flex';
    }

    startAlarmSound() {
        if (this.alarmAudioInterval) return;
        try {
            this.alarmAudioCtx = new (window.AudioContext || window.webkitAudioContext)();

            const playBeep = (freq, duration) => {
                if (!this.alarmAudioCtx || this.alarmAudioCtx.state === 'suspended') return;
                const osc = this.alarmAudioCtx.createOscillator();
                const gain = this.alarmAudioCtx.createGain();
                osc.type = "sine";
                osc.frequency.setValueAtTime(freq, this.alarmAudioCtx.currentTime);
                gain.gain.setValueAtTime(0, this.alarmAudioCtx.currentTime);
                gain.gain.linearRampToValueAtTime(0.25, this.alarmAudioCtx.currentTime + 0.05);
                gain.gain.linearRampToValueAtTime(0, this.alarmAudioCtx.currentTime + duration);
                osc.connect(gain);
                gain.connect(this.alarmAudioCtx.destination);
                osc.start();
                osc.stop(this.alarmAudioCtx.currentTime + duration);
            };

            this.alarmAudioInterval = setInterval(() => {
                playBeep(987.77, 0.18);
                setTimeout(() => playBeep(987.77, 0.18), 220);
            }, 1200);
        } catch (e) {
            console.error("Audio Context alarm start failed", e);
        }
    }

    stopAlarm() {
        if (this.alarmAudioInterval) {
            clearInterval(this.alarmAudioInterval);
            this.alarmAudioInterval = null;
        }
        if (this.alarmAudioCtx) {
            this.alarmAudioCtx.close();
            this.alarmAudioCtx = null;
        }
        document.getElementById('alarm-modal').style.display = 'none';
    }

    saveSessionFromAlarm() {
        this.stopAlarm();

        this.saveStudyTimeEntry(this.countdownPresetMinutes);
        this.resetCountdown();
        renderDashboard();

        const msg = this.sessionType === 'break'
            ? `${this.countdownPresetMinutes} dakika mola süresi eklendi! ☕`
            : `${this.countdownPresetMinutes} dakika ${this.getSubjectDisplayName(document.getElementById('session-subject-select').value)} çalışması eklendi! 🎯`;
        showToast(msg);
    }

    toggleBreakdownList() {
        const list = document.getElementById('timer-breakdown-list');
        const header = document.querySelector('.breakdown-header');

        if (list.style.display === 'none') {
            list.style.display = 'flex';
            header.classList.add('open');
        } else {
            list.style.display = 'none';
            header.classList.remove('open');
        }
    }

    renderStudyBreakdown() {
        const container = document.getElementById('timer-breakdown-list');
        if (!container) return;

        const day = appState.currentDay;
        const data = appState.studyTime ? appState.studyTime[day] : null;

        if (!data || typeof data === 'number' || (!data.total && !data.mola)) {
            container.innerHTML = '<div class="breakdown-empty">Bugün henüz kayıtlı çalışma veya mola yok.</div>';
            return;
        }

        let html = '';
        const subjects = {
            turkce: { name: "Türkçe", color: "var(--color-turkce)", icon: "fa-book" },
            matematik: { name: "Matematik", color: "var(--color-matematik)", icon: "fa-calculator" },
            geometri: { name: "Geometri", color: "var(--color-geometri)", icon: "fa-shapes" },
            tarih: { name: "Tarih", color: "var(--color-tarih)", icon: "fa-landmark" },
            cografya: { name: "Coğrafya", color: "var(--color-cografya)", icon: "fa-earth-americas" },
            vatandaslik: { name: "Vatandaşlık", color: "var(--color-vatandaslik)", icon: "fa-scale-balanced" },
            general: { name: "Diğer Çalışmalar", color: "var(--primary)", icon: "fa-circle-dot" }
        };

        Object.keys(subjects).forEach(key => {
            const mins = data[key] || 0;
            if (mins > 0) {
                html += `
                    <div class="breakdown-item">
                        <span class="breakdown-label"><i class="fa-solid ${subjects[key].icon}" style="color: ${subjects[key].color}"></i> ${subjects[key].name}</span>
                        <span class="breakdown-value">${mins} dk</span>
                    </div>
                `;
            }
        });

        if (data.mola && data.mola > 0) {
            html += `
                <div class="breakdown-item break-item">
                    <span class="breakdown-label"><i class="fa-solid fa-mug-hot"></i> Mola Süresi</span>
                    <span class="breakdown-value">${data.mola} dk</span>
                </div>
            `;
        }

        container.innerHTML = html;
    }

    addManualStudyMinutes() {
        const subjectEl = document.getElementById('manual-subject-select');
        const minutesEl = document.getElementById('manual-minutes-input');
        if (!subjectEl || !minutesEl) return;

        const subject = subjectEl.value;
        const minutes = parseInt(minutesEl.value);
        if (isNaN(minutes) || minutes < 1 || minutes > 600) {
            showToast("Lütfen 1 ile 600 arasında geçerli bir dakika girin!");
            return;
        }

        const day = appState.currentDay;
        if (!appState.studyTime) appState.studyTime = {};

        let entry = appState.studyTime[day];
        if (!entry || typeof entry === 'number') {
            const oldVal = typeof entry === 'number' ? entry : 0;
            appState.studyTime[day] = {
                total: oldVal,
                turkce: 0,
                matematik: 0,
                geometri: 0,
                tarih: 0,
                cografya: 0,
                vatandaslik: 0,
                mola: 0,
                general: 0
            };
        }

        if (subject === 'break') {
            appState.studyTime[day].mola = (appState.studyTime[day].mola || 0) + minutes;
        } else {
            appState.studyTime[day][subject] = (appState.studyTime[day][subject] || 0) + minutes;
            appState.studyTime[day].total = (appState.studyTime[day].total || 0) + minutes;
        }

        saveState();
        checkStudyTimeAchievements(minutes, subject === 'break');
        renderDashboard();
        this.renderStudyBreakdown();

        minutesEl.value = ''; // clear input

        const subjectName = subject === 'break' ? 'Mola' : this.getSubjectDisplayName(subject);
        showToast(`${minutes} dakika ${subjectName} süresi başarıyla eklendi! ➕`);
    }

    getSubjectDisplayName(subject) {
        const names = {
            turkce: "Türkçe",
            matematik: "Matematik",
            geometri: "Geometri",
            tarih: "Tarih",
            cografya: "Coğrafya",
            vatandaslik: "Vatandaşlık",
            general: "Diğer"
        };
        return names[subject] || subject;
    }

    updatePomodoroRoundsDisplay() {
        const el = document.getElementById('pomodoro-rounds-display');
        if (el) {
            el.textContent = `Döngü: ${this.pomodoroRound} / 4`;
        }
    }

    toggleSound(type) {
        if (this.ambientPlaying === type) {
            this.stopSound();
            return;
        }

        this.stopSound();

        if (!this.audioCtx) {
            this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }

        if (this.audioCtx.state === 'suspended') {
            this.audioCtx.resume();
        }

        try {
            if (type === 'rain') {
                this.playRainSound();
            } else if (type === 'wind') {
                this.playWindSound();
            } else if (type === 'focus') {
                this.playFocusSound();
            }

            this.ambientPlaying = type;
            this.updateSoundButtons();
            showToast(`${this.getSoundDisplayName(type)} sesi başlatıldı. 🎧`);
        } catch (e) {
            console.error("Ambiyans sesi başlatılamadı:", e);
            showToast("Ses başlatılamadı. Lütfen tekrar deneyin.");
        }
    }

    stopSound() {
        if (!this.ambientPlaying) return;

        if (this.audioSource) {
            try { this.audioSource.stop(); } catch (e) { }
            this.audioSource.disconnect();
            this.audioSource = null;
        }
        if (this.audioLfo) {
            try { this.audioLfo.stop(); } catch (e) { }
            this.audioLfo.disconnect();
            this.audioLfo = null;
        }
        if (this.audioOscs && this.audioOscs.length > 0) {
            this.audioOscs.forEach(osc => {
                try { osc.stop(); } catch (e) { }
                osc.disconnect();
            });
            this.audioOscs = [];
        }
        if (this.audioFilter) {
            this.audioFilter.disconnect();
            this.audioFilter = null;
        }
        if (this.audioGain) {
            this.audioGain.disconnect();
            this.audioGain = null;
        }

        const oldType = this.ambientPlaying;
        this.ambientPlaying = null;
        this.updateSoundButtons();
        showToast(`${this.getSoundDisplayName(oldType)} sesi durduruldu.`);
    }

    updateSoundButtons() {
        document.querySelectorAll('.sound-buttons-row .sound-btn').forEach(btn => {
            btn.classList.remove('playing');
        });
        if (this.ambientPlaying) {
            const activeBtn = document.getElementById(`sound-btn-${this.ambientPlaying}`);
            if (activeBtn) activeBtn.classList.add('playing');
        }
    }

    getSoundDisplayName(type) {
        const names = { rain: "Yağmur", wind: "Rüzgar", focus: "Derin Odak" };
        return names[type] || type;
    }

    playRainSound() {
        const bufferSize = 2 * this.audioCtx.sampleRate;
        const noiseBuffer = this.audioCtx.createBuffer(1, bufferSize, this.audioCtx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            output[i] = Math.random() * 2 - 1;
        }

        this.audioSource = this.audioCtx.createBufferSource();
        this.audioSource.buffer = noiseBuffer;
        this.audioSource.loop = true;

        this.audioFilter = this.audioCtx.createBiquadFilter();
        this.audioFilter.type = 'lowpass';
        this.audioFilter.frequency.setValueAtTime(450, this.audioCtx.currentTime);

        this.audioGain = this.audioCtx.createGain();
        this.audioGain.gain.setValueAtTime(0.12, this.audioCtx.currentTime); // soft rain

        this.audioSource.connect(this.audioFilter);
        this.audioFilter.connect(this.audioGain);
        this.audioGain.connect(this.audioCtx.destination);

        this.audioSource.start();
    }

    playWindSound() {
        const bufferSize = 2 * this.audioCtx.sampleRate;
        const noiseBuffer = this.audioCtx.createBuffer(1, bufferSize, this.audioCtx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            output[i] = Math.random() * 2 - 1;
        }

        this.audioSource = this.audioCtx.createBufferSource();
        this.audioSource.buffer = noiseBuffer;
        this.audioSource.loop = true;

        this.audioFilter = this.audioCtx.createBiquadFilter();
        this.audioFilter.type = 'bandpass';
        this.audioFilter.frequency.setValueAtTime(350, this.audioCtx.currentTime);
        this.audioFilter.Q.setValueAtTime(1.8, this.audioCtx.currentTime);

        this.audioLfo = this.audioCtx.createOscillator();
        this.audioLfo.type = 'sine';
        this.audioLfo.frequency.setValueAtTime(0.12, this.audioCtx.currentTime);

        const lfoGain = this.audioCtx.createGain();
        lfoGain.gain.setValueAtTime(150, this.audioCtx.currentTime);

        this.audioLfo.connect(lfoGain);
        lfoGain.connect(this.audioFilter.frequency);

        this.audioGain = this.audioCtx.createGain();
        this.audioGain.gain.setValueAtTime(0.18, this.audioCtx.currentTime);

        this.audioSource.connect(this.audioFilter);
        this.audioFilter.connect(this.audioGain);
        this.audioGain.connect(this.audioCtx.destination);

        this.audioLfo.start();
        this.audioSource.start();
    }

    playFocusSound() {
        const osc1 = this.audioCtx.createOscillator();
        osc1.type = 'sine';
        osc1.frequency.setValueAtTime(110, this.audioCtx.currentTime);

        const osc2 = this.audioCtx.createOscillator();
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(116, this.audioCtx.currentTime); // theta wave binaural

        const merger = this.audioCtx.createChannelMerger(2);

        this.audioGain = this.audioCtx.createGain();
        this.audioGain.gain.setValueAtTime(0.06, this.audioCtx.currentTime);

        osc1.connect(merger, 0, 0);
        osc2.connect(merger, 0, 1);
        merger.connect(this.audioGain);
        this.audioGain.connect(this.audioCtx.destination);

        osc1.start();
        osc2.start();

        this.audioOscs = [osc1, osc2];
    }
}

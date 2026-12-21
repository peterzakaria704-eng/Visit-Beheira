document.addEventListener("DOMContentLoaded", () => {

    /* =========================
       1. ELEMENTS
    ========================= */

    const welcomeScreen = document.getElementById("welcome-screen");
    const mainWebsite = document.getElementById("main-website");
    const mainContent = document.getElementById("main-content");
    const footer = document.querySelector(".site-footer");

    const detailPage = document.getElementById("attraction-page");
    const detailContent = document.getElementById("attraction-detail-content");

    const languageSwitch = document.getElementById("language-switch");
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    let currentLanguage = "en";
    let currentAttraction = null;
    let videoPlayer = null;

    /* =========================
       2. IMAGE FUNCTION
    ========================= */

    const image = name =>
        "https://commons.wikimedia.org/wiki/Special:FilePath/" +
        encodeURIComponent(name);

    /* =========================
       3. IMAGE PATHS
    ========================= */

    const aiImages = {

        "Edfina Barrage":
            image("قناطر ادفينا.jpg"),

        "Wadi El Natrun Lakes":
            "https://behira.gov.eg/Uploads/Attractions/be803bb7-912c-44e5-995a-486b9a267860.jpg",

        "Edku Salt Pans":
            "https://behira.gov.eg/Uploads/Attractions/f7fac5cb-676e-4691-9c19-5a689fa767ab.jpg"

    };

    /* =========================
       4. ARABIC NAMES
    ========================= */

    const arabicNames = {
        "Qaitbay Citadel": "قلعة قايتباي",
        "Rashid National Museum": "متحف رشيد القومي",
        "Ramadan House": "منزل رمضان",
        "Al-Qanadili House": "منزل القناديل",
        "Al-Mizouni House": "منزل الميزوني",
        "Hamam Azzouz": "حمام عزوز",
        "Abu Shahin Mill": "طاحونة أبو شاهين",
        "Edfina Barrage": "قناطر إدفينا",
        "Abu Mandour Mosque": "مسجد أبو مندور",
        "Al-Tawba Mosque": "مسجد التوبة",
        "Al-Habashi Mosque": "مسجد الحبشي",
        "Monastery of Saint Macarius": "دير الأنبا مقار",
        "Monastery of Saint Bishoy": "دير الأنبا بيشوي",
        "Syrian Monastery": "دير السريان",
        "Baramus Monastery": "دير البراموس",
        "Wadi El Natrun Lakes": "بحيرات وادي النطرون",
        "Edku Salt Pans": "ملاحات إدكو",
        "Nile and Mediterranean Meeting Point": "ملتقى النيل والبحر المتوسط",
        "Damanhur Opera House": "دار أوبرا دمنهور",
        "Rashid Historic Houses": "منازل رشيد التاريخية"
    };

    /* =========================
       5. ATTRACTIONS DATABASE
    ========================= */

    const attractions = [

        {
            name: "Qaitbay Citadel",
            category: "History & Heritage",
            location: "Rashid – Mediterranean coast",
            arLocation: "رشيد – ساحل البحر المتوسط",
            image: image("قلعة قايتباى بمدينة رشيد.jpg"),
            desc: "Qaitbay Citadel is a coastal defensive fortress associated with the Mamluk period. It forms part of Rashid's strategic history and reflects the importance of the city's location near the Mediterranean Sea and the Nile.",
            arDesc: "قلعة قايتباي حصن دفاعي ساحلي يرتبط بالعصر المملوكي، وتمثل جزءا من التاريخ الاستراتيجي لمدينة رشيد."
        },

        {
            name: "Rashid National Museum",
            category: "History & Heritage",
            location: "Rashid – historic centre",
            arLocation: "رشيد – المنطقة التاريخية",
            image: image("Rashid National Museum.jpg"),
            desc: "The Rashid National Museum is housed in a historic residence and introduces the history of Rashid, its families and traditional life.",
            arDesc: "يقع متحف رشيد القومي داخل منزل تاريخي، ويقدم صورة عن تاريخ رشيد وأسرها والحياة التقليدية."
        },

        {
            name: "Ramadan House",
            category: "History & Heritage",
            location: "Rashid – historic quarter",
            arLocation: "رشيد – الحي التاريخي",
            image: image("RashidRamadanHouse.jpg"),
            desc: "Ramadan House belongs to the historic residences that give Rashid its distinctive character.",
            arDesc: "ينتمي منزل رمضان إلى مجموعة المساكن التاريخية التي تمنح رشيد طابعها المميز."
        },

        {
            name: "Al-Qanadili House",
            category: "History & Heritage",
            location: "Rashid – historic quarter",
            arLocation: "رشيد – الحي التاريخي",
            image: image("AAA1685.jpg"),
            desc: "Al-Qanadili House is part of Rashid's historic houses and traditional architecture.",
            arDesc: "يأتي منزل القناديل ضمن منازل رشيد التاريخية التي تتميز بعمارتها التقليدية."
        },

        {
            name: "Al-Mizouni House",
            category: "History & Heritage",
            location: "Rashid – historic quarter",
            arLocation: "رشيد – الحي التاريخي",
            image: image("بيت الميزوني بمدينة رشيد محافظة البحيرة مصر.jpg"),
            desc: "Al-Mizouni House is part of Rashid's valuable collection of historic Ottoman-period homes.",
            arDesc: "يعد منزل الميزوني جزءا من مجموعة المنازل التاريخية في رشيد."
        },

        {
            name: "Hamam Azzouz",
            category: "History & Heritage",
            location: "Rashid – historic town centre",
            arLocation: "رشيد – وسط المدينة التاريخي",
            image: image("RashidHammamInside.jpg"),
            desc: "Hamam Azzouz is a traditional public bathhouse associated with Rashid's historic urban life.",
            arDesc: "حمام عزوز حمام عام تقليدي يرتبط بالحياة الحضرية التاريخية في رشيد."
        },

        {
            name: "Abu Shahin Mill",
            category: "History & Heritage",
            location: "Rashid – historic town centre",
            arLocation: "رشيد – وسط المدينة التاريخي",
            image: image("RashidAbuShahinMill.jpg"),
            desc: "Abu Shahin Mill illustrates traditional engineering and craft knowledge.",
            arDesc: "توضح طاحونة أبو شاهين المعرفة الهندسية والحرفية التي استخدمت قديما."
        },

        {
            name: "Edfina Barrage",
            category: "History & Heritage",
            location: "Edfina – Rosetta branch of the Nile",
            arLocation: "إدفينا – فرع رشيد",
            image: aiImages["Edfina Barrage"],
            desc: "Edfina Barrage is an important water-control structure on the Rosetta branch of the Nile.",
            arDesc: "قناطر إدفينا منشأة مهمة للتحكم في المياه على فرع رشيد."
        },

        {
            name: "Abu Mandour Mosque",
            category: "Religion & Spirituality",
            location: "Rashid – Abu Mandour area",
            arLocation: "رشيد – منطقة أبو مندور",
            image: image("Abomandour mosque facade and foundation plate.jpg"),
            desc: "Abu Mandour Mosque stands near the Nile in Rashid.",
            arDesc: "يقع مسجد أبو مندور بالقرب من نهر النيل بمدينة رشيد."
        },

        {
            name: "Al-Tawba Mosque",
            category: "Religion & Spirituality",
            location: "Damanhur – central urban area",
            arLocation: "دمنهور – المنطقة المركزية",
            image: image("DamanhurTubaMosque.jpg"),
            desc: "Al-Tawba Mosque is one of Damanhur's historic religious landmarks.",
            arDesc: "يعد مسجد التوبة من المعالم الدينية التاريخية في دمنهور."
        },

        {
            name: "Al-Habashi Mosque",
            category: "Religion & Spirituality",
            location: "Damanhur – historic central district",
            arLocation: "دمنهور – المنطقة المركزية التاريخية",
            image: image("مسجد الحبشي - دمنهور.jpg"),
            desc: "Al-Habashi Mosque is one of Damanhur's notable historic mosques.",
            arDesc: "يعد مسجد الحبشي من المساجد التاريخية المعروفة في دمنهور."
        },

        {
            name: "Monastery of Saint Macarius",
            category: "Religion & Spirituality",
            location: "Wadi El Natrun",
            arLocation: "وادي النطرون",
            image: image("Monastery of Saint Macarius the Great, Egypt-15.JPG"),
            desc: "The Monastery of Saint Macarius is one of the historic Coptic Orthodox monasteries of Wadi El Natrun.",
            arDesc: "دير الأنبا مقار أحد الأديرة القبطية الأرثوذكسية التاريخية في وادي النطرون."
        },

        {
            name: "Monastery of Saint Bishoy",
            category: "Religion & Spirituality",
            location: "Wadi El Natrun",
            arLocation: "وادي النطرون",
            image: image("StBishoyMonestary 01.JPG"),
            desc: "The Monastery of Saint Bishoy is among the best-known monasteries in Wadi El Natrun.",
            arDesc: "يعد دير الأنبا بيشوي من أشهر أديرة وادي النطرون."
        },

        {
            name: "Syrian Monastery",
            category: "Religion & Spirituality",
            location: "Wadi El Natrun",
            arLocation: "وادي النطرون",
            image: image("Deir as Suriani.jpg"),
            desc: "The Syrian Monastery is a historic Coptic Orthodox monastery known for its artistic and manuscript heritage.",
            arDesc: "دير السريان دير قبطي أرثوذكسي تاريخي يشتهر بتراثه الفني والمخطوطات."
        },

        {
            name: "Baramus Monastery",
            category: "Religion & Spirituality",
            location: "Wadi El Natrun",
            arLocation: "وادي النطرون",
            image: image("Paromeos Monastery.jpg"),
            desc: "Baramus Monastery is one of the ancient monasteries of Wadi El Natrun.",
            arDesc: "دير البراموس أحد الأديرة القديمة في وادي النطرون."
        },

        {
            name: "Wadi El Natrun Lakes",
            category: "Nature & Wildlife",
            location: "Wadi El Natrun",
            arLocation: "وادي النطرون",
            image: aiImages["Wadi El Natrun Lakes"],
            desc: "The Wadi El Natrun basin is known for saline lakes and mineral-rich landscapes.",
            arDesc: "يشتهر حوض وادي النطرون بالبحيرات الملحية والمناظر الغنية بالمعادن."
        },

        {
            name: "Edku Salt Pans",
            category: "Nature & Wildlife",
            location: "Edku – around the lake",
            arLocation: "إدكو – حول البحيرة",
            image: aiImages["Edku Salt Pans"],
            desc: "Salt production is part of the economic landscape around Edku.",
            arDesc: "يمثل إنتاج الملح جزءا من النشاط الاقتصادي حول إدكو."
        },

        {
            name: "Nile and Mediterranean Meeting Point",
            category: "Nature & Wildlife",
            location: "Rashid – Mediterranean coast",
            arLocation: "رشيد – ساحل البحر المتوسط",
            image: image("ROSETTA SUNRISE.jpg"),
            desc: "Near Rashid, the western branch of the Nile reaches the Mediterranean Sea.",
            arDesc: "بالقرب من رشيد يصل فرع النيل الغربي إلى البحر المتوسط."
        },

        {
            name: "Damanhur Opera House",
            category: "Culture & Architecture",
            location: "Damanhur – central city",
            arLocation: "دمنهور – وسط المدينة",
            image: image("Damnhur Opera House.jpg"),
            desc: "Damanhur Opera House is a historic cultural building dating to 1930.",
            arDesc: "دار أوبرا دمنهور مبنى ثقافي تاريخي يرجع إلى عام 1930."
        },

        {
            name: "Rashid Historic Houses",
            category: "Culture & Architecture",
            location: "Rashid – old town",
            arLocation: "رشيد – المدينة القديمة",
            image: image("Amasyali House, Rosetta, Egypt 22.jpg"),
            desc: "Rashid preserves a remarkable group of historic houses associated with the Ottoman period.",
            arDesc: "تحتفظ رشيد بمجموعة مميزة من المنازل التاريخية المرتبطة بالعصر العثماني."
        }

    ];

    /* =========================
       6. CATEGORY TRANSLATIONS
    ========================= */

    const categoryNames = {
        "History & Heritage": "التاريخ والتراث",
        "Religion & Spirituality": "الدين والروحانية",
        "Nature & Wildlife": "الطبيعة والحياة البرية",
        "Culture & Architecture": "الثقافة والعمارة"
    };

    /* =========================
       7. LANGUAGE HELPERS
    ========================= */

    function titleFor(item) {
        return `${item.name} | ${arabicNames[item.name] || ""}`;
    }

    function locationFor(item) {
        return currentLanguage === "ar"
            ? item.arLocation
            : item.location;
    }

    function descriptionFor(item) {
        return currentLanguage === "ar"
            ? item.arDesc
            : item.desc;
    }

    /* =========================
       8. IMAGE FALLBACK
    ========================= */

    function makeImage(url, alt, className = "attraction-image") {

        const img = document.createElement("img");

        img.src = url;
        img.alt = alt;
        img.className = className;
        img.loading = "lazy";

        img.onerror = async () => {

            try {

                const query = encodeURIComponent(alt + " Beheira Egypt");

                const api =
                    "https://commons.wikimedia.org/w/api.php" +
                    "?action=query&generator=search" +
                    "&gsrsearch=" + query +
                    "&gsrnamespace=6&gsrlimit=8" +
                    "&prop=imageinfo&iiprop=url" +
                    "&iiurlwidth=1200&format=json&origin=*";

                const response = await fetch(api);

                if (!response.ok) throw new Error("Image request failed");

                const data = await response.json();

                const pages = Object.values(data.query?.pages || {});

                const match = pages.find(
                    page => page.imageinfo?.[0]?.thumburl
                );

                if (match) {

                    img.src = match.imageinfo[0].thumburl;

                } else {

                    showImagePlaceholder(img);

                }

            } catch (error) {

                showImagePlaceholder(img);

            }

        };

        return img;

    }

    function showImagePlaceholder(img) {

        const placeholder = document.createElement("div");

        placeholder.className = "image-unavailable";

        placeholder.textContent =
            currentLanguage === "ar"
                ? "الصورة غير متاحة حاليا"
                : "Image currently unavailable";

        img.replaceWith(placeholder);

    }

    /* =========================
       9. RENDER ATTRACTIONS
    ========================= */

    function renderAttractions() {

        const container = document.getElementById("attractions-container");

        if (!container) return;

        container.innerHTML = "";

        const categories = [...new Set(
            attractions.map(item => item.category)
        )];

        categories.forEach(category => {

            const section = document.createElement("section");
            section.className = "category-section";

            const heading = document.createElement("div");
            heading.className = "category-heading";

            const h = document.createElement("h3");

            h.textContent =
                currentLanguage === "ar"
                    ? categoryNames[category]
                    : category;

            heading.appendChild(h);

            const grid = document.createElement("div");
            grid.className = "attractions-grid";

            attractions
                .filter(item => item.category === category)
                .forEach(item => {

                    const card = document.createElement("article");

                    card.className = "attraction-card";
                    card.tabIndex = 0;
                    card.setAttribute("role", "button");

                    card.appendChild(
                        makeImage(item.image, titleFor(item))
                    );

                    const content = document.createElement("div");
                    content.className = "attraction-content";

                    const title = document.createElement("h4");
                    title.textContent = titleFor(item);

                    const loc = document.createElement("p");
                    loc.className = "attraction-location";
                    loc.textContent = locationFor(item);

                    const desc = document.createElement("p");
                    desc.className = "attraction-description";

                    const short = descriptionFor(item);

                    desc.textContent =
                        short.length > 145
                            ? short.slice(0, 142).trim() + "..."
                            : short;

                    const hint = document.createElement("span");

                    hint.className = "card-open-hint";

                    hint.textContent =
                        currentLanguage === "ar"
                            ? "اضغط لعرض التفاصيل ←"
                            : "View full details →";

                    content.append(title, loc, desc, hint);

                    card.appendChild(content);

                    card.addEventListener("click", () => {
                        showAttraction(item);
                    });

                    card.addEventListener("keydown", event => {

                        if (event.key === "Enter" || event.key === " ") {
                            event.preventDefault();
                            showAttraction(item);
                        }

                    });

                    grid.appendChild(card);

                });

            section.append(heading, grid);
            container.appendChild(section);

        });

    }

    /* =========================
       10. ATTRACTION DETAILS
    ========================= */

    function showAttraction(item) {

        currentAttraction = item;

        mainContent.classList.add("hidden");
        footer.classList.add("hidden");
        detailPage.classList.remove("hidden");

        detailContent.innerHTML = "";

        const wrap = document.createElement("div");
        wrap.className = "detail-wrap";

        const back = document.createElement("button");
        back.className = "back-button";

        back.textContent =
            currentLanguage === "ar"
                ? "→ العودة إلى المعالم"
                : "← Back to Discover";

        back.addEventListener("click", backToDiscover);

        const title = document.createElement("h1");
        title.className = "detail-title";
        title.textContent = titleFor(item);

        const loc = document.createElement("p");
        loc.className = "detail-location";
        loc.textContent = locationFor(item);

        const img = makeImage(
            item.image,
            titleFor(item),
            "detail-image"
        );

        const text = document.createElement("div");
        text.className = "detail-text";

        const p = document.createElement("p");
        p.textContent = descriptionFor(item);

        text.appendChild(p);

        const facts = document.createElement("div");
        facts.className = "detail-facts";

        facts.textContent =
            currentLanguage === "ar"
                ? "ملاحظة للزائر: قد تختلف مواعيد الدخول وإمكانية الزيارة. تحقق من الترتيبات المحلية قبل التحرك."
                : "Visitor note: Opening times and access arrangements may change. Confirm local visitor information before travelling.";

        wrap.append(back, title, loc, img, text, facts);

        detailContent.appendChild(wrap);

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }

    /* =========================
       11. BACK TO DISCOVER
    ========================= */

    function backToDiscover() {

        detailPage.classList.add("hidden");
        mainContent.classList.remove("hidden");
        footer.classList.remove("hidden");

        currentAttraction = null;

        document.getElementById("discover").scrollIntoView({
            behavior: "smooth"
        });

    }

    /* =========================
       12. LANGUAGE SYSTEM
    ========================= */

    function setLanguage(language) {

        currentLanguage = language;

        document.documentElement.lang = language;

        document.body.classList.toggle(
            "rtl",
            language === "ar"
        );

        document.querySelectorAll("[data-en][data-ar]")
            .forEach(element => {

                element.textContent =
                    language === "ar"
                        ? element.dataset.ar
                        : element.dataset.en;

            });

        languageSwitch.textContent =
            language === "ar"
                ? "English"
                : "العربية";

        const prompt = document.getElementById("visitor-prompt");

        if (prompt) {

            prompt.textContent =
                language === "ar"
                    ? "اختر لغتك"
                    : "Choose Your Language";

        }

        renderAttractions();

        if (currentAttraction) {
            showAttraction(currentAttraction);
        }

        try {
            localStorage.setItem("beheiraLanguage", language);
        } catch (error) {
            console.warn("Could not save language preference.");
        }

    }

    /* =========================
       13. ENTER WEBSITE
    ========================= */

    function enterWebsite(language) {

        welcomeScreen.classList.add("hidden");
        mainWebsite.classList.remove("hidden");

        setLanguage(language);

        window.scrollTo(0, 0);

    }

    /* =========================
       14. LANGUAGE BUTTONS
    ========================= */

    document.getElementById("egyptian-btn")
        .addEventListener("click", () => {
            enterWebsite("ar");
        });

    document.getElementById("foreign-btn")
        .addEventListener("click", () => {
            enterWebsite("en");
        });

    languageSwitch.addEventListener("click", () => {

        setLanguage(
            currentLanguage === "en" ? "ar" : "en"
        );

    });

    /* =========================
       15. NAVIGATION MENU
    ========================= */

    function closeMenu() {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute("aria-label", "Open navigation");

    }

    menuToggle.addEventListener("click", event => {

        event.stopPropagation();

        const active = navLinks.classList.toggle("active");

        menuToggle.setAttribute(
            "aria-expanded",
            String(active)
        );

        menuToggle.setAttribute(
            "aria-label",
            active ? "Close navigation" : "Open navigation"
        );

    });

    /* =========================
       16. NAVIGATION LINKS
    ========================= */

    document.querySelectorAll(".nav-links a, .footer-links a")
        .forEach(link => {

            link.addEventListener("click", event => {

                closeMenu();

                if (currentAttraction) {

                    detailPage.classList.add("hidden");
                    mainContent.classList.remove("hidden");
                    footer.classList.remove("hidden");

                    currentAttraction = null;

                }

                const target = document.querySelector(
                    link.getAttribute("href")
                );

                if (target) {

                    event.preventDefault();

                    target.scrollIntoView({
                        behavior: "smooth"
                    });

                }

            });

        });

    /* =========================
       17. BRAND BUTTON
    ========================= */

    const brand = document.querySelector(".nav-brand");

    if (brand) {

        brand.addEventListener("click", event => {

            event.preventDefault();

            closeMenu();

            if (currentAttraction) {
                detailPage.classList.add("hidden");
                currentAttraction = null;
            }

            mainContent.classList.remove("hidden");
            footer.classList.remove("hidden");

            document.getElementById("home").scrollIntoView({
                behavior: "smooth"
            });

        });

    }

    /* =========================
       18. CLOSE MENU OUTSIDE CLICK
    ========================= */

    document.addEventListener("click", event => {

        if (
            !navLinks.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            closeMenu();
        }

    });

    /* =========================
       19. ESCAPE KEY
    ========================= */

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            closeMenu();
        }

    });

    /* =========================
       20. YOUTUBE PLAYER
    ========================= */

    function initializeYouTubePlayer() {

        const frame = document.getElementById("beheira-video");

        if (
            !frame ||
            !window.YT ||
            !window.YT.Player ||
            videoPlayer
        ) {
            return;
        }

        videoPlayer = new YT.Player("beheira-video", {

            events: {

                onReady: event => {
                    event.target.mute();
                }

            }

        });

    }

    window.onYouTubeIframeAPIReady = initializeYouTubePlayer;

    if (window.YT && window.YT.Player) {
        initializeYouTubePlayer();
    }

    /* =========================
       21. VIDEO BACKWARD
    ========================= */

    const seekBack = document.querySelector(".seek-back");

    if (seekBack) {

        seekBack.addEventListener("click", () => {

            if (videoPlayer && videoPlayer.getCurrentTime) {

                videoPlayer.seekTo(
                    Math.max(0, videoPlayer.getCurrentTime() - 10),
                    true
                );

            }

        });

    }

    /* =========================
       22. VIDEO FORWARD
    ========================= */

    const seekForward = document.querySelector(".seek-forward");

    if (seekForward) {

        seekForward.addEventListener("click", () => {

            if (videoPlayer && videoPlayer.getCurrentTime) {

                videoPlayer.seekTo(
                    videoPlayer.getCurrentTime() + 10,
                    true
                );

            }

        });

    }

    /* =========================
       23. INITIALIZATION
    ========================= */

    renderAttractions();

});

document.addEventListener("DOMContentLoaded", function () {

    const welcomeScreen = document.getElementById("welcome-screen");
    const mainWebsite = document.getElementById("main-website");

    const egyptianBtn = document.getElementById("egyptian-btn");
    const foreignBtn = document.getElementById("foreign-btn");

    const languageSwitch = document.getElementById("language-switch");

    let currentLanguage = "en";
    let map = null;


    // ATTRACTIONS DATA

    const attractions = [

        {
            name: "Qaitbay Citadel",
            category: "History & Heritage",
            location: "Rashid",
            description: "A historic fortress overlooking the Mediterranean coast."
        },
        {
            name: "Rashid National Museum",
            category: "History & Heritage",
            location: "Rashid",
            description: "A museum preserving the history and heritage of Rashid."
        },
        {
            name: "Al-Amasyali House",
            category: "History & Heritage",
            location: "Rashid",
            description: "A remarkable example of traditional Ottoman architecture."
        },
        {
            name: "Ramadan House",
            category: "History & Heritage",
            location: "Rashid",
            description: "A historic house reflecting the architectural heritage of Rashid."
        },
        {
            name: "Al-Qanadili House",
            category: "History & Heritage",
            location: "Rashid",
            description: "A historic residence with traditional architectural features."
        },
        {
            name: "Al-Mizouni House",
            category: "History & Heritage",
            location: "Rashid",
            description: "A historic house reflecting the traditional character of Rashid."
        },
        {
            name: "Alwan House",
            category: "History & Heritage",
            location: "Rashid",
            description: "One of the historic houses associated with Rashid's heritage."
        },
        {
            name: "Rashid Lighthouse",
            category: "History & Heritage",
            location: "Rashid",
            description: "A historic lighthouse connected to the city's maritime heritage."
        },
        {
            name: "Hamam Azzouz",
            category: "History & Heritage",
            location: "Rashid",
            description: "A traditional historic bathhouse in the city of Rashid."
        },
        {
            name: "Abu Shahin Mill",
            category: "History & Heritage",
            location: "Rashid",
            description: "A historic mill representing traditional engineering and craftsmanship."
        },
        {
            name: "King Farouk Palace",
            category: "History & Heritage",
            location: "Edfina",
            description: "A historic royal palace known for its architectural character."
        },
        {
            name: "Edfina Barrage",
            category: "History & Heritage",
            location: "Edfina",
            description: "A water structure on the Rosetta branch of the Nile."
        },

        {
            name: "Abu Mandour Mosque",
            category: "Religion & Spirituality",
            location: "Rashid",
            description: "A historic mosque overlooking the Nile."
        },
        {
            name: "Al-Tawba Mosque",
            category: "Religion & Spirituality",
            location: "Damanhur",
            description: "A historic mosque in the city of Damanhur."
        },
        {
            name: "Al-Habashi Mosque",
            category: "Religion & Spirituality",
            location: "Damanhur",
            description: "A mosque known for its historic and architectural character."
        },
        {
            name: "Monastery of Saint Macarius",
            category: "Religion & Spirituality",
            location: "Wadi El Natrun",
            description: "A historic Coptic Orthodox monastery."
        },
        {
            name: "Monastery of Saint Bishoy",
            category: "Religion & Spirituality",
            location: "Wadi El Natrun",
            description: "An important monastery in Egypt's Christian heritage."
        },
        {
            name: "Syrian Monastery",
            category: "Religion & Spirituality",
            location: "Wadi El Natrun",
            description: "A historic monastery known for its religious heritage."
        },
        {
            name: "Baramus Monastery",
            category: "Religion & Spirituality",
            location: "Wadi El Natrun",
            description: "One of the ancient monasteries of Wadi El Natrun."
        },

        {
            name: "Edku Lake",
            category: "Nature & Wildlife",
            location: "Edku",
            description: "A natural lake known for its birdlife and aquatic environment."
        },
        {
            name: "Wadi El Natrun Lakes",
            category: "Nature & Wildlife",
            location: "Wadi El Natrun",
            description: "Natural salt lakes that give the region its distinctive landscape."
        },
        {
            name: "Edku Salt Pans",
            category: "Nature & Wildlife",
            location: "Edku",
            description: "Salt-producing areas connected to the local environment."
        },
        {
            name: "Nile and Mediterranean Meeting Point",
            category: "Nature & Wildlife",
            location: "Rashid",
            description: "A remarkable natural landscape where the Nile meets the Mediterranean Sea."
        },

        {
            name: "Damanhur Opera House",
            category: "Culture & Architecture",
            location: "Damanhur",
            description: "A historic cultural building dating back to 1930."
        },
        {
            name: "Rashid Historic Houses",
            category: "Culture & Architecture",
            location: "Rashid",
            description: "Traditional houses reflecting the city's distinctive architecture."
        }

    ];


    // ARABIC TRANSLATIONS

    const arabicNames = {
        "History & Heritage": "التاريخ والتراث",
        "Religion & Spirituality": "الدين والروحانية",
        "Nature & Wildlife": "الطبيعة والحياة البرية",
        "Culture & Architecture": "الثقافة والعمارة",

        "Rashid": "رشيد",
        "Damanhur": "دمنهور",
        "Wadi El Natrun": "وادي النطرون",
        "Edku": "إدكو",
        "Edfina": "إدفينا"
    };

    const arabicDescriptions = {
        "Qaitbay Citadel": "قلعة تاريخية تطل على ساحل البحر المتوسط.",
        "Rashid National Museum": "متحف يحافظ على تاريخ وتراث مدينة رشيد.",
        "Al-Amasyali House": "نموذج مميز للعمارة العثمانية التقليدية.",
        "Ramadan House": "منزل تاريخي يعكس الطابع المعماري لمدينة رشيد.",
        "Al-Qanadili House": "منزل تاريخي يتميز بعناصره المعمارية التقليدية.",
        "Al-Mizouni House": "منزل تاريخي يعكس الطابع التقليدي لمدينة رشيد.",
        "Alwan House": "أحد المنازل التاريخية المرتبطة بتراث مدينة رشيد.",
        "Rashid Lighthouse": "منارة تاريخية مرتبطة بالتراث البحري للمدينة.",
        "Hamam Azzouz": "حمام تقليدي تاريخي في مدينة رشيد.",
        "Abu Shahin Mill": "طاحونة تاريخية تمثل الهندسة والحرف التقليدية.",
        "King Farouk Palace": "قصر تاريخي ملكي يتميز بطابعه المعماري.",
        "Edfina Barrage": "منشأة مائية على فرع رشيد من نهر النيل.",
        "Abu Mandour Mosque": "مسجد تاريخي يطل على نهر النيل.",
        "Al-Tawba Mosque": "مسجد تاريخي في مدينة دمنهور.",
        "Al-Habashi Mosque": "مسجد يتميز بطابعه التاريخي والمعماري.",
        "Monastery of Saint Macarius": "دير قبطي أرثوذكسي تاريخي.",
        "Monastery of Saint Bishoy": "دير مهم في التراث المسيحي المصري.",
        "Syrian Monastery": "دير تاريخي معروف بتراثه الديني.",
        "Baramus Monastery": "أحد الأديرة القديمة في وادي النطرون.",
        "Edku Lake": "بحيرة طبيعية تشتهر بالطيور والبيئة المائية.",
        "Wadi El Natrun Lakes": "بحيرات ملحية طبيعية تميز طبيعة المنطقة.",
        "Edku Salt Pans": "مناطق لإنتاج الملح مرتبطة بالبيئة المحلية.",
        "Nile and Mediterranean Meeting Point": "منطقة طبيعية مميزة يلتقي فيها النيل بالبحر المتوسط.",
        "Damanhur Opera House": "مبنى ثقافي تاريخي يرجع إلى عام 1930.",
        "Rashid Historic Houses": "منازل تقليدية تعكس العمارة المميزة لمدينة رشيد."
    };


    // RENDER ATTRACTIONS

    function renderAttractions() {

        const container = document.getElementById("attractions-container");

        const categories = [
            "History & Heritage",
            "Religion & Spirituality",
            "Nature & Wildlife",
            "Culture & Architecture"
        ];

        container.innerHTML = "";

        categories.forEach(category => {

            const categorySection = document.createElement("section");

            categorySection.className = "category-section";

            const categoryHeading = document.createElement("div");

            categoryHeading.className = "category-heading";

            const heading = document.createElement("h3");

            heading.textContent = currentLanguage === "ar"
                ? arabicNames[category]
                : category;

            categoryHeading.appendChild(heading);

            const grid = document.createElement("div");

            grid.className = "attractions-grid";

            attractions
                .filter(item => item.category === category)
                .forEach(item => {

                    const card = document.createElement("article");

                    card.className = "attraction-card";

                    const content = document.createElement("div");

                    content.className = "attraction-content";

                    const title = document.createElement("h4");

                    title.textContent = item.name;

                    const location = document.createElement("p");

                    location.className = "attraction-location";

                    location.textContent = currentLanguage === "ar"
                        ? arabicNames[item.location]
                        : item.location;

                    const description = document.createElement("p");

                    description.className = "attraction-description";

                    description.textContent = currentLanguage === "ar"
                        ? arabicDescriptions[item.name]
                        : item.description;

                    content.append(title, location, description);

                    card.appendChild(content);

                    grid.appendChild(card);

                });

            categorySection.append(categoryHeading, grid);

            container.appendChild(categorySection);

        });

    }


    // LANGUAGE SETTINGS

    function setLanguage(language) {

        currentLanguage = language;

        document.documentElement.lang = language;

        document.body.classList.toggle("rtl", language === "ar");

        document.querySelectorAll("[data-en][data-ar]").forEach(element => {

            element.textContent = language === "ar"
                ? element.dataset.ar
                : element.dataset.en;

        });

        languageSwitch.textContent = language === "ar"
            ? "English"
            : "العربية";

        renderAttractions();

        localStorage.setItem("beheiraLanguage", language);

    }


    // ENTER WEBSITE

    function enterWebsite(language) {

        welcomeScreen.classList.add("hidden");

        mainWebsite.classList.remove("hidden");

        setLanguage(language);

        window.scrollTo(0, 0);

        initializeMap();

    }


    egyptianBtn.addEventListener("click", function () {
        enterWebsite("ar");
    });

    foreignBtn.addEventListener("click", function () {
        enterWebsite("en");
    });


    // SWITCH LANGUAGE

    languageSwitch.addEventListener("click", function () {

        const newLanguage = currentLanguage === "en"
            ? "ar"
            : "en";

        setLanguage(newLanguage);

    });


    // MOBILE MENU

    const menuToggle = document.getElementById("menu-toggle");

    menuToggle.addEventListener("click", function () {

        document.querySelector(".nav-links").classList.toggle("active");

    });

    document.querySelectorAll(".nav-links a").forEach(link => {

        link.addEventListener("click", function () {

            document.querySelector(".nav-links").classList.remove("active");

        });

    });


    // MAP

    function initializeMap() {

        const mapElement = document.getElementById("beheira-map");

        if (!mapElement || typeof L === "undefined" || map) {
            return;
        }

        map = L.map("beheira-map").setView([30.75, 30.55], 8);

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
            attribution: '&copy; OpenStreetMap contributors'
        }).addTo(map);

        setTimeout(() => {
            map.invalidateSize();
        }, 300);

    }


    // FUTURE BACKEND CONNECTION
    // Later, attraction data can be loaded from an API instead
    // of being stored in this JavaScript file.

});

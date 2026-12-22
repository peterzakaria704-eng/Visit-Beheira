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
    const themeToggle = document.getElementById("theme-toggle");
const mainMenuButton = document.getElementById("main-menu-button");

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
        "Edfina Barrage": image("قناطر ادفينا.jpg"),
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
       Existing short descriptions are preserved.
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
       6. LONG DESCRIPTIONS + HISTORICAL BACKGROUNDS
       Each attraction has Arabic and English content.
    ========================= */

    const attractionDetails = {
        "Qaitbay Citadel": {
            description: {
                en: "Qaitbay Citadel is a coastal fortress on the Mediterranean shore near Rashid. Its position reflects the strategic importance of this part of the Egyptian coast, where maritime routes and the mouth of the Rosetta branch made coastal protection especially significant. The fortress is an important element of Rashid's heritage and offers visitors a view of the relationship between the city, the Nile and the Mediterranean. Its defensive character can be understood through its solid construction and its location overlooking the coast.",
                ar: "تُعد قلعة قايتباي حصنا دفاعيا ساحليا يقع على شاطئ البحر المتوسط بالقرب من مدينة رشيد. ويعكس موقعها الأهمية الاستراتيجية لهذا الجزء من الساحل المصري، حيث كانت الطرق البحرية ومصب فرع رشيد من العوامل المهمة في حماية المنطقة. وتمثل القلعة جزءا بارزا من تراث رشيد، كما تتيح للزائر فهم العلاقة بين المدينة ونهر النيل والبحر المتوسط. ويظهر طابعها الدفاعي في بنائها القوي وموقعها المطل على الساحل."
            },
            history: {
                en: "The citadel is associated with the Mamluk Sultan Al-Ashraf Qaitbay, whose building programme included fortifications along Egypt's Mediterranean coast. It belongs to a period when coastal defence was a major concern for the Mamluk state. The fortress forms part of the wider history of Rashid as a strategic port and settlement. Its later history reflects the changing military and administrative importance of the northern coast.",
                ar: "ترتبط القلعة بالسلطان المملوكي الأشرف قايتباي، الذي اهتم بإنشاء التحصينات على ساحل مصر الشمالي. وتنتمي إلى فترة كان فيها تأمين السواحل من الاهتمامات المهمة للدولة المملوكية. وترتبط القلعة بتاريخ رشيد الأوسع بوصفها مدينة وميناء ذا أهمية استراتيجية، كما تعكس مراحل استخدامها اللاحقة تغير الأهمية العسكرية والإدارية للساحل الشمالي."
            }
        },
        "Rashid National Museum": {
            description: {
                en: "Rashid National Museum is located in a historic house in the old part of the city. The building introduces visitors to the architectural character of Rashid and provides a setting for learning about the city's social, cultural and historical identity. Through its exhibits, the museum presents objects and information connected with local life, the city's notable periods and the people who shaped its development. It is a useful starting point for understanding the historic streets and houses surrounding it.",
                ar: "يقع متحف رشيد القومي داخل منزل تاريخي في الجزء القديم من المدينة. ويعرّف المبنى الزائر بطابع العمارة التقليدية في رشيد، كما يوفر فرصة للتعرف على الهوية الاجتماعية والثقافية والتاريخية للمدينة. ومن خلال معروضاته يقدم المتحف مقتنيات ومعلومات ترتبط بالحياة المحلية والمراحل التاريخية المهمة والشخصيات التي أسهمت في تطور رشيد. ويُعد نقطة مناسبة لبدء استكشاف الشوارع والمنازل التاريخية المحيطة به."
            },
            history: {
                en: "Rashid developed as an important town on the western branch of the Nile and became known for its commercial and strategic role. The museum occupies a residence that reflects the domestic architecture of the historic town. Rashid is also internationally associated with the discovery of the Rosetta Stone in the surrounding region in 1799; the stone itself is not housed in this museum. The museum helps preserve and interpret the city's local heritage.",
                ar: "تطورت رشيد بوصفها مدينة مهمة على فرع النيل الغربي، واكتسبت مكانة تجارية واستراتيجية عبر فترات مختلفة. ويشغل المتحف منزلا يعكس ملامح العمارة السكنية في المدينة القديمة. وترتبط رشيد عالميا باكتشاف حجر رشيد في المنطقة المحيطة عام 1799، مع التأكيد أن الحجر نفسه غير موجود داخل المتحف. ويسهم المتحف في حفظ تراث المدينة وتقديمه للزوار."
            }
        },
        "Ramadan House": {
            description: {
                en: "Ramadan House is one of the historic residences that contribute to the distinctive architectural landscape of Rashid. Like other traditional houses in the old town, it forms part of an urban environment shaped by local materials, domestic needs and the lifestyle of families in earlier centuries. The house helps visitors appreciate how historic homes were integrated into narrow streets and how residential architecture contributed to the character of the city. It is best understood as part of Rashid's wider collection of preserved buildings.",
                ar: "يُعد منزل رمضان واحدا من المساكن التاريخية التي تسهم في تشكيل المشهد المعماري المميز لمدينة رشيد. وعلى غرار المنازل التقليدية الأخرى في المدينة القديمة، يمثل المنزل جزءا من بيئة عمرانية تشكلت وفقا للمواد المحلية واحتياجات الحياة اليومية وطبيعة معيشة الأسر في القرون الماضية. ويساعد المنزل الزائر على تصور كيفية اندماج البيوت التاريخية داخل الشوارع الضيقة، ودور العمارة السكنية في تكوين شخصية المدينة. وتبرز أهميته بصورة أكبر عند النظر إليه ضمن مجموعة مباني رشيد التراثية."
            },
            history: {
                en: "Rashid contains a notable group of historic houses, many associated with the Ottoman period when the town prospered through trade and its position on the Nile. These residences reflect the social and economic life of the city during that era. Individual houses have experienced changes and restoration over time, so their stories are best considered within the broader history of Rashid's historic quarter rather than through unsupported claims about exact dates or owners.",
                ar: "تضم رشيد مجموعة مميزة من المنازل التاريخية، ويرتبط عدد كبير منها بالعصر العثماني، وهي فترة ازدهرت فيها المدينة بفضل التجارة وموقعها على نهر النيل. وتعكس هذه المساكن جوانب من الحياة الاجتماعية والاقتصادية لسكان المدينة في ذلك الوقت. وقد شهدت المنازل تغييرات وأعمال ترميم عبر الزمن، لذلك تُفهم قيمتها ضمن تاريخ الحي القديم في رشيد دون الجزم بتواريخ أو تفاصيل غير موثقة عن كل منزل."
            }
        },
        "Al-Qanadili House": {
            description: {
                en: "Al-Qanadili House belongs to the traditional residential heritage of Rashid. Its value lies in its place within a historic townscape where houses, lanes and public buildings form a connected architectural setting. Traditional homes in Rashid were designed around the practical requirements of family life and the local climate, while their layouts and decorative details expressed the status and taste of their residents. The house provides another example of the domestic architecture that makes the city distinctive.",
                ar: "ينتمي منزل القناديل إلى التراث السكني التقليدي لمدينة رشيد. وتنبع قيمته من وجوده داخل نسيج عمراني تاريخي تتكامل فيه المنازل والأزقة والمباني العامة لتكوين مشهد معماري مترابط. وقد صُممت المنازل التقليدية في رشيد بما يتناسب مع احتياجات الأسرة والظروف المناخية المحلية، كما عبّرت تخطيطاتها وتفاصيلها المعمارية عن مكانة أصحابها وذوقهم. ويقدم المنزل نموذجا إضافيا للعمارة السكنية التي تميز المدينة."
            },
            history: {
                en: "The historic quarter of Rashid preserves houses associated with the town's growth during the Ottoman era. The prosperity of the town through river and maritime trade supported the development of substantial residences and distinctive domestic architecture. Al-Qanadili House forms part of this wider heritage, which has become an important focus of conservation because it documents the character of a historic Egyptian town.",
                ar: "يحفظ الحي التاريخي في رشيد منازل ترتبط بنمو المدينة خلال العصر العثماني. فقد ساعد ازدهار التجارة النهرية والبحرية على ظهور مساكن كبيرة وعمارة سكنية ذات طابع مميز. ويأتي منزل القناديل ضمن هذا التراث الأوسع الذي أصبح محل اهتمام بأعمال الحفاظ والترميم، لما يقدمه من صورة عن طبيعة المدن المصرية التاريخية."
            }
        },
        "Al-Mizouni House": {
            description: {
                en: "Al-Mizouni House is part of Rashid's valuable collection of traditional historic residences. The house contributes to the character of the old town, where domestic buildings preserve evidence of the way people lived, organized their homes and used available building materials. Its architectural setting can be appreciated alongside the nearby historic houses and lanes, which together create one of the most recognizable heritage areas in the Beheira Governorate.",
                ar: "يُعد منزل الميزوني جزءا من مجموعة المنازل التاريخية التقليدية ذات القيمة في مدينة رشيد. ويسهم المنزل في إبراز طابع المدينة القديمة، إذ تحتفظ المباني السكنية بشواهد على أساليب المعيشة وتنظيم البيوت واستخدام مواد البناء المتاحة محليا. ويمكن تقدير قيمته المعمارية عند مشاهدته إلى جانب المنازل والأزقة التاريخية القريبة، التي تشكل معا واحدة من أبرز مناطق التراث في محافظة البحيرة."
            },
            history: {
                en: "Rashid's historic houses are closely connected with the town's prosperity during the Ottoman period. The town's location on the Nile and its links with Mediterranean trade encouraged the development of distinctive residences. Al-Mizouni House is part of this architectural legacy. Its preservation contributes to documenting the history of domestic life and the urban development of Rashid.",
                ar: "ترتبط منازل رشيد التاريخية بازدهار المدينة خلال العصر العثماني، فقد ساعد موقعها على نهر النيل وصلاتها بالتجارة في البحر المتوسط على تطور نمط مميز من المساكن. وينتمي منزل الميزوني إلى هذا الإرث المعماري، كما يسهم الحفاظ عليه في توثيق تاريخ الحياة المنزلية وتطور النسيج العمراني لمدينة رشيد."
            }
        },
        "Hamam Azzouz": {
            description: {
                en: "Hamam Azzouz represents the traditional public bathhouse as an important feature of historic urban life. Public baths served practical and social purposes, providing spaces for washing, relaxation and community interaction. The building helps explain how services were organized within Rashid's old town and how architecture responded to everyday needs. Its importance is connected not only with the structure itself but also with the customs and social routines that shaped life in historic neighbourhoods.",
                ar: "يمثل حمام عزوز نموذجا للحمامات العامة التقليدية التي كانت عنصرا مهما في الحياة الحضرية قديما. فقد أدت الحمامات العامة وظائف عملية واجتماعية، إذ وفرت أماكن للاستحمام والراحة والتواصل بين أفراد المجتمع. ويساعد المبنى على فهم كيفية تنظيم الخدمات داخل مدينة رشيد القديمة، وكيف استجابت العمارة للاحتياجات اليومية للسكان. ولا تقتصر أهميته على المبنى وحده، بل ترتبط أيضا بالعادات والأنشطة الاجتماعية التي شكلت حياة الأحياء التاريخية."
            },
            history: {
                en: "Traditional bathhouses were common in many Egyptian towns and formed part of the public facilities of historic neighbourhoods. In Rashid, Hamam Azzouz is remembered as part of the town's architectural and social heritage. Its story belongs to the wider history of public services, hygiene practices and community life in the historic city.",
                ar: "انتشرت الحمامات العامة التقليدية في مدن مصرية كثيرة، وكانت جزءا من الخدمات الموجودة داخل الأحياء التاريخية. ويُذكر حمام عزوز في رشيد باعتباره جزءا من التراث المعماري والاجتماعي للمدينة. وترتبط قصته بتاريخ الخدمات العامة وعادات النظافة والحياة المجتمعية في المدينة القديمة."
            }
        },
        "Abu Shahin Mill": {
            description: {
                en: "Abu Shahin Mill is a notable example of traditional production architecture in Rashid. Historic mills were essential to daily life because they processed grain and supported the local food supply. The mill illustrates the relationship between craftsmanship, mechanical knowledge and the needs of a working town. Its equipment and internal arrangement help visitors understand how traditional production spaces operated before modern industrial systems became widespread.",
                ar: "تُعد طاحونة أبو شاهين مثالا بارزا على عمارة المنشآت الإنتاجية التقليدية في رشيد. فقد كانت الطواحين ضرورية للحياة اليومية لأنها تولت طحن الحبوب وأسهمت في توفير احتياجات السكان من الغذاء. وتوضح الطاحونة العلاقة بين الحرفة والمعرفة الميكانيكية واحتياجات المدينة النشطة. كما تساعد تجهيزاتها وتخطيطها الداخلي الزائر على فهم طريقة عمل أماكن الإنتاج التقليدية قبل انتشار الأنظمة الصناعية الحديثة."
            },
            history: {
                en: "The mill belongs to the heritage of Rashid's historic town, whose economy depended on trade, crafts and activities connected with the Nile. Traditional mills formed an important part of the local economy by turning agricultural products into essential goods. Abu Shahin Mill is now valued as a surviving example of this productive heritage and of the technical skills used in earlier periods.",
                ar: "تنتمي الطاحونة إلى تراث مدينة رشيد التاريخية التي اعتمد اقتصادها على التجارة والحرف والأنشطة المرتبطة بنهر النيل. وكانت الطواحين التقليدية جزءا مهما من الاقتصاد المحلي، إذ حولت المنتجات الزراعية إلى سلع أساسية يحتاج إليها السكان. وتكتسب طاحونة أبو شاهين قيمتها اليوم باعتبارها نموذجا باقيا من هذا التراث الإنتاجي ومن المهارات الفنية التي استخدمت في الفترات السابقة."
            }
        },
                "Edfina Barrage": {
            description: {
                en: "Edfina Barrage is a major water-control structure on the Rosetta branch of the Nile. Barrages help regulate river levels and distribute water through connected irrigation systems, supporting agriculture and the management of water resources. The site reflects the importance of the Nile to the communities and farmland of Beheira. It also offers an opportunity to understand how engineering works have influenced the landscape and the development of settlements along the river.",
                ar: "تُعد قناطر إدفينا منشأة مهمة للتحكم في المياه على فرع رشيد من نهر النيل. وتساعد القناطر على تنظيم مناسيب المياه وتوزيعها عبر شبكات الري المتصلة بها، بما يدعم الزراعة وإدارة الموارد المائية. ويعكس الموقع أهمية النيل بالنسبة إلى المجتمعات والأراضي الزراعية في محافظة البحيرة. كما يتيح فرصة لفهم تأثير المنشآت الهندسية في تشكيل البيئة وتطور التجمعات السكانية الممتدة على ضفاف النهر."
            },
            history: {
                en: "The development of barrages and irrigation infrastructure became a central part of modern water management in Egypt, where agriculture has long depended on the Nile. Edfina Barrage is associated with efforts to regulate the Rosetta branch and improve the management of water for surrounding agricultural areas. Its history forms part of the broader story of public works and irrigation engineering in the Nile Delta.",
                ar: "أصبح إنشاء القناطر وتطوير البنية الأساسية للري جزءا أساسيا من إدارة المياه الحديثة في مصر، حيث اعتمدت الزراعة منذ زمن طويل على نهر النيل. وترتبط قناطر إدفينا بجهود تنظيم فرع رشيد وتحسين إدارة المياه للأراضي الزراعية المحيطة. ويمثل تاريخها جزءا من قصة مشروعات الري والأعمال الهندسية العامة في دلتا النيل."
            }
        },
        "Abu Mandour Mosque": {
            description: {
                en: "Abu Mandour Mosque is a religious landmark in the Abu Mandour area of Rashid, close to the Nile. Its setting connects the spiritual life of the city with the river landscape that has shaped Rashid's history. The mosque is visited as a place of worship and as part of the area's cultural identity. Its surroundings also help visitors appreciate the relationship between historic religious sites, local communities and the natural environment.",
                ar: "يقع مسجد أبو مندور في منطقة أبو مندور بمدينة رشيد بالقرب من نهر النيل. ويربط موقعه بين الحياة الدينية للمدينة والمشهد النهري الذي أسهم في تشكيل تاريخ رشيد. ويُعد المسجد مكانا للعبادة وعنصرا من عناصر الهوية الثقافية للمنطقة. كما تساعد البيئة المحيطة به الزائر على تقدير العلاقة بين المواقع الدينية التاريخية والمجتمع المحلي والطبيعة."
            },
            history: {
                en: "The mosque is associated with the religious heritage of Rashid and the long-standing importance of the Abu Mandour area. Religious sites along the Nile often served as centres for worship and community life, while their locations reflected the settlement patterns of the region. The mosque's history should be viewed within the broader development of Rashid and its religious landscape.",
                ar: "يرتبط المسجد بالتراث الديني لمدينة رشيد وبالأهمية التي اكتسبتها منطقة أبو مندور عبر الزمن. وكانت المواقع الدينية القريبة من النيل تؤدي دورا في العبادة والحياة المجتمعية، كما ارتبطت مواقعها بأنماط الاستقرار السكاني في المنطقة. ويمكن فهم تاريخ المسجد ضمن التطور العام لمدينة رشيد ومشهدها الديني."
            }
        },
        "Al-Tawba Mosque": {
            description: {
                en: "Al-Tawba Mosque is one of the religious landmarks of Damanhur. As a place of worship within the city's central urban area, it forms part of the daily life and built environment of the local community. Mosques have traditionally served not only religious needs but also educational and social functions. The building contributes to the historic character of Damanhur and reflects the continuing role of religious architecture in the city.",
                ar: "يُعد مسجد التوبة أحد المعالم الدينية في مدينة دمنهور. وبصفته مكانا للعبادة داخل المنطقة الحضرية المركزية، فإنه يمثل جزءا من الحياة اليومية والنسيج العمراني للمجتمع المحلي. وقد أدت المساجد تقليديا أدوارا دينية وتعليمية واجتماعية إلى جانب إقامة الشعائر. ويسهم المبنى في إبراز الطابع التاريخي لدمنهور ويعكس استمرار أهمية العمارة الدينية في المدينة."
            },
            history: {
                en: "Damanhur has a long history as an administrative and commercial centre in the western Nile Delta. Its mosques reflect different stages of the city's urban and religious development. Al-Tawba Mosque forms part of this local heritage, linking present-day worship with the historical role of mosques in organizing community life.",
                ar: "تمتلك دمنهور تاريخا طويلا بوصفها مركزا إداريا وتجاريا في غرب دلتا النيل. وتعكس مساجدها مراحل مختلفة من تطور المدينة عمرانيا ودينيا. ويأتي مسجد التوبة ضمن هذا التراث المحلي، رابطا بين العبادة في الوقت الحاضر والدور التاريخي للمساجد في تنظيم حياة المجتمع."
            }
        },
        "Al-Habashi Mosque": {
            description: {
                en: "Al-Habashi Mosque is among the recognized historic mosques of Damanhur. It is part of the city's religious and architectural landscape and provides a place for worship within an established urban neighbourhood. The mosque helps illustrate the importance of religious buildings in shaping public spaces and community identity. Visitors can consider it alongside other historic features of central Damanhur to gain a broader impression of the city's heritage.",
                ar: "يُعد مسجد الحبشي من المساجد التاريخية المعروفة في دمنهور. وهو جزء من المشهد الديني والمعماري للمدينة، ويوفر مكانا للعبادة داخل أحد أحيائها العمرانية. ويساعد المسجد على توضيح أهمية المباني الدينية في تشكيل الأماكن العامة والهوية المجتمعية. ويمكن للزائر مشاهدته إلى جانب المعالم التاريخية الأخرى في وسط دمنهور لتكوين صورة أشمل عن تراث المدينة."
            },
            history: {
                en: "The mosque belongs to the history of Damanhur's religious institutions and the growth of its central districts. Across the Nile Delta, mosques have long been important markers of neighbourhood life and local identity. Al-Habashi Mosque contributes to this continuing tradition and to the record of Damanhur's historic urban development.",
                ar: "ينتمي المسجد إلى تاريخ المؤسسات الدينية في دمنهور ونمو أحيائها المركزية. فقد ظلت المساجد في مدن دلتا النيل علامات مهمة للحياة داخل الأحياء وللهوية المحلية. ويسهم مسجد الحبشي في استمرار هذا التقليد وفي توثيق التطور العمراني التاريخي لمدينة دمنهور."
            }
        },
        "Monastery of Saint Macarius": {
            description: {
                en: "The Monastery of Saint Macarius is one of the major Coptic Orthodox monastic centres in Wadi El Natrun. The monastery is known for its spiritual life, churches and long-standing monastic tradition. Its setting in the desert reflects the environment that attracted early Christian monks seeking solitude and a life of prayer. The monastery remains an important religious destination and a place where visitors can learn about the history of Egyptian monasticism.",
                ar: "يُعد دير الأنبا مقار واحدا من المراكز الرهبانية القبطية الأرثوذكسية المهمة في وادي النطرون. ويشتهر الدير بحياته الروحية وكنائسه وتقاليده الرهبانية الممتدة عبر الزمن. ويعكس موقعه الصحراوي طبيعة البيئة التي جذبت الرهبان المسيحيين الأوائل الباحثين عن العزلة والتفرغ للصلاة. ولا يزال الدير مقصدا دينيا مهما ومكانا للتعرف على تاريخ الرهبنة المصرية."
            },
            history: {
                en: "The monastery is connected with Saint Macarius the Great, a fourth-century monk whose spiritual influence helped shape the monastic movement in the Egyptian desert. Over many centuries, the community developed and preserved its religious traditions despite periods of difficulty and change. The monastery is an important part of the historic network of Coptic monasteries in Wadi El Natrun.",
                ar: "يرتبط الدير بالأنبا مقار الكبير، وهو راهب من القرن الرابع الميلادي كان لتأثيره الروحي دور مهم في تشكيل الحركة الرهبانية في الصحراء المصرية. وعلى مدى قرون، استمر المجتمع الرهباني في الحفاظ على تقاليده الدينية رغم ما مر به من فترات صعبة وتغيرات. ويُعد الدير جزءا مهما من مجموعة الأديرة القبطية التاريخية في وادي النطرون."
            }
        },
        "Monastery of Saint Bishoy": {
            description: {
                en: "The Monastery of Saint Bishoy is one of the best-known Coptic Orthodox monasteries in Wadi El Natrun. It is an active monastic community with churches and spaces connected with prayer and religious life. The monastery's desert location and long tradition make it an important destination for religious visitors and people interested in the history of Christianity in Egypt. Its buildings and atmosphere reflect the continuity of monastic life in the region.",
                ar: "يُعد دير الأنبا بيشوي من أشهر الأديرة القبطية الأرثوذكسية في وادي النطرون. وهو مجتمع رهباني قائم يضم كنائس وأماكن ترتبط بالصلاة والحياة الدينية. ويجعل موقع الدير في الصحراء وتقاليده الممتدة منه مقصدا مهما للزوار المهتمين بالتاريخ الديني وتاريخ المسيحية في مصر. وتعكس مبانيه وأجواؤه استمرار الحياة الرهبانية في المنطقة."
            },
            history: {
                en: "The monastery takes its name from Saint Bishoy, an early Egyptian Christian monk whose life became central to the spiritual memory of Wadi El Natrun. The monastery grew as part of the region's ancient monastic communities and has continued to serve as a centre of Coptic Orthodox worship and monastic life. Its history is intertwined with the wider development of Egyptian desert monasticism.",
                ar: "يحمل الدير اسم الأنبا بيشوي، أحد الرهبان المسيحيين المصريين الأوائل الذين ارتبطت سيرتهم بالذاكرة الروحية لوادي النطرون. ونما الدير ضمن المجتمعات الرهبانية القديمة في المنطقة، واستمر في أداء دوره مركزا للعبادة والحياة الرهبانية القبطية الأرثوذكسية. ويرتبط تاريخه بالتطور الأوسع للرهبنة المصرية في الصحراء."
            }
        },
        "Syrian Monastery": {
            description: {
                en: "The Syrian Monastery is a historic Coptic Orthodox monastery in Wadi El Natrun, distinguished by its artistic and manuscript heritage. Its churches and monastic spaces preserve features that reflect centuries of religious practice and artistic expression. The monastery is especially valued by visitors interested in historic church decoration, icons and the preservation of written heritage. It remains part of the living monastic landscape of the region.",
                ar: "دير السريان دير قبطي أرثوذكسي تاريخي في وادي النطرون، ويتميز بتراثه الفني والمخطوطات. وتحفظ كنائسه ومبانيه الرهبانية عناصر تعكس قرونا من الممارسات الدينية والتعبير الفني. ويحظى الدير باهتمام خاص من الزوار المهتمين بزخارف الكنائس والأيقونات والحفاظ على التراث المكتوب. ولا يزال جزءا من المشهد الرهباني الحي في المنطقة."
            },
            history: {
                en: "The monastery developed as a centre for monks with connections to Syrian Christian communities, which explains the name by which it is known. Across the centuries it became an important home for manuscripts, religious art and Coptic monastic traditions. Its history reflects the cultural exchange that took place within the monasteries of Wadi El Natrun and the wider Christian world.",
                ar: "تطور الدير ليكون مركزا لرهبان ارتبطوا بجماعات مسيحية سريانية، وهو ما يفسر الاسم المعروف به. وأصبح عبر القرون موطنا مهما للمخطوطات والفنون الدينية والتقاليد الرهبانية القبطية. ويعكس تاريخه صورا من التبادل الثقافي الذي شهدته أديرة وادي النطرون وصلاتها بالعالم المسيحي الأوسع."
            }
        },
        "Baramus Monastery": {
            description: {
                en: "Baramus Monastery is one of the ancient Coptic Orthodox monasteries of Wadi El Natrun. It is part of a group of desert monasteries that have maintained a strong spiritual presence in the region for many centuries. The monastery's churches and monastic buildings reflect the practical and religious needs of a community devoted to prayer and worship. It offers visitors insight into the continuity of monastic traditions in Egypt.",
                ar: "يُعد دير البراموس واحدا من الأديرة القبطية الأرثوذكسية القديمة في وادي النطرون. وينتمي إلى مجموعة من الأديرة الصحراوية التي حافظت على حضور روحي مهم في المنطقة على مدى قرون طويلة. وتعكس كنائسه ومبانيه الرهبانية الاحتياجات العملية والدينية لمجتمع يكرس حياته للصلاة والعبادة. ويمنح الزائر فرصة للتعرف على استمرار التقاليد الرهبانية في مصر."
            },
            history: {
                en: "Baramus is traditionally counted among the earliest monasteries of Wadi El Natrun. Its name is commonly linked with the Roman brothers Maximus and Domitius in Coptic monastic tradition. The monastery developed within the early flowering of Egyptian desert monasticism and has continued through successive periods to preserve its religious role and heritage.",
                ar: "يُعد دير البراموس تقليديا من أقدم أديرة وادي النطرون. ويرتبط اسمه في التراث الرهباني القبطي بالأخوين الرومانيين مكسيموس ودوماديوس. وقد نشأ الدير ضمن البدايات المزدهرة للرهبنة الصحراوية المصرية، واستمر عبر عصور متعاقبة محافظا على دوره الديني وتراثه."
            }
        },
                "Wadi El Natrun Lakes": {
            description: {
                en: "Wadi El Natrun is a desert depression known for its saline lakes and distinctive natural environment. The lakes vary in salinity and appearance, creating landscapes that contrast with the surrounding desert. The basin is also important for its mineral resources and ecological characteristics. Visitors can appreciate the unusual scenery while learning how water, geology and climate have shaped this part of the western desert.",
                ar: "وادي النطرون منخفض صحراوي يشتهر ببحيراته الملحية وبيئته الطبيعية المميزة. وتختلف البحيرات في درجة الملوحة ومظهر المياه، فتكوّن مشاهد طبيعية متباينة مع الصحراء المحيطة. كما تتميز المنطقة بمواردها المعدنية وخصائصها البيئية. ويمكن للزائر الاستمتاع بالمشهد والتعرف على دور المياه والتكوينات الجيولوجية والمناخ في تشكيل هذا الجزء من الصحراء الغربية."
            },
            history: {
                en: "The name Wadi El Natrun is connected with natron, a naturally occurring mineral mixture historically collected in the area and used for several purposes in ancient Egypt. The basin's lakes and mineral deposits influenced human activity in the region over a long period. The area later became especially significant in Christian history because its remote desert setting supported the growth of monastic communities.",
                ar: "يرتبط اسم وادي النطرون بمادة النطرون، وهي خليط معدني طبيعي جُمع من المنطقة واستخدم في أغراض متعددة في مصر القديمة. وقد أثرت البحيرات والرواسب المعدنية في أنشطة الإنسان بالمنطقة عبر فترات طويلة. ثم اكتسب الوادي أهمية خاصة في التاريخ المسيحي، إذ ساعد موقعه الصحراوي الهادئ على نشأة المجتمعات الرهبانية ونموها."
            }
        },
        "Edku Salt Pans": {
            description: {
                en: "The salt pans around Edku form part of the economic and environmental landscape near Lake Edku. Salt production depends on the controlled evaporation of water, leaving salt crystals that can be collected and processed. The activity reflects the relationship between local livelihoods and the natural resources of the coastal lake environment. The area also offers a view of the ways in which traditional economic practices interact with the surrounding wetlands and landscape.",
                ar: "تمثل الملاحات المحيطة بإدكو جزءا من المشهد الاقتصادي والبيئي بالقرب من بحيرة إدكو. وتعتمد صناعة الملح على تبخير المياه بصورة منظمة، بما يسمح بتكوّن بلورات الملح وجمعها وتجهيزها. ويعكس هذا النشاط العلاقة بين مصادر الرزق المحلية والموارد الطبيعية للبيئة الساحلية المحيطة بالبحيرة. كما توضح المنطقة كيفية ارتباط الأنشطة الاقتصادية التقليدية بالأراضي الرطبة والمناظر الطبيعية المحيطة."
            },
            history: {
                en: "Salt has long been an important natural resource in Egypt, and coastal areas around lagoons and lakes have supported salt-related activities. The Edku area forms part of this wider tradition, with local production shaped by the availability of saline water and suitable evaporation conditions. Salt production remains one aspect of the area's economic identity.",
                ar: "كان الملح موردا طبيعيا مهما في مصر منذ فترات طويلة، وأسهمت المناطق الساحلية المحيطة بالبحيرات والبحيرات الشاطئية في دعم أنشطة إنتاجه. وتنتمي منطقة إدكو إلى هذا التقليد الأوسع، حيث يتأثر الإنتاج المحلي بتوافر المياه المالحة والظروف المناسبة للتبخر. ولا يزال إنتاج الملح أحد الجوانب المرتبطة بالهوية الاقتصادية للمنطقة."
            }
        },
        "Nile and Mediterranean Meeting Point": {
            description: {
                en: "The area near Rashid is known for the meeting of the Rosetta branch of the Nile with the Mediterranean Sea. This coastal landscape brings together river and sea environments and highlights the geographical importance of the Nile Delta. The changing colours of the water, the shoreline and the surrounding natural scenery make the area notable for visitors. It is also a place to reflect on the role of the river in shaping settlement, agriculture and trade in northern Egypt.",
                ar: "تشتهر المنطقة القريبة من رشيد بوصول فرع رشيد من نهر النيل إلى البحر المتوسط. ويجمع هذا المشهد الساحلي بين بيئة النهر والبحر، ويبرز الأهمية الجغرافية لدلتا النيل. كما تجعل تغيرات ألوان المياه وخط الساحل والمناظر الطبيعية المحيطة المكان مميزا للزوار. وهو موقع مناسب للتأمل في دور النهر في تشكيل الاستقرار البشري والزراعة والتجارة في شمال مصر."
            },
            history: {
                en: "The Rosetta branch has played an important role in the history of the western Nile Delta, supporting agriculture, transport and trade. Rashid grew in importance because of its position near the river's connection with the Mediterranean. The coastline and river mouth have changed naturally over time, but their geographical relationship has remained central to the identity and history of the area.",
                ar: "أدى فرع رشيد دورا مهما في تاريخ غرب دلتا النيل، إذ دعم الزراعة والنقل والتجارة. واكتسبت مدينة رشيد أهمية بسبب موقعها بالقرب من اتصال النهر بالبحر المتوسط. وقد تغير خط الساحل ومصب النهر بفعل العوامل الطبيعية عبر الزمن، لكن العلاقة الجغرافية بينهما ظلت عنصرا أساسيا في هوية المنطقة وتاريخها."
            }
        },
        "Damanhur Opera House": {
            description: {
                en: "Damanhur Opera House is a historic cultural building in the centre of the city. Its architecture reflects an era when theatres and performance venues played an important role in public cultural life. The building is associated with music, theatre and artistic events, and its preservation gives Damanhur a distinctive cultural landmark. It represents the value of cultural institutions outside the largest metropolitan centres and the role they play in bringing artistic experiences to local communities.",
                ar: "دار أوبرا دمنهور مبنى ثقافي تاريخي يقع في وسط المدينة. وتعكس عمارته فترة كان للمسارح وقاعات العروض فيها دور مهم في الحياة الثقافية العامة. ويرتبط المبنى بالموسيقى والمسرح والفعاليات الفنية، كما يمنح الحفاظ عليه دمنهور معلما ثقافيا مميزا. ويمثل قيمة المؤسسات الثقافية خارج المدن الكبرى ودورها في إتاحة التجارب الفنية للمجتمعات المحلية."
            },
            history: {
                en: "The building dates to 1930 and forms part of the architectural and cultural history of modern Damanhur. Its continued recognition as an opera house reflects the city's long-standing interest in public arts and performance. The building's history also illustrates the development of cultural facilities in Egyptian provincial cities during the twentieth century.",
                ar: "يرجع تاريخ المبنى إلى عام 1930، وهو جزء من التاريخ المعماري والثقافي الحديث لمدينة دمنهور. واستمرار ارتباطه بدار الأوبرا يعكس اهتمام المدينة بالفنون والعروض العامة. كما يوضح تاريخ المبنى تطور المنشآت الثقافية في المدن المصرية خارج العاصمة خلال القرن العشرين."
            }
        },
        "Rashid Historic Houses": {
            description: {
                en: "Rashid is distinguished by a remarkable collection of historic houses that preserve the character of its old town. These residences are known for traditional architectural elements and for the way they fit into the narrow streets and historic urban fabric. Together, they tell the story of family life, commerce and craftsmanship in a town that once held an important position on the Nile and Mediterranean trade routes. Exploring the houses offers visitors a broader understanding of Rashid's architectural identity.",
                ar: "تتميز مدينة رشيد بمجموعة لافتة من المنازل التاريخية التي تحفظ ملامح مدينتها القديمة. وتشتهر هذه المساكن بعناصرها المعمارية التقليدية وباندماجها مع الشوارع الضيقة والنسيج العمراني التاريخي. وتحكي المنازل مجتمعة جانبا من تاريخ الحياة الأسرية والتجارة والحرف في مدينة احتلت مكانة مهمة على طرق التجارة النهرية والبحرية. ويساعد استكشافها الزائر على تكوين فهم أوسع للهوية المعمارية لمدينة رشيد."
            },
            history: {
                en: "Many of Rashid's surviving historic houses are associated with the Ottoman period, when the town experienced commercial activity and urban growth. Their architecture reflects local adaptation and the influence of wider regional building traditions. The houses are now recognized as an important part of Egypt's architectural heritage, and conservation work helps protect the historic character of Rashid for future generations.",
                ar: "يرتبط كثير من المنازل التاريخية الباقية في رشيد بالعصر العثماني، حين شهدت المدينة نشاطا تجاريا ونموا عمرانيا. وتعكس عمارتها التكيف مع الظروف المحلية وتأثير التقاليد المعمارية الإقليمية الأوسع. وتُعد هذه المنازل اليوم جزءا مهما من التراث المعماري المصري، وتسهم أعمال الحفاظ والترميم في حماية الطابع التاريخي لرشيد للأجيال القادمة."
            }
        }
    };

    /* =========================
       7. CATEGORY TRANSLATIONS
    ========================= */

    const categoryNames = {
        "History & Heritage": "التاريخ والتراث",
        "Religion & Spirituality": "الدين والروحانية",
        "Nature & Wildlife": "الطبيعة والحياة البرية",
        "Culture & Architecture": "الثقافة والعمارة"
    };

    /* =========================
       8. LANGUAGE HELPERS
    ========================= */

    function titleFor(item) {
        return `${item.name} | ${arabicNames[item.name] || ""}`;
    }

    function locationFor(item) {
        return currentLanguage === "ar" ? item.arLocation : item.location;
    }

    function descriptionFor(item) {
        return currentLanguage === "ar" ? item.arDesc : item.desc;
    }

    /* =========================
       9. IMAGE FALLBACK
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
                const match = pages.find(page => page.imageinfo?.[0]?.thumburl);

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
       10. RENDER ATTRACTIONS
       Card descriptions remain unchanged.
    ========================= */

    function renderAttractions() {
        const container = document.getElementById("attractions-container");
        if (!container) return;

        container.innerHTML = "";

        const categories = [...new Set(attractions.map(item => item.category))];

        categories.forEach(category => {
            const section = document.createElement("section");
            section.className = "category-section";

            const heading = document.createElement("div");
            heading.className = "category-heading";

            const h = document.createElement("h3");
            h.textContent =
                currentLanguage === "ar" ? categoryNames[category] : category;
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

                    card.appendChild(makeImage(item.image, titleFor(item)));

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

                    card.addEventListener("click", () => showAttraction(item));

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
   11. ATTRACTION DETAILS
   Image -> Detailed description -> Historical background -> Visitor note
========================= */

function showAttraction(item) {

    currentAttraction = item;

    try {
        sessionStorage.setItem("beheiraCurrentPage", item.name);
    } catch (error) {
        console.warn("Could not save current attraction.");
    }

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
            ? "→ العودة للاكتشاف"
            : "← Back to Discover";

    back.addEventListener("click", backToDiscover);

    const title = document.createElement("h1");
    title.className = "detail-title";
    title.textContent = titleFor(item);

    const loc = document.createElement("p");
    loc.className = "detail-location";
    loc.textContent = locationFor(item);

    const img = makeImage(item.image, titleFor(item), "detail-image");

    const text = document.createElement("div");
    text.className = "detail-text";

    const details = attractionDetails[item.name];

    const descriptionParagraph = document.createElement("p");

    descriptionParagraph.textContent =
        currentLanguage === "ar"
            ? details.description.ar
            : details.description.en;

    const historyHeading = document.createElement("h2");

    historyHeading.textContent =
        currentLanguage === "ar"
            ? "نبذة تاريخية"
            : "Historical Background";

    const historyParagraph = document.createElement("p");

    historyParagraph.textContent =
        currentLanguage === "ar"
            ? details.history.ar
            : details.history.en;

    text.append(
        descriptionParagraph,
        historyHeading,
        historyParagraph
    );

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
        left: 0,
        behavior: "smooth"
    });
}

    /* =========================
       12. BACK TO DISCOVER
    ========================= */

    function backToDiscover() {
        detailPage.classList.add("hidden");
        mainContent.classList.remove("hidden");
        footer.classList.remove("hidden");
        currentAttraction = null;
sessionStorage.removeItem("beheiraCurrentPage");
        document.getElementById("discover").scrollIntoView({
            behavior: "smooth"
        });
    }

    /* =========================
       13. LANGUAGE SYSTEM
    ========================= */

    function setLanguage(language) {
        currentLanguage = language;
        document.documentElement.lang = language;

        document.body.classList.toggle("rtl", language === "ar");

        document.querySelectorAll("[data-en][data-ar]").forEach(element => {
            element.textContent =
                language === "ar" ? element.dataset.ar : element.dataset.en;
        });

        languageSwitch.textContent =
            language === "ar" ? "English" : "العربية";

        const prompt = document.getElementById("visitor-prompt");
        if (prompt) {
            prompt.textContent =
                language === "ar" ? "اختر لغتك" : "Choose Your Language";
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
       14. ENTER WEBSITE
    ========================= */

    function enterWebsite(language) {

    sessionStorage.setItem("beheiraEntered", "true");

    welcomeScreen.classList.add("hidden");
    mainWebsite.classList.remove("hidden");

    setLanguage(language);

    window.scrollTo({
        top: 0,
        left: 0,
        behavior: "instant"
    });
}
    /* =========================
       15. LANGUAGE BUTTONS
    ========================= */

    document.getElementById("egyptian-btn").addEventListener("click", () => {
        enterWebsite("ar");
    });

    document.getElementById("foreign-btn").addEventListener("click", () => {
        enterWebsite("en");
    });

    languageSwitch.addEventListener("click", () => {
        setLanguage(currentLanguage === "en" ? "ar" : "en");
    });
    /* =========================
       16. THEME SYSTEM
    ========================= */

    function setTheme(theme) {
        document.body.classList.toggle("dark-mode", theme === "dark");

        themeToggle.setAttribute(
            "aria-label",
            theme === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"
        );

        try {
            localStorage.setItem("beheiraTheme", theme);
        } catch (error) {
            console.warn("Could not save theme preference.");
        }
    }

    themeToggle.addEventListener("click", () => {
        const isDark = document.body.classList.contains("dark-mode");

        setTheme(isDark ? "light" : "dark");
    });

    try {
        const savedTheme = localStorage.getItem("beheiraTheme");

        if (savedTheme === "dark" || savedTheme === "light") {
            setTheme(savedTheme);
        }
    } catch (error) {
        console.warn("Could not load theme preference.");
    }
        /* =========================
       17. BACK TO MAIN MENU
    ========================= */

    mainMenuButton.addEventListener("click", () => {

        closeMenu();

        detailPage.classList.add("hidden");
        mainContent.classList.remove("hidden");
        footer.classList.remove("hidden");

        currentAttraction = null;
sessionStorage.removeItem("beheiraEntered");
sessionStorage.removeItem("beheiraCurrentPage");
        mainWebsite.classList.add("hidden");
        welcomeScreen.classList.remove("hidden");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });
    /* =========================
       16. NAVIGATION MENU
    ========================= */

    function closeMenu() {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
    }

    menuToggle.addEventListener("click", event => {
        event.stopPropagation();

        const active = navLinks.classList.toggle("active");
        menuToggle.setAttribute("aria-expanded", String(active));
        menuToggle.setAttribute(
            "aria-label",
            active ? "Close navigation" : "Open navigation"
        );
    });

    /* =========================
       17. NAVIGATION LINKS
    ========================= */

    document.querySelectorAll(".nav-links a, .footer-links a").forEach(link => {
        link.addEventListener("click", event => {
            closeMenu();

            if (currentAttraction) {
                detailPage.classList.add("hidden");
                mainContent.classList.remove("hidden");
                footer.classList.remove("hidden");
                currentAttraction = null;
                sessionStorage.removeItem("beheiraCurrentPage");
            }

            const target = document.querySelector(link.getAttribute("href"));

            if (target) {
                event.preventDefault();
                target.scrollIntoView({ behavior: "smooth" });
            }
        });
    });

    /* =========================
       18. BRAND BUTTON
    ========================= */

    const brand = document.querySelector(".nav-brand");

    if (brand) {
        brand.addEventListener("click", event => {
            event.preventDefault();
            closeMenu();

            if (currentAttraction) {
                detailPage.classList.add("hidden");
                currentAttraction = null;
                sessionStorage.removeItem("beheiraCurrentPage");
            }

            mainContent.classList.remove("hidden");
            footer.classList.remove("hidden");

            document.getElementById("home").scrollIntoView({
                behavior: "smooth"
            });
        });
    }

    /* =========================
       19. CLOSE MENU OUTSIDE CLICK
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
       20. ESCAPE KEY
    ========================= */

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeMenu();
        }
    });

    /* =========================
       21. YOUTUBE PLAYER
    ========================= */

    function initializeYouTubePlayer() {
        const frame = document.getElementById("beheira-video");

        if (!frame || !window.YT || !window.YT.Player || videoPlayer) {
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
       22. VIDEO BACKWARD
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
       23. VIDEO FORWARD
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
   24. INITIALIZATION
========================= */

history.scrollRestoration = "manual";

renderAttractions();

const savedLanguage = localStorage.getItem("beheiraLanguage") || "en";
const enteredWebsite = sessionStorage.getItem("beheiraEntered");
const savedAttraction = sessionStorage.getItem("beheiraCurrentPage");

if (enteredWebsite === "true") {

    welcomeScreen.classList.add("hidden");
    mainWebsite.classList.remove("hidden");

    setLanguage(savedLanguage);

    if (savedAttraction) {

        const attractionToRestore = attractions.find(
            item => item.name === savedAttraction
        );

        if (attractionToRestore) {
            showAttraction(attractionToRestore);
        } else {
            currentAttraction = null;
            detailPage.classList.add("hidden");
            mainContent.classList.remove("hidden");
            footer.classList.remove("hidden");
        }

    } else {

        currentAttraction = null;
        detailPage.classList.add("hidden");
        mainContent.classList.remove("hidden");
        footer.classList.remove("hidden");

    }

} else {

    welcomeScreen.classList.remove("hidden");
    mainWebsite.classList.add("hidden");

}

window.scrollTo(0, 0);
});

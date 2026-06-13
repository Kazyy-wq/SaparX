// ============== SaparX — DATA ==============

const TOURS = [{
        id: 1,
        name: "Париж — Сүйіспеншілік қаласы",
        country: "Франция",
        continent: "europe",
        image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1200&q=80",
            "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=1200&q=80",
            "https://i.ytimg.com/vi/9DK9n4YxF34/maxresdefault.jpg",
            "https://as2.ftcdn.net/jpg/02/93/16/05/1000_F_293160594_0LTeMr6tBj5e5FcRXeIEfJBUMgppWDvM.jpg"
        ],
        price: 485000,
        rating: 4.9,
        reviews: 127,
        duration: "7 күн / 6 түн",
        groupSize: "2–15 адам",
        category: "luxury",
        tag: "Бестселлер",
        description: "Сүйіспеншілік пен мәдениет қаласы Парижде — Эйфель мұнарасынан бастап Лувр музейіне дейін. Алтай Тревел сізге ұмытылмас тәжірибе ұсынады.",
        includes: ["Бизнес-класс авиабилет", "5★ қонақ үй", "Жеке гид", "Барлық трансфер", "Таңертеңгілік тамақ"],
        hotel: { name: "Le Meurice Paris", stars: 5, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80" },
        program: [
            { day: 1, title: "Келу және орналасу", desc: "Шарль де Голль әуежайынан қарсы алу, 5★ қонақ үйге трансфер. Кешкі серуен Seine өзені жағасында." },
            { day: 2, title: "Эйфель мұнарасы және Лувр", desc: "Таңертең Лувр музейіне барамыз, түстен кейін Эйфель мұнарасына шығамыз. Кешкі жарықтарды тамашалаймыз." },
            { day: 3, title: "Версаль сарайы", desc: "Күні бойы Версальда — ең ұлы сарай мен бақшаларда серуен." },
            { day: 4, title: "Монмартр және Муссо", desc: "Суретшілер ауданы Монмартр, Орсе музейі, кешке Seine өзенінде кеме сапары." },
            { day: 5, title: "Шоппинг күні", desc: "Champs-Élysées, Le Marais аудандарында шоппинг. Еркін уақыт." },
            { day: 6, title: "Жақын маңдағы жерлер", desc: "Monet бақшасы немесе Шампань облысына саяхат." },
            { day: 7, title: "Қоштасу", desc: "Соңғы таңертеңгілік тамақ, сувенир сатып алу, аэропортқа трансфер." }
        ]
    },
    {
        id: 2,
        name: "Мальдив аралдары",
        country: "Мальдив",
        continent: "asia",
        image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1200&q=80",
            "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=1200&q=80",
            "https://images.unsplash.com/photo-1540202404-1b927e27fa8b?w=1200&q=80",
            "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80"
        ],
        price: 720000,
        rating: 5.0,
        reviews: 89,
        duration: "10 күн / 9 түн",
        groupSize: "2–6 адам",
        category: "luxury",
        tag: "VIP",
        description: "Мөлдір мұхит суы, ақ құм жиектері және судағы виллалар. Мальдив — жер бетіндегі ең романтикалық орын.",
        includes: ["Бизнес-класс авиабилет", "Overwater бунгало", "All Inclusive", "Су спорттары", "Дайвинг сабағы"],
        hotel: { name: "One & Only Reethi Rah", stars: 5, image: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=800&q=80" },
        program: [
            { day: 1, title: "Келу", desc: "Мале аэропортынан гидросамолетпен аралға жету. Overwater вилласына орналасу." },
            { day: 2, title: "Рифте дайвинг", desc: "Сертификатталған нұсқаушымен маржан рифтерін зерттеу." },
            { day: 3, title: "Жеке пляж күні", desc: "Тыныш шығанақта серуен, сноркелинг, массаж." },
            { day: 4, title: "Балық аулау және кеме", desc: "Жергілікті балықшылармен бірге дәстүрлі дхони кемесінде." },
            { day: 5, title: "Тасбақалар аралы", desc: "Теңіз тасбақаларымен жүзу — ерекше тәжірибе." },
            { day: 6, title: "Spa & Wellness", desc: "Аралда SPA күні — традиционалды Мальдив массажы." },
            { day: 7, title: "Тропикалық серуен", desc: "Джунглиде серуен, экзотикалық жемістер дегустациясы." },
            { day: 8, title: "Су спорты күні", desc: "Серфинг, кайтсерфинг, жел жекпе-жегі." },
            { day: 9, title: "Батыс күні", desc: "Күн батысын тамашалаумен ерекше кеш." },
            { day: 10, title: "Қоштасу", desc: "Соңғы таңертеңгі тамақ және аэропортқа трансфер." }
        ]
    },
    {
        id: 3,
        name: "Токио — Болашақ мен дәстүр",
        country: "Жапония",
        continent: "asia",
        image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1200&q=80",
            "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=1200&q=80",
            "https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?w=1200&q=80",
            "https://cdn-kz.kursiv.media/wp-content/uploads/2025/02/23-15-1536x864.jpg"
        ],
        price: 550000,
        rating: 4.8,
        reviews: 203,
        duration: "8 күн / 7 түн",
        groupSize: "4–12 адам",
        category: "cultural",
        tag: "Танымал",
        description: "Жапонияның жүрегі — технологиялар мен дәстүрдің тамаша үйлесімі. Сакура маусымында немесе қыста — Токио әрқашан таң қалдырады.",
        includes: ["Авиабилет", "4★ қонақ үй", "JR Rail Pass", "Жеке гид", "Таңертеңгілік тамақ"],
        hotel: { name: "Park Hyatt Tokyo", stars: 5, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80" },
        program: [
            { day: 1, title: "Токиоға қош келдіңіз", desc: "Narita аэропортынан трансфер. Shibuya кресингінде кеш." },
            { day: 2, title: "Сенсо-жи және Асакуса", desc: "Токионың ең ескі буддистік храмы, гейша аудандары." },
            { day: 3, title: "Harajuku және Shibuya", desc: "Жастар мәдениеті, Meiji Shrine, дизайнерлік дүкендер." },
            { day: 4, title: "Киотоға саяхат", desc: "Синкансен пойызымен Киотоға бару, алтын павильон, гейша аудандары." },
            { day: 5, title: "Осака күні", desc: "Осака қамалы, Dotonbori, жергілікті тамақ дегустациясы." },
            { day: 6, title: "Фуджи тауы", desc: "Жапонияның символы — Фуджи тауына бару, ашылатын жерлерін тамашалау." },
            { day: 7, title: "Акихабара", desc: "Электроника және аниме аудандары, ерекше сувенирлер." },
            { day: 8, title: "Қоштасу", desc: "Соңғы серуен, Tokyo Skytree, аэропортқа трансфер." }
        ]
    },
    {
        id: 4,
        name: "Дубай — Сән мен заманауилық",
        country: "БАЭ",
        continent: "middleeast",
        image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1200&q=80",
            "https://images.unsplash.com/photo-1526495124232-a04e1849168c?w=1200&q=80",
            "https://images.unsplash.com/photo-1518684079-3c830dcef090?w=1200&q=80",
            "https://fnst.axflare.com/news/img/JPEG/OKDsmkxRjv.jpeg"
        ],
        price: 390000,
        rating: 4.7,
        reviews: 315,
        duration: "5 күн / 4 түн",
        groupSize: "2–20 адам",
        category: "luxury",
        tag: "Хит",
        description: "Шөл даланың ортасындағы ғарышқа ұмтылған мегаполис. Burj Khalifa, жасанды аралдар, алтын базарлар — Дубай таң қалдырады.",
        includes: ["Авиабилет", "5★ қонақ үй", "Desert Safari", "Трансфер", "Таңертеңгілік тамақ"],
        hotel: { name: "Burj Al Arab Jumeirah", stars: 7, image: "https://images.unsplash.com/photo-1526495124232-a04e1849168c?w=800&q=80" },
        program: [
            { day: 1, title: "Дубайға келу", desc: "Аэропорттан трансфер, Downtown Dubai серуені, кеш Burj Khalifa жанында." },
            { day: 2, title: "Дубай белгілері", desc: "Burj Khalifa, Dubai Mall, сонтан Palm Jumeirah, Atlantis отелі." },
            { day: 3, title: "Шөл сафари", desc: "Дюналарда квадроцикл, верблюд мінуі, бедуин шатыры, Belly Dance шоу." },
            { day: 4, title: "Gold Souk және мәдени тур", desc: "Алтын базар, Old Dubai, Dubai Creek, дхов кемесіне мінісу." },
            { day: 5, title: "Қоштасу", desc: "JBR пляжі, Bluewaters Island, аэропортқа трансфер." }
        ]
    },
    {
        id: 5,
        name: "Рим — Мәңгілік қала",
        country: "Италия",
        continent: "europe",
        image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=1200&q=80",
            "https://images.unsplash.com/photo-1529260830199-42c24126f198?w=1200&q=80",
            "https://images.unsplash.com/photo-1555992336-03a23c7b20ee?w=1200&q=80",
            "https://i.ytimg.com/vi/KGYz-pqafmY/maxresdefault.jpg"
        ],
        price: 420000,
        rating: 4.8,
        reviews: 178,
        duration: "6 күн / 5 түн",
        groupSize: "2–16 адам",
        category: "cultural",
        tag: "Мәдени",
        description: "2000 жылдық тарих бір қалада. Колизей, Ватикан, Трevi бұлағы — Рим мәңгілікке сіздің жүрегіңізде қалады.",
        includes: ["Авиабилет", "4★ қонақ үй", "Ватикан тур", "Жеке гид", "Тамақ"],
        hotel: { name: "Hotel Eden Rome", stars: 5, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80" },
        program: [
            { day: 1, title: "Римге келу", desc: "Аэропорттан трансфер, Via Veneto серуені, Trevi бұлағы." },
            { day: 2, title: "Ватикан күні", desc: "Петр соборы, Сикстинская капелла, Ватикан музейлері." },
            { day: 3, title: "Ежелгі Рим", desc: "Колизей, Римдік форум, Palatine тауы." },
            { day: 4, title: "Флоренция сапары", desc: "Жылдам пойызбен Флоренцияға бару, Уффиций галереясы." },
            { day: 5, title: "Трастевере", desc: "Жергілікті аудандар, аутентикалық ресторандар, мозаика шіркеулер." },
            { day: 6, title: "Қоштасу", desc: "Портобелло нарығы, сувенирлер, аэропортқа трансфер." }
        ]
    },
    {
        id: 6,
        name: "Бали — Тропикалық рай",
        country: "Индонезия",
        continent: "asia",
        image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1200&q=80",
            "https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=1200&q=80",
            "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=1200&q=80",
            "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?w=1200&q=80"
        ],
        price: 365000,
        rating: 4.9,
        reviews: 241,
        duration: "9 күн / 8 түн",
        groupSize: "2–10 адам",
        category: "nature",
        tag: "Табиғат",
        description: "Балидің таңертеңгі тыныштығы, рухани храмдар, күріш алқаптары мен тропикалық пляждар. Жан мен тәннің демалысы.",
        includes: ["Авиабилет", "Vila", "Yoga retreat", "Трансфер", "Таңертеңгілік тамақ"],
        hotel: { name: "COMO Uma Ubud", stars: 5, image: "https://images.unsplash.com/photo-1540202404-1b927e27fa8b?w=800&q=80" },
        program: [
            { day: 1, title: "Балиге келу", desc: "Ngurah Rai аэропортынан Ubud виласына трансфер." },
            { day: 2, title: "Ubud зерттеу", desc: "Sacred Monkey Forest, Ubud Palace, дәстүрлі базар." },
            { day: 3, title: "Рухани тур", desc: "Tirta Empul храмы, рухани тазалану рәсімі." },
            { day: 4, title: "Күріш алқаптары", desc: "Tegalalang терраса күріш алқаптары, жергілікті ферма." },
            { day: 5, title: "Volcano тур", desc: "Batur вулканына таңертеңгі шығу, таң атысын тамашалау." },
            { day: 6, title: "Семиньяк пляжі", desc: "Семиньяктың трендің пляжтары, серфинг, бассейн." },
            { day: 7, title: "SPA күні", desc: "Балидік дәстүрлі массаж, кокос йогурты ваннасы." },
            { day: 8, title: "Танцы шоу", desc: "Kecak тітірек биі, Uluwatu храмы күн батысы." },
            { day: 9, title: "Қоштасу", desc: "Соңғы шоппинг, аэропортқа трансфер." }
        ]
    },
    {
        id: 7,
        name: "Барселона — Гауди қаласы",
        country: "Испания",
        continent: "europe",
        image: "https://images.unsplash.com/photo-1523531294919-4bcd7c65e216?w=800&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1523531294919-4bcd7c65e216?w=1200&q=80",
            "https://images.unsplash.com/photo-1464790719320-516ecd75af6c?w=1200&q=80",
            "https://images.unsplash.com/photo-1561518776-e76a5e48f731?w=1200&q=80",
            "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=1200&q=80"
        ],
        price: 445000,
        rating: 4.7,
        reviews: 156,
        duration: "7 күн / 6 түн",
        groupSize: "2–14 адам",
        category: "cultural",
        tag: "Сәулет",
        description: "Гауди архитектурасы, Медитерран теңізі, тасы мен жүзімдіктер. Барселона — рух пен сезімді оятатын қала.",
        includes: ["Авиабилет", "4★ қонақ үй", "Гауди тур", "Трансфер", "Таңертеңгілік тамақ"],
        hotel: { name: "Hotel Arts Barcelona", stars: 5, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80" },
        program: [
            { day: 1, title: "Барселонаға келу", desc: "Аэропорттан трансфер, Ла Рамбла серуені, тапас ресторан." },
            { day: 2, title: "Гауди күні", desc: "Саграда Фамилия, Гуэль паркі, Каса Бальо." },
            { day: 3, title: "Готик аудан", desc: "Barri Gotic, Барселонета пляжі, Порт Олимпик." },
            { day: 4, title: "Монтсеррат", desc: "Тауға шығу, бенедикт монастыры, таңғажайып көріністер." },
            { day: 5, title: "Шоппинг", desc: "Passeig de Gràcia, El Born, дизайнерлік дүкендер." },
            { day: 6, title: "Фламенко шоу", desc: "Дәстүрлі фламенко кешкі спектакль." },
            { day: 7, title: "Қоштасу", desc: "Соңғы серуен, аэропортқа трансфер." }
        ]
    },
    {
        id: 8,
        name: "Алтай тауы — Ұлы қазақ табиғаты",
        country: "Қазақстан",
        continent: "kazakhstan",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80",
            "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=80",
            "https://photocentra.ru/images/main118/1181525_main.jpg",
            "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&q=80"
        ],
        price: 185000,
        rating: 4.9,
        reviews: 98,
        duration: "6 күн / 5 түн",
        groupSize: "4–12 адам",
        category: "nature",
        tag: "Ұлттық",
        description: "Қазақ Алтайының таза ауасы, Маркакөл көлі, биік шыңдар. Ата-баба жерінің ұлылығын сезінетін ерекше сапар.",
        includes: ["Трансфер", "Глэмпинг чатыр", "Жеке гид", "Барлық тамақ", "Жабдықтар"],
        hotel: { name: "Altai Glamping Resort", stars: 4, image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80" },
        program: [
            { day: 1, title: "Алматыдан Алтайға", desc: "Риддер қаласына ұшу, глэмпингке жету." },
            { day: 2, title: "Маркакөл", desc: "Таулы көлде балық аулау, кеме, жергілікті тамақ." },
            { day: 3, title: "Белуха бағытында", desc: "Тау жолдарымен жаяу серуен, аралық базаға жету." },
            { day: 4, title: "Шыңға шығу", desc: "Бастауыш альпинизм элементтері бар жол." },
            { day: 5, title: "Аян шатқалы", desc: "Жасырын шатқалда тамашалы сарқырамалар." },
            { day: 6, title: "Қоштасу", desc: "Қымыз дәмін татып, Алматыға оралу." }
        ]
    },
    {
        id: 9,
        name: "Сантурини — Грекия жауһары",
        country: "Грекия",
        continent: "europe",
        image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=1200&q=80",
            "https://images.unsplash.com/photo-1555993539-1732b0258235?w=1200&q=80",
            "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=1200&q=80",
            "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=1200&q=80"
        ],
        price: 530000,
        rating: 4.9,
        reviews: 192,
        duration: "8 күн / 7 түн",
        groupSize: "2–10 адам",
        category: "luxury",
        tag: "Романтикалық",
        description: "Ақ-көк үйлер, вулкандық жарлар, Эгей теңізі. Сантурини — жер бетіндегі ең сұлу арал деп танылған орын.",
        includes: ["Авиабилет", "Cave hotel", "Yacht тур", "Трансфер", "Таңертеңгілік тамақ"],
        hotel: { name: "Canaves Oia Suites", stars: 5, image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=800&q=80" },
        program: [
            { day: 1, title: "Санторинге келу", desc: "Афина арқылы ұшу, Oia ауылына орналасу." },
            { day: 2, title: "Oia серуені", desc: "Ақ-көк ауылдың тар жолдары, ерте таңертеңгі фотосессия." },
            { day: 3, title: "Вулкан аралы", desc: "Nea Kameni вулканына кеме сапары, Thirassia аралы." },
            { day: 4, title: "Фира қаласы", desc: "Бас қала Фирада музейлер, традиционалды мейрамханалар." },
            { day: 5, title: "Яхта тур", desc: "Бүкіл арал айналасында жеке яхтамен бір күн." },
            { day: 6, title: "Акротири", desc: "Ежелгі Акротири қаласы, таңертеңгі пляж." },
            { day: 7, title: "Перисса пляжі", desc: "Қара вулкандық құм пляжі, жоғары аспан ресторандары." },
            { day: 8, title: "Қоштасу", desc: "Соңғы күн батысы, аэропортқа трансфер." }
        ]
    },
    {
        id: 10,
        name: "Нью-Йорк — Армандар қаласы",
        country: "АҚШ",
        continent: "america",
        image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=1200&q=80",
            "https://images.unsplash.com/photo-1534430480872-3498386e7856?w=1200&q=80",
            "https://d.newsweek.com/en/full/346148/0623-spider-man.jpg",
            "https://images.unsplash.com/photo-1522083165195-3424ed129620?w=1200&q=80"
        ],
        price: 680000,
        rating: 4.8,
        reviews: 267,
        duration: "8 күн / 7 түн",
        groupSize: "2–15 адам",
        category: "city",
        tag: "Мегаполис",
        description: "Times Square, Central Park, Metropolitan Museum, Broadway шоулары. Нью-Йорк — ешқашан ұйықтамайтын қала.",
        includes: ["Бизнес-класс авиабилет", "5★ Manhattan отелі", "Broadway билет", "Трансфер", "Таңертеңгілік тамақ"],
        hotel: { name: "The Plaza Hotel New York", stars: 5, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80" },
        program: [
            { day: 1, title: "Нью-Йоркке келу", desc: "JFK аэропортынан Manhattan отеліне трансфер." },
            { day: 2, title: "Manhattan", desc: "Times Square, Empire State Building, Central Park." },
            { day: 3, title: "Мәдениет күні", desc: "Metropolitan Museum, Guggenheim, 5-ші авеню шоппинг." },
            { day: 4, title: "Бостонға сапар", desc: "Жылдам пойызбен тарихи Бостон, Harvard университеті." },
            { day: 5, title: "Brooklyn", desc: "Brooklyn Bridge, DUMBO, New York Pizza дәмін тату." },
            { day: 6, title: "Broadway", desc: "Күні бойы еркін, кеш Broadway музикалы." },
            { day: 7, title: "Statue of Liberty", desc: "Бостонша, Губернатор аралы, One World Trade Center." },
            { day: 8, title: "Қоштасу", desc: "Соңғы шоппинг, аэропортқа трансфер." }
        ]
    },
    {
        id: 11,
        name: "Сафари Кения",
        country: "Кения",
        continent: "africa",
        image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1200&q=80",
            "https://images.unsplash.com/photo-1534177616072-ef7dc120449d?w=1200&q=80",
            "https://images.unsplash.com/photo-1523805009345-7448845a9e53?w=1200&q=80",
            "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=1200&q=80"
        ],
        price: 590000,
        rating: 4.9,
        reviews: 74,
        duration: "9 күн / 8 түн",
        groupSize: "4–8 адам",
        category: "nature",
        tag: "Экзотика",
        description: "Масай Мара, Амбосели, Найвашын. Арыстандар, жирафтар, пілдер — Африканың жер бетіндегі ең ұлы табиғи спектаклі.",
        includes: ["Авиабилет", "Luxury Tented Camp", "Game Drive", "Жеке гид", "Барлық тамақ"],
        hotel: { name: "Angama Mara Camp", stars: 5, image: "https://images.unsplash.com/photo-1534177616072-ef7dc120449d?w=800&q=80" },
        program: [
            { day: 1, title: "Найробиге келу", desc: "Аэропорттан лагерьге вертолетпен ұшу." },
            { day: 2, title: "Масай Мара", desc: "Таңертеңгі Game Drive — арыстандар, леопардтар, пілдер." },
            { day: 3, title: "Үлкен Миграция", desc: "Гнудың өзен кешуін тамашалау (маусымға байланысты)." },
            { day: 4, title: "Масай ауылы", desc: "Дәстүрлі Масай тайпасымен танысу." },
            { day: 5, title: "Балон сафари", desc: "Таңертеңгі ауа шарымен Маара үстінде ұшу." },
            { day: 6, title: "Амбосели", desc: "Килиманджаро фонында пілдер, суда жыртқыштар." },
            { day: 7, title: "Найваша", desc: "Гиппопотамдармен кездесу, ботпен өзен саяхаты." },
            { day: 8, title: "Найроби", desc: "Жирафтар орталығы, Карен Блихен мұражайы." },
            { day: 9, title: "Қоштасу", desc: "Соңғы таңертеңгілік тамақ, аэропортқа трансфер." }
        ]
    },
    {
        id: 12,
        name: "Швейцария Альптері",
        country: "Швейцария",
        continent: "europe",
        image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=1200&q=80",
            "https://i.ytimg.com/vi/y3h0LIZxkDI/maxresdefault.jpg",
            "https://i.ytimg.com/vi/DwCca2beFmM/maxresdefault.jpg",
            "https://algritravel.kz/userfiles/upload/strany/shveycariya/shveytsariya_001.webp"
        ],
        price: 620000,
        rating: 4.8,
        reviews: 112,
        duration: "7 күн / 6 түн",
        groupSize: "2–12 адам",
        category: "nature",
        tag: "Лыжы",
        description: "Альптердің кристалды тазалығы, лыжы курорттары, сағат фабрикалары және шоколад дегустациясы.",
        includes: ["Авиабилет", "Ski Resort отелі", "Ski Pass", "Трансфер", "Барлық тамақ"],
        hotel: { name: "Grand Hotel Zermatt", stars: 5, image: "https://images.unsplash.com/photo-1580654712603-eb43273aff33?w=800&q=80" },
        program: [
            { day: 1, title: "Цюрихке келу", desc: "Аэропорттан Цермат курортына пойызбен жол." },
            { day: 2, title: "Маттерхорн", desc: "Дүниежүзілік символ — Маттерхорнды ашу, канат жолы." },
            { day: 3, title: "Лыжы күні", desc: "Бастаушылар мен кәсіпқойлар үшін лыжы сабақтары." },
            { day: 4, title: "Женева", desc: "Женева, BM штабы, Лемон көлі." },
            { day: 5, title: "Берн", desc: "Швейцария астанасы, аю паркі, гент дестектер." },
            { day: 6, title: "Грindelwald", desc: "Interlaken серуені, Harder Kulm шыңы." },
            { day: 7, title: "Қоштасу", desc: "Шоколад фабрикасы, сувенирлер, аэропортқа трансфер." }
        ]
    }
];

const GALLERY_IMAGES = [
    { src: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&q=80", caption: "Париж, Франция" },
    { src: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&q=80", caption: "Дубай, БАЭ" },
    { src: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=600&q=80", caption: "Сантурини, Грекия" },
    { src: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80", caption: "Бали, Индонезия" },
    { src: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=600&q=80", caption: "Масай Мара, Кения" },
    { src: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&q=80", caption: "Токио, Жапония" },
    { src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80", caption: "Алтай, Қазақстан" },
    { src: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=600&q=80", caption: "Мальдив аралдары" },
];

const REVIEWS = [
    { name: "Айгерім Смайылова", city: "Алматы", rating: 5, tour: "Париж тур", text: "Өмірімдегі ең керемет сапар болды! SaparX бәрін мінсіз ұйымдастырды. Гид кәсіпқой, отель тамаша, таңертеңгілік таңертеңгіліктер дәмді. Міндетті түрде қайта барамын!", avatar: "https://i.pravatar.cc/100?img=1" },
    { name: "Нұрсұлтан Ахметов", city: "Астана", rating: 5, tour: "Дубай тур", text: "Дубай сапары күтілгеннен де жақсы шықты. Сафари бағдарламасы ерекше болды! Компанияға өте риза.", avatar: "https://i.pravatar.cc/100?img=3" },
    { name: "Мадина Берекова", city: "Шымкент", rating: 5, tour: "Мальдив тур", desc: "Overwater бунгалода тұрғанымыз ұмытылмас. Жалпы 10/10!", text: "Мальдивтен оралғым келмеді. Вилла, тамақ, кезбе — бәрі керемет. Следующий год тағы осы компаниямен!", avatar: "https://i.pravatar.cc/100?img=5" },
    { name: "Болат Сейткали", city: "Алматы", rating: 5, tour: "Токио тур", text: "Жапония менің армандым болатын. SaparX сол арманды шындыққа айналдырды. Рахмет!", avatar: "https://i.pravatar.cc/100?img=7" },
    { name: "Дана Нұрланова", city: "Қарағанды", rating: 5, tour: "Сантурини тур", text: "Сантуринидегі күн батысы — ең керемет көрген нәрсем. Ерімнің туған күніне сыйлаған сапар — кемел болды.", avatar: "https://i.pravatar.cc/100?img=9" },
];

const TEAM = [
    { name: "Арман Сейітов", role: "Бас директор", bio: "15 жылдық тәжірибе", img: "https://i.pravatar.cc/200?img=11" },
    { name: "Зарина Мусина", role: "Тур менеджері", bio: "Еуропа маманы", img: "https://i.pravatar.cc/200?img=21" },
    { name: "Тимур Ахметов", role: "VIP Concierge", bio: "Luxury travel", img: "https://i.pravatar.cc/200?img=31" },
    { name: "Салтанат Иванова", role: "Тур гиді", bio: "12 тілде сөйлейді", img: "https://i.pravatar.cc/200?img=41" },
];
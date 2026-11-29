"use strict";
document.addEventListener("DOMContentLoaded", function () {
    const translations = {
        AZ: {
            Contact: "Əlaqə",
            About: "Haqqımızda",
            Stores: "Mağazalar (tezliklə)",
            "vip-empty": "Hazırda VIP elan yoxdur.",
            "vip-empty-desc": "Elanınızı VIP edərək ən öndə nümayiş etdirin və alıcıların diqqətini dərhal cəlb edin!",
            "make-ad-vip": "Elanını VIP et",
            "ads-empty": "Hazırda aktiv elan yoxdur.",
            "search-found": "{count} elan tapıldı",
            "searching": "Axtarılır...",
            "no-results": "Nəticə tapılmadı",
            "filter-title": "Filtrlər",
            "all-ads": "Bütün elanlar",
            "clear-filter": "Təmizlə",
            "clear-search": "Təmizlə",
            Favorite: "Seçilmişlər",
            "login-btn": "Giriş",
            "register-btn": "Qeydiyyat",
            "search-btn": "Axtar",
            "search-placeholder": "Telefon axtar...",
            "language-selector": "AZ",
            "catalog-button": "Kataloq",
            phone: "Telefonlar",
            tablet: "Planşetlər",
            headphone: "Qulaqcıqlar",
            "phone-accessories": "Telefon aksesuarları",
            "search-in-more-detail": "Daha ətraflı axtar",
            brand: "Marka",
            "all-brand": "Bütün markalar",
            other: "Digər",
            "select-brand": "Əvvəlcə marka seçin",
            model: "Model",
            "all-models": "Bütün modellər",
            "other-model": "Digər model",
            "price-range": "Qiymət aralığı",
            city: "Şəhər",
            "all-city": "Bütün şəhərlər",
            Baku: "Bakı", Sumqayit: "Sumqayıt", Ganja: "Gəncə",
            Absheron: "Abşeron", Agcabedi: "Ağcabədi", Agdam: "Ağdam",
            Agdash: "Ağdaş", Agstafa: "Ağstafa", Agsu: "Ağsu",
            Astara: "Astara", Balakan: "Balakən", Beylagan: "Beyləqan",
            Barda: "Bərdə", Bilasuvar: "Biləsuvar", Dashkasan: "Daşkəsən",
            Fuzuli: "Füzuli", Gadabay: "Gədəbəy", Goranboy: "Goranboy",
            Goychay: "Göyçay", Goygol: "Göygöl", Hajigabul: "Hacıqabul",
            Imishli: "İmişli", Ismayilli: "İsmayıllı", Jabrayil: "Cəbrayıl",
            Jalilabad: "Cəlilabad", Kalbajar: "Kəlbəcər", Kurdamir: "Kürdəmir",
            Lachin: "Laçın", Lankaran: "Lənkəran", Lerik: "Lerik",
            Masalli: "Masallı", Mingachevir: "Mingəçevir", Naftalan: "Naftalan",
            Nakhchivan: "Naxçıvan", Neftchala: "Neftçala", Oguz: "Oğuz",
            Qabala: "Qəbələ", Qakh: "Qax", Qazakh: "Qazax", Quba: "Quba",
            Qubadli: "Qubadlı", Qusar: "Qusar", Saatli: "Saatlı",
            Sabirabad: "Sabirabad", Salyan: "Salyan", Shabran: "Şabran",
            Shaki: "Şəki", Shamakhi: "Şamaxı", Shirvan: "Şirvan",
            Shusha: "Şuşa", Siazan: "Siyəzən", Tartar: "Tərtər",
            Tovuz: "Tovuz", Ujar: "Ucar", Yardimli: "Yardımlı",
            Yevlakh: "Yevlax", Zangilan: "Zəngilan", Zaqatala: "Zaqatala",
            Zardab: "Zərdab",
            "filter-category-label": "Kateqoriya",
            "filter-cat-all": "Hamısı",
            "filter-cat-phone": "Telefonlar",
            "filter-cat-tablet": "Planşetlər",
            "filter-cat-headphone": "Qulaqcıqlar",
            "filter-cat-accessory": "Aksesuarlar",
            "filter-memory-label": "Yaddaş (ROM)",
            "filter-ram-label": "Operativ yaddaş (RAM)",
            "ram-2gb": "2 GB",
            "ram-4gb": "4 GB",
            "ram-6gb": "6 GB",
            "ram-8gb": "8 GB",
            "ram-12gb": "12 GB",
            "ram-16gb": "16 GB+",
            "filter-screen-label": "Ekran ölçüsü",
            "screen-small": "5\"-dən kiçik",
            "screen-medium": "5.1\" - 6.0\"",
            "screen-large": "6.1\" - 6.7\"",
            "screen-xlarge": "6.8\"+",
            "filter-battery-label": "Batareya tutumu",
            "battery-low": "3000 mAh-dan az",
            "battery-mid": "3000 - 4500 mAh",
            "battery-high": "4500 mAh+",
            "filter-seller-label": "Satıcı növü",
            "seller-private": "Şəxsi",
            "seller-store": "Mağaza",
            "memory-button-below-64": "64 GB-dən az",
            "memory-button-64": "64 GB",
            "memory-button-128": "128 GB",
            "memory-button-256": "256 GB",
            "memory-button-512": "512 GB",
            "memory-button-512-more": "512 GB və daha çox",
            "finger-print-sensors": "Barmaq izi sensoru",
            "doesnt-matter": "Fərqi yoxdur",
            Available: "Mövcuddur",
            "not-available": "Yoxdur",
            "Not working": "İşləmir",
            yes: "Bəli",
            no: "Xeyr",
            "Water resistance": "Suya davamlılıq",
            "Additional memory": "Əlavə yaddaş",
            Delivery: "Çatdırılma",
            condition: "Vəziyyəti",
            both: "Hər ikisi",
            new: "Yeni",
            used: "İşlənmiş",
            color: "Rəng",
            white: "Ağ", black: "Qara", grey: "Boz", blue: "Göy",
            red: "Qırmızı", green: "Yaşıl", yellow: "Sarı",
            orange: "Narıncı", pink: "Çəhrayı", purple: "Bənövşəyi",
            brown: "Qəhvəyi", gold: "Qızılı", silver: "Gümüşü",
            "apply-select": "Filterləri tətbiq et",
            "reset-btn": "Sıfırla",
            "active-filters": "Aktiv filterlər:",
            "new-announcement": "Yeni Elan",
            "vip-announcement": "VİP ELANLAR",
            "all-view": "Hamısını göstər",
            "all-announcement": "BÜTÜN ELANLAR",
            "sort-by-date": "Tarixə görə",
            "sort-price-high": "Bahadan ucuza",
            "sort-price-low": "Ucuzdan bahaya",
            faq: "Tez-tez verilən suallar",
            "rules-safety": "Qaydalar və Təhlükəsizlik",
            "posting-rules": "Elan yerləşdirmə qaydaları",
            "privacy-policy": "Məxfilik siyasəti",
            "useful-links": "Faydalı Linklər",
            contact: "Əlaqə",
            "faq-title": "Tez-tez Verilən Suallar",
            "faq-q1": "Mobilim.az-da elan yerləşdirmək ödənişlidir?",
            "faq-a1": "Xeyr, platformamızda standart elan yerləşdirmək tamamilə ödənişsizdir. Əgər elanınızın daha geniş auditoriyaya və daha qısa zamanda çatmasını istəyirsinizsə, VIP və ya Premium xidmətlərimizdən yararlana bilərsiniz.",
            "faq-q2": "Necə qeydiyyatdan keçə bilərəm?",
            "faq-a2": "Qeydiyyat prosesi çox sadədir. Saytın yuxarı sağ küncündəki «Qeydiyyat» bölməsinə daxil olub, mobil nömrənizi qeyd edərək asanlıqla öz profilinizi yarada bilərsiniz.",
            "faq-q3": "Yeni elan necə əlavə edilir?",
            "faq-a3": "Şəxsi kabinetinizə daxil olduqdan sonra «Yeni Elan» düyməsinə klikləyin. Cihazınızın göstəricilərini dəqiq qeyd edin, cəlbedici şəkillər əlavə edin və elanınızı təsdiqləyin. Çox qısa zamanda elanınız aktivləşəcək.",
            "faq-q4": "Bir elana maksimum neçə şəkil əlavə etmək olar?",
            "faq-a4": "Hər bir elan üçün maksimum 10 ədəd yüksək keyfiyyətli şəkil yükləyə bilərsiniz. Şəkillərin aydın olması və cihazınızı fərqli rakurslardan göstərməsi, satış ehtimalını əhəmiyyətli dərəcədə artırır.",
            "faq-q5": "Elanım nə vaxt saytda aktiv olacaq?",
            "faq-a5": "Elanlar yerləşdirildikdən sonra standartlara və qaydalara cavab verməsi üçün qısa yoxlama prosesindən keçir. Qaydalara zidd bir hal olmazsa, bir neçə dəqiqə ərzində saytda yayımlanır.",
            "faq-q6": "Bəyəndiyim cihazın satıcısı ilə necə əlaqə yarada bilərəm?",
            "faq-a6": "Hər bir elanın aşağı hissəsində satıcının əlaqə nömrəsi qeyd olunub. Oradakı «Zəng et» və ya «Mesaj göndər» funksiyası ilə birbaşa əlaqə qura bilərsiniz.",
            "faq-q7": "Öz elanımda dəyişiklik edə bilərəmmi?",
            "faq-a7": "Bəli, şəxsi kabinetinizə daxil olaraq «Mənim elanlarım» bölməsində istədiyiniz elanın üzərində dəyişiklik edə bilərsiniz. Dəyişikliklərdən sonra elan yenidən qısa yoxlamadan keçəcək.",
            "faq-q8": "Elanlar saytda neçə gün aktiv qalır?",
            "faq-a8": "Platformamızda yerləşdirilən hər bir elan 30 gün müddətində aktiv qalır. Müddət bitdikdən sonra elan avtomatik olaraq arxivə keçirilir və istəyinizə uyğun olaraq yenidən bərpa edilə bilər.",
            "faq-q9": "Şübhəli və ya qaydaları pozan elanla rastlaşsam nə etməliyəm?",
            "faq-a9": "İstifadəçilərimizin təhlükəsizliyi bizim üçün başlıca prioritetdir. Hər hansı şübhəli elan görsəniz, elanın altındakı «Şikayət et» düyməsini klikləyərək bizi məlumatlandıra bilərsiniz.",
            "faq-q10": "VIP elanın hansı üstünlükləri var?",
            "faq-a10": "VIP elanlar axtarış nəticələrində həmişə ən üst sıralarda yer alır, xüsusi rənglə vurğulanmış formada görünüşlə fərqlənir və əsas səhifədə nümayiş olunur. Bu isə cihazınızın dəfələrlə daha tez satılmasına kömək edir.",
            "login-title": "Hesaba Giriş",
            "login-facebook": "Facebook ilə",
            "login-google": "Google ilə",
            "login-or": "və ya",
            "login-username-placeholder": "İstifadəçi adı və ya email",
            "login-password-placeholder": "Şifrə",
            "login-remember": "Məni xatırla",
            "login-forgot": "Şifrəni unutmusunuz?",
            "login-submit": "Daxil Ol",
            "login-no-account": "Hesabınız yoxdur?",
            "login-signup-link": "Qeydiyyatdan keçin",
            "signup-title": "Qeydiyyatdan Keç",
            "signup-firstname-placeholder": "Ad",
            "signup-lastname-placeholder": "Soyad",
            "signup-email-placeholder": "Email ünvanı",
            "signup-phone-placeholder": "Telefon nömrəsi",
            "signup-confirm-password-placeholder": "Şifrəni təsdiqlə",
            "signup-terms-agree": "ilə razıyam",
            "signup-terms": "İstifadə şərtləri",
            "signup-privacy": "Gizlilik siyasəti",
            "signup-and": "və",
            "signup-has-account": "Artıq hesabınız var?",
            "signup-login-link": "Daxil olun",
            "about-page-title": "Haqqımızda - Mobilim.az",
            "about-h1": "Mobilim.az — Azərbaycanda Mobil Cihazların Yeni və Etibarlı Ticarət Platforması",
            "about-sub": "Mobil cihazlar və aksesuarları üzrə ixtisaslaşmış ticarət platforması",
            "about-p1": "Azərbaycanın elektron ticarət sektorunda <b style=\"color: blueviolet;\">Mobilim.az</b> smartfonlar, planşetlər, qulaqlıqlar və mobil aksesuarlar üzrə ixtisaslaşmış innovativ platformadır. Ənənəvi elan saytlarından fərqli olaraq, sırf mobil texnologiyalara fokuslanaraq həm alıcılar, həm də satıcılar üçün sürətli, təhlükəsiz və məqsədyönlü ticarət mühiti yaradırıq.",
            "about-p2": "Platformamız vasitəsilə həm fərdi istifadəçilər, həm də mağazalar yeni və ya işlənmiş mobil cihaz və aksesuarların alqı-satqısını rahatlıqla həyata keçirə bilərlər.",
            "about-p3": "Hər büdcəyə uyğun geniş çeşiddə məhsulları bir araya gətirən Mobilim.az, təklif edilən cihazların ətraflı texniki göstəricilərini, qiymətini və vəziyyətini (yeni/işlənmiş) şəffaf şəkildə təqdim edir. Əsas məqsədimiz bazardakı optimal seçimləri bir platformada cəmləşdirərək axtarış prosesini sadələşdirməkdir.",
            "about-h2-1": "Platformamızda Hansı Məhsullar Təqdim Olunur?",
            "about-ul1-1": "Yeni və işlənmiş smartfonlar, bütün marka və qiymət aralıqları",
            "about-ul1-2": "Apple, Samsung, Xiaomi və digər istehsalçılardan planşet modelləri",
            "about-ul1-3": "Simli və simsiz qulaqlıqlar, audio aksesuarlar",
            "about-ul1-4": "Adapterlər, qoruyucu örtüklər, ekran qoruyucuları və digər mobil aksesuarlar",
            "about-category-summary": "Həm alıcılar, həm də satıcılar Mobilim.az-da işlərini asanlıqla həll edirlər. Elanınızı pulsuz yerləşdirin, alıcı tapın.",
            "about-h2-2": "Niyə məhz Mobilim.az?",
            "about-ul2-1": "İxtisaslaşmış bazar: Smartfonlar, planşetlər, qulaqlıqlar və mobil aksesuarlar üzrə ixtisaslaşmış ticarət ekosistemi.",
            "about-ul2-2": "Rahat axtarış və filtrlər: Qabaqcıl kateqoriya, marka, qiymət və vəziyyət filtrləri sayəsində istənilən modeli saniyələr içində tapmaq imkanı.",
            "about-ul2-3": "Etibarlı ticarət mühiti: Satıcı və mağazalar üçün şəffaf reytinq və real müştəri rəyləri sistemi.",
            "about-ul2-4": "Elastik elan paketləri: İstifadəçi və mağazaların tələblərinə uyğunlaşdırılmış Standart, PRO və VIP elan paketləri.",
            "about-h2-3": "Mobilim.az Necə İşləyir?",
            "about-p4": "Platformamız həm fərdi satıcılar, həm də rəsmi mağazalar üçün əlverişli və təhlükəsiz satış mühiti yaradır.",
            "about-h3-1": "1. Fərdi Satıcılar Üçün",
            "about-ul3-1": "Sürətli satış: Cihaz və ya aksesuarlarınızı pulsuz və ya təşviqat paketləri ilə asanlıqla satışa çıxara bilərsiniz.",
            "about-ul3-2": "Birbaşa əlaqə: Daxili mesajlaşma sistemi və ya əlaqə nömrəsi vasitəsilə alıcılarla operativ ünsiyyət.",
            "about-ul3-3": "Hədəfli axtarış: Alıcılar elanları kateqoriya, qiymət, marka və vəziyyət üzrə dəqiqliklə seçə bilirlər.",
            "about-h3-2": "2. Korporativ Mağazalar Üçün",
            "about-ul4-1": "Rəsmi mağaza profili: Texnologiya mağazaları Mobilim.az-da qeydiyyatdan keçərək öz mağaza səhifələrini aça bilərlər.",
            "about-ul4-2": "Mağaza idarəetməsi və təşviqat: Mağazalar üçün xüsusi panel və PRO/VIP paketlərlə elanları önə çıxarma imkanı.",
            "about-ul4-3": "Geniş vitrin: Mağazalar mobil cihaz və aksesuarlarını birbaşa maraqlanan alıcı kütləsinə nümayiş etdirirlər.",
            "about-h2-4": "Gələcək Hədəflər və İnkişaf Planları",
            "about-ul5-1": "Mobil tətbiq (Gələcək plan): iOS və Android əməliyyat sistemləri üçün Mobilim.az mobil tətbiqinin istifadəyə verilməsi.",
            "about-ul5-2": "Süni İntellekt (AI) inteqrasiyası (Gələcək plan): Ağıllı axtarış və istifadəçilərə uyğun cihazların tövsiyə edilməsi alqoritmləri.",
            "about-ul5-3": "Avtomatlaşdırılmış elan moderasiyası (Gələcək plan): Saxta elanların aşkarlanması üçün maşın öyrənməsi həlləri (hazırda elanlar moderatorlar tərəfindən yoxlanılır).",
            "about-p5": "Mobilim.az — Azərbaycanda smartfonlar, planşetlər, qulaqlıqlar və mobil aksesuarların alqı-satqısını sadə və etibarlı edən ixtisaslaşmış elan platformasıdır.",
            "about-tagline": "Mobilim.az — Mobil texnologiyalar və aksesuarların etibarlı ticarət məkanı.",
            "stores-h1": "Sevdiyiniz mağazaları kəşf edin",
            "stores-p": "Sizin üçün ən yaxşı mağazaları bir araya gətirdik",
            "stores-search-placeholder": "Mağaza axtar...",
            "stores-search-btn": "Axtar",
            "stores-add-btn": "Mağaza aç",
            "stores-view-btn": "Mağazaya bax",
            "stores-contact-btn": "Əlaqə",
            "phone-h2": "Telefon modelləri",
            "elan-h2": "Yeni Elan Yerləşdir",
            "elan-category": "Kateqoriya",
            "elan-brand": "Marka",
            "elan-model": "Model",
            "elan-model-placeholder": "Məsələn: iPhone 14 Pro",
            "elan-city": "Şəhər",
            "elan-price": "Qiymət (AZN)",
            "elan-condition": "Vəziyyəti",
            "elan-memory": "Yaddaş (GB)",
            "elan-color": "Rəng",
            "elan-fingerprint": "Barmaq izi sensoru",
            "elan-nfc": "NFC",
            "elan-waterproof": "Suya davamlılıq",
            "elan-expandable": "Əlavə yaddaş",
            "elan-delivery": "Çatdırılma",
            "elan-desc": "Təsvir (Ətraflı məlumat)",
            "elan-desc-placeholder": "Telefonun ümumi vəziyyəti, nəyə görə satılır və s.",
            "elan-images": "Şəkil yüklə",
            "elan-images-small": "Ən az 1, maksimum 10 şəkil. Hər biri max 5MB.",
            "elan-phone": "Əlaqə nömrəsi",
            "elan-phone-placeholder": "+994 XX XXX XX XX",
            "elan-submit": "Elan yerləşdir",
            "elan-rules-h3": "Qaydalar",
            "elan-rule1": "Elanın müddəti 30 gündür.",
            "elan-rule2": "Eyni elanı bir neçə dəfə təqdim etməyin.",
            "elan-rule3": "Məhsulunuzu mümkün qədər ətraflı təsvir edin.",
            "elan-rule4": "Başlıq yerində qiymət yazmayın - bunun üçün ayrıca yer var.",
            "elan-rule5": "Elanınızla bağlı bütün məlumatlar sizin e-mail ünvanınıza göndərilir.",
            "elan-rule6": "Təsvir və şəkillərdə telefon, email və sayt ünvanı göstərməyin.",
            "elan-rule7": "Real məhsul təsviri və şəkli istifadə edin.",
            "elan-rule8": "Şəkillər keyfiyyətli olmalıdır.",
            "elan-rule9": "Hər kateqoriyada limit mövcuddur.",
            "elan-rule10": "Məhsulun zəmanəti varsa, təsvir bölməsində qeyd edilməlidir.",
            "elan-rule11": "Elan yerləşdirərkən etik qaydalara riayət edin.",
            "elan-select": "Seçin",
            "fav-h1": "Seçilmişlər",
            "fav-empty-p": "Hələ heç bir elan seçilmişlərə əlavə edilməyib.",
            "fav-empty-a": "Elanlara baxın",
            "cabinet-title": "Şəxsi Kabinet",
            "cab-profile": "Profil",
            "cab-my-ads": "Mənim elanlarım",
            "cab-messages": "Mesajlar",
            "cab-settings": "Tənzimləmələr",
            "cab-logout": "Çıxış",
            "cab-welcome": "Xoş gəldiniz,",
            "cab-active-ads": "Aktiv elanlar",
            "cab-total-views": "Ümumi baxış",
            "cab-favorites": "Seçilmişlər",
            "cab-personal-info": "Şəxsi məlumatlar",
            "cab-name-lbl": "Ad:",
            "cab-surname-lbl": "Soyad:",
            "cab-phone-lbl": "Telefon:",
            "cab-email-lbl": "E-poçt:",
            "cab-edit-btn": "Redaktə et",
            "cab-standard-acc": "Standart Hesab",
            "cab-admin-acc": "Admin Hesab",
            "cab-vip-acc": "VIP Hesab",
            "cab-pro-acc": "PRO Hesab",
            "cab-admin-switch": "Adminliyə keç",
            "header-admin-panel": "Admin Panel",
            "notif-title": "Bildirişlər",
            "notif-mark-all": "Hamısını oxu",
            "notif-loading": "Yüklənir...",
            "notif-not-logged-in": "Daxil olmamısınız",
            "notif-none": "Bildiriş yoxdur",
            "notif-failed": "Bildirişlər yüklənə bilmədi",
            "cab-dashboard": "İdarə Paneli",
            "cab-dashboard-desc": "Xoş gəldiniz. Bugünkü statistikanızla tanış olun.",
            "cab-new-ad": "Yeni Elan",
            "cab-balance": "Balansınız",
            "cab-increase": "Artır",
            "cab-buy-package": "Paket al",
            "cab-total-views-month": "Ümumi baxış (Bu ay)",
            "cab-wa-clicks": "WhatsApp keçidləri",
            "cab-recent-activity": "Son Aktivlik",
            "cab-ref-bonus": "Referal Bonusu",
            "cab-ref-bonus-desc": "Dostunuz qeydiyyatdan keçdiyi üçün 3 ədəd \"İrəli çək\" bonusu qazandınız.",
            "cab-sys-login": "Sistem Girişi",
            "cab-sys-login-desc": "Hesabınıza yeni giriş aşkarlandı (Bakı, 192.168.1.1)",
            "cab-my-ads-desc": "Bütün aktiv və passiv elanlarınızı idarə edin.",
            "cab-filter-all": "Bütün elanlar",
            "cab-filter-active": "Aktiv",
            "cab-filter-pending": "Yoxlanılır",
            "cab-filter-expired": "Müddəti bitmiş",
            "cab-messages-desc": "Alıcı və satıcılarla əlaqə",
            "cab-search-msg": "Mesaj axtar...",
            "cab-msg-empty": "Mesaj qutunuz boşdur.",
            "cab-no-user": "İstifadəçi seçilməyib",
            "cab-select-msg": "Söhbətə başlamaq üçün soldan mesaj seçin",
            "cab-write-msg": "Mesajınızı yazın...",
            "cab-settings-desc": "Hesab məlumatlarınızı idarə edin",
            "cab-notifications": "Bildirişlər",
            "cab-security": "Təhlükəsizlik",
            "cab-privacy": "Məxfilik",
            "cab-name": "Ad",
            "cab-surname": "Soyad",
            "cab-email": "Email",
            "cab-phone": "Telefon",
            "cab-save": "Yadda saxla",
            "cab-notif-desc": "Platformadan hansı məlumatları necə almaq istədiyinizi seçin.",
            "cab-email-notifs": "Email Bildirişləri",
            "cab-new-msgs": "Yeni Mesajlar",
            "cab-new-msgs-desc": "Kimsə sizə alıcı və ya satıcı kimi mesaj yazdıqda dərhal email alın",
            "cab-ad-status": "Elan Statusu",
            "cab-ad-status-desc": "Elanınız təsdiqləndikdə, rədd edildikdə və ya müddəti bitdikdə",
            "cab-news-camp": "Xəbərlər və Kampaniyalar",
            "cab-news-camp-desc": "Mobilim.az-dan yeniliklər, endirimlər və xüsusi təkliflər barədə xəbərlər",
            "cab-curr-pass": "Cari Şifrə",
            "cab-new-pass": "Yeni Şifrə",
            "cab-2fa": "İki mərhələli təsdiqləməni (2FA) aktiv et",
            "cab-update": "Yenilə",
            "cab-acc-manage": "Hesabın İdarəedilməsi",
            "cab-freeze-acc": "Hesabı Dondur",
            "cab-freeze-desc": "Hesabınız və bütün aktiv elanlarınız müvəqqəti olaraq gizlədiləcək.",
            "cab-freeze-btn": "Dondur",
            "cab-del-acc": "Hesabı Sil",
            "cab-del-desc": "Bütün məlumatlarınız və elanlarınız həmişəlik silinəcək. Bu əməliyyat geri qaytarıla bilməz.",
            "cab-del-btn": "Hesabı Sil",
            "cab-priv-desc": "Məlumatlarınızın platformada necə görünəcəyini idarə edin.",
            "cab-show-num": "Nömrəni Göstər",
            "cab-show-num-desc": "Bütün elanlarınızda əlaqə nömrəniz alıcılara göstərilsin",
            "cab-allow-msg": "Mesajlara İcazə Ver",
            "cab-allow-msg-desc": "Digər istifadəçilər daxili sistem vasitəsilə sizə mesaj yaza bilsin",
            "cab-online-status": "Onlayn Statusu",
            "cab-online-desc": "Profilinizdə nə vaxt onlayn olduğunuz görünsün",
            "cab-social-title": "Sosial Hesablar",
            "cab-social-desc": "Daha sürətli və təhlükəsiz giriş üçün sosial media hesablarınızı bağlayın.",
            "cab-unlinked": "Bağlanmayıb",
            "cab-link": "Bağla",
            "cab-billing": "Paket və Ödənişlər",
            "cab-curr-pkg": "Cari Paket",
            "cab-no-pkg": "Heç bir fəal paket yoxdur.",
            "cab-pay-hist": "Ödəniş Tarixçəsi",
            "cab-no-trans": "Heç bir əməliyyat tapılmadı.",
            "mon-referral-title": "Dostunu gətir, elanı irəli çək!",
            "mon-referral-desc": "Hər dəvət etdiyiniz dostunuz qeydiyyatdan keçdikdə 3 dəfə elanı irəli çəkmə bonusu qazanın.",
            "mon-referral-credit": "Referal balansı",
            "mon-referral-bumps": "İrəli çəkmə bonusu",
            "mon-referral-vips": "VIP bonusu",
            "mon-referral-friends": "Dəvətlər",
            "mon-referral-campaign-title": "Xüsusi Kompaniya: 3 dost dəvət et, 2 dəfə 1 həftəlik VIP qazan!",
            "mon-referral-campaign-sub": "Hər 3 dost tamamlandıqda hesabınıza 2 ədəd 7 günlük VIP elan bonusu hədiyyə olunur.",
            "mon-copy-link": "Kopyala",
            "mon-promote-ad": "Tanıt",
            "mon-bump": "İrəli çək",
            "mon-vip": "VİP",
            "mon-pro": "PRO",
            "mon-duration": "Müddət:",
            "mon-use-credit": "Referal kreditindən istifadə et (max 50%)",
            "mon-total": "Cəmi:",
            "mon-pay-btn": "Ödəniş et",
            // Rules page
            "rules-page-h1": "Qaydalar və Təhlükəsizlik",
            "rules-page-sub": "Platformamızdan təhlükəsiz və rahat istifadə etmək üçün bu qaydaları oxuyun.",
            "rules-tab-general": "Ümumi Qaydalar",
            "rules-tab-posting": "Elan Yerləşdirmə",
            "rules-tab-safety": "Təhlükəsizlik",
            "rules-tab-prohibited": "Qadağalar",
            "rules-h2-general": "Ümumi İstifadə Qaydaları",
            "rules-g1": "Platforma yalnız mobil telefon, planşet, qulaqlıq və telefon aksesuarlarının alqı-satqısı üçün nəzərdə tutulmuşdur.",
            "rules-g2": "Qeydiyyatdan keçmək üçün real şəxsi məlumatlarınızı (ad, soyad, telefon nömrəsi) daxil etməlisiniz.",
            "rules-g3": "Hər istifadəçinin yalnız bir hesabı ola bilər. Çoxsaylı hesablar bloklanacaq.",
            "rules-g4": "Platformada yerləşdirilən bütün elanlar moderasiyadan keçir. Müvafiq olmayan elanlar silinir.",
            "rules-g5": "Elanın müddəti 30 gündür. Müddəti bitmiş elanlar avtomatik arxivlənir.",
            "rules-g6": "Eyni elanı bir neçə dəfə yerləşdirmək qadağandır. Belə elanlar sistematik olaraq silinəcəkdir.",
            "rules-h2-posting": "Elan Yerləşdirmə Qaydaları",
            "rules-p1": "Elanı düzgün kateqoriyada yerləşdirin: Telefonlar, Planşetlər, Qulaqlıqlar və ya Aksesuarlar.",
            "rules-p2": "Başlıqda qiymət yazmayın — bunun üçün qiymət sahəsi ayrılmışdır. Bu tip elanlara düzəliş edilməlidir.",
            "rules-p3": "Məhsulun real vəziyyətini qeyd edin: Yeni, İşlənmiş (əla) və s. Yanıltıcı məlumat vermək qadağandır.",
            "rules-p4": "Ən az 1, maksimum 10 keyfiyyətli şəkil əlavə edin. Hər şəkilin ölçüsü 5MB-dan artıq olmamalıdır.",
            "rules-p5": "Şəkillərdə, başlıqda və ya təsvirdə telefon nömrəsi, e-mail ünvanı və ya sayt adresi göstərməyin.",
            "rules-p6": "Məhsulun texniki xüsusiyyətlərini (yaddaş, rəng, NFC, suya davamlılıq və s.) dürüst qeyd edin.",
            "rules-p7": "Zəmanəti olan məhsullar üçün zəmanət müddəti mütləq qeyd edilməlidir.",
            "rules-p8": "Qiymət AZN (Azərbaycan Manatı) ilə göstərilməlidir. Başqa valyutada göstərmək qadağandır.",
            "rules-p9": "Hər kateqoriya üçün müəyyən sayda aktiv elan limiti mövcuddur. Premium paketlər bu limiti artırır.",
            "rules-p10": "Elanınızla əlaqədar bütün bildirişlər qeydiyyatda istifadə etdiyiniz e-mail ünvanına göndəriləcəkdir.",
            "rules-h2-safety": "Təhlükəsizlik Tövsiyələri",
            "safety-c1-h": "Şəxsən görüşün",
            "safety-c1-p": "Mümkün qədər alıcı/satıcı ilə ictimai yerdə, gündüz vaxtı görüşün. Gecənin qaranlığında ya da tənha yerlərdə görüşməyin.",
            "safety-c2-h": "Məhsulu yoxlayın",
            "safety-c2-p": "Almadan əvvəl telefonun IMEI nömrəsini, batareya sağlamlığını, ekranını və bütün funksiyalarını yoxlayın.",
            "safety-c3-h": "Ödəniş",
            "safety-c3-p": "Ödənişi yalnız məhsulu aldıqdan sonra, şəxsən nağd şəkildə edin. Avans ödəniş etməkdən çəkinin.",
            "safety-c4-h": "Şübhəli elanları bildirin",
            "safety-c4-p": "Hər hansı şübhəli, yanıltıcı elanı \"Şikayət et\" düyməsi ilə dərhal moderatorlara bildirin.",
            "safety-warning": "Diqqət: Mobilim.az heç vaxt SMS, e-mail və ya zənglə sizin şifrənizi, bank kartı məlumatlarınızı tələb etmir. Belə sorğuları dərhal rədd edin.",
            "rules-h2-prohibited": "Qadağan Edilən Fəaliyyətlər",
            "rules-pr1": "Oğurlanmış, saxta və ya qanuni sənədsiz məhsulları satmaq qadağandır. Bu cür elanlar silinir, hesab bloklanır, hüquq orqanlarına xəbər verilir.",
            "rules-pr2": "Başqasının şəkilləri, adı, marka logosu olmadan elan yerləşdirmək (fikri mülkiyyətin pozulması) qadağandır.",
            "rules-pr3": "Aldadıcı qiymət, saxta texniki xüsusiyyət və yanıltıcı fotoşəkil istifadəsi qadağandır.",
            "rules-pr4": "Digər istifadəçilərə qarşı təhqiredici, ayrı-seçkilik edən və ya aqressiv ünsiyyət qadağandır.",
            "rules-pr5": "Spam elanlar, sistematik olaraq eyni elanı yerləşdirmək qadağandır.",
            "elan-badge": "Aktiv",
            "elan-subtitle": "Telefon, planşet, qulaqlıq və aksesuarlarınızı sürətlə doğru alıcıya çatdırın",
            "elan-stat-safe": "Güvənli platforma",
            "elan-stat-free": "Pulsuz elan",
            "elan-stat-days": "30 gün aktiv",
            "elan-step1": "Məlumatlar",
            "elan-step2": "Şəkillər",
            "elan-step3": "Yayımla",
            "elan-section1": "Əsas Məlumat",
            "elan-region": "Region *",
            "elan-section2": "Texniki Xüsusiyyətlər",
            "elan-ram": "RAM (GB)",
            "elan-screen": "Ekran ölçüsü",
            "elan-battery": "Batareya (mAh)",
            "elan-features-label": "Xüsusiyyətlər",
            "elan-chip-nfc": "NFC",
            "elan-chip-fingerprint": "Barmaq izi",
            "elan-chip-waterproof": "Suya davamlı",
            "elan-chip-expandable": "Əlavə yaddaş",
            "elan-chip-delivery": "Çatdırılma",
            "elan-section3": "Təsvir və Şəkillər",
            "elan-upload-text": "Şəkilləri buraya sürükleyin və ya",
            "elan-upload-span": "seçin",
            "elan-section4": "Əlaqə Məlumatları",
            "elan-submit": "Elan yerləşdir",
            "elan-submit-note": "Elanınız dərc edilməzdən əvvəl moderasiyadan keçəcək.",
            "elan-tip-title": "Məsləhət",
            "elan-tip-text": "Yüksək keyfiyyətli şəkillər elanınızın 3x daha tez satışına kömək edir. Ən azı 4–6 fotoşəkil əlavə edin.",
            "opt-brand-placeholder": "Əvvəlcə kateqoriya seçin",
            "opt-model-placeholder-cat": "Əvvəlcə kateqoriya seçin",
            "opt-model-placeholder-brand": "Model seçin",
            "opt-diger-brand": "Digər",
            "opt-diger-model": "Digər model",
            "opt-select-empty": "Seçin (boş burax)",
            "opt-telefon": "Telefon",
            "opt-planshet": "Planşet",
            "opt-aksesuar": "Aksesuar",
            "opt-headphone": "Qulaqlıq",
            "opt-yeni": "Yeni",
            "opt-islenmiş": "İşlənmiş",
            "opt-temir": "Təmir olunub",
            "opt-64-az": "64 GB-dan az",
            "opt-512-cox": "512 GB-dan daha çox",
            "opt-16-cox": "16 GB-dan çox",
            "opt-qara": "Qara (Black / Kosmik Qara)",
            "opt-ag": "Ağ (White / Starlight)",
            "opt-qizili": "Qızılı (Gold)",
            "opt-gumushu": "Gümüşü (Silver)",
            "opt-boz": "Boz (Grey / Space Grey)",
            "opt-qrafit": "Qrafit (Graphite)",
            "opt-mavi": "Mavi (Blue / Açıq Mavi)",
            "opt-goy": "Göy (Deep Blue / Midnight)",
            "opt-yasil": "Yaşıl (Green)",
            "opt-zumrud": "Zümrüd Yaşılı (Alpine / Emerald)",
            "opt-sari": "Sarı (Yellow)",
            "opt-qirmizi": "Qırmızı (Red / Product RED)",
            "opt-cehrayi": "Çəhrayı (Pink / Rose Gold)",
            "opt-benovseyi": "Bənövşəyi (Purple / Violet)",
            "opt-derin-benovseyi": "Dərin Bənövşəyi (Deep Purple)",
            "opt-narinci": "Narıncı (Orange)",
            "opt-titan-qara": "Titan Qara (Black Titanium)",
            "opt-titan-tebii": "Titan Təbii (Natural Titanium)",
            "opt-titan-ag": "Titan Ağ (White Titanium)",
            "opt-titan-mavi": "Titan Mavi (Blue Titanium)",
            "opt-titan-col": "Titan Çöl / Qum (Desert Titanium)",
            "opt-bej": "Bej / Krem (Beige / Cream)",
            "opt-burunc": "Bürünc (Bronze)",
            "opt-nane": "Nanə (Mint)",
            "opt-lavanda": "Lavanda (Lavender)",
            "opt-diger-reng": "Digər rəng",
            "opt-case-silicone": "Silikon (Soft Silicone)",
            "opt-case-plastic": "Şəffaf plastik / Akril",
            "opt-case-leather": "Dəri / Eko-dəri",
            "opt-case-carbon": "Karbon (Aramid / Carbon)",
            "opt-case-armored": "Zərbəyə davamlı (Armored)",
            "opt-case-fabric": "Alcantara / Parça",
            "opt-case-other": "Digər material",
            "opt-glass-full": "Tam örtən şüşə (Tempered Glass 9D/11D)",
            "opt-glass-antispy": "Anti-Spy (Məxfilik / Gizlilik)",
            "opt-glass-ceramic": "Keramika (Sınmayan elastik)",
            "opt-glass-hydrogel": "Hidrogel (Pərdə / Film)",
            "opt-glass-matte": "Mat (Parıltı əleyhinə)",
            "opt-glass-clear": "Şəffaf sadə",
            "opt-hp-wireless": "Simsiz (Bluetooth / TWS)",
            "opt-hp-wired": "Naqilli (3.5 mm jack)",
            "opt-hp-typec": "Type-C / Lightning naqilli",
            "opt-hp-inear": "Qulaqdaxili (In-Ear / Vakuum)",
            "opt-hp-overear": "Qulaqüstü (Over-Ear)",
            "opt-hp-earbuds": "Açıq tipli (Earbuds / AirPods stili)",
            "opt-ch-dual": "İkili port (Type-C + USB-A)",
            "opt-ch-magsafe": "Simsiz / MagSafe stansiyası",
            "opt-ch-120w": "120W və daha yüksək",
            "opt-cable-3in1": "3-ü 1-də Universal",
            "opt-cable-1m": "1 metr",
            "opt-cable-15m": "1.5 metr",
            "opt-cable-2m": "2 metr",
            "opt-cable-3m": "3 metr",
            "spec-material": "Material",
            "spec-glass-type": "Qoruyucu növü",
            "spec-headphone-conn": "Qoşulma növü",
            "spec-headphone-type": "Qulaqlıq forması",
            "spec-charger-power": "Çıxış gücü (Vt)",
            "spec-charger-port": "Port növü",
            "spec-cable-type": "Kabel növü",
            "spec-cable-length": "Uzunluq",
            "spec-powerbank-cap": "Tutumu (mAh)",
            "elan-chip-stylus": "Stylus / Qələm",
            "elan-chip-sim": "SIM kart (4G/5G)",
            "elan-chip-anc": "Aktiv Küyboğma (ANC)",
            "elan-chip-mic": "Mikrofon",
            "elan-chip-wireless-case": "Simsiz şarj qutusu",
            "elan-chip-magsafe": "MagSafe dəstəyi",
            "elan-chip-shockproof": "Zərbəyə davamlı",
            "elan-chip-oleophobic": "Oleofobik örtük",
            "elan-chip-fastcharge": "Sürətli şarj",
            "elan-chip-pb-wireless": "Simsiz şarj (Qi)",
            "btn-contact": "Əlaqə",
            "btn-share": "Paylaş",
            "btn-report": "Şikayət",
            "label-stat-rating": "Reytinq",
            "label-stat-ads": "Aktiv Elan",
            "label-stat-feedback": "Müsbət Rəy",
            "label-category": "Kateqoriya",
            "option-all-categories": "Bütün kateqoriyalar",
            "label-price": "Qiymət diapazonu",
            "option-all-prices": "Bütün qiymətlər",
            "label-sort": "Sıralama",
            "option-sort-newest": "Ən yenilər",
            "heading-about": "Haqqında",
            "heading-reviews": "Rəylər",
            "heading-branches": "Filiallar",
            "title-sidebar-contact": "Əlaqə",
            "title-sidebar-business": "Rəsmi Məlumatlar",
            "title-sidebar-hours": "İş Rejimi",
            "title-sidebar-social": "Sosial Şəbəkələr",
            "title-sidebar-report": "Şikayət",
            "noStoresTitle": "Hələ mağaza yoxdur",
            "noStoresDesc": "Hal-hazırda aktiv mağaza mövcud deyil. İlk mağazanı siz açın!",
            "stores-review": "rəy",
            "stores-active-ads": "Aktiv Elan",
            "stores-nationwide-delivery": "Çatdırılma",
            "auth-forgot-page-title": "Şifrəni unutmusunuz? - Mobilim.az",
            "auth-reset-page-title": "Şifrəni yenilə - Mobilim.az",
            "cs-hero-h1": "Öz Mağazanızı Açın",
            "cs-hero-p": "Mobilim.az-ın gücündən yararlanın — minlərlə alıcıya çatın, elanlarınızı idarə edin və biznesinizi böyüdün.",
            "cs-badge-fast": "Sürətli Qeydiyyat",
            "cs-badge-users": "Günlük Artan İstifadəçi Bazası",
            "cs-badge-safe": "Təhlükəsiz & Rəsmi",
            "cs-pkg-chip": "Paketlər",
            "cs-pkg-h2": "Biznesinizə Uyğun Paketi Seçin",
            "cs-pkg-sub": "Hamısı 30 günlük pulsuz sınaq dövrü ilə başlayır. İstədiyiniz vaxt dəyişdirin.",
            "cs-starter-name": "Başlanğıc",
            "cs-starter-tag": "Bazarı sınamaq istəyən kiçik satıcılar üçün ideal.",
            "cs-starter-price": "Pulsuz",
            "cs-starter-period": "Başlanğıc üçün · Ödənişsiz",
            "cs-starter-f1": "15 aktiv elan",
            "cs-starter-f2": "Əsas satıcı profili",
            "cs-starter-f3": "WhatsApp ilə birbaşa əlaqə",
            "cs-starter-f4": "Ümumi siyahıda standart görünürlük",
            "cs-starter-f5": "Analitika və xüsusi nişan yoxdur",
            "cs-pkg-select": "Paketi Seç",
            "cs-popular-badge": "Ən Populyar",
            "cs-pro-name": "Pro Mağaza",
            "cs-pro-tag": "Aktiv satış edən və müştəri etibarı qazanmaq istəyən mağazalar üçün.",
            "cs-monthly": "/ ay · aylıq ödəniş",
            "cs-pro-f1": "50 aktiv elan",
            "cs-pro-f2": "Mavi Doğrulama Nişanı ✓",
            "cs-pro-f3": "Şəxsi mağaza linki (Instagram üçün)",
            "cs-pro-f4": "Əsas Analitika: baxış sayı",
            "cs-pro-f5": "Hər ay 3 «İrəli çək» hədiyyəsi",
            "cs-elite-name": "Premium",
            "cs-elite-tag": "Daha çox müştəri cəlb etmək istəyən səriştəli kiçik/orta mağazalar üçün.",
            "cs-elite-f1": "Limitsiz aktiv elan",
            "cs-elite-f2": "Premium Qızıl Tac 👑",
            "cs-elite-f3": "Genişləndirilmiş Analitika (baxışlar, WhatsApp, Instagram, seçilmişlər, axtarış)",
            "cs-elite-f4": "Hər ay 5 VİP + 10 «İrəli çək» hədiyyəsi",
            "cs-elite-f5": "Ana səhifə «Premium Mağazalar» bölməsindəki görünürlük",
            "cs-form-chip": "Qeydiyyat",
            "cs-form-h2": "Mağaza Məlumatlarını Daxil Edin",
            "cs-form-sub": "Aşağıdakı formu doldurun, komandamız sizinlə əlaqə saxlayacaq.",
            "cs-form-pkg-default": "Pro Mağaza paketi seçildi",
            "cs-form-pkg-hint": "Paketi dəyişmək üçün yuxarıdan seçin",
            "cs-lbl-store-name": "Mağaza Adı *",
            "cs-ph-store-name": "Məs: LeadTech Mobile",
            "cs-lbl-owner": "Sahibin Adı Soyadı *",
            "cs-ph-owner": "Məs: Əli Məmmədov",
            "cs-lbl-phone": "Əlaqə Nömrəsi *",
            "cs-lbl-email": "E-poçt *",
            "cs-ph-email": "magaza@example.com",
            "cs-lbl-category": "Mağaza Kateqoriyası *",
            "cs-ph-category": "Kateqoriya seçin",
            "cs-cat-phones": "Smartfonlar",
            "cs-cat-accessories": "Aksesuarlar",
            "cs-cat-tablets": "Planşetlər",
            "cs-cat-repair": "Təmir & Servis",
            "cs-lbl-city": "Şəhər *",
            "cs-ph-city": "Şəhər seçin",
            "cs-lbl-address": "Ünvan *",
            "cs-ph-address": "Küçə, bina, mağaza nömrəsi...",
            "cs-lbl-desc": "Mağaza Haqqında *",
            "cs-ph-desc": "Mağazanız, satdığınız məhsullar, zəmanət şərtləri haqqında qısa məlumat...",
            "cs-lbl-logo": "Mağaza Logosu",
            "cs-logo-click": "Şəkil yükləmək üçün klikləyin",
            "cs-logo-drag": "və ya sürükleyin",
            "cs-logo-max": "Maks. 5 MB",
            "cs-lbl-whatsapp": "WhatsApp Nömrəsi",
            "cs-optional": "(İstəyə bağlı)",
            "cs-lbl-instagram": "Instagram Linki",
            "cs-ph-instagram": "https://instagram.com/magaza",
            "cs-lbl-payment": "Ödəniş Üsulu *",
            "cs-pay-card": "Bank Kartı",
            "cs-pay-card-sub": "Onlayn ödəniş (Visa/MasterCard)",
            "cs-pay-transfer": "Bank Köçürməsi",
            "cs-pay-transfer-sub": "Şirkət hesabına ödəniş",
            "cs-pay-terminal": "Terminal",
            "cs-pay-terminal-sub": "eManat / MilliÖn",
            "cs-pay-card-details": "Kart Məlumatları",
            "cs-lbl-card-num": "Kartın Nömrəsi *",
            "cs-lbl-card-exp": "Bitmə Tarixi *",
            "cs-lbl-card-cvv": "CVV *",
            "cs-pay-transfer-details": "Köçürmə Məlumatları",
            "cs-pay-transfer-info": "Zəhmət olmasa, ödənişi aşağıdakı hesaba edin və VÖEN-inizi daxil edin:",
            "cs-lbl-voen": "Sizin VÖEN / İNV *",
            "cs-pay-terminal-details": "Terminal (MilliÖn / eManat)",
            "cs-pay-terminal-info": "Ödənişi terminal vasitəsilə etdikdən sonra qəbz nömrəsini daxil edin.",
            "cs-lbl-receipt": "Qəbz Nömrəsi *",
            "cs-submit": "Mağazamı Aç",
            "cs-form-note": "Formu göndərməklə Qaydalarla razılaşırsınız.",
            "cs-ben-chip": "Üstünlüklər",
            "cs-ben-h2": "Niyə Mobilim.az?",
            "cs-ben1-h": "Artan Alıcı Bazası",
            "cs-ben1-p": "Hər gün platformamızı ziyarət edən aktiv alıcılara mağazanızı tanıdın.",
            "cs-ben2-h": "Satışlarınızı İzləyin",
            "cs-ben2-p": "Analitika paneliylə baxışları, klikləri və müştəri davranışını izləyin.",
            "cs-ben3-h": "Tam Mobil Uyğun",
            "cs-ben3-p": "Müştəriləriniz istənilən cihazdan mağazanıza rahat daxil ola bilər.",
            "cs-ben4-h": "Dəstək Komandası",
            "cs-ben4-p": "Hər sualınız üçün peşəkar dəstək komandamız həmişə sizin yanınızdadır.",
            // Privacy page
            "privacy-page-h1": "Məxfilik Siyasəti",
            "privacy-page-sub": "Mobilim.az istifadəçilərimizin məxfiliyini qorumağı prinsip kimi qəbul edir.",
            "privacy-updated": "Son yenilənmə: Mart 2025",
            "privacy-h2-collect": "Hansı Məlumatları Toplayırıq?",
            "privacy-h2-use": "Məlumatları Necə İstifadə Edirik?",
            "privacy-h2-share": "Məlumatları Paylaşırıqmı?",
            "privacy-h2-cookies": "Çərəzlər (Cookies)",
            "privacy-h2-rights": "İstifadəçi Hüquqları",
            "privacy-h2-security": "Məlumat Təhlükəsizliyi",
            "privacy-h2-changes": "Siyasətdə Dəyişikliklər",
            "privacy-h2-contact": "Bizimlə Əlaqə",
            "privacy-p-collect": "Mobilim.az-da qeydiyyatdan keçdiyiniz zaman aşağıdakı məlumatları toplamaq lazım gəlir:",
            "privacy-collect-1": "Ad, soyad — hesabınızı fərdiləşdirmək və identifikasiya etmək üçün.",
            "privacy-collect-2": "Telefon nömrəsi — elanla bağlı əlaqə üçün və hesab doğrulaması üçün.",
            "privacy-collect-3": "E-mail ünvanı — bildirişlər, şifrə sıfırlanması və sistemdən məlumatlar göndərmək üçün.",
            "privacy-collect-4": "Yerləşdirdiyiniz elan məlumatları (şəkillər, təsvir, qiymət, məhsul xüsusiyyətləri).",
            "privacy-collect-5": "Texniki məlumatlar: IP ünvanı, brauzer növü, platforma fəaliyyət jurnalları (log).",
            "privacy-p-use": "Topladığımız məlumatlar aşağıdakı məqsədlər üçün istifadə olunur:",
            "privacy-use-1": "Hesabınızı yaratmaq, idarə etmək və qorumaq.",
            "privacy-use-2": "Elanlarınızı platformada yerləşdirmək və göstərmək.",
            "privacy-use-3": "Alıcı ilə satıcı arasında ünsiyyəti asanlaşdırmaq.",
            "privacy-use-4": "Şübhəli fəaliyyətləri aşkar etmək və platformanın təhlükəsizliyini təmin etmək.",
            "privacy-use-5": "Elan, hesab vəziyyəti haqqında bildirişlər göndərmək.",
            "privacy-use-6": "Xidmətimizi inkişaf etdirmək üçün statistik təhlil aparmaq (şəxsi məlumatlar anonim şəkildə).",
            "privacy-p-share1": "Mobilim.az şəxsi məlumatlarınızı üçüncü şəxslərə satmır. Məlumatlar yalnız aşağıdakı hallardan birinin yarandığı zaman paylaşıla bilər:",
            "privacy-share-1": "Qanunvericiliyin tələb etdiyi hallarda (məhkəmə qərarı, hüquq mühafizə orqanlarının sorğusu).",
            "privacy-share-2": "Xidmət təminatçıları ilə (hosting, e-mail göndərmə) — yalnız xidmət çərçivəsində.",
            "privacy-share-3": "Fırıldaqçılıq hallarında platformanı qorumaq məqsədilə iş ortaqlarımızla.",
            "privacy-note-share": "Elanınızda qeyd etdiyiniz telefon nömrəsi birbaşa açıq şəkildə göstərilmir; spam və avtomatik botlardan qorunmaq məqsədilə ilkin olaraq gizlədilir (maskalanır). Nömrə yalnız alıcı «Nömrəni Göstər» düyməsinə toxunduqda (kliklədikdə) aşkar olunur. Şəxsi kabinetinizdə nömrənizin elanlarda göstərilib-göstərilməməsini istədiyiniz vaxt idarə edə bilərsiniz.",
            "privacy-p-cookies1": "Mobilim.az veb saytımızın düzgün işləməsi üçün çərəzlərdən istifadə edir. Çərəzlər sizin brauzerinizdə saxlanan kiçik məlumat fayllarıdır.",
            "privacy-p-cookies2": "İstifadə etdiyimiz çərəzlər:",
            "privacy-cookie-1": "<strong>Sessiya çərəzləri:</strong> Siz saytı bağladıqdan sonra silinir. Giriş statusunu saxlamaq üçün istifadə olunur.",
            "privacy-cookie-2": "<strong>Daimi çərəzlər:</strong> Dil seçimi, qaranlıq rejim kimi tercihlərinizi yadda saxlamaq üçün istifadə olunur.",
            "privacy-p-cookies3": "Brauzerin parametrlərini dəyişdirərək çərəzləri qəbul etməkdən imtina edə bilərsiniz, amma bu halda bəzi funksiyalar düzgün işləməyə bilər.",
            "privacy-p-rights": "Siz öz məlumatlarınıza dair aşağıdakı hüquqlara maliksiniz:",
            "privacy-right-1": "Hesabınızdakı şəxsi məlumatlarınıza baxmaq və onları yeniləmək hüququ.",
            "privacy-right-2": "Hesabınızı tamamilə silmək hüququ — bu halda bütün məlumatlarınız sistemdən silinir.",
            "privacy-right-3": "Marketinq bildirişlərindən imtina etmək hüququ.",
            "privacy-right-4": "Məlumatlarınızın işlənməsinə itiraz etmək hüququ (qanuni əsaslar daxilində).",
            "privacy-rights-note": "Bu hüquqlarınızı həyata keçirmək üçün aşağıdakı e-mail ünvanı vasitəsilə bizimlə əlaqə saxlaya bilərsiniz.",
            "privacy-p-security1": "Məlumatlarınızın təhlükəsizliyi bizim əsas prioritetimizdir. Mobilim.az istifadəçilərin məlumatlarını qorumaq üçün lazımi təhlükəsizlik tədbirləri görür. Şifrələr təhlükəsiz kriptoqrafik üsullarla saxlanılır.",
            "privacy-p-security2": "Bununla belə, heç bir internet platforması tam 100% təhlükəsizlik zəmanəti verə bilməz. Şifrənizi heç kimlə paylaşmayın və güclü, unikal şifrə istifadə edin.",
            "privacy-p-changes": "Bu məxfilik siyasəti zaman-zaman yenilənə bilər. Əhəmiyyətli dəyişikliklər olduqda e-mail vasitəsilə məlumatlandırılacaqsınız. Maksimum şəffaflıq üçün bu səhifəni müntəzəm yoxlamağınızı tövsiyə edirik.",
            "privacy-p-contact": "Məxfilik siyasətimizlə bağlı hər hansı sualınız varsa, bizimlə əlaqə saxlayın:",
            "privacy-contact-email-h": "E-mail",
            "privacy-contact-phone-h": "Telefon",
            "fav-select-all": "Hamısını seç",
            "fav-delete-selected": "Seçilənləri sil",
            "fav-delete-all": "Hamısını sil",
            "auth-forgot-title": "Şifrəni bərpa et",
            "auth-forgot-subtitle": "Qeydiyyatdan keçdiyiniz email ünvanınızı daxil edin. Sizə şifrə sıfırlama linki göndəriləcək.",
            "auth-btn-send": "Sıfırlama linkini göndər",
            "auth-back-to-login": "← Giriş səhifəsinə qayıt",
            "auth-reset-title": "Yeni şifrə təyin et",
            "auth-reset-subtitle": "Hesabınız üçün yeni və güclü bir şifrə daxil edin.",
            "auth-btn-reset": "Şifrəni yenilə",
            "auth-2fa-title": "İki mərhələli təsdiqləmə",
            "auth-btn-cancel": "Ləğv et",
            "det-breadcrumb-home": "Ana Səhifə",
            "det-breadcrumb-phones": "Telefonlar",
            "det-badge-new": "Yeni",
            "det-price-note": "Qiymət sabitdir · Barter mümkündür",
            "det-city-label": "Şəhər:",
            "det-condition-label": "Vəziyyəti:",
            "det-delivery-label": "Çatdırılma:",
            "det-delivery-yes": "Var",
            "det-feat-fingerprint": "Barmaq izi",
            "det-feat-waterproof-chip": "Suya davamlı",
            "det-feat-no-expandable": "Yaddaş kartı yoxdur",
            "det-specs-title": "Texniki Xüsusiyyətlər",
            "det-spec-storage": "Yaddaş",
            "det-spec-screen": "Ekran",
            "det-spec-refresh": "Yeniləmə tezliyi",
            "det-spec-battery": "Batareya",
            "det-spec-processor": "Prosessor",
            "det-spec-cam-rear": "Əsas kamera",
            "det-spec-cam-front": "Ön kamera",
            "det-spec-color": "Rəng",
            "det-spec-condition": "Vəziyyəti",
            "det-spec-available": "Mövcuddur",
            "det-spec-waterproof": "Suya davamlılıq",
            "det-spec-included": "Qutuya daxildir",
            "det-desc-title": "Şəxsi açıqlama",
            "det-reviews-title": "Satıcı rəyləri",
            "det-write-review-title": "Öz rəyinizi yazın",
            "det-review-submit": "Rəy Göndər",
            "det-ad-no": "Elan nömrəsi:",
            "det-posted": "Yerləşdirilib:",
            "det-updated": "Yenilənib:",
            "det-seller-personal": "Şəxsi hesab",
            "det-reveal-hint": "(Göstər)",
            "det-btn-call": "Nömrəni Göstər",
            "det-btn-whatsapp": "WhatsApp ilə Yazın",
            "det-btn-message": "Mesaj Göndər",
            "det-seller-since": "Üzv olub:",
            "det-sidebar-review-title": "Müsbət rəy yazın",
            "det-safety-title": "Təhlükəsiz Alış",
            "det-safety-1": "Mümkün qədər ictimai yerdə görüşün",
            "det-safety-2": "IMEI kodunu yoxlamadan almayın",
            "det-safety-3": "Avans ödənişindən çəkinin",
            "det-safety-4": "Şübhəli elanı bildirin",
            "det-btn-share": "Paylaş",
            "det-btn-report": "Şikayət et",
            "det-related-title": "Oxşar Elanlar",
            "det-review-name-ph": "Adınız (məs. Əli M.)",
            "det-review-text-ph": "Satıcı ilə təcrübənizi paylaşın...",
            "det-reviews-seller-note": "Bu satıcının bütün rəyləri",
            "det-view-store": "Mağazaya bax",
            "det-delivery-no": "Yoxdur",
            "det-condition-used": "İşlənmiş",
            "det-badge-used": "İşlənmiş",
            "det-no-reviews": "Bu satıcı üçün hələ rəy yoxdur. İlk rəyi siz yazın!",
            "det-reviews-based": "rəy əsasında",
            "det-views-word": "baxış",
            "header-contact": "Əlaqə",
            "header-about": "Haqqımızda",
            "header-stores-soon": "Mağazalar (tezliklə)",
            "header-stores-title": "Mağazalar",
            "header-stores-badge-text": "Tezliklə",
            "header-stores-tooltip": "🚀 Çox yaxında istifadəyə veriləcək!",
            "stores-badge-status": "ÇOX YAXINDA • HAZIRLANIR",
            "stores-launch-title": "Mobilim.az Mağazalar Şəbəkəsi Tezliklə Xidmətinizdə!",
            "stores-launch-sub": "Respublikanın aparıcı telefon mağazaları və rəsmi distribütorları tezliklə vahid məkanda! Mağazalar bölməsi hazırda son tamamlama mərhələsindədir.",
            "stores-feat-1-title": "Rəsmi Brend Səhifəsi",
            "stores-feat-1-desc": "Təsdiqlənmiş (Verified Store) nişanı, xüsusi brend loqosu, mağaza ünvanı və iş saatları.",
            "stores-feat-2-title": "Toplu Elan İdarəetməsi",
            "stores-feat-2-desc": "Bütün çeşidlərin vahid sistemdən avtomatlaşdırılmış idarə olunması və diler üstünlükləri.",
            "stores-feat-3-title": "Prioritet Vitrin",
            "stores-feat-3-desc": "Axtarış nəticələrində və ana səhifədə mağaza elanlarının ən ön sıralarda nümayişi.",
            "stores-feat-4-title": "Birbaşa Müştəri Əlaqəsi",
            "stores-feat-4-desc": "Canlı çat, WhatsApp və birbaşa zəng inteqrasiyası ilə anında alıcı cəlbi.",
            "stores-notify-title": "Açılışda İlk Xəbərdar Olun!",
            "stores-notify-desc": "Mağazalar bölməsi aktivləşən kimi ilk bildirişi siz alın və xüsusi diler imkanlarından yararlanın.",
            "stores-notify-placeholder": "Email və ya telefon nömrənizi daxil edin...",
            "stores-notify-btn": "Xəbərdar Ol",
            "stores-soon-toast": "🚀 Mağazalar bölməsi çox yaxında rəsmi açılış edəcək. Açılışdan dərhal sonra bütün mağazaları buradan birbaşa axtara biləcəksiniz!",
            "stores-open-modal-title": "Mağaza Açılışı Tezliklə Aktiv Olacaq",
            "stores-open-modal-desc": "Mobilim.az mağazalar platforması hazırda test mərhələsindədir. Tezliklə mağaza qeydiyyatı və xüsusi diler paneli aktivləşdiriləcək.",
            "header-favorites": "Seçimlər",
            "det-sidebar-review-ph": "Bu satıcı haqqında rəyiniz..."
        },
        ENG: {
            Contact: "Contact",
            About: "About",
            Stores: "Stores (soon)",
            "vip-empty": "No VIP ads currently.",
            "vip-empty-desc": "Promote your ad to VIP to display it at the top and instantly attract buyers!",
            "make-ad-vip": "Make ad VIP",
            "ads-empty": "No active ads currently.",
            "search-found": "Found {count} ads",
            "searching": "Searching...",
            "no-results": "No results found",
            "filter-title": "Filters",
            "all-ads": "All ads",
            "clear-filter": "Clear",
            "clear-search": "Clear",
            Favorite: "Favorites",
            "login-btn": "Login",
            "register-btn": "Register",
            "search-btn": "Search",
            "search-placeholder": "Search phones...",
            "language-selector": "ENG",
            "catalog-button": "Catalog",
            phone: "Phones",
            tablet: "Tablets",
            headphone: "Headphones",
            "phone-accessories": "Phone Accessories",
            "search-in-more-detail": "Advanced Search",
            brand: "Brand",
            "all-brand": "All brands",
            other: "Other",
            "select-brand": "Select brand first",
            model: "Model",
            "all-models": "All models",
            "other-model": "Other model",
            "price-range": "Price range",
            city: "City",
            "all-city": "All cities",
            Baku: "Baku", Sumqayit: "Sumqayit", Ganja: "Ganja",
            Absheron: "Absheron", Agcabedi: "Aghjabadi", Agdam: "Aghdam",
            Agdash: "Aghdash", Agstafa: "Aghstafa", Agsu: "Aghsu",
            Astara: "Astara", Balakan: "Balakan", Beylagan: "Beylagan",
            Barda: "Barda", Bilasuvar: "Bilasuvar", Dashkasan: "Dashkasan",
            Fuzuli: "Fuzuli", Gadabay: "Gadabay", Goranboy: "Goranboy",
            Goychay: "Goychay", Goygol: "Goygol", Hajigabul: "Hajigabul",
            Imishli: "Imishli", Ismayilli: "Ismayilli", Jabrayil: "Jabrayil",
            Jalilabad: "Jalilabad", Kalbajar: "Kalbajar", Kurdamir: "Kurdamir",
            Lachin: "Lachin", Lankaran: "Lankaran", Lerik: "Lerik",
            Masalli: "Masalli", Mingachevir: "Mingachevir", Naftalan: "Naftalan",
            Nakhchivan: "Nakhchivan", Neftchala: "Neftchala", Oguz: "Oguz",
            Qabala: "Gabala", Qakh: "Gakh", Qazakh: "Gazakh", Quba: "Guba",
            Qubadli: "Gubadli", Qusar: "Gusar", Saatli: "Saatli",
            Sabirabad: "Sabirabad", Salyan: "Salyan", Shabran: "Shabran",
            Shaki: "Shaki", Shamakhi: "Shamakhi", Shirvan: "Shirvan",
            Shusha: "Shusha", Siazan: "Siazan", Tartar: "Tartar",
            Tovuz: "Tovuz", Ujar: "Ujar", Yardimli: "Yardimli",
            Yevlakh: "Yevlakh", Zangilan: "Zangilan", Zaqatala: "Zaqatala",
            Zardab: "Zardab",
            "filter-category-label": "Category",
            "filter-cat-all": "All",
            "filter-cat-phone": "Phones",
            "filter-cat-tablet": "Tablets",
            "filter-cat-headphone": "Headphones",
            "filter-cat-accessory": "Accessories",
            "filter-memory-label": "Storage (ROM)",
            "filter-ram-label": "RAM",
            "ram-2gb": "2 GB",
            "ram-4gb": "4 GB",
            "ram-6gb": "6 GB",
            "ram-8gb": "8 GB",
            "ram-12gb": "12 GB",
            "ram-16gb": "16 GB+",
            "filter-screen-label": "Screen Size",
            "screen-small": "Under 5\"",
            "screen-medium": "5.1\" - 6.0\"",
            "screen-large": "6.1\" - 6.7\"",
            "screen-xlarge": "6.8\"+",
            "filter-battery-label": "Battery Capacity",
            "battery-low": "Under 3000 mAh",
            "battery-mid": "3000 - 4500 mAh",
            "battery-high": "4500 mAh+",
            "filter-seller-label": "Seller Type",
            "seller-private": "Individual",
            "seller-store": "Store",
            "memory-button-below-64": "Below 64 GB",
            "memory-button-64": "64 GB",
            "memory-button-128": "128 GB",
            "memory-button-256": "256 GB",
            "memory-button-512": "512 GB",
            "memory-button-512-more": "512 GB and more",
            "finger-print-sensors": "Fingerprint Sensor",
            "doesnt-matter": "Doesn't matter",
            Available: "Available",
            "not-available": "Not available",
            "Not working": "Not working",
            yes: "Yes",
            no: "No",
            "Water resistance": "Water resistance",
            "Additional memory": "Additional memory",
            Delivery: "Delivery",
            condition: "Condition",
            both: "Both",
            new: "New",
            used: "Used",
            color: "Color",
            white: "White", black: "Black", grey: "Grey", blue: "Blue",
            red: "Red", green: "Green", yellow: "Yellow",
            orange: "Orange", pink: "Pink", purple: "Purple",
            brown: "Brown", gold: "Gold", silver: "Silver",
            "apply-select": "Apply Filters",
            "reset-btn": "Reset",
            "active-filters": "Active filters:",
            "new-announcement": "New Ad",
            "vip-announcement": "VIP ADS",
            "all-view": "Show all",
            "all-announcement": "ALL ADS",
            "sort-by-date": "By date",
            "sort-price-high": "Price: high to low",
            "sort-price-low": "Price: low to high",
            faq: "FAQ",
            "rules-safety": "Rules & Safety",
            "posting-rules": "Ad posting rules",
            "privacy-policy": "Privacy Policy",
            "useful-links": "Useful Links",
            contact: "Contact Us",
            "faq-title": "Frequently Asked Questions",
            "faq-q1": "Is posting an ad on Mobilim.az paid?",
            "faq-a1": "No, posting a standard ad on our platform is completely free. If you want your ad to reach a wider audience in a shorter time, you can benefit from our VIP services.",
            "faq-q2": "How can I register?",
            "faq-a2": "The registration process is very simple. Go to the Register section in the top right corner of the site, enter your mobile number, and create your profile in seconds.",
            "faq-q3": "How do I add a new ad?",
            "faq-a3": "After logging into your personal cabinet, click the New Ad button. Accurately enter your device's specifications, add attractive photos, and confirm your ad. It will be published very shortly.",
            "faq-q4": "What is the maximum number of photos I can add to an ad?",
            "faq-a4": "You can upload a maximum of 10 high-quality photos per ad. Clear photos showing your device from different angles significantly increase the likelihood of a quick sale.",
            "faq-q5": "When will my ad be active on the site?",
            "faq-a5": "After posting, ads go through a short review process to ensure they meet our standards. If there are no violations, they go live on the site within a few minutes.",
            "faq-q6": "How can I contact the seller of a device I like?",
            "faq-a6": "The seller's contact number is noted at the bottom of each ad. You can also contact them directly using the Call or Send Message feature.",
            "faq-q7": "Can I make changes to my ad?",
            "faq-a7": "Yes, you can edit any of your ads by going to the My ads section in your personal cabinet. After making changes, the ad will go through a short review again.",
            "faq-q8": "How many days do ads stay active on the site?",
            "faq-a8": "Each ad placed on our platform remains active for 30 days. After this period, the ad is automatically moved to the archive and can be restored at your request.",
            "faq-q9": "What should I do if I come across a suspicious ad breaking the rules?",
            "faq-a9": "The security of our users is our top priority. If you encounter any suspicious ad, please let us know by clicking the Report button on the ad page.",
            "faq-q10": "What are the advantages of a VIP ad?",
            "faq-a10": "VIP ads always rank at the top of search results, stand out with a special design, and are displayed on the homepage. This helps your device sell ten times faster.",
            "login-title": "Login to Account",
            "login-facebook": "With Facebook",
            "login-google": "With Google",
            "login-or": "or",
            "login-username-placeholder": "Username or email",
            "login-password-placeholder": "Password",
            "login-remember": "Remember me",
            "login-forgot": "Forgot password?",
            "login-submit": "Login",
            "login-no-account": "Don't have an account?",
            "login-signup-link": "Sign up",
            "signup-title": "Sign Up",
            "signup-firstname-placeholder": "First Name",
            "signup-lastname-placeholder": "Last Name",
            "signup-email-placeholder": "Email address",
            "signup-phone-placeholder": "Phone number",
            "signup-confirm-password-placeholder": "Confirm password",
            "signup-terms-agree": "I agree with",
            "signup-terms": "Terms of Use",
            "signup-privacy": "Privacy Policy",
            "signup-and": "and",
            "signup-has-account": "Already have an account?",
            "signup-login-link": "Log in",
            "about-page-title": "About Us - Mobilim.az",
            "about-h1": "Mobilim.az — Modern and Reliable Tech Marketplace in Azerbaijan",
            "about-sub": "Specialized marketplace for mobile devices and accessories",
            "about-p1": "In Azerbaijan's e-commerce sector, <b style=\"color: blueviolet;\">Mobilim.az</b> is an innovative marketplace specialized in smartphones, tablets, headphones, and mobile accessories. Focusing specifically on mobile technology provides buyers and sellers with a fast, secure, and targeted trading environment.",
            "about-p2": "Through our platform, individuals and stores can easily buy and sell new and used mobile devices and accessories.",
            "about-p3": "Bringing together products across all price points, Mobilim.az transparently displays technical specifications, prices, and condition (new/used) to simplify your search experience.",
            "about-h2-1": "What Products Are Featured on Mobilim.az?",
            "about-ul1-1": "New and used smartphones across all brands and price ranges",
            "about-ul1-2": "Tablet models from Apple, Samsung, Xiaomi and other manufacturers",
            "about-ul1-3": "Wired and wireless headphones, audio accessories",
            "about-ul1-4": "Adapters, protective covers, screen protectors and other accessories",
            "about-category-summary": "Both buyers and sellers manage their deals easily on Mobilim.az. Post your ad for free and find buyers.",
            "about-h2-2": "Why Choose Mobilim.az?",
            "about-ul2-1": "Specialized market: Ecosystem focused on smartphones, tablets, headphones, and mobile accessories.",
            "about-ul2-2": "Easy search and filters: Find desired models in seconds with filters for category, brand, price range, and condition.",
            "about-ul2-3": "Reliable trading environment: Transparent seller and store ratings backed by real customer reviews.",
            "about-ul2-4": "Flexible listing packages: Standard, PRO, and VIP listing packages tailored to individual and store needs.",
            "about-h2-3": "How Does Mobilim.az Work?",
            "about-p4": "Our platform creates a convenient and safe sales environment for both individual sellers and verified stores.",
            "about-h3-1": "1. For Individual Sellers",
            "about-ul3-1": "Quick selling: Post your devices or accessories easily for free or with promotion packages.",
            "about-ul3-2": "Direct contact: Fast communication with buyers through in-app messaging or direct phone calls.",
            "about-ul3-3": "Targeted search: Buyers can pinpoint listings by category, brand, condition, and price.",
            "about-h3-2": "2. For Stores",
            "about-ul4-1": "Official store profile: Electronics stores can register and build their branded store storefronts.",
            "about-ul4-2": "Store management & promotions: Dedicated store dashboard with PRO and VIP listing exposure tools.",
            "about-ul4-3": "Targeted showcase: Showcase inventory directly to customers specifically searching for mobile devices.",
            "about-h2-4": "Future Goals & Roadmap",
            "about-ul5-1": "Mobile App (Roadmap): Launching dedicated iOS and Android apps for mobile browsing and ad posting.",
            "about-ul5-2": "AI Integration (Roadmap): Smart search and recommendation algorithms tailored to user preferences.",
            "about-ul5-3": "Automated moderation (Roadmap): Machine learning fraud detection models (ads are currently reviewed by moderators).",
            "about-p5": "Mobilim.az is a specialized marketplace making the buying and selling of smartphones, tablets, headphones, and mobile accessories in Azerbaijan simple and reliable.",
            "about-tagline": "Mobilim.az — Your Reliable Mobile Technology Marketplace.",
            "stores-h1": "Discover your favorite stores",
            "stores-p": "We have brought together the best stores for you",
            "stores-search-placeholder": "Search store...",
            "stores-search-btn": "Search",
            "stores-add-btn": "Open Store",
            "stores-view-btn": "View store",
            "stores-contact-btn": "Contact",
            "phone-h2": "Phone models",
            "elan-h2": "Place New Ad",
            "elan-category": "Category",
            "elan-brand": "Brand",
            "elan-model": "Model",
            "elan-model-placeholder": "E.g.: iPhone 14 Pro",
            "elan-city": "City",
            "elan-price": "Price (AZN)",
            "elan-condition": "Condition",
            "elan-memory": "Memory (GB)",
            "elan-color": "Color",
            "elan-fingerprint": "Fingerprint sensor",
            "elan-nfc": "NFC",
            "elan-waterproof": "Water resistance",
            "elan-expandable": "Additional memory",
            "elan-delivery": "Delivery",
            "elan-desc": "Description (Detailed info)",
            "elan-desc-placeholder": "General condition of the phone, why it's being sold, etc.",
            "elan-images": "Upload Image",
            "elan-images-small": "Min 1, max 10 images. Max 5MB each.",
            "elan-phone": "Contact number",
            "elan-phone-placeholder": "+994 XX XXX XX XX",
            "elan-submit": "Publish Ad",
            "elan-rules-h3": "Rules",
            "elan-rule1": "Ad duration is 30 days.",
            "elan-rule2": "Do not submit the same ad multiple times.",
            "elan-rule3": "Describe your product as detailed as possible.",
            "elan-rule4": "Do not write the price in the title - there is a separate place for it.",
            "elan-rule5": "All information regarding your ad is sent to your e-mail address.",
            "elan-rule6": "Do not show phone, e-mail and site address in the description and pictures.",
            "elan-rule7": "Use actual product description and picture.",
            "elan-rule8": "Pictures must be of high quality.",
            "elan-rule9": "There is a limit in each category.",
            "elan-rule10": "If the product has a warranty, it should be noted in the description section.",
            "elan-rule11": "Observe ethical rules when posting an ad.",
            "elan-select": "Select",
            "fav-h1": "Favorites",
            "fav-empty-p": "No ads have been added to favorites yet.",
            "fav-empty-a": "View ads",
            "cabinet-title": "Personal Cabinet",
            "cab-profile": "Profile",
            "cab-my-ads": "My Ads",
            "cab-messages": "Messages",
            "cab-settings": "Settings",
            "cab-logout": "Logout",
            "cab-welcome": "Welcome,",
            "cab-active-ads": "Active Ads",
            "cab-total-views": "Total Views",
            "cab-favorites": "Favorites",
            "cab-personal-info": "Personal Information",
            "cab-name-lbl": "First Name:",
            "cab-surname-lbl": "Last Name:",
            "cab-phone-lbl": "Phone:",
            "cab-email-lbl": "Email:",
            "cab-edit-btn": "Edit",
            "cab-standard-acc": "Standard Account",
            "cab-admin-acc": "Admin Account",
            "cab-vip-acc": "VIP Account",
            "cab-pro-acc": "PRO Account",
            "cab-admin-switch": "Switch to Admin",
            "header-admin-panel": "Admin Panel",
            "notif-title": "Notifications",
            "notif-mark-all": "Mark all as read",
            "notif-loading": "Loading...",
            "notif-not-logged-in": "Not logged in",
            "notif-none": "No notifications",
            "notif-failed": "Could not load notifications",
            "cab-dashboard": "Dashboard",
            "cab-dashboard-desc": "Welcome. Review your stats for today.",
            "cab-new-ad": "New Ad",
            "cab-balance": "Your Balance",
            "cab-increase": "Top Up",
            "cab-buy-package": "Buy Package",
            "cab-total-views-month": "Total Views (This Month)",
            "cab-wa-clicks": "WhatsApp Clicks",
            "cab-recent-activity": "Recent Activity",
            "cab-ref-bonus": "Referral Bonus",
            "cab-ref-bonus-desc": "You earned 3 free 'Bump-up' boosts because your friend registered.",
            "cab-sys-login": "System Login",
            "cab-sys-login-desc": "A new login to your account was detected (Baku, 192.168.1.1)",
            "cab-my-ads-desc": "Manage all your active and inactive ads.",
            "cab-filter-all": "All Ads",
            "cab-filter-active": "Active",
            "cab-filter-pending": "Pending Review",
            "cab-filter-expired": "Expired",
            "cab-messages-desc": "Contact buyers and sellers",
            "cab-search-msg": "Search messages...",
            "cab-msg-empty": "Your inbox is empty.",
            "cab-no-user": "No user selected",
            "cab-select-msg": "Choose a message from the left to start chatting",
            "cab-write-msg": "Write your message...",
            "cab-settings-desc": "Manage your account information",
            "cab-notifications": "Notifications",
            "cab-security": "Security",
            "cab-privacy": "Privacy",
            "cab-name": "First Name",
            "cab-surname": "Last Name",
            "cab-email": "Email",
            "cab-phone": "Phone",
            "cab-save": "Save",
            "cab-notif-desc": "Choose what information you want to receive from the platform and how.",
            "cab-email-notifs": "Email Notifications",
            "cab-new-msgs": "New Messages",
            "cab-new-msgs-desc": "Receive an email immediately when someone messages you as a buyer or seller",
            "cab-ad-status": "Ad Status",
            "cab-ad-status-desc": "When your ad is approved, rejected, or expires",
            "cab-news-camp": "News and Campaigns",
            "cab-news-camp-desc": "Updates, discounts, and special offers from Mobilim.az",
            "cab-curr-pass": "Current Password",
            "cab-new-pass": "New Password",
            "cab-2fa": "Enable two-factor authentication (2FA)",
            "cab-update": "Update",
            "cab-acc-manage": "Account Management",
            "cab-freeze-acc": "Freeze Account",
            "cab-freeze-desc": "Your account and all active ads will be hidden temporarily.",
            "cab-freeze-btn": "Freeze",
            "cab-del-acc": "Delete Account",
            "cab-del-desc": "All your data and ads will be deleted permanently. This action cannot be undone.",
            "cab-del-btn": "Delete Account",
            "cab-priv-desc": "Control how your information appears on the platform.",
            "cab-show-num": "Show Phone Number",
            "cab-show-num-desc": "Display your contact number on all your ads",
            "cab-allow-msg": "Allow Messages",
            "cab-allow-msg-desc": "Let other users send you messages through the internal system",
            "cab-online-status": "Online Status",
            "cab-online-desc": "Show when you were last online on your profile",
            "cab-social-title": "Social Accounts",
            "cab-social-desc": "Connect your social media accounts for faster and safer sign-in.",
            "cab-unlinked": "Not connected",
            "cab-link": "Connect",
            "cab-billing": "Packages and Payments",
            "cab-curr-pkg": "Current Package",
            "cab-no-pkg": "There is no active package.",
            "cab-pay-hist": "Payment History",
            "cab-no-trans": "No transactions found.",
            "mon-referral-title": "Invite a friend, bump your listings!",
            "mon-referral-desc": "Get 3 free listing bump-up boosts for every friend who registers.",
            "mon-referral-credit": "Referral balance",
            "mon-referral-bumps": "Bump-up Bonus",
            "mon-referral-vips": "VIP Bonus",
            "mon-referral-friends": "Invited Friends",
            "mon-referral-campaign-title": "Special Campaign: Invite 3 friends, get 2x 1-week VIP free!",
            "mon-referral-campaign-sub": "For every 3 invited friends, receive 2 free 7-day VIP listing bonuses.",
            "mon-copy-link": "Copy",
            "mon-promote-ad": "Promote",
            "mon-bump": "Bump Up",
            "mon-vip": "VIP",
            "mon-pro": "PRO",
            "mon-duration": "Duration:",
            "mon-use-credit": "Use referral credit (max 50%)",
            "mon-total": "Total:",
            "mon-pay-btn": "Pay",
            // Rules page
            "rules-page-h1": "Rules & Safety",
            "rules-page-sub": "Read these rules to use our platform safely and comfortably.",
            "rules-tab-general": "General Rules",
            "rules-tab-posting": "Ad Posting",
            "rules-tab-safety": "Safety",
            "rules-tab-prohibited": "Prohibited",
            "rules-h2-general": "General Terms of Use",
            "rules-g1": "The platform is exclusively intended for buying and selling mobile phones, tablets, headphones, and mobile accessories.",
            "rules-g2": "To register, you must provide real personal information (name, surname, phone number).",
            "rules-g3": "Each user may only have one account. Multiple accounts will be blocked.",
            "rules-g4": "All ads posted on the platform undergo moderation. Inappropriate ads will be removed.",
            "rules-g5": "The ad duration is 30 days. Expired ads are automatically archived.",
            "rules-g6": "Posting the same ad multiple times is prohibited. Duplicate ads will be systematically removed.",
            "rules-h2-posting": "Ad Posting Rules",
            "rules-p1": "Post ads in the correct category: Phones, Tablets, Headphones, or Accessories.",
            "rules-p2": "Do not write the price in the title — a dedicated price field is provided for this purpose. Such ads must be edited.",
            "rules-p3": "Specify the genuine condition of the item: New, Used (excellent), etc. Misleading information is strictly prohibited.",
            "rules-p4": "Add at least 1 and up to 10 high-quality photos. Each photo file size must not exceed 5MB.",
            "rules-p5": "Do not display phone numbers, email addresses, or website URLs in photos, title, or description.",
            "rules-p6": "Accurately state the technical specifications (storage, color, NFC, water resistance, etc.).",
            "rules-p7": "For items under warranty, the warranty period must be explicitly stated.",
            "rules-p8": "Price must be displayed in AZN (Azerbaijani Manat). Indicating prices in other currencies is forbidden.",
            "rules-p9": "There is an active ad limit per category. Premium packages increase this limit.",
            "rules-p10": "All notifications regarding your ad will be sent to the email address used during registration.",
            "rules-h2-safety": "Safety Tips",
            "safety-c1-h": "Meet in person",
            "safety-c1-p": "Meet buyers/sellers in public places during daylight hours whenever possible. Avoid meeting in dark or secluded spots.",
            "safety-c2-h": "Inspect the device",
            "safety-c2-p": "Before buying, check the IMEI number, battery health, display, and all phone functions thoroughly.",
            "safety-c3-h": "Payment",
            "safety-c3-p": "Pay only after inspecting and receiving the item in person in cash. Avoid making advance payments.",
            "safety-c4-h": "Report suspicious ads",
            "safety-c4-p": "Report any suspicious or misleading ad immediately to moderators via the \"Report\" button.",
            "safety-warning": "Warning: Mobilim.az will never ask for your password or bank card information via SMS, email, or phone calls. Reject such requests immediately.",
            "rules-h2-prohibited": "Prohibited Activities",
            "rules-pr1": "Selling stolen, counterfeit, or undocumented items is forbidden. Such ads will be deleted, the account blocked, and authorities notified.",
            "rules-pr2": "Posting ads using others' photos, names, or brand logos without permission (intellectual property infringement) is prohibited.",
            "rules-pr3": "Using deceptive prices, fake specifications, or misleading photos is prohibited.",
            "rules-pr4": "Offensive, discriminatory, or abusive communication towards other users is strictly prohibited.",
            "rules-pr5": "Spam ads and systematically posting identical listings are prohibited.",
            "elan-badge": "Active",
            "elan-subtitle": "Quickly connect your phones, tablets, headphones, and accessories with the right buyer",
            "elan-stat-safe": "Secure platform",
            "elan-stat-free": "Free listing",
            "elan-stat-days": "30 days active",
            "elan-step1": "Details",
            "elan-step2": "Photos",
            "elan-step3": "Publish",
            "elan-section1": "Basic Information",
            "elan-region": "Region *",
            "elan-section2": "Technical Specifications",
            "elan-ram": "RAM (GB)",
            "elan-screen": "Screen size",
            "elan-battery": "Battery (mAh)",
            "elan-features-label": "Features",
            "elan-chip-nfc": "NFC",
            "elan-chip-fingerprint": "Fingerprint",
            "elan-chip-waterproof": "Waterproof",
            "elan-chip-expandable": "Expandable storage",
            "elan-chip-delivery": "Delivery",
            "elan-section3": "Description & Photos",
            "elan-upload-text": "Drag and drop photos here or",
            "elan-upload-span": "browse",
            "elan-section4": "Contact Information",
            "elan-submit": "Post listing",
            "elan-submit-note": "Your ad will undergo moderation before publication.",
            "elan-tip-title": "Tip",
            "elan-tip-text": "High-quality photos help sell your item 3x faster. Add at least 4–6 photos.",
            "opt-brand-placeholder": "Select a category first",
            "opt-model-placeholder-cat": "Select a category first",
            "opt-model-placeholder-brand": "Select model",
            "opt-diger-brand": "Other",
            "opt-diger-model": "Other model",
            "opt-select-empty": "Select (leave empty)",
            "opt-telefon": "Phone",
            "opt-planshet": "Tablet",
            "opt-aksesuar": "Accessory",
            "opt-headphone": "Headphones",
            "opt-yeni": "New",
            "opt-islenmiş": "Used",
            "opt-temir": "Repaired / Refurbished",
            "opt-64-az": "Less than 64 GB",
            "opt-512-cox": "More than 512 GB",
            "opt-16-cox": "More than 16 GB",
            "opt-qara": "Black (Space Black)",
            "opt-ag": "White (Starlight)",
            "opt-qizili": "Gold",
            "opt-gumushu": "Silver",
            "opt-boz": "Grey (Space Grey)",
            "opt-qrafit": "Graphite",
            "opt-mavi": "Blue (Light Blue)",
            "opt-goy": "Deep Blue (Midnight)",
            "opt-yasil": "Green",
            "opt-zumrud": "Emerald (Alpine Green)",
            "opt-sari": "Yellow",
            "opt-qirmizi": "Red (Product RED)",
            "opt-cehrayi": "Pink (Rose Gold)",
            "opt-benovseyi": "Purple (Violet)",
            "opt-derin-benovseyi": "Deep Purple",
            "opt-narinci": "Orange",
            "opt-titan-qara": "Black Titanium",
            "opt-titan-tebii": "Natural Titanium",
            "opt-titan-ag": "White Titanium",
            "opt-titan-mavi": "Blue Titanium",
            "opt-titan-col": "Desert Titanium",
            "opt-bej": "Beige (Cream)",
            "opt-burunc": "Bronze",
            "opt-nane": "Mint",
            "opt-lavanda": "Lavender",
            "opt-diger-reng": "Other color",
            "opt-case-silicone": "Silicone (Soft Silicone)",
            "opt-case-plastic": "Clear Plastic / Acrylic",
            "opt-case-leather": "Leather / Eco-leather",
            "opt-case-carbon": "Carbon (Aramid / Carbon)",
            "opt-case-armored": "Shockproof (Armored)",
            "opt-case-fabric": "Alcantara / Fabric",
            "opt-case-other": "Other material",
            "opt-glass-full": "Full cover glass (Tempered 9D/11D)",
            "opt-glass-antispy": "Anti-Spy (Privacy)",
            "opt-glass-ceramic": "Ceramic (Unbreakable)",
            "opt-glass-hydrogel": "Hydrogel (Film)",
            "opt-glass-matte": "Matte (Anti-glare)",
            "opt-glass-clear": "Clear standard",
            "opt-hp-wireless": "Wireless (Bluetooth / TWS)",
            "opt-hp-wired": "Wired (3.5 mm jack)",
            "opt-hp-typec": "Type-C / Lightning wired",
            "opt-hp-inear": "In-Ear / Vacuum",
            "opt-hp-overear": "Over-Ear",
            "opt-hp-earbuds": "Earbuds (AirPods style)",
            "opt-ch-dual": "Dual port (Type-C + USB-A)",
            "opt-ch-magsafe": "Wireless / MagSafe station",
            "opt-ch-120w": "120W and higher",
            "opt-cable-3in1": "3-in-1 Universal",
            "opt-cable-1m": "1 meter",
            "opt-cable-15m": "1.5 meters",
            "opt-cable-2m": "2 meters",
            "opt-cable-3m": "3 meters",
            "spec-material": "Material",
            "spec-glass-type": "Protector type",
            "spec-headphone-conn": "Connection type",
            "spec-headphone-type": "Headphone form",
            "spec-charger-power": "Output power (W)",
            "spec-charger-port": "Port type",
            "spec-cable-type": "Cable type",
            "spec-cable-length": "Length",
            "spec-powerbank-cap": "Capacity (mAh)",
            "elan-chip-stylus": "Stylus / Pen",
            "elan-chip-sim": "SIM card (4G/5G)",
            "elan-chip-anc": "Active Noise Cancellation (ANC)",
            "elan-chip-mic": "Microphone",
            "elan-chip-wireless-case": "Wireless charging case",
            "elan-chip-magsafe": "MagSafe support",
            "elan-chip-shockproof": "Shockproof",
            "elan-chip-oleophobic": "Oleophobic coating",
            "elan-chip-fastcharge": "Fast charging",
            "elan-chip-pb-wireless": "Wireless charging (Qi)",
            "btn-contact": "Contact",
            "btn-share": "Share",
            "btn-report": "Report",
            "label-stat-rating": "Rating",
            "label-stat-ads": "Active Ads",
            "label-stat-feedback": "Positive Feedback",
            "label-category": "Category",
            "option-all-categories": "All categories",
            "label-price": "Price range",
            "option-all-prices": "All prices",
            "label-sort": "Sort",
            "option-sort-newest": "Newest",
            "heading-about": "About",
            "heading-reviews": "Reviews",
            "heading-branches": "Branches",
            "title-sidebar-contact": "Contact",
            "title-sidebar-business": "Business Information",
            "title-sidebar-hours": "Working Hours",
            "title-sidebar-social": "Social Media",
            "title-sidebar-report": "Report",
            "noStoresTitle": "No stores yet",
            "noStoresDesc": "There are currently no active stores. Be the first to open a store!",
            "stores-review": "reviews",
            "stores-active-ads": "Active Ads",
            "stores-nationwide-delivery": "Delivery",
            "auth-forgot-page-title": "Forgot password? - Mobilim.az",
            "auth-reset-page-title": "Reset password - Mobilim.az",
            "cs-hero-h1": "Open Your Store",
            "cs-hero-p": "Leverage Mobilim.az — reach thousands of buyers, manage listings, and grow your business.",
            "cs-badge-fast": "Fast Registration",
            "cs-badge-users": "Growing Daily User Base",
            "cs-badge-safe": "Safe & Verified",
            "cs-pkg-chip": "Plans",
            "cs-pkg-h2": "Choose the Right Plan for Your Business",
            "cs-pkg-sub": "All start with a 30-day free trial. Change or upgrade at any time.",
            "cs-starter-name": "Starter",
            "cs-starter-tag": "Ideal for small sellers wanting to test the market.",
            "cs-starter-price": "Free",
            "cs-starter-period": "For starters · Free of charge",
            "cs-starter-f1": "15 active listings",
            "cs-starter-f2": "Basic seller profile",
            "cs-starter-f3": "Direct WhatsApp contact",
            "cs-starter-f4": "Standard visibility in general listings",
            "cs-starter-f5": "No analytics or custom badges",
            "cs-pkg-select": "Select Plan",
            "cs-popular-badge": "Most Popular",
            "cs-pro-name": "Pro Store",
            "cs-pro-tag": "For stores making regular sales that want to gain customer trust.",
            "cs-monthly": "/ month · billed monthly",
            "cs-pro-f1": "50 active listings",
            "cs-pro-f2": "Blue Verification Badge ✓",
            "cs-pro-f3": "Personal store link (for Instagram)",
            "cs-pro-f4": "Basic Analytics: view count",
            "cs-pro-f5": "3 free Bump-Ups every month",
            "cs-elite-name": "Premium",
            "cs-elite-tag": "For established stores that want maximum exposure and customers.",
            "cs-elite-f1": "Unlimited active listings",
            "cs-elite-f2": "Premium Gold Crown 👑",
            "cs-elite-f3": "Advanced Analytics (views, WhatsApp, Instagram, favorites, search)",
            "cs-elite-f4": "5 VIP + 10 Bump-Ups free every month",
            "cs-elite-f5": "Featured placement in Homepage 'Premium Stores'",
            "cs-form-chip": "Registration",
            "cs-form-h2": "Enter Store Information",
            "cs-form-sub": "Fill in the form below and our team will get in touch with you.",
            "cs-form-pkg-default": "Pro Store plan selected",
            "cs-form-pkg-hint": "Select from above to change plan",
            "cs-lbl-store-name": "Store Name *",
            "cs-ph-store-name": "E.g.: LeadTech Mobile",
            "cs-lbl-owner": "Owner Full Name *",
            "cs-ph-owner": "E.g.: Ali Mammadov",
            "cs-lbl-phone": "Contact Phone *",
            "cs-lbl-email": "Email *",
            "cs-ph-email": "store@example.com",
            "cs-lbl-category": "Store Category *",
            "cs-ph-category": "Select category",
            "cs-cat-phones": "Smartphones",
            "cs-cat-accessories": "Accessories",
            "cs-cat-tablets": "Tablets",
            "cs-cat-repair": "Repair & Service",
            "cs-lbl-city": "City *",
            "cs-ph-city": "Select city",
            "cs-lbl-address": "Address *",
            "cs-ph-address": "Street, building, shop number...",
            "cs-lbl-desc": "About Store *",
            "cs-ph-desc": "Brief details about your store, products, and warranty terms...",
            "cs-lbl-logo": "Store Logo",
            "cs-logo-click": "Click to upload image",
            "cs-logo-drag": "or drag and drop",
            "cs-logo-max": "Max 5 MB",
            "cs-lbl-whatsapp": "WhatsApp Number",
            "cs-optional": "(Optional)",
            "cs-lbl-instagram": "Instagram Link",
            "cs-ph-instagram": "https://instagram.com/store",
            "cs-lbl-payment": "Payment Method *",
            "cs-pay-card": "Bank Card",
            "cs-pay-card-sub": "Online payment (Visa/MasterCard)",
            "cs-pay-transfer": "Bank Transfer",
            "cs-pay-transfer-sub": "Payment to corporate bank account",
            "cs-pay-terminal": "Payment Terminal",
            "cs-pay-terminal-sub": "eManat / MilliOn",
            "cs-pay-card-details": "Card Details",
            "cs-lbl-card-num": "Card Number *",
            "cs-lbl-card-exp": "Expiry Date *",
            "cs-lbl-card-cvv": "CVV *",
            "cs-pay-transfer-details": "Transfer Details",
            "cs-pay-transfer-info": "Please make the payment to the account below and enter your Tax ID / TIN:",
            "cs-lbl-voen": "Your Tax ID / TIN *",
            "cs-pay-terminal-details": "Terminal (MilliOn / eManat)",
            "cs-pay-terminal-info": "Enter the receipt number after completing the payment at a terminal.",
            "cs-lbl-receipt": "Receipt Number *",
            "cs-submit": "Open My Store",
            "cs-form-note": "By submitting this form, you agree to the Terms.",
            "cs-ben-chip": "Advantages",
            "cs-ben-h2": "Why Mobilim.az?",
            "cs-ben1-h": "Growing Buyer Base",
            "cs-ben1-p": "Promote your store to active buyers who visit our platform every day.",
            "cs-ben2-h": "Track Your Sales",
            "cs-ben2-p": "Track views, clicks, and customer behavior with the analytics dashboard.",
            "cs-ben3-h": "Fully Mobile Friendly",
            "cs-ben3-p": "Your customers can seamlessly access your store from any device.",
            "cs-ben4-h": "Support Team",
            "cs-ben4-p": "Our dedicated support team is always here to help you with any questions.",
            // Privacy page
            "privacy-page-h1": "Privacy Policy",
            "privacy-page-sub": "Mobilim.az considers protecting the privacy of our users as a principle.",
            "privacy-updated": "Last updated: March 2025",
            "privacy-h2-collect": "What Data Do We Collect?",
            "privacy-h2-use": "How Do We Use the Data?",
            "privacy-h2-share": "Do We Share Data?",
            "privacy-h2-cookies": "Cookies",
            "privacy-h2-rights": "User Rights",
            "privacy-h2-security": "Data Security",
            "privacy-h2-changes": "Changes to Policy",
            "privacy-h2-contact": "Contact Us",
            "privacy-p-collect": "When registering on Mobilim.az, we may collect the following information:",
            "privacy-collect-1": "First and last name — to personalize and identify your account.",
            "privacy-collect-2": "Phone number — for listing contacts and account verification.",
            "privacy-collect-3": "Email address — for notifications, password resets, and system updates.",
            "privacy-collect-4": "Ad details you publish (photos, description, price, product specifications).",
            "privacy-collect-5": "Technical data: IP address, browser type, platform activity logs.",
            "privacy-p-use": "We use the collected information for the following purposes:",
            "privacy-use-1": "Create, manage, and protect your account.",
            "privacy-use-2": "Post and display your listings on the platform.",
            "privacy-use-3": "Facilitate communication between buyer and seller.",
            "privacy-use-4": "Detect suspicious activities and ensure platform security.",
            "privacy-use-5": "Send notifications regarding listings and account status.",
            "privacy-use-6": "Conduct statistical analysis to improve our service (with anonymized personal data).",
            "privacy-p-share1": "Mobilim.az does not sell your personal data to third parties. Data may only be shared under the following circumstances:",
            "privacy-share-1": "When required by law (court order, law enforcement request).",
            "privacy-share-2": "With service providers (hosting, email delivery) — strictly within the scope of service.",
            "privacy-share-3": "With partners to prevent fraud and protect the platform.",
            "privacy-note-share": "The phone number provided in your listing is not openly displayed; to protect against spam and automated bots, it is masked by default. The full number is only revealed when a buyer clicks or taps the 'Show Number' button. You can also manage your phone display preferences in your personal cabinet at any time.",
            "privacy-p-cookies1": "Mobilim.az uses cookies for our website to function properly. Cookies are small data files stored in your browser.",
            "privacy-p-cookies2": "Cookies we use:",
            "privacy-cookie-1": "<strong>Session cookies:</strong> Deleted after you close the site. Used to maintain login status.",
            "privacy-cookie-2": "<strong>Persistent cookies:</strong> Used to remember preferences such as language choice and dark mode.",
            "privacy-p-cookies3": "You can decline cookies by changing browser settings, but some features may not function properly.",
            "privacy-p-rights": "You have the following rights regarding your personal data:",
            "privacy-right-1": "Right to access and update personal data in your account.",
            "privacy-right-2": "Right to completely delete your account — in this case all your data is removed from the system.",
            "privacy-right-3": "Right to opt out of marketing communications.",
            "privacy-right-4": "Right to object to data processing (within legal grounds).",
            "privacy-rights-note": "To exercise these rights, you may contact us via the email address below.",
            "privacy-p-security1": "Security of your data is our primary priority. Mobilim.az applies necessary security measures to safeguard user data. Passwords are stored using secure cryptographic methods.",
            "privacy-p-security2": "However, no internet platform can guarantee 100% security. Do not share your password with anyone and use a strong, unique password.",
            "privacy-p-changes": "This privacy policy may be updated from time to time. You will be notified via email of significant changes. We encourage you to review this page regularly.",
            "privacy-p-contact": "If you have any questions regarding our privacy policy, please contact us:",
            "privacy-contact-email-h": "Email",
            "privacy-contact-phone-h": "Phone",
            "fav-select-all": "Select all",
            "fav-delete-selected": "Delete selected",
            "fav-delete-all": "Delete all",
            "auth-forgot-title": "Reset password",
            "auth-forgot-subtitle": "Enter your registered email address. We will send you a password reset link.",
            "auth-btn-send": "Send reset link",
            "auth-back-to-login": "← Back to login",
            "auth-reset-title": "Set new password",
            "auth-reset-subtitle": "Enter a new and strong password for your account.",
            "auth-btn-reset": "Update password",
            "auth-2fa-title": "Two-factor authentication",
            "auth-btn-cancel": "Cancel",
            "det-breadcrumb-home": "Home",
            "det-breadcrumb-phones": "Phones",
            "det-badge-new": "New",
            "det-price-note": "Fixed price · Barter possible",
            "det-city-label": "City:",
            "det-condition-label": "Condition:",
            "det-delivery-label": "Delivery:",
            "det-delivery-yes": "Available",
            "det-feat-fingerprint": "Fingerprint",
            "det-feat-waterproof-chip": "Waterproof",
            "det-feat-no-expandable": "No memory card",
            "det-specs-title": "Technical Specifications",
            "det-spec-storage": "Storage",
            "det-spec-screen": "Screen",
            "det-spec-refresh": "Refresh rate",
            "det-spec-battery": "Battery",
            "det-spec-processor": "Processor",
            "det-spec-cam-rear": "Main camera",
            "det-spec-cam-front": "Front camera",
            "det-spec-color": "Color",
            "det-spec-condition": "Condition",
            "det-spec-available": "In stock",
            "det-spec-waterproof": "Water resistance",
            "det-spec-included": "Included in box",
            "det-desc-title": "Description",
            "det-reviews-title": "Seller Reviews",
            "det-write-review-title": "Write a Review",
            "det-review-submit": "Submit Review",
            "det-ad-no": "Ad number:",
            "det-posted": "Posted:",
            "det-updated": "Updated:",
            "det-seller-personal": "Personal account",
            "det-reveal-hint": "(Show)",
            "det-btn-call": "Show Number",
            "det-btn-whatsapp": "WhatsApp",
            "det-btn-message": "Send Message",
            "det-seller-since": "Member since:",
            "det-sidebar-review-title": "Write a review",
            "det-safety-title": "Safe Purchase",
            "det-safety-1": "Meet in public places if possible",
            "det-safety-2": "Do not buy without checking IMEI code",
            "det-safety-3": "Avoid advance payments",
            "det-safety-4": "Report suspicious ad",
            "det-btn-share": "Share",
            "det-btn-report": "Report",
            "det-related-title": "Similar Ads",
            "det-review-name-ph": "Your name (e.g. John D.)",
            "det-review-text-ph": "Share your experience with the seller...",
            "det-reviews-seller-note": "All reviews for this seller",
            "det-view-store": "View store",
            "det-delivery-no": "Not available",
            "det-condition-used": "Used",
            "det-badge-used": "Used",
            "det-no-reviews": "No reviews yet for this seller. Be the first to write one!",
            "det-reviews-based": "based on reviews",
            "det-views-word": "views",
            "header-contact": "Contact",
            "header-about": "About",
            "header-stores-soon": "Stores (soon)",
            "header-stores-title": "Stores",
            "header-stores-badge-text": "Soon",
            "header-stores-tooltip": "🚀 Launching very soon!",
            "stores-badge-status": "COMING SOON • IN DEVELOPMENT",
            "stores-launch-title": "Mobilim.az Store Network Coming Soon!",
            "stores-launch-sub": "The country's leading phone stores and official distributors will soon be gathered in one place! The stores section is currently in its final stages.",
            "stores-feat-1-title": "Official Brand Showcase",
            "stores-feat-1-desc": "Verified Store badge, custom brand logo, store location, and working hours.",
            "stores-feat-2-title": "Bulk Listing Management",
            "stores-feat-2-desc": "Automated inventory management from a unified dashboard and dealer perks.",
            "stores-feat-3-title": "Priority Showcase",
            "stores-feat-3-desc": "Top placement for your store listings in search results and on the homepage.",
            "stores-feat-4-title": "Direct Customer Engagement",
            "stores-feat-4-desc": "Live chat, WhatsApp, and direct calling integration for instant conversion.",
            "stores-notify-title": "Be the First to Know at Launch!",
            "stores-notify-desc": "Get notified the moment our store section goes live and unlock exclusive dealer perks.",
            "stores-notify-placeholder": "Enter your email or phone number...",
            "stores-notify-btn": "Notify Me",
            "stores-soon-toast": "🚀 The stores section will officially open very soon. All stores will be searchable directly from here!",
            "stores-open-modal-title": "Store Opening Available Soon",
            "stores-open-modal-desc": "The Mobilim.az store platform is currently in testing. Store registration and dedicated dealer dashboards will be activated soon.",
            "header-favorites": "Favorites",
            "det-sidebar-review-ph": "Your review about this seller..."
        },
        RUS: {
            Contact: "Контакт",
            About: "О нас",
            Stores: "Магазины (скоро)",
            "vip-empty": "В настоящее время нет VIP-объявлений",
            "vip-empty-desc": "Сделайте объявление VIP, чтобы показать его первым и мгновенно привлечь покупателей!",
            "make-ad-vip": "Сделать VIP",
            "ads-empty": "Объявлений пока нет",
            "search-found": "Найдено {count} объявлений",
            "searching": "Поиск...",
            "no-results": "Результатов не найдено",
            "filter-title": "Фильтры",
            "all-ads": "Все объявления",
            "clear-filter": "Очистить",
            "clear-search": "Очистить",
            Favorite: "Избранное",
            "login-btn": "Вход",
            "register-btn": "Регистрация",
            "search-btn": "Поиск",
            "search-placeholder": "Поиск телефона...",
            "language-selector": "РУС",
            "catalog-button": "Каталог",
            phone: "Телефоны",
            tablet: "Планшеты",
            headphone: "Наушники",
            "phone-accessories": "Аксессуары для телефонов",
            "search-in-more-detail": "Расширенный поиск",
            brand: "Марка",
            "all-brand": "Все марки",
            other: "Другие",
            "select-brand": "Сначала выберите марку",
            model: "Модель",
            "all-models": "Все модели",
            "other-model": "Другая модель",
            "price-range": "Диапазон цен",
            city: "Город",
            "all-city": "Все города",
            Baku: "Баку", Sumqayit: "Сумгайыт", Ganja: "Гянджа",
            Absheron: "Апшерон", Agcabedi: "Агджабеди", Agdam: "Агдам",
            Agdash: "Агдаш", Agstafa: "Агстафа", Agsu: "Агсу",
            Astara: "Астара", Balakan: "Балакен", Beylagan: "Бейляган",
            Barda: "Барда", Bilasuvar: "Билясувар", Dashkasan: "Дашкесан",
            Fuzuli: "Физули", Gadabay: "Гедабек", Goranboy: "Горанбой",
            Goychay: "Гейчай", Goygol: "Гейгёль", Hajigabul: "Хаджигабул",
            Imishli: "Имишли", Ismayilli: "Исмаиллы", Jabrayil: "Джабраил",
            Jalilabad: "Джалилабад", Kalbajar: "Кельбаджар", Kurdamir: "Кюрдамир",
            Lachin: "Лачин", Lankaran: "Ленкорань", Lerik: "Лерик",
            Masalli: "Масаллы", Mingachevir: "Мингячевир", Naftalan: "Нафталан",
            Nakhchivan: "Нахчыван", Neftchala: "Нефтчала", Oguz: "Огуз",
            Qabala: "Габала", Qakh: "Гах", Qazakh: "Казах", Quba: "Губа",
            Qubadli: "Губадлы", Qusar: "Гусар", Saatli: "Саатлы",
            Sabirabad: "Сабирабад", Salyan: "Сальян", Shabran: "Шабран",
            Shaki: "Шеки", Shamakhi: "Шемаха", Shirvan: "Ширван",
            Shusha: "Шуша", Siazan: "Сиязань", Tartar: "Тертер",
            Tovuz: "Товуз", Ujar: "Уджар", Yardimli: "Ярдымлы",
            Yevlakh: "Евлах", Zangilan: "Зангилан", Zaqatala: "Закаталы",
            Zardab: "Зардаб",
            "filter-category-label": "Категория",
            "filter-cat-all": "Все",
            "filter-cat-phone": "Телефоны",
            "filter-cat-tablet": "Планшеты",
            "filter-cat-headphone": "Наушники",
            "filter-cat-accessory": "Аксессуары",
            "filter-memory-label": "Память (ROM)",
            "filter-ram-label": "Оперативная память (RAM)",
            "ram-2gb": "2 ГБ",
            "ram-4gb": "4 ГБ",
            "ram-6gb": "6 ГБ",
            "ram-8gb": "8 ГБ",
            "ram-12gb": "12 ГБ",
            "ram-16gb": "16 ГБ+",
            "filter-screen-label": "Размер экрана",
            "screen-small": "Меньше 5\"",
            "screen-medium": "5.1\" - 6.0\"",
            "screen-large": "6.1\" - 6.7\"",
            "screen-xlarge": "6.8\"+",
            "filter-battery-label": "Емкость аккумулятора",
            "battery-low": "Меньше 3000 мАч",
            "battery-mid": "3000 - 4500 мАч",
            "battery-high": "4500 мАч+",
            "filter-seller-label": "Тип продавца",
            "seller-private": "Частное лицо",
            "seller-store": "Магазин",
            "memory-button-below-64": "Меньше 64 ГБ",
            "memory-button-64": "64 ГБ",
            "memory-button-128": "128 ГБ",
            "memory-button-256": "256 ГБ",
            "memory-button-512": "512 ГБ",
            "memory-button-512-more": "512 ГБ и более",
            "finger-print-sensors": "Датчик отпечатка пальца",
            "doesnt-matter": "Неважно",
            Available: "Есть",
            "not-available": "Нет",
            "Not working": "Не работает",
            yes: "Да",
            no: "Нет",
            "Water resistance": "Водостойкость",
            "Additional memory": "Дополнительная память",
            Delivery: "Доставка",
            condition: "Состояние",
            both: "Оба",
            new: "Новый",
            used: "Б/у",
            color: "Цвет",
            white: "Белый", black: "Чёрный", grey: "Серый", blue: "Синий",
            red: "Красный", green: "Зелёный", yellow: "Жёлтый",
            orange: "Оранжевый", pink: "Розовый", purple: "Фиолетовый",
            brown: "Коричневый", gold: "Золотой", silver: "Серебряный",
            "apply-select": "Применить фильтры",
            "reset-btn": "Сбросить",
            "active-filters": "Активные фильтры:",
            "new-announcement": "Новое объявление",
            "vip-announcement": "VIP ОБЪЯВЛЕНИЯ",
            "all-view": "Показать все",
            "all-announcement": "ВСЕ ОБЪЯВЛЕНИЯ",
            "sort-by-date": "По дате",
            "sort-price-high": "Сначала дороже",
            "sort-price-low": "Сначала дешевле",
            faq: "Частые вопросы",
            "rules-safety": "Правила и безопасность",
            "posting-rules": "Правила размещения",
            "privacy-policy": "Политика конфиденциальности",
            "useful-links": "Полезные ссылки",
            contact: "Контакты",
            "faq-title": "Часто задаваемые вопросы",
            "faq-q1": "Размещение объявления на Mobilim.az платное?",
            "faq-a1": "Нет, стандартное размещение объявлений на нашей платформе абсолютно бесплатно. Если вы хотите, чтобы ваше объявление охватило большую аудиторию в кратчайшие сроки, вы можете воспользоваться нашими VIP-услугами.",
            "faq-q2": "Как я могу зарегистрироваться?",
            "faq-a2": "Процесс регистрации очень прост. Нажмите на кнопку Регистрация в правом верхнем углу сайта, введите номер своего мобильного телефона и создайте свой профиль за считанные секунды.",
            "faq-q3": "Как добавить новое объявление?",
            "faq-a3": "Войдите в свой личный кабинет и нажмите кнопку Новое объявление. Точно укажите характеристики вашего устройства, добавьте качественные фотографии и подтвердите. В кратчайшие сроки ваше объявление будет опубликовано.",
            "faq-q4": "Какое максимальное количество фотографий можно добавить в одно объявление?",
            "faq-a4": "В каждое объявление можно добавить до 10 фотографий в высоком качестве. Качественные снимки устройства с разных ракурсов значительно повышают вероятность быстрой продажи.",
            "faq-q5": "Когда мое объявление станет активно на сайте?",
            "faq-a5": "После публикации объявление проходит короткий процесс модерации на соответствие стандартам. Если нет нарушений, оно появляется на сайте в течение нескольких минут.",
            "faq-q6": "Как связаться с продавцом устройства, которое мне понравилось?",
            "faq-a6": "Контактный номер продавца указан в нижней части каждого объявления. Вы можете связаться с ним напрямую, используя кнопку Позвонить или Написать сообщение.",
            "faq-q7": "Могу ли я внести изменения в свое объявление?",
            "faq-a7": "Да, вы можете изменить любое свое объявление, зайдя в раздел Мои объявления в личном кабинете. После редактирования объявление повторно пройдет короткую модерацию.",
            "faq-q8": "Сколько дней объявления остаются активными на сайте?",
            "faq-a8": "Каждое объявление, размещенное на нашей платформе, остается активным в течение 30 дней. По истечении этого срока объявление автоматически переносится в архив и может быть восстановлено по вашему желанию.",
            "faq-q9": "Что делать, если я столкнулся с подозрительным объявлением или нарушением правил?",
            "faq-a9": "Безопасность наших пользователей является нашим главным приоритетом. Если вы заметили подозрительное объявление, пожалуйста, сообщите нам об этом, нажав кнопку Пожаловаться на странице объявления.",
            "faq-q10": "В чем преимущества VIP-объявлений?",
            "faq-a10": "VIP-объявления всегда находятся в первых строках результатов поиска, выделяются особым дизайном и отображаются на главной странице. Это помогает продать ваше устройство в десятки раз быстрее.",
            "login-title": "Вход в аккаунт",
            "login-facebook": "С Facebook",
            "login-google": "С Google",
            "login-or": "или",
            "login-username-placeholder": "Имя пользователя или email",
            "login-password-placeholder": "Пароль",
            "login-remember": "Запомнить меня",
            "login-forgot": "Забыли пароль?",
            "login-submit": "Войти",
            "login-no-account": "Нет аккаунта?",
            "login-signup-link": "Зарегистрироваться",
            "signup-title": "Регистрация",
            "signup-firstname-placeholder": "Имя",
            "signup-lastname-placeholder": "Фамилия",
            "signup-email-placeholder": "Адрес электронной почты",
            "signup-phone-placeholder": "Номер телефона",
            "signup-confirm-password-placeholder": "Подтвердите пароль",
            "signup-terms-agree": "Я согласен с",
            "signup-terms": "Условиями использования",
            "signup-privacy": "Политикой конфиденциальности",
            "signup-and": "и",
            "signup-has-account": "Уже есть аккаунт?",
            "signup-login-link": "Войти",
            "about-page-title": "О нас - Mobilim.az",
            "about-h1": "Mobilim.az — Новая и надежная торговая платформа мобильных устройств в Азербайджане",
            "about-sub": "Специализированный маркетплейс мобильных устройств и аксессуаров",
            "about-p1": "В секторе электронной коммерции Азербайджана платформа <b style=\"color: blueviolet;\">Mobilim.az</b> специализируется на смартфонах, планшетах, наушниках и мобильных аксессуарах. Узкая направленность на мобильные технологии создает быструю, безопасную и удобную среду для покупателей и продавцов.",
            "about-p2": "На нашей платформе как частные лица, так и магазины могут легко покупать и продавать новые и б/у устройства и аксессуары.",
            "about-p3": "Объединяя широкий ассортимент на любой бюджет, Mobilim.az прозрачно отображает технические характеристики, цены и состояние (новый/б/у), делая подбор устройства максимально простым.",
            "about-h2-1": "Какие товары представлены на Mobilim.az?",
            "about-ul1-1": "Новые и б/у смартфоны всех брендов и ценовых категорий",
            "about-ul1-2": "Планшеты от Apple, Samsung, Xiaomi и других производителей",
            "about-ul1-3": "Проводные и беспроводные наушники, аудиоаксессуары",
            "about-ul1-4": "Адаптеры, защитные чехлы, защитные стекла и другие аксессуары",
            "about-category-summary": "И покупатели, и продавцы легко решают свои задачи на Mobilim.az. Размещайте объявления бесплатно и находите клиентов.",
            "about-h2-2": "Почему именно Mobilim.az?",
            "about-ul2-1": "Специализированный рынок: Экосистема для смартфонов, планшетов, наушников и мобильных аксессуаров.",
            "about-ul2-2": "Удобный поиск и фильтры: Быстрый подбор моделей с фильтрами по категории, марке, цене и состоянию.",
            "about-ul2-3": "Надежная торговая среда: Прозрачный рейтинг и реальные отзывы покупателей о продавцах и магазинах.",
            "about-ul2-4": "Гибкие пакеты объявлений: Пакеты Стандарт, PRO и VIP для эффективного продвижения объявлений.",
            "about-h2-3": "Как работает Mobilim.az?",
            "about-p4": "Наша платформа создает удобную и безопасную среду для индивидуальных продавцов и магазинов.",
            "about-h3-1": "1. Для частных продавцов",
            "about-ul3-1": "Быстрая продажа: Размещайте устройства или аксессуары бесплатно или с пакетами продвижения.",
            "about-ul3-2": "Прямая связь: Быстрое общение с покупателями через внутренние сообщения или по телефону.",
            "about-ul3-3": "Точный поиск: Покупатели легко находят объявления по категориям, брендам, состоянию и цене.",
            "about-h3-2": "2. Для магазинов",
            "about-ul4-1": "Профиль магазина: Магазины электроники могут зарегистрироваться и открыть свою витрину.",
            "about-ul4-2": "Управление и продвижение: Панель управления магазином и возможности продвижения объявлений PRO/VIP.",
            "about-ul4-3": "Целевая аудитория: Показ ассортимента покупателям, заинтересованным именно в мобильной технике.",
            "about-h2-4": "Планы на будущее и развитие",
            "about-ul5-1": "Мобильное приложение (в планах): Запуск приложений для iOS и Android для удобной публикации и поиска.",
            "about-ul5-2": "Интеграция искусственного интеллекта (в планах): Умные рекомендации и улучшенный поиск на базе машинного обучения.",
            "about-ul5-3": "Автоматическая модерация (в планах): Алгоритмы выявления подозрительных объявлений (в настоящее время объявления проверяются модераторами).",
            "about-p5": "Mobilim.az — специализированная платформа, делающая покупку и продажу смартфонов, планшетов, наушников и аксессуаров в Азербайджане простой и надежной.",
            "about-tagline": "Mobilim.az — Надежный центр торговли мобильной техникой.",
            "stores-h1": "Откройте для себя любимые магазины",
            "stores-p": "Мы собрали для вас лучшие магазины",
            "stores-search-placeholder": "Поиск магазина...",
            "stores-search-btn": "Поиск",
            "stores-add-btn": "Открыть магазин",
            "stores-view-btn": "В магазин",
            "stores-contact-btn": "Контакт",
            "phone-h2": "Модели телефонов",
            "elan-h2": "Разместить новое объявление",
            "elan-category": "Категория",
            "elan-brand": "Марка",
            "elan-model": "Модель",
            "elan-model-placeholder": "Напр.: iPhone 14 Pro",
            "elan-city": "Город",
            "elan-price": "Цена (AZN)",
            "elan-condition": "Состояние",
            "elan-memory": "Память (ГБ)",
            "elan-color": "Цвет",
            "elan-fingerprint": "Датчик отпечатка пальца",
            "elan-nfc": "NFC",
            "elan-waterproof": "Водонепроницаемость",
            "elan-expandable": "Доп. память",
            "elan-delivery": "Доставка",
            "elan-desc": "Описание (Подробная информация)",
            "elan-desc-placeholder": "Общее состояние телефона, почему продается и т.д.",
            "elan-images": "Загрузить фото",
            "elan-images-small": "Мин 1, макс 10 фото. Макс 5МБ каждое.",
            "elan-phone": "Контактный номер",
            "elan-phone-placeholder": "+994 XX XXX XX XX",
            "elan-submit": "Разместить",
            "elan-rules-h3": "Правила",
            "elan-rule1": "Срок действия объявления - 30 дней.",
            "elan-rule2": "Не подавайте одно и то же объявление несколько раз.",
            "elan-rule3": "Опишите свой товар как можно подробнее.",
            "elan-rule4": "Не пишите цену в заголовке - для этого есть отдельное место.",
            "elan-rule5": "Вся информация о вашем объявлении отправляется на ваш адрес электронной почты.",
            "elan-rule6": "Не указывайте телефон, электронную почту и адрес сайта в описании и на фотографиях.",
            "elan-rule7": "Используйте фактическое описание товара и картинку.",
            "elan-rule8": "Фотографии должны быть качественными.",
            "elan-rule9": "В каждой категории есть свой лимит.",
            "elan-rule10": "Если у товара есть гарантия, это следует отметить в разделе описания.",
            "elan-rule11": "Соблюдайте этические правила при размещении объявления.",
            "elan-select": "Выбрать",
            "fav-h1": "Избранное",
            "fav-empty-p": "Объявления еще не добавлены в избранное.",
            "fav-empty-a": "Посмотреть объявления",
            "cabinet-title": "Личный кабинет",
            "cab-profile": "Профиль",
            "cab-my-ads": "Мои объявления",
            "cab-messages": "Сообщения",
            "cab-settings": "Настройки",
            "cab-logout": "Выйти",
            "cab-welcome": "Добро пожаловать,",
            "cab-active-ads": "Активные объявления",
            "cab-total-views": "Всего просмотров",
            "cab-favorites": "Избранное",
            "cab-personal-info": "Личная информация",
            "cab-name-lbl": "Имя:",
            "cab-surname-lbl": "Фамилия:",
            "cab-phone-lbl": "Телефон:",
            "cab-email-lbl": "Эл. почта:",
            "cab-edit-btn": "Редактировать",
            "cab-standard-acc": "Стандартный аккаунт",
            "cab-admin-acc": "Админ-аккаунт",
            "cab-vip-acc": "VIP-аккаунт",
            "cab-pro-acc": "PRO-аккаунт",
            "cab-admin-switch": "Перейти в админку",
            "header-admin-panel": "Админ-панель",
            "notif-title": "Уведомления",
            "notif-mark-all": "Прочитать все",
            "notif-loading": "Загрузка...",
            "notif-not-logged-in": "Вы не вошли",
            "notif-none": "Нет уведомлений",
            "notif-failed": "Не удалось загрузить уведомления",
            "cab-dashboard": "Панель управления",
            "cab-dashboard-desc": "Добро пожаловать. Ознакомьтесь с вашей статистикой за сегодня.",
            "cab-new-ad": "Новое объявление",
            "cab-balance": "Ваш баланс",
            "cab-increase": "Пополнить",
            "cab-buy-package": "Купить пакет",
            "cab-total-views-month": "Всего просмотров (за месяц)",
            "cab-wa-clicks": "Переходы в WhatsApp",
            "cab-recent-activity": "Последняя активность",
            "cab-ref-bonus": "Реферальный бонус",
            "cab-ref-bonus-desc": "Вы получили 3 поднятия объявления в топ за регистрацию друга.",
            "cab-sys-login": "Вход в систему",
            "cab-sys-login-desc": "Обнаружен новый вход в ваш аккаунт (Баку, 192.168.1.1)",
            "cab-my-ads-desc": "Управляйте всеми вашими активными и неактивными объявлениями.",
            "cab-filter-all": "Все объявления",
            "cab-filter-active": "Активные",
            "cab-filter-pending": "На проверке",
            "cab-filter-expired": "Истекшие",
            "cab-messages-desc": "Связь с покупателями и продавцами",
            "cab-search-msg": "Поиск сообщений...",
            "cab-msg-empty": "Ваш почтовый ящик пуст.",
            "cab-no-user": "Пользователь не выбран",
            "cab-select-msg": "Выберите сообщение слева, чтобы начать чат",
            "cab-write-msg": "Напишите сообщение...",
            "cab-settings-desc": "Управляйте информацией своего аккаунта",
            "cab-notifications": "Уведомления",
            "cab-security": "Безопасность",
            "cab-privacy": "Конфиденциальность",
            "cab-name": "Имя",
            "cab-surname": "Фамилия",
            "cab-email": "Email",
            "cab-phone": "Телефон",
            "cab-save": "Сохранить",
            "cab-notif-desc": "Выберите, какую информацию и каким способом вы хотите получать от платформы.",
            "cab-email-notifs": "Email-уведомления",
            "cab-new-msgs": "Новые сообщения",
            "cab-new-msgs-desc": "Сразу получайте email, когда кто-то пишет вам как покупатель или продавец",
            "cab-ad-status": "Статус объявления",
            "cab-ad-status-desc": "Когда ваше объявление одобрено, отклонено или срок его действия истек",
            "cab-news-camp": "Новости и кампании",
            "cab-news-camp-desc": "Новости, скидки и специальные предложения от Mobilim.az",
            "cab-curr-pass": "Текущий пароль",
            "cab-new-pass": "Новый пароль",
            "cab-2fa": "Включить двухфакторную аутентификацию (2FA)",
            "cab-update": "Обновить",
            "cab-acc-manage": "Управление аккаунтом",
            "cab-freeze-acc": "Заморозить аккаунт",
            "cab-freeze-desc": "Ваш аккаунт и все активные объявления будут временно скрыты.",
            "cab-freeze-btn": "Заморозить",
            "cab-del-acc": "Удалить аккаунт",
            "cab-del-desc": "Все ваши данные и объявления будут удалены навсегда. Это действие нельзя отменить.",
            "cab-del-btn": "Удалить аккаунт",
            "cab-priv-desc": "Управляйте тем, как ваша информация отображается на платформе.",
            "cab-show-num": "Показывать номер",
            "cab-show-num-desc": "Показывать ваш контактный номер во всех объявлениях",
            "cab-allow-msg": "Разрешить сообщения",
            "cab-allow-msg-desc": "Разрешить другим пользователям писать вам через внутреннюю систему",
            "cab-online-status": "Онлайн-статус",
            "cab-online-desc": "Показывать, когда вы были в сети, в вашем профиле",
            "cab-social-title": "Социальные аккаунты",
            "cab-social-desc": "Подключите свои аккаунты соцсетей для более быстрого и безопасного входа.",
            "cab-unlinked": "Не подключено",
            "cab-link": "Подключить",
            "cab-billing": "Пакеты и платежи",
            "cab-curr-pkg": "Текущий пакет",
            "cab-no-pkg": "Активных пакетов нет.",
            "cab-pay-hist": "История платежей",
            "cab-no-trans": "Операции не найдены.",
            "mon-referral-title": "Пригласи друга, подними объявление в топ!",
            "mon-referral-desc": "Получайте 3 бесплатных поднятия объявления за каждого зарегистрированного друга.",
            "mon-referral-credit": "Реферальный баланс",
            "mon-referral-bumps": "Бонус поднятий",
            "mon-referral-vips": "VIP-бонусы",
            "mon-referral-friends": "Приглашено",
            "mon-referral-campaign-title": "Спец-кампания: пригласи 3 друзей — получи 2 VIP на 1 неделю!",
            "mon-referral-campaign-sub": "За каждых 3 друзей вы получаете 2 недельных VIP-статуса в подарок.",
            "mon-copy-link": "Копировать",
            "mon-promote-ad": "Продвигать",
            "mon-bump": "Поднять вверх",
            "mon-vip": "VIP",
            "mon-pro": "PRO",
            "mon-duration": "Срок:",
            "mon-use-credit": "Использовать реферальный кредит (макс. 50%)",
            "mon-total": "Итого:",
            "mon-pay-btn": "Оплатить",
            // Rules page
            "rules-page-h1": "Правила и безопасность",
            "rules-page-sub": "Прочитайте эти правила, чтобы безопасно и удобно пользоваться нашей платформой.",
            "rules-tab-general": "Общие правила",
            "rules-tab-posting": "Размещение объявлений",
            "rules-tab-safety": "Безопасность",
            "rules-tab-prohibited": "Запрещено",
            "rules-h2-general": "Общие правила использования",
            "rules-g1": "Платформа предназначена исключительно для покупки и продажи мобильных телефонов, планшетов, наушников и мобильных аксессуаров.",
            "rules-g2": "Для регистрации необходимо указать достоверные личные данные (имя, фамилия, номер телефона).",
            "rules-g3": "Каждый пользователь может иметь только один аккаунт. Множественные аккаунты будут заблокированы.",
            "rules-g4": "Все объявления, размещаемые на платформе, проходят модерацию. Несоответствующие объявления удаляются.",
            "rules-g5": "Срок действия объявления составляет 30 дней. По истечении срока объявления автоматически архивируются.",
            "rules-g6": "Запрещено повторно публиковать одно и то же объявление. Такие объявления будут систематически удаляться.",
            "rules-h2-posting": "Правила размещения объявлений",
            "rules-p1": "Размещайте объявление в правильной категории: Телефоны, Планшеты, Наушники или Аксессуары.",
            "rules-p2": "Не указывайте цену в заголовке — для этого предусмотрено специальное поле цены. Такие объявления должны быть скорректированы.",
            "rules-p3": "Указывайте реальное состояние товара: Новый, Б/у (отличное) и т.д. Предоставление вводящей в заблуждение информации запрещено.",
            "rules-p4": "Добавьте от 1 до 10 качественных фотографий. Размер каждого фото не должен превышать 5 МБ.",
            "rules-p5": "Не указывайте номер телефона, адрес электронной почты или сайт на фотографиях, в заголовке или в описании.",
            "rules-p6": "Честно и точно указывайте технические характеристики (память, цвет, NFC, водонепроницаемость и др.).",
            "rules-p7": "Для товаров на гарантии обязательно должен быть указан гарантийный срок.",
            "rules-p8": "Цена должна быть указана в AZN (Азербайджанский манат). Указание цены в другой валюте запрещено.",
            "rules-p9": "Для каждой категории установлен лимит активных объявлений. Премиум-пакеты увеличивают этот лимит.",
            "rules-p10": "Все уведомления по вашему объявлению будут отправляться на адрес электронной почты, указанный при регистрации.",
            "rules-h2-safety": "Советы по безопасности",
            "safety-c1-h": "Встречайтесь лично",
            "safety-c1-p": "По возможности встречайтесь с покупателем/продавцом в общественном месте в светлое время суток. Избегайте встреч в темноте или уединенных местах.",
            "safety-c2-h": "Проверяйте товар",
            "safety-c2-p": "Перед покупкой обязательно проверьте IMEI номер, состояние аккумулятора, экран и все функции телефона.",
            "safety-c3-h": "Оплата",
            "safety-c3-p": "Оплачивайте товар только после его осмотра и получения лично наличными. Избегайте предоплаты.",
            "safety-c4-h": "Сообщайте о подозрительных объявлениях",
            "safety-c4-p": "О любых подозрительных или вводящих в заблуждение объявлениях незамедлительно сообщайте модераторам через кнопку «Пожаловаться».",
            "safety-warning": "Внимание: Mobilim.az никогда не запрашивает ваш пароль или данные банковской карты по SMS, электронной почте или телефону. Немедленно отклоняйте такие запросы.",
            "rules-h2-prohibited": "Запрещенная деятельность",
            "rules-pr1": "Запрещена продажа краденых, контрафактных или не имеющих законных документов товаров. Такие объявления удаляются, аккаунт блокируется, информация передается в правоохранительные органы.",
            "rules-pr2": "Запрещено размещение объявлений с использованием чужих фотографий, имен или логотипов брендов (нарушение интеллектуальной собственности).",
            "rules-pr3": "Запрещено использование ложных цен, недостоверных характеристик и вводящих в заблуждение фотографий.",
            "rules-pr4": "Запрещены оскорбительные, дискриминационные или агрессивные высказывания в адрес других пользователей.",
            "rules-pr5": "Запрещен спам и систематическая публикация одинаковых объявлений.",
            "elan-badge": "Активно",
            "elan-subtitle": "Быстро продавайте телефоны, планшеты, наушники и аксессуары реальным покупателям",
            "elan-stat-safe": "Безопасная платформа",
            "elan-stat-free": "Бесплатное объявление",
            "elan-stat-days": "30 дней активности",
            "elan-step1": "Данные",
            "elan-step2": "Фотографии",
            "elan-step3": "Публикация",
            "elan-section1": "Основная информация",
            "elan-region": "Регион *",
            "elan-section2": "Технические характеристики",
            "elan-ram": "ОЗУ (ГБ)",
            "elan-screen": "Размер экрана",
            "elan-battery": "Аккумулятор (мАч)",
            "elan-features-label": "Особенности",
            "elan-chip-nfc": "NFC",
            "elan-chip-fingerprint": "Сканер отпечатка",
            "elan-chip-waterproof": "Влагозащита",
            "elan-chip-expandable": "Карта памяти",
            "elan-chip-delivery": "Доставка",
            "elan-section3": "Описание и фотографии",
            "elan-upload-text": "Перетащите фотографии сюда или",
            "elan-upload-span": "выберите",
            "elan-section4": "Контактная информация",
            "elan-submit": "Разместить объявление",
            "elan-submit-note": "Перед публикацией ваше объявление пройдет модерацию.",
            "elan-tip-title": "Совет",
            "elan-tip-text": "Качественные фотографии помогают продать товар в 3 раза быстрее. Добавьте как минимум 4–6 фото.",
            "opt-brand-placeholder": "Сначала выберите категорию",
            "opt-model-placeholder-cat": "Сначала выберите категорию",
            "opt-model-placeholder-brand": "Выберите модель",
            "opt-diger-brand": "Другое",
            "opt-diger-model": "Другая модель",
            "opt-select-empty": "Выберите (оставьте пустым)",
            "opt-telefon": "Телефон",
            "opt-planshet": "Планшет",
            "opt-aksesuar": "Аксессуары",
            "opt-headphone": "Наушники",
            "opt-yeni": "Новый",
            "opt-islenmiş": "Б/у",
            "opt-temir": "Отремонтирован",
            "opt-64-az": "Менее 64 ГБ",
            "opt-512-cox": "Более 512 ГБ",
            "opt-16-cox": "Более 16 ГБ",
            "opt-qara": "Черный (Black / Cosmic Black)",
            "opt-ag": "Белый (White / Starlight)",
            "opt-qizili": "Золотой (Gold)",
            "opt-gumushu": "Серебристый (Silver)",
            "opt-boz": "Серый (Grey / Space Grey)",
            "opt-qrafit": "Графитовый (Graphite)",
            "opt-mavi": "Синий (Blue / Светло-синий)",
            "opt-goy": "Темно-синий (Midnight)",
            "opt-yasil": "Зеленый (Green)",
            "opt-zumrud": "Изумрудный (Alpine / Emerald)",
            "opt-sari": "Желтый (Yellow)",
            "opt-qirmizi": "Красный (Product RED)",
            "opt-cehrayi": "Розовый (Pink / Rose Gold)",
            "opt-benovseyi": "Фиолетовый (Purple / Violet)",
            "opt-derin-benovseyi": "Темно-фиолетовый (Deep Purple)",
            "opt-narinci": "Оранжевый (Orange)",
            "opt-titan-qara": "Черный титан (Black Titanium)",
            "opt-titan-tebii": "Натуральный титан (Natural Titanium)",
            "opt-titan-ag": "Белый титан (White Titanium)",
            "opt-titan-mavi": "Синий титан (Blue Titanium)",
            "opt-titan-col": "Пустынный титан (Desert Titanium)",
            "opt-bej": "Бежевый (Beige / Cream)",
            "opt-burunc": "Бронзовый (Bronze)",
            "opt-nane": "Мятный (Mint)",
            "opt-lavanda": "Лавандовый (Lavender)",
            "opt-diger-reng": "Другой цвет",
            "opt-case-silicone": "Силикон (Soft Silicone)",
            "opt-case-plastic": "Прозрачный пластик / Акрил",
            "opt-case-leather": "Кожа / Эко-кожа",
            "opt-case-carbon": "Карбон (Aramid / Carbon)",
            "opt-case-armored": "Ударопрочный (Armored)",
            "opt-case-fabric": "Алькантара / Ткань",
            "opt-case-other": "Другой материал",
            "opt-glass-full": "Полноэкранное стекло (9D/11D)",
            "opt-glass-antispy": "Антишпион (Anti-Spy / Приватность)",
            "opt-glass-ceramic": "Керамика (Гибкое небьющееся)",
            "opt-glass-hydrogel": "Гидрогель (Пленка)",
            "opt-glass-matte": "Матовое (Антибликовое)",
            "opt-glass-clear": "Прозрачное обычное",
            "opt-hp-wireless": "Беспроводные (Bluetooth / TWS)",
            "opt-hp-wired": "Проводные (3.5 мм)",
            "opt-hp-typec": "Проводные Type-C / Lightning",
            "opt-hp-inear": "Внутриканальные (In-Ear / Вакуумные)",
            "opt-hp-overear": "Накладные / Полноразмерные (Over-Ear)",
            "opt-hp-earbuds": "Вкладыши (Earbuds / в стиле AirPods)",
            "opt-ch-dual": "Двойной порт (Type-C + USB-A)",
            "opt-ch-magsafe": "Беспроводная / MagSafe станция",
            "opt-ch-120w": "120W и выше",
            "opt-cable-3in1": "3-в-1 Универсальный",
            "opt-cable-1m": "1 метр",
            "opt-cable-15m": "1.5 метра",
            "opt-cable-2m": "2 метра",
            "opt-cable-3m": "3 метра",
            "spec-material": "Материал",
            "spec-glass-type": "Тип защиты",
            "spec-headphone-conn": "Тип подключения",
            "spec-headphone-type": "Форм-фактор",
            "spec-charger-power": "Выходная мощность (Вт)",
            "spec-charger-port": "Тип порта",
            "spec-cable-type": "Тип кабеля",
            "spec-cable-length": "Длина",
            "spec-powerbank-cap": "Емкость (мАч)",
            "elan-chip-stylus": "Стилус / Перо",
            "elan-chip-sim": "SIM-карта (4G/5G)",
            "elan-chip-anc": "Шумоподавление (ANC)",
            "elan-chip-mic": "Микрофон",
            "elan-chip-wireless-case": "Беспроводной кейс",
            "elan-chip-magsafe": "Поддержка MagSafe",
            "elan-chip-shockproof": "Ударопрочный",
            "elan-chip-oleophobic": "Олеофобное покрытие",
            "elan-chip-fastcharge": "Быстрая зарядка",
            "elan-chip-pb-wireless": "Беспроводная зарядка (Qi)",
            "btn-contact": "Связаться",
            "btn-share": "Поделиться",
            "btn-report": "Пожаловаться",
            "label-stat-rating": "Рейтинг",
            "label-stat-ads": "Активных объявлений",
            "label-stat-feedback": "Положительных отзывов",
            "label-category": "Категория",
            "option-all-categories": "Все категории",
            "label-price": "Диапазон цен",
            "option-all-prices": "Все цены",
            "label-sort": "Сортировка",
            "option-sort-newest": "Сначала новые",
            "heading-about": "О магазине",
            "heading-reviews": "Отзывы",
            "heading-branches": "Филиалы",
            "title-sidebar-contact": "Контакты",
            "title-sidebar-business": "Реквизиты и данные",
            "title-sidebar-hours": "Режим работы",
            "title-sidebar-social": "Социальные сети",
            "title-sidebar-report": "Пожаловаться",
            "noStoresTitle": "Пока нет магазинов",
            "noStoresDesc": "В настоящее время активных магазинов нет. Откройте первый магазин!",
            "stores-review": "отзывов",
            "stores-active-ads": "Активных объявлений",
            "stores-nationwide-delivery": "Доставка",
            "auth-forgot-page-title": "Забыли пароль? - Mobilim.az",
            "auth-reset-page-title": "Сброс пароля - Mobilim.az",
            "cs-hero-h1": "Откройте свой магазин",
            "cs-hero-p": "Используйте возможности Mobilim.az — охватите тысячи покупателей, управляйте объявлениями и развивайте бизнес.",
            "cs-badge-fast": "Быстрая регистрация",
            "cs-badge-users": "Ежедневно растущая аудитория",
            "cs-badge-safe": "Безопасно и официально",
            "cs-pkg-chip": "Тарифы",
            "cs-pkg-h2": "Выберите подходящий тариф для вашего бизнеса",
            "cs-pkg-sub": "Все тарифы включают 30-дневный бесплатный пробный период. Меняйте в любое время.",
            "cs-starter-name": "Стартовый",
            "cs-starter-tag": "Идеально для начинающих продавцов, желающих протестировать рынок.",
            "cs-starter-price": "Бесплатно",
            "cs-starter-period": "Для старта · Без оплаты",
            "cs-starter-f1": "15 активных объявлений",
            "cs-starter-f2": "Базовый профиль продавца",
            "cs-starter-f3": "Прямая связь через WhatsApp",
            "cs-starter-f4": "Стандартная видимость в общем каталоге",
            "cs-starter-f5": "Без расширенной аналитики и значков",
            "cs-pkg-select": "Выбрать тариф",
            "cs-popular-badge": "Самый популярный",
            "cs-pro-name": "Про Магазин",
            "cs-pro-tag": "Для активных магазинов, стремящихся завоевать доверие покупателей.",
            "cs-monthly": "/ мес · ежемесячная оплата",
            "cs-pro-f1": "50 активных объявлений",
            "cs-pro-f2": "Синяя галочка верификации ✓",
            "cs-pro-f3": "Персональная ссылка на магазин (для Instagram)",
            "cs-pro-f4": "Базовая аналитика: количество просмотров",
            "cs-pro-f5": "3 поднятия в топ каждый месяц в подарок",
            "cs-elite-name": "Премиум",
            "cs-elite-tag": "Для магазинов, стремящихся привлечь максимум клиентов и продаж.",
            "cs-elite-f1": "Безлимитные активные объявления",
            "cs-elite-f2": "Премиум золотая корона 👑",
            "cs-elite-f3": "Расширенная аналитика (просмотры, WhatsApp, Instagram, закладки, поиск)",
            "cs-elite-f4": "5 VIP + 10 поднятий в подарок каждый месяц",
            "cs-elite-f5": "Размещение на главной странице в блоке «Премиум Магазины»",
            "cs-form-chip": "Регистрация",
            "cs-form-h2": "Введите информацию о магазине",
            "cs-form-sub": "Заполните форму ниже, и наша команда свяжется с вами.",
            "cs-form-pkg-default": "Выбран тариф Про Магазин",
            "cs-form-pkg-hint": "Для смены тарифа выберите карточку выше",
            "cs-lbl-store-name": "Название магазина *",
            "cs-ph-store-name": "Напр.: LeadTech Mobile",
            "cs-lbl-owner": "ФИО владельца *",
            "cs-ph-owner": "Напр.: Али Мамедов",
            "cs-lbl-phone": "Контактный номер *",
            "cs-lbl-email": "Электронная почта *",
            "cs-ph-email": "store@example.com",
            "cs-lbl-category": "Категория магазина *",
            "cs-ph-category": "Выберите категорию",
            "cs-cat-phones": "Смартфоны",
            "cs-cat-accessories": "Аксессуары",
            "cs-cat-tablets": "Планшеты",
            "cs-cat-repair": "Ремонт и сервис",
            "cs-lbl-city": "Город *",
            "cs-ph-city": "Выберите город",
            "cs-lbl-address": "Адрес *",
            "cs-ph-address": "Улица, дом, номер магазина...",
            "cs-lbl-desc": "О магазине *",
            "cs-ph-desc": "Краткая информация о магазине, товарах и условиях гарантии...",
            "cs-lbl-logo": "Логотип магазина",
            "cs-logo-click": "Нажмите для загрузки фото",
            "cs-logo-drag": "или перетащите",
            "cs-logo-max": "Макс. 5 МБ",
            "cs-lbl-whatsapp": "Номер WhatsApp",
            "cs-optional": "(Необязательно)",
            "cs-lbl-instagram": "Ссылка на Instagram",
            "cs-ph-instagram": "https://instagram.com/store",
            "cs-lbl-payment": "Способ оплаты *",
            "cs-pay-card": "Банковская карта",
            "cs-pay-card-sub": "Онлайн оплата (Visa/MasterCard)",
            "cs-pay-transfer": "Банковский перевод",
            "cs-pay-transfer-sub": "Оплата на расчетный счет компании",
            "cs-pay-terminal": "Терминал оплаты",
            "cs-pay-terminal-sub": "eManat / MilliOn",
            "cs-pay-card-details": "Данные карты",
            "cs-lbl-card-num": "Номер карты *",
            "cs-lbl-card-exp": "Срок действия *",
            "cs-lbl-card-cvv": "CVV *",
            "cs-pay-transfer-details": "Реквизиты для перевода",
            "cs-pay-transfer-info": "Пожалуйста, совершите платеж на указанный ниже счет и укажите ваш ИНН:",
            "cs-lbl-voen": "Ваш ИНН *",
            "cs-pay-terminal-details": "Терминал (MilliOn / eManat)",
            "cs-pay-terminal-info": "После совершения платежа через терминал укажите номер чека.",
            "cs-lbl-receipt": "Номер квитанции *",
            "cs-submit": "Открыть мой магазин",
            "cs-form-note": "Отправляя форму, вы соглашаетесь с Правилами.",
            "cs-ben-chip": "Преимущества",
            "cs-ben-h2": "Почему Mobilim.az?",
            "cs-ben1-h": "Растущая база покупателей",
            "cs-ben1-p": "Представьте свой магазин активным покупателям, ежедневно посещающим платформу.",
            "cs-ben2-h": "Отслеживайте продажи",
            "cs-ben2-p": "Отслеживайте просмотры, клики и поведение покупателей в аналитической панели.",
            "cs-ben3-h": "Полная мобильная адаптивность",
            "cs-ben3-p": "Ваши клиенты могут удобно посещать магазин с любого устройства.",
            "cs-ben4-h": "Служба поддержки",
            "cs-ben4-p": "Наша служба поддержки всегда готова оперативно ответить на любые ваши вопросы.",
            // Privacy page
            "privacy-page-h1": "Политика конфиденциальности",
            "privacy-page-sub": "Mobilim.az считает защиту конфиденциальности пользователей принципом.",
            "privacy-updated": "Последнее обновление: Март 2025",
            "privacy-h2-collect": "Какие данные мы собираем?",
            "privacy-h2-use": "Как мы используем данные?",
            "privacy-h2-share": "Передаём ли мы данные?",
            "privacy-h2-cookies": "Файлы Cookie",
            "privacy-h2-rights": "Права пользователя",
            "privacy-h2-security": "Безопасность данных",
            "privacy-h2-changes": "Изменения в политике",
            "privacy-h2-contact": "Свяжитесь с нами",
            "privacy-p-collect": "При регистрации на Mobilim.az может потребоваться сбор следующих данных:",
            "privacy-collect-1": "Имя, фамилия — для персонализации и идентификации вашей учетной записи.",
            "privacy-collect-2": "Номер телефона — для связи по объявлениям и верификации аккаунта.",
            "privacy-collect-3": "Адрес электронной почты — для уведомлений, сброса пароля и системных сообщений.",
            "privacy-collect-4": "Информация о размещенных объявлениях (фотографии, описание, цена, характеристики товара).",
            "privacy-collect-5": "Технические данные: IP-адрес, тип браузера, журналы активности платформы (логи).",
            "privacy-p-use": "Собранные данные используются для следующих целей:",
            "privacy-use-1": "Создание, управление и защита вашей учетной записи.",
            "privacy-use-2": "Размещение и отображение ваших объявлений на платформе.",
            "privacy-use-3": "Упрощение коммуникации между покупателем и продавцом.",
            "privacy-use-4": "Обнаружение подозрительной активности и обеспечение безопасности платформы.",
            "privacy-use-5": "Отправка уведомлений о статусе объявлений и аккаунта.",
            "privacy-use-6": "Проведение статистического анализа для улучшения сервиса (в анонимизированном виде).",
            "privacy-p-share1": "Mobilim.az не продает ваши личные данные третьим лицам. Данные могут быть переданы только в следующих случаях:",
            "privacy-share-1": "В случаях, предусмотренных законодательством (решение суда, запрос правоохранительных органов).",
            "privacy-share-2": "С поставщиками услуг (хостинг, доставка email) — исключительно в рамках сервиса.",
            "privacy-share-3": "С партнерами для предотвращения мошенничества и защиты платформы.",
            "privacy-note-share": "Номер телефона, указанный в объявлении, не отображается открыто; в целях защиты от спама и автоматических ботов он скрыт (замаскирован) по умолчанию. Полный номер открывается только после нажатия на кнопку «Показать номер». Вы также можете в любое время настроить отображение номера в личном кабинете.",
            "privacy-p-cookies1": "Mobilim.az использует файлы cookie для корректной работы веб-сайта. Файлы cookie — это небольшие файлы данных, сохраняемые в вашем браузере.",
            "privacy-p-cookies2": "Используемые нами файлы cookie:",
            "privacy-cookie-1": "<strong>Сессионные cookie:</strong> Удаляются после закрытия сайта. Используются для поддержания статуса входа.",
            "privacy-cookie-2": "<strong>Постоянные cookie:</strong> Используются для сохранения предпочтений, таких как выбор языка и темная тема.",
            "privacy-p-cookies3": "Вы можете отказаться от файлов cookie в настройках браузера, однако в этом случае некоторые функции могут работать некорректно.",
            "privacy-p-rights": "Вы имеете следующие права в отношении своих персональных данных:",
            "privacy-right-1": "Право на просмотр и обновление личных данных в вашей учетной записи.",
            "privacy-right-2": "Право на полное удаление аккаунта — в этом случае все ваши данные удаляются из системы.",
            "privacy-right-3": "Право на отказ от маркетинговых уведомлений.",
            "privacy-right-4": "Право на возражение против обработки данных (в рамках законных оснований).",
            "privacy-rights-note": "Для реализации этих прав вы можете связаться с нами по указанному ниже адресу электронной почты.",
            "privacy-p-security1": "Безопасность ваших данных является нашим главным приоритетом. Mobilim.az принимает необходимые меры безопасности для защиты данных пользователей. Пароли хранятся с применением безопасных криптографических методов.",
            "privacy-p-security2": "Тем не менее, ни одна интернет-платформа не может гарантировать 100% безопасность. Не делитесь паролем и используйте надежный уникальный пароль.",
            "privacy-p-changes": "Настоящая политика конфиденциальности может периодически обновляться. О существенных изменениях вы будете уведомлены по email. Рекомендуем регулярно проверять эту страницу.",
            "privacy-p-contact": "Если у вас есть вопросы по поводу политики конфиденциальности, свяжитесь с нами:",
            "privacy-contact-email-h": "Электронная почта",
            "privacy-contact-phone-h": "Телефон",
            "fav-select-all": "Выбрать все",
            "fav-delete-selected": "Удалить выбранные",
            "fav-delete-all": "Удалить все",
            "auth-forgot-title": "Восстановление пароля",
            "auth-forgot-subtitle": "Введите адрес электронной почты, указанный при регистрации. Мы отправим вам ссылку для сброса пароля.",
            "auth-btn-send": "Отправить ссылку",
            "auth-back-to-login": "← Вернуться на страницу входа",
            "auth-reset-title": "Установка нового пароля",
            "auth-reset-subtitle": "Введите новый надежный пароль для вашей учетной записи.",
            "auth-btn-reset": "Обновить пароль",
            "auth-2fa-title": "Двухфакторная аутентификация",
            "auth-btn-cancel": "Отмена",
            "det-breadcrumb-home": "Главная",
            "det-breadcrumb-phones": "Телефоны",
            "det-badge-new": "Новый",
            "det-price-note": "Цена фиксированная · Возможен бартер",
            "det-city-label": "Город:",
            "det-condition-label": "Состояние:",
            "det-delivery-label": "Доставка:",
            "det-delivery-yes": "Есть",
            "det-feat-fingerprint": "Отпечаток пальца",
            "det-feat-waterproof-chip": "Водонепроницаемый",
            "det-feat-no-expandable": "Без карты памяти",
            "det-specs-title": "Технические характеристики",
            "det-spec-storage": "Память",
            "det-spec-screen": "Экран",
            "det-spec-refresh": "Частота обновления",
            "det-spec-battery": "Аккумулятор",
            "det-spec-processor": "Процессор",
            "det-spec-cam-rear": "Основная камера",
            "det-spec-cam-front": "Фронтальная камера",
            "det-spec-color": "Цвет",
            "det-spec-condition": "Состояние",
            "det-spec-available": "В наличии",
            "det-spec-waterproof": "Водозащита",
            "det-spec-included": "В комплекте",
            "det-desc-title": "Описание",
            "det-reviews-title": "Отзывы о продавце",
            "det-write-review-title": "Оставить отзыв",
            "det-review-submit": "Отправить отзыв",
            "det-ad-no": "Номер объявления:",
            "det-posted": "Опубликовано:",
            "det-updated": "Обновлено:",
            "det-seller-personal": "Частное лицо",
            "det-reveal-hint": "(Показать)",
            "det-btn-call": "Показать номер",
            "det-btn-whatsapp": "Написать в WhatsApp",
            "det-btn-message": "Отправить сообщение",
            "det-seller-since": "На сайте с:",
            "det-sidebar-review-title": "Оставить отзыв",
            "det-safety-title": "Безопасная сделка",
            "det-safety-1": "Встречайтесь в общественных местах",
            "det-safety-2": "Проверьте IMEI код перед покупкой",
            "det-safety-3": "Избегайте предоплаты",
            "det-safety-4": "Сообщите о подозрительном объявлении",
            "det-btn-share": "Поделиться",
            "det-btn-report": "Пожаловаться",
            "det-related-title": "Похожие объявления",
            "det-review-name-ph": "Ваше имя (напр. Али М.)",
            "det-review-text-ph": "Поделитесь опытом о продавце...",
            "det-reviews-seller-note": "Все отзывы о продавце",
            "det-view-store": "В магазин",
            "det-delivery-no": "Нет",
            "det-condition-used": "Б/У",
            "det-badge-used": "Б/У",
            "det-no-reviews": "У этого продавца пока нет отзывов. Будьте первым!",
            "det-reviews-based": "на основе отзывов",
            "det-views-word": "просмотров",
            "header-contact": "Контакт",
            "header-about": "О нас",
            "header-stores-soon": "Магазины (скоро)",
            "header-stores-title": "Магазины",
            "header-stores-badge-text": "Скоро",
            "header-stores-tooltip": "🚀 Скоро открытие!",
            "stores-badge-status": "СКОРО • В РАЗРАБОТКЕ",
            "stores-launch-title": "Сеть магазинов Mobilim.az скоро откроется!",
            "stores-launch-sub": "Ведущие магазины телефонов и официальные дистрибьюторы страны скоро соберутся на одной платформе! Раздел магазинов находится на стадии завершения.",
            "stores-feat-1-title": "Официальная витрина бренда",
            "stores-feat-1-desc": "Значок Verified Store, логотип бренда, адрес магазина и часы работы.",
            "stores-feat-2-title": "Массовое управление объявлениями",
            "stores-feat-2-desc": "Автоматизированное управление ассортиментом из единой панели и дилерские льготы.",
            "stores-feat-3-title": "Приоритетная витрина",
            "stores-feat-3-desc": "Показ объявлений магазина на первых позициях в поиске и на главной странице.",
            "stores-feat-4-title": "Прямой контакт с покупателями",
            "stores-feat-4-desc": "Живой чат, интеграция с WhatsApp и звонки для мгновенных продаж.",
            "stores-notify-title": "Узнайте первыми об открытии!",
            "stores-notify-desc": "Получите уведомление в момент открытия раздела магазинов и воспользуйтесь специальными условиями.",
            "stores-notify-placeholder": "Введите ваш email или номер телефона...",
            "stores-notify-btn": "Уведомить меня",
            "stores-soon-toast": "🚀 Раздел магазинов откроется совсем скоро. Все магазины можно будет искать прямо здесь!",
            "stores-open-modal-title": "Открытие магазинов станет доступно скоро",
            "stores-open-modal-desc": "Платформа магазинов Mobilim.az находится на стадии тестирования. Регистрация магазинов и панель дилера скоро станут доступны.",
            "header-favorites": "Избранное",
            "det-sidebar-review-ph": "Ваш отзыв об этом продавце..."
        }
    };
    const authTranslations = {
        AZ: {
            "login-btn": "Giri\u015f",
            "register-btn": "Qeydiyyat",
            "auth-login-page-title": "Giri\u015f - Mobilim.az",
            "auth-signup-page-title": "Qeydiyyat - Mobilim.az",
            "auth-welcome": "Xo\u015f g\u0259ldiniz!",
            "auth-brand-sub": "Az\u0259rbaycan\u0131n \u0259n b\u00f6y\u00fck telefon bazar\u0131na daxil olun.",
            "auth-feat-1": "SSL il\u0259 qorunan giri\u015f",
            "auth-feat-2": "S\u00fcr\u0259tli v\u0259 etibarl\u0131",
            "auth-feat-3": "Aktual v\u0259 yoxlan\u0131lm\u0131\u015f elanlar",
            "auth-feat-4": "24/7 d\u0259st\u0259k xidm\u0259ti",
            "auth-tab-login": "Giri\u015f",
            "auth-tab-signup": "Qeydiyyat",
            "auth-heading-login": "Hesaba giri\u015f",
            "auth-subheading-login": "Hesab\u0131n\u0131za daxil olmaq \u00fc\u00e7\u00fcn \u00fcsul se\u00e7in",
            "auth-method-label": "Giri\u015f \u00fcsulu",
            "auth-method-pwd": "\u015eifr\u0259",
            "auth-method-sms": "SMS kodu",
            "auth-method-email": "Email kodu",
            "auth-or": "v\u0259 ya",
            "auth-login-id": "Email v\u0259 ya istifad\u0259\u00e7i ad\u0131",
            "auth-pwd": "\u015eifr\u0259",
            "auth-remember": "M\u0259ni xat\u0131rla",
            "auth-forgot": "\u015eifr\u0259ni unutmusunuz?",
            "auth-btn-login": "Daxil ol",
            "auth-phone": "Telefon n\u00f6mr\u0259si",
            "auth-email": "Email \u00fcnvan\u0131",
            "auth-btn-send-sms": "SMS kodu g\u00f6nd\u0259r",
            "auth-btn-send-email": "Email kodu g\u00f6nd\u0259r",
            "auth-btn-verify": "Kodu t\u0259sdiql\u0259",
            "auth-no-code": "Kodu almad\u0131n\u0131z?",
            "auth-resend": "Yenid\u0259n g\u00f6nd\u0259r",
            "auth-change-num": "\u2190 N\u00f6mr\u0259ni d\u0259yi\u015f",
            "auth-change-email": "\u2190 Email-i d\u0259yi\u015f",
            "auth-no-account": "Hesab\u0131n\u0131z yoxdur?",
            "auth-go-signup": "Qeydiyyatdan ke\u00e7in",
            "auth-sms-sent-1": "SMS kodu",
            "auth-sms-sent-2": "n\u00f6mr\u0259sin\u0259 g\u00f6nd\u0259rildi.",
            "auth-email-sent-1": "6 r\u0259q\u0259mli kod",
            "auth-email-sent-2": "\u00fcnvan\u0131na g\u00f6nd\u0259rildi.",
            "auth-ph-email": "example@email.com",
            "auth-ph-phone": "55 123 45 67",
            "auth-signup-welcome": "Qeydiyyatdan ke\u00e7in!",
            "auth-signup-brand-sub": "Pulsuz hesab yarad\u0131n, elanlar\u0131n\u0131z\u0131 q\u0131sa moderasiya yoxlamas\u0131ndan sonra d\u0259rc edin.",
            "auth-signup-feat-1": "Pulsuz elan yerl\u0259\u015fdirin",
            "auth-signup-feat-2": "Sat\u0131c\u0131larla birba\u015fa \u0259laq\u0259",
            "auth-signup-feat-3": "Se\u00e7ilmi\u015fl\u0259r\u0259 \u0259lav\u0259 edin",
            "auth-signup-feat-4": "Yeni elanlarda bildiri\u015f al\u0131n",
            "auth-heading-signup": "Hesab yarat",
            "auth-subheading-signup": "Do\u011frulama \u00fcsulunuzu se\u00e7in",
            "auth-signup-method-label": "Qeydiyyat \u00fcsulu",
            "auth-signup-method-sms": "SMS il\u0259",
            "auth-signup-method-email": "Email il\u0259",
            "auth-first-name": "Ad",
            "auth-last-name": "Soyad",
            "auth-ph-name": "\u018fli",
            "auth-ph-surname-signup": "H\u0259s\u0259nov",
            "auth-btn-verify-phone": "N\u00f6mr\u0259ni t\u0259sdiql\u0259",
            "auth-phone-verified": "N\u00f6mr\u0259niz t\u0259sdiql\u0259ndi!",
            "auth-email-optional": "Email (ist\u0259y\u0259 ba\u011fl\u0131)",
            "auth-pwd-confirm": "\u015eifr\u0259ni t\u0259sdiql\u0259",
            "auth-terms-consent": "<a href=\"#\">\u0130stifad\u0259 \u015f\u0259rtl\u0259ri</a> v\u0259 <a href=\"#\">Gizlilik siyas\u0259ti</a> il\u0259 raz\u0131yam",
            "auth-btn-create-account": "Hesab yarat",
            "auth-has-account": "Art\u0131q hesab\u0131n\u0131z var?",
            "auth-go-login": "Daxil olun",
            "auth-btn-verify-email": "Email-i t\u0259sdiql\u0259",
            "auth-email-verified": "Email-iniz t\u0259sdiql\u0259ndi!",
            "auth-phone-optional": "Telefon (ist\u0259y\u0259 ba\u011fl\u0131)",
            "auth-strength-weak": "Z\u0259if",
            "auth-strength-fair": "Orta",
            "auth-strength-good": "Yax\u015f\u0131",
            "auth-strength-strong": "G\u00fccl\u00fc"
        },
        ENG: {
            "login-btn": "Log In",
            "register-btn": "Sign Up",
            "auth-login-page-title": "Log In - Mobilim.az",
            "auth-signup-page-title": "Sign Up - Mobilim.az",
            "auth-welcome": "Welcome!",
            "auth-brand-sub": "Join Azerbaijan's largest phone marketplace.",
            "auth-feat-1": "SSL-secured login",
            "auth-feat-2": "Fast and reliable",
            "auth-feat-3": "Verified phone listings",
            "auth-feat-4": "24/7 support",
            "auth-tab-login": "Log In",
            "auth-tab-signup": "Sign Up",
            "auth-heading-login": "Account login",
            "auth-subheading-login": "Choose a method to sign in to your account",
            "auth-method-label": "Login method",
            "auth-method-pwd": "Password",
            "auth-method-sms": "SMS code",
            "auth-method-email": "Email code",
            "auth-or": "or",
            "auth-login-id": "Email or username",
            "auth-pwd": "Password",
            "auth-remember": "Remember me",
            "auth-forgot": "Forgot your password?",
            "auth-btn-login": "Log In",
            "auth-phone": "Phone number",
            "auth-email": "Email address",
            "auth-btn-send-sms": "Send SMS code",
            "auth-btn-send-email": "Send email code",
            "auth-btn-verify": "Verify code",
            "auth-no-code": "Didn't receive the code?",
            "auth-resend": "Resend",
            "auth-change-num": "\u2190 Change number",
            "auth-change-email": "\u2190 Change email",
            "auth-no-account": "Don't have an account?",
            "auth-go-signup": "Sign up",
            "auth-sms-sent-1": "An SMS code was sent to",
            "auth-sms-sent-2": ".",
            "auth-email-sent-1": "A 6-digit code was sent to",
            "auth-email-sent-2": ".",
            "auth-ph-email": "example@email.com",
            "auth-ph-phone": "55 123 45 67",
            "auth-signup-welcome": "Create your account!",
            "auth-signup-brand-sub": "Create a free account and publish your listings after a quick moderation check.",
            "auth-signup-feat-1": "Post listings for free",
            "auth-signup-feat-2": "Contact sellers directly",
            "auth-signup-feat-3": "Add to favorites",
            "auth-signup-feat-4": "Get alerts for new listings",
            "auth-heading-signup": "Create account",
            "auth-subheading-signup": "Choose your verification method",
            "auth-signup-method-label": "Registration method",
            "auth-signup-method-sms": "By SMS",
            "auth-signup-method-email": "By email",
            "auth-first-name": "First name",
            "auth-last-name": "Last name",
            "auth-ph-name": "Ali",
            "auth-ph-surname-signup": "Hasanov",
            "auth-btn-verify-phone": "Verify phone number",
            "auth-phone-verified": "Your phone number is verified!",
            "auth-email-optional": "Email (optional)",
            "auth-pwd-confirm": "Confirm password",
            "auth-terms-consent": "I agree to the <a href=\"#\">Terms of Use</a> and <a href=\"#\">Privacy Policy</a>",
            "auth-btn-create-account": "Create account",
            "auth-has-account": "Already have an account?",
            "auth-go-login": "Log in",
            "auth-btn-verify-email": "Verify email",
            "auth-email-verified": "Your email is verified!",
            "auth-phone-optional": "Phone (optional)",
            "auth-strength-weak": "Weak",
            "auth-strength-fair": "Fair",
            "auth-strength-good": "Good",
            "auth-strength-strong": "Strong"
        },
        RUS: {
            "login-btn": "\u0412\u043e\u0439\u0442\u0438",
            "register-btn": "\u0420\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044f",
            "auth-login-page-title": "\u0412\u0445\u043e\u0434 - Mobilim.az",
            "auth-signup-page-title": "\u0420\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044f - Mobilim.az",
            "auth-welcome": "\u0414\u043e\u0431\u0440\u043e \u043f\u043e\u0436\u0430\u043b\u043e\u0432\u0430\u0442\u044c!",
            "auth-brand-sub": "\u0412\u043e\u0439\u0434\u0438\u0442\u0435 \u043d\u0430 \u043a\u0440\u0443\u043f\u043d\u0435\u0439\u0448\u0438\u0439 \u0440\u044b\u043d\u043e\u043a \u0442\u0435\u043b\u0435\u0444\u043e\u043d\u043e\u0432 \u0410\u0437\u0435\u0440\u0431\u0430\u0439\u0434\u0436\u0430\u043d\u0430.",
            "auth-feat-1": "\u0412\u0445\u043e\u0434 \u0441 \u0437\u0430\u0449\u0438\u0442\u043e\u0439 SSL",
            "auth-feat-2": "\u0411\u044b\u0441\u0442\u0440\u043e \u0438 \u043d\u0430\u0434\u0435\u0436\u043d\u043e",
            "auth-feat-3": "\u0410\u043a\u0442\u0443\u0430\u043b\u044c\u043d\u044b\u0435 \u043e\u0431\u044a\u044f\u0432\u043b\u0435\u043d\u0438\u044f \u043e \u0442\u0435\u043b\u0435\u0444\u043e\u043d\u0430\u0445",
            "auth-feat-4": "\u041f\u043e\u0434\u0434\u0435\u0440\u0436\u043a\u0430 24/7",
            "auth-tab-login": "\u0412\u0445\u043e\u0434",
            "auth-tab-signup": "\u0420\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044f",
            "auth-heading-login": "\u0412\u0445\u043e\u0434 \u0432 \u0430\u043a\u043a\u0430\u0443\u043d\u0442",
            "auth-subheading-login": "\u0412\u044b\u0431\u0435\u0440\u0438\u0442\u0435 \u0441\u043f\u043e\u0441\u043e\u0431 \u0432\u0445\u043e\u0434\u0430 \u0432 \u0430\u043a\u043a\u0430\u0443\u043d\u0442",
            "auth-method-label": "\u0421\u043f\u043e\u0441\u043e\u0431 \u0432\u0445\u043e\u0434\u0430",
            "auth-method-pwd": "\u041f\u0430\u0440\u043e\u043b\u044c",
            "auth-method-sms": "SMS-\u043a\u043e\u0434",
            "auth-method-email": "Email-\u043a\u043e\u0434",
            "auth-or": "\u0438\u043b\u0438",
            "auth-login-id": "Email \u0438\u043b\u0438 \u0438\u043c\u044f \u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u044f",
            "auth-pwd": "\u041f\u0430\u0440\u043e\u043b\u044c",
            "auth-remember": "\u0417\u0430\u043f\u043e\u043c\u043d\u0438\u0442\u044c \u043c\u0435\u043d\u044f",
            "auth-forgot": "\u0417\u0430\u0431\u044b\u043b\u0438 \u043f\u0430\u0440\u043e\u043b\u044c?",
            "auth-btn-login": "\u0412\u043e\u0439\u0442\u0438",
            "auth-phone": "\u041d\u043e\u043c\u0435\u0440 \u0442\u0435\u043b\u0435\u0444\u043e\u043d\u0430",
            "auth-email": "Email-\u0430\u0434\u0440\u0435\u0441",
            "auth-btn-send-sms": "\u041e\u0442\u043f\u0440\u0430\u0432\u0438\u0442\u044c SMS-\u043a\u043e\u0434",
            "auth-btn-send-email": "\u041e\u0442\u043f\u0440\u0430\u0432\u0438\u0442\u044c email-\u043a\u043e\u0434",
            "auth-btn-verify": "\u041f\u043e\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u044c \u043a\u043e\u0434",
            "auth-no-code": "\u041d\u0435 \u043f\u043e\u043b\u0443\u0447\u0438\u043b\u0438 \u043a\u043e\u0434?",
            "auth-resend": "\u041e\u0442\u043f\u0440\u0430\u0432\u0438\u0442\u044c \u0435\u0449\u0435 \u0440\u0430\u0437",
            "auth-change-num": "\u2190 \u0418\u0437\u043c\u0435\u043d\u0438\u0442\u044c \u043d\u043e\u043c\u0435\u0440",
            "auth-change-email": "\u2190 \u0418\u0437\u043c\u0435\u043d\u0438\u0442\u044c email",
            "auth-no-account": "\u041d\u0435\u0442 \u0430\u043a\u043a\u0430\u0443\u043d\u0442\u0430?",
            "auth-go-signup": "\u0417\u0430\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u0443\u0439\u0442\u0435\u0441\u044c",
            "auth-sms-sent-1": "SMS-\u043a\u043e\u0434 \u043e\u0442\u043f\u0440\u0430\u0432\u043b\u0435\u043d \u043d\u0430",
            "auth-sms-sent-2": ".",
            "auth-email-sent-1": "6-\u0437\u043d\u0430\u0447\u043d\u044b\u0439 \u043a\u043e\u0434 \u043e\u0442\u043f\u0440\u0430\u0432\u043b\u0435\u043d \u043d\u0430",
            "auth-email-sent-2": ".",
            "auth-ph-email": "example@email.com",
            "auth-ph-phone": "55 123 45 67",
            "auth-signup-welcome": "\u0417\u0430\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u0443\u0439\u0442\u0435\u0441\u044c!",
            "auth-signup-brand-sub": "\u0421\u043e\u0437\u0434\u0430\u0439\u0442\u0435 \u0431\u0435\u0441\u043f\u043b\u0430\u0442\u043d\u044b\u0439 \u0430\u043a\u043a\u0430\u0443\u043d\u0442 \u0438 \u043f\u0443\u0431\u043b\u0438\u043a\u0443\u0439\u0442\u0435 \u043e\u0431\u044a\u044f\u0432\u043b\u0435\u043d\u0438\u044f \u043f\u043e\u0441\u043b\u0435 \u0431\u044b\u0441\u0442\u0440\u043e\u0439 \u043c\u043e\u0434\u0435\u0440\u0430\u0446\u0438\u0438.",
            "auth-signup-feat-1": "\u0420\u0430\u0437\u043c\u0435\u0449\u0430\u0439\u0442\u0435 \u043e\u0431\u044a\u044f\u0432\u043b\u0435\u043d\u0438\u044f \u0431\u0435\u0441\u043f\u043b\u0430\u0442\u043d\u043e",
            "auth-signup-feat-2": "\u0421\u0432\u044f\u0437\u044c \u0441 \u043f\u0440\u043e\u0434\u0430\u0432\u0446\u0430\u043c\u0438 \u043d\u0430\u043f\u0440\u044f\u043c\u0443\u044e",
            "auth-signup-feat-3": "\u0414\u043e\u0431\u0430\u0432\u043b\u044f\u0439\u0442\u0435 \u0432 \u0438\u0437\u0431\u0440\u0430\u043d\u043d\u043e\u0435",
            "auth-signup-feat-4": "\u041f\u043e\u043b\u0443\u0447\u0430\u0439\u0442\u0435 \u0443\u0432\u0435\u0434\u043e\u043c\u043b\u0435\u043d\u0438\u044f \u043e \u043d\u043e\u0432\u044b\u0445 \u043e\u0431\u044a\u044f\u0432\u043b\u0435\u043d\u0438\u044f\u0445",
            "auth-heading-signup": "\u0421\u043e\u0437\u0434\u0430\u0442\u044c \u0430\u043a\u043a\u0430\u0443\u043d\u0442",
            "auth-subheading-signup": "\u0412\u044b\u0431\u0435\u0440\u0438\u0442\u0435 \u0441\u043f\u043e\u0441\u043e\u0431 \u043f\u043e\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043d\u0438\u044f",
            "auth-signup-method-label": "\u0421\u043f\u043e\u0441\u043e\u0431 \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u0438",
            "auth-signup-method-sms": "\u041f\u043e SMS",
            "auth-signup-method-email": "\u041f\u043e email",
            "auth-first-name": "\u0418\u043c\u044f",
            "auth-last-name": "\u0424\u0430\u043c\u0438\u043b\u0438\u044f",
            "auth-ph-name": "\u0410\u043b\u0438",
            "auth-ph-surname-signup": "\u0413\u0430\u0441\u0430\u043d\u043e\u0432",
            "auth-btn-verify-phone": "\u041f\u043e\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u044c \u043d\u043e\u043c\u0435\u0440",
            "auth-phone-verified": "\u041d\u043e\u043c\u0435\u0440 \u0442\u0435\u043b\u0435\u0444\u043e\u043d\u0430 \u043f\u043e\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043d!",
            "auth-email-optional": "Email (\u043f\u043e \u0436\u0435\u043b\u0430\u043d\u0438\u044e)",
            "auth-pwd-confirm": "\u041f\u043e\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u0435 \u043f\u0430\u0440\u043e\u043b\u044c",
            "auth-terms-consent": "\u042f \u0441\u043e\u0433\u043b\u0430\u0441\u0435\u043d \u0441 <a href=\"#\">\u0423\u0441\u043b\u043e\u0432\u0438\u044f\u043c\u0438 \u0438\u0441\u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u043d\u0438\u044f</a> \u0438 <a href=\"#\">\u041f\u043e\u043b\u0438\u0442\u0438\u043a\u043e\u0439 \u043a\u043e\u043d\u0444\u0438\u0434\u0435\u043d\u0446\u0438\u0430\u043b\u044c\u043d\u043e\u0441\u0442\u0438</a>",
            "auth-btn-create-account": "\u0421\u043e\u0437\u0434\u0430\u0442\u044c \u0430\u043a\u043a\u0430\u0443\u043d\u0442",
            "auth-has-account": "\u0423\u0436\u0435 \u0435\u0441\u0442\u044c \u0430\u043a\u043a\u0430\u0443\u043d\u0442?",
            "auth-go-login": "\u0412\u043e\u0439\u0442\u0438",
            "auth-btn-verify-email": "\u041f\u043e\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u044c email",
            "auth-email-verified": "Email \u043f\u043e\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043d!",
            "auth-phone-optional": "\u0422\u0435\u043b\u0435\u0444\u043e\u043d (\u043f\u043e \u0436\u0435\u043b\u0430\u043d\u0438\u044e)",
            "auth-strength-weak": "\u0421\u043b\u0430\u0431\u044b\u0439",
            "auth-strength-fair": "\u0421\u0440\u0435\u0434\u043d\u0438\u0439",
            "auth-strength-good": "\u0425\u043e\u0440\u043e\u0448\u0438\u0439",
            "auth-strength-strong": "\u041d\u0430\u0434\u0435\u0436\u043d\u044b\u0439"
        }
    };
    for (const lang of Object.keys(authTranslations)) {
        Object.assign(translations[lang], authTranslations[lang]);
    }
    translations.RU = translations.RUS;
    translations.EN = translations.ENG;
    window.translations = translations;

    // ─── LANGUAGE SWITCHER ────────────────────────────────────────────────────
    function setupLanguageSwitcher() {
        const langSwitchers = document.querySelectorAll(".language-selector");
        langSwitchers.forEach(langSwitcher => {
            if (langSwitcher && !langSwitcher.dataset.langListenerAttached) {
                langSwitcher.dataset.langListenerAttached = "true";
                langSwitcher.addEventListener("click", () => changeLanguage());
            }
        });

        function changeLanguage(forcedLang) {
            const currentLangElem = document.getElementById("current-lang");
            let newLang = forcedLang && typeof forcedLang === 'string' ? forcedLang.trim().toUpperCase() : null;
            if (newLang === 'RU') newLang = 'RUS';
            if (newLang === 'EN') newLang = 'ENG';
            if (!newLang) {
                let currentLang = currentLangElem ? currentLangElem.innerText.trim().toUpperCase() : "AZ";
                // Normalise RUS display label back to key
                if (currentLang === "РУС" || currentLang === "RU")
                    currentLang = "RUS";
                else if (currentLang === "EN")
                    currentLang = "ENG";
                newLang = currentLang === "AZ" ? "ENG" : currentLang === "ENG" ? "RUS" : "AZ";
            }

            const dict = translations[newLang] || (newLang.includes('RU') ? translations.RUS : translations.AZ);

            document.querySelectorAll("#current-lang, .current-lang").forEach(el => {
                if (el && dict && dict["language-selector"]) {
                    el.innerText = dict["language-selector"];
                }
            });
            localStorage.setItem("lang", newLang);
            document.documentElement.lang = newLang === "ENG" ? "en" : (newLang === "RUS" || newLang === "RU") ? "ru" : "az";

            document.querySelectorAll("[data-translate]").forEach((element) => {
                if (!element) return;
                let key = element.getAttribute("data-translate");
                if (!key || !translations[newLang] || !translations[newLang][key])
                    return;
                if (element.tagName === "LI") {
                    if (element.classList.contains("nav-stores-item") || element.classList.contains("Stores")) return;
                    const link = element.querySelector("a, span");
                    if (link) {
                        const icon = link.querySelector("i");
                        link.innerHTML = icon
                            ? icon.outerHTML + " " + translations[newLang][key]
                            : translations[newLang][key];
                    }
                }
                else if (element.classList.contains("login-btn") ||
                    element.classList.contains("register-btn")) {
                    const icon = element.querySelector("i");
                    element.innerHTML = icon
                        ? icon.outerHTML + " " + translations[newLang][key]
                        : translations[newLang][key];
                }
                else {
                    const text = translations[newLang][key];
                    if (text && text.includes("<") && text.includes(">")) {
                        element.innerHTML = text;
                    }
                    else if (text) {
                        const icon = element.querySelector("i");
                        if (icon) {
                            element.innerHTML = icon.outerHTML + " " + text;
                        } else {
                            element.textContent = text;
                        }
                    }
                }
            });
            const searchInput = document.querySelector(".search-options input");
            if (searchInput && translations[newLang] && translations[newLang]["search-placeholder"]) {
                searchInput.placeholder = translations[newLang]["search-placeholder"];
            }
            // Logic for placeholder attributes and select list text
            document.querySelectorAll("[data-translate-placeholder]").forEach((el) => {
                let element = el;
                if (!element) return;
                let key = element.getAttribute("data-translate-placeholder");
                if (key && translations[newLang] && translations[newLang][key]) {
                    if (element.tagName === "INPUT" || element.tagName === "TEXTAREA" || element.tagName === "SELECT") {
                        if ("placeholder" in element) {
                            element.placeholder = translations[newLang][key];
                        }
                        if (element.tagName === "SELECT") {
                            const selectEl = element;
                            const firstOption = selectEl.options[0];
                            if (firstOption && firstOption.disabled) {
                                firstOption.textContent = translations[newLang][key];
                            }
                        }
                    }
                }
            });
            // Translate select options
            document.querySelectorAll("[data-translate-option]").forEach((el) => {
                let key = el.getAttribute("data-translate-option");
                if (key && translations[newLang] && translations[newLang][key]) {
                    el.textContent = translations[newLang][key];
                }
            });
            // Also update document.title
            const titleElements = document.querySelectorAll("[data-translate-title]");
            titleElements.forEach(el => {
                if (!el) return;
                let key = el.getAttribute("data-translate-title");
                if (key && translations[newLang] && translations[newLang][key]) {
                    document.title = translations[newLang][key];
                }
            });
            document.dispatchEvent(new CustomEvent("mobilaz:languagechange", { detail: { lang: newLang, t: translations[newLang] } }));
            document.dispatchEvent(new CustomEvent("langchange", { detail: { lang: newLang, t: translations[newLang] } }));
            window.dispatchEvent(new CustomEvent("mobilaz:languagechange", { detail: { lang: newLang, t: translations[newLang] } }));
        }

        window.changeLanguage = changeLanguage;
        window.applyLanguage = () => changeLanguage(localStorage.getItem("lang") || "AZ");

        // Restore saved language on page load
        let savedLang = localStorage.getItem("lang");
        if (savedLang) {
            savedLang = savedLang.trim().toUpperCase();
            if (savedLang === 'RU') savedLang = 'RUS';
            if (savedLang === 'EN') savedLang = 'ENG';
            if (savedLang !== "AZ") {
                changeLanguage(savedLang);
            }
        }
    }

    setupLanguageSwitcher();
    document.addEventListener('componentsLoaded', function () {
        setupLanguageSwitcher();
    });

    // ─── FILTER TOGGLE ────────────────────────────────────────────────────────
    const filterToggle = document.getElementById("filterToggle") || document.querySelector(".filter-toggle");
    const filterBody = document.getElementById("filterBody") || document.getElementById("filterPanel");
    if (filterToggle && filterBody) {
        filterToggle.addEventListener("click", function (e) {
            e.stopPropagation();
            filterBody.classList.toggle("active");
            filterBody.classList.toggle("open");
        });

        // Close on outside click
        document.addEventListener("click", function (e) {
            if (filterBody.classList.contains("active") || filterBody.classList.contains("open")) {
                if (!filterBody.contains(e.target) && !filterToggle.contains(e.target)) {
                    filterBody.classList.remove("active");
                    filterBody.classList.remove("open");
                }
            }
        });

        // Close on Escape key
        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape" && (filterBody.classList.contains("active") || filterBody.classList.contains("open"))) {
                filterBody.classList.remove("active");
                filterBody.classList.remove("open");
            }
        });
    }

    const mobileClose = document.getElementById("mobileFilterClose") || document.querySelector(".mobile-filter-close");
    if (mobileClose && filterBody) {
        mobileClose.addEventListener("click", function (e) {
            e.stopPropagation();
            e.preventDefault();
            filterBody.classList.remove("active");
            filterBody.classList.remove("open");
        });
    }

    const filterCollapse = document.getElementById("filterCollapseBtn") || document.querySelector(".btn-collapse");
    if (filterCollapse && filterBody) {
        filterCollapse.addEventListener("click", function (e) {
            e.stopPropagation();
            e.preventDefault();
            filterBody.classList.remove("active");
            filterBody.classList.remove("open");
        });
    }

    // ─── NEW AD BUTTON ────────────────────────────────────────────────────────
    const newAdBtn = document.getElementById("newAdBtn");
    if (newAdBtn) {
        newAdBtn.addEventListener("click", function () {
            window.location.href = "elan-yerlesdir.html";
        });
    }


    // ─── SORTING ──────────────────────────────────────────────────────────────
    const sortingSelect = document.getElementById("sortingOptions");
    if (sortingSelect) {
        sortingSelect.addEventListener("change", function () {
            const val = sortingSelect.value;
            try {
                const url = new URL(window.location.href);
                url.searchParams.set("sort", val);
                url.searchParams.set("sortBy", val);
                window.history.replaceState({}, "", url.toString());
            } catch (e) { }
            sortAds(val);
        });
    }
    function sortAds(sortType) {
        const adsContainer = document.getElementById("phone-ads-container") || document.querySelector(".all-ads-container");
        if (!adsContainer)
            return;
        const ads = Array.from(adsContainer.children);

        const getCardPrice = (card) => {
            const rawAttr = card.getAttribute("data-price") || card.dataset?.price;
            if (rawAttr !== undefined && rawAttr !== null && rawAttr !== "") {
                const parsed = Number(rawAttr);
                if (!isNaN(parsed)) return parsed;
            }
            const text = card.querySelector(".elan-price, .product-price, .ad-price")?.textContent || "";
            // Remove non-numeric characters (handles thousands separator like 1.200 AZN)
            return Number(text.replace(/[^0-9]/g, "")) || 0;
        };

        const getCardDate = (card) => {
            const rawAttr = card.getAttribute("data-date") || card.dataset?.date;
            if (rawAttr) {
                const d = new Date(rawAttr).getTime();
                if (!isNaN(d)) return d;
            }
            return 0;
        };

        ads.sort((a, b) => {
            const cardA = a.querySelector(".elan-card, .product-card, .item-card, .ad-card") || a;
            const cardB = b.querySelector(".elan-card, .product-card, .item-card, .ad-card") || b;
            const priceA = getCardPrice(cardA);
            const priceB = getCardPrice(cardB);
            const dateA = getCardDate(cardA);
            const dateB = getCardDate(cardB);

            if (sortType === "date" || sortType === "date_desc" || sortType === "newest") {
                return dateB - dateA;
            }
            else if (sortType === "date_asc" || sortType === "oldest") {
                return dateA - dateB;
            }
            else if (sortType === "price-high" || sortType === "price_desc") {
                return priceB - priceA;
            }
            else if (sortType === "price-low" || sortType === "price_asc") {
                return priceA - priceB;
            }
            return 0;
        });
        adsContainer.innerHTML = "";
        ads.forEach((ad) => adsContainer.appendChild(ad));
    }
    window.sortAds = sortAds;

    // ─── SOCIAL ICONS FONTAWESOME FALLBACK ─────────────────────────────────────
    setTimeout(() => {
        const testIcon = document.querySelector('.social.whatsapp i');
        if (testIcon) {
            const beforeContent = window.getComputedStyle(testIcon, ':before').content;
            if (!beforeContent || beforeContent === 'none' || beforeContent === '""') {
                const fallbacks = { whatsapp: 'WA', instagram: 'IG', tiktok: 'TT', youtube: 'YT' };
                document.querySelectorAll('.social').forEach(link => {
                    Object.keys(fallbacks).forEach(key => {
                        if (link.classList.contains(key) && !link.textContent.trim()) {
                            link.innerHTML = `<span style="font-size:12px;font-weight:700;letter-spacing:-0.5px;">${fallbacks[key]}</span>`;
                        }
                    });
                });
            }
        }
    }, 600);

    // ─── CATALOG DROPDOWN CLOSE ON OUTSIDE CLICK ─────────────────────────────
    const catBtn = document.getElementById("catalogBtn") || document.querySelector(".catalog-button, .catalog-btn, .btn-katalog");
    const catDd = document.getElementById("catalogDropdown") || document.querySelector(".catalog-menu");
    if (catBtn && catDd) {
        catBtn.addEventListener("click", function (e) {
            e.stopPropagation();
            catDd.classList.toggle("hidden");
            catDd.classList.toggle("active");
            catDd.classList.toggle("open");
            catBtn.style.display = 'inline-flex';
            catBtn.style.visibility = 'visible';
            catBtn.style.opacity = '1';
            if (!catDd.dataset.loaded) {
                if (typeof window.loadCatalog === "function") {
                    window.loadCatalog();
                }
                catDd.dataset.loaded = "1";
            }
        });
    }

    document.addEventListener("click", function (e) {
        const dd = document.getElementById("catalogDropdown") || document.querySelector(".catalog-menu");
        const btn = document.getElementById("catalogBtn") || document.querySelector(".catalog-button, .catalog-btn, .btn-katalog");
        if (dd && !dd.contains(e.target) && (!btn || !btn.contains(e.target))) {
            dd.classList.add("hidden");
            dd.classList.remove("active");
            dd.classList.remove("open");
        }
        if (btn) {
            btn.style.display = 'inline-flex';
            btn.style.visibility = 'visible';
            btn.style.opacity = '1';
        }
    });

    // ─── HAMBURGER MENU TOGGLE (MOBILE) ──────────────────────────────────────
    if (typeof window.initHamburgerMenu === 'function') {
        window.initHamburgerMenu();
    } else {
        const hamburgerBtn = document.querySelector(".hamburger") || document.getElementById("hamburgerBtn");
        const headerRight = document.querySelector(".header-right");
        if (hamburgerBtn && headerRight && hamburgerBtn.dataset.bound !== 'true') {
            hamburgerBtn.dataset.bound = 'true';
            hamburgerBtn.addEventListener("click", function (e) {
                e.stopPropagation();
                const isOpen = headerRight.classList.toggle("open");
                headerRight.classList.toggle("active", isOpen);
                headerRight.classList.remove("hidden");
                hamburgerBtn.classList.toggle("active", isOpen);
                hamburgerBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
            });

            document.addEventListener("click", function (e) {
                if (window.innerWidth <= 768 && !headerRight.contains(e.target) && !hamburgerBtn.contains(e.target)) {
                    headerRight.classList.remove("open", "active");
                    hamburgerBtn.classList.remove("active");
                    hamburgerBtn.setAttribute("aria-expanded", "false");
                }
            });

            headerRight.querySelectorAll("a").forEach(function (link) {
                link.addEventListener("click", function () {
                    if (window.innerWidth <= 768) {
                        headerRight.classList.remove("open", "active");
                        hamburgerBtn.classList.remove("active");
                        hamburgerBtn.setAttribute("aria-expanded", "false");
                    }
                });
            });

            window.addEventListener("resize", function () {
                if (window.innerWidth > 768) {
                    headerRight.classList.remove("hidden", "open", "active");
                    hamburgerBtn.classList.remove("active");
                    hamburgerBtn.setAttribute("aria-expanded", "false");
                }
            });
        }
    }

    // ─── FAVORITE BUTTON HANDLER ─────────────────────────────────────────────
    function getFavorites() {
        try {
            return JSON.parse(localStorage.getItem("mobilaz_favorites") || "[]");
        } catch (e) {
            return [];
        }
    }

    function saveFavorites(favs) {
        try {
            localStorage.setItem("mobilaz_favorites", JSON.stringify(favs));
        } catch (e) { }
    }

    function updateFavoriteButtons() {
        const favs = getFavorites();
        document.querySelectorAll(".favorite-btn").forEach((btn) => {
            const card = btn.closest(".elan-card, .product-card, .item-card, .ad-card, [data-id]");
            const id = card ? card.getAttribute("data-id") : null;
            const icon = btn.querySelector("i");
            if (!icon) return;
            if (id && favs.includes(id)) {
                icon.classList.remove("far");
                icon.classList.add("fas");
                btn.classList.add("favorited");
            } else if (id) {
                icon.classList.remove("fas");
                icon.classList.add("far");
                btn.classList.remove("favorited");
            }
        });
    }

    document.addEventListener("click", function (e) {
        const favBtn = e.target.closest(".favorite-btn");
        if (!favBtn) return;

        // If favorites.js is managing favorites, let favorites.js handle it exclusively
        if (typeof window.initializeFavoriteButtons === 'function') return;

        e.preventDefault();
        e.stopPropagation();

        const token = typeof window.getAuthToken === 'function' ? window.getAuthToken() : (sessionStorage.getItem('token') || localStorage.getItem('token'));
        if (!token) {
            favBtn.classList.remove("favorited");
            const icon = favBtn.querySelector("i");
            if (icon) {
                icon.classList.remove("fas");
                icon.classList.add("far");
            }
            if (window.toast) window.toast.show('Seçilmişlərə əlavə etmək üçün daxil olun', 'error');
            return;
        }

        const icon = favBtn.querySelector("i");
        if (!icon) return;

        const card = favBtn.closest(".elan-card, .product-card, .item-card, .ad-card, [data-id]");
        const id = card ? card.getAttribute("data-id") : null;
        let favs = getFavorites();

        const isFavorited = icon.classList.contains("fas");
        if (isFavorited) {
            icon.classList.remove("fas");
            icon.classList.add("far");
            favBtn.classList.remove("favorited");
            if (id) {
                favs = favs.filter((favId) => favId !== id);
                saveFavorites(favs);
            }
        } else {
            icon.classList.remove("far");
            icon.classList.add("fas");
            favBtn.classList.add("favorited");
            if (id) {
                if (!favs.includes(id)) {
                    favs.push(id);
                    saveFavorites(favs);
                }
            }
        }
    });

    updateFavoriteButtons();
    document.addEventListener("componentsLoaded", updateFavoriteButtons);
    const favObserver = new MutationObserver(updateFavoriteButtons);
    favObserver.observe(document.body, { childList: true, subtree: true });

    // ─── DARK MODE / LIGHT MODE THEME INITIALIZER ────────────────────────────
    function updateThemeIcon(isDark) {
        const themeToggleBtn = document.getElementById("themeToggle");
        if (!themeToggleBtn) return;
        const icon = themeToggleBtn.querySelector("i");
        if (icon) {
            icon.className = isDark ? "fas fa-sun" : "fas fa-moon";
        }
    }

    function initTheme() {
        const savedTheme = localStorage.getItem("mobilaz_theme");
        const isDark = savedTheme === "dark";
        if (isDark) {
            document.documentElement.setAttribute("data-theme", "dark");
        } else {
            document.documentElement.removeAttribute("data-theme");
        }
        updateThemeIcon(isDark);

        // Theme toggle button logic
        const themeToggleBtn = document.getElementById("themeToggle");
        if (themeToggleBtn && !themeToggleBtn.dataset.themeListenerAttached) {
            themeToggleBtn.dataset.themeListenerAttached = "true";
            themeToggleBtn.addEventListener("click", function () {
                const currentTheme = document.documentElement.getAttribute("data-theme");
                let newTheme = "light";
                if (currentTheme !== "dark") {
                    newTheme = "dark";
                    document.documentElement.setAttribute("data-theme", "dark");
                    updateThemeIcon(true);
                }
                else {
                    document.documentElement.removeAttribute("data-theme");
                    updateThemeIcon(false);
                }
                localStorage.setItem("mobilaz_theme", newTheme);
            });
        }
    }

    initTheme();
    document.addEventListener('componentsLoaded', function () {
        initTheme();
    });

    // ─── CATALOG & ADS FILTER LOGIC ──────────────────────────────────────────
    function filterAds(category, brand, query) {
        const catalog = document.getElementById('catalog') ||
            document.querySelector('.phone-grid') ||
            document.getElementById('phone-ads-container') ||
            document.querySelector('.all-ads-container');

        // Safety check: ensure container exists before operating
        if (!catalog) return 0;

        // Ensure catalog container display is always visible as grid
        catalog.style.display = 'grid';

        // Ensure Kataloq button and wrapper NEVER hide
        const catalogBtns = document.querySelectorAll('#catalogBtn, .catalog-btn, .catalog-button, .btn-katalog');
        catalogBtns.forEach(b => {
            b.style.display = 'inline-flex';
            b.style.visibility = 'visible';
            b.style.opacity = '1';
            const wrapper = b.closest('.catalog-wrapper, .catalog-dropdown');
            if (wrapper) {
                wrapper.style.display = 'inline-block';
                wrapper.style.visibility = 'visible';
                wrapper.style.opacity = '1';
            }
        });

        const rawCat = (category || '').toString().trim().toLowerCase();
        const catAliases = {
            all: ['all', '', 'hamısı', 'hamisi'],
            '': ['all', '', 'hamısı', 'hamisi'],
            hamısı: ['all', '', 'hamısı', 'hamisi'],
            hamisi: ['all', '', 'hamısı', 'hamisi'],
            telefon: ['telefon', 'phone', 'telefonlar'],
            phone: ['telefon', 'phone', 'telefonlar'],
            tablet: ['planset', 'planşet', 'tablet', 'planşetlər'],
            'planşet': ['planset', 'planşet', 'tablet', 'planşetlər'],
            planset: ['planset', 'planşet', 'tablet', 'planşetlər'],
            headphone: ['qulaqliq', 'qulaqlıq', 'headphone', 'qulaqcıqlar'],
            'qulaqlıq': ['qulaqliq', 'qulaqlıq', 'headphone', 'qulaqcıqlar'],
            qulaqliq: ['qulaqliq', 'qulaqlıq', 'headphone', 'qulaqcıqlar'],
            accessory: ['aksesuar', 'aksessuar', 'accessory', 'telefon aksessuarları', 'saat', 'watch', 'aksesuarlar'],
            'aksesuar': ['aksesuar', 'aksessuar', 'accessory', 'telefon aksessuarları', 'saat', 'watch', 'aksesuarlar'],
            aksessuar: ['aksesuar', 'aksessuar', 'accessory', 'telefon aksessuarları', 'saat', 'watch', 'aksesuarlar']
        };

        const isAll = !rawCat || rawCat === 'all' || rawCat === 'hamısı' || rawCat === 'hamisi';
        const targetCategories = isAll ? null : (catAliases[rawCat] || [rawCat]);

        const adCards = catalog.querySelectorAll('.elan-card, .product-card, .item-card, .ad-card');
        let visibleCount = 0;

        adCards.forEach(card => {
            let matches = true;
            const cardCat = (card.getAttribute('data-category') || '').trim().toLowerCase();
            const cardBrand = (card.getAttribute('data-brand') || '').trim().toLowerCase();
            const cardTitle = (card.querySelector('.elan-title, .product-title, .ad-title')?.textContent || '').toLowerCase();
            const cardText = (card.textContent || '').toLowerCase();

            // 1. Category check
            if (targetCategories) {
                if (!targetCategories.includes(cardCat)) {
                    matches = false;
                }
            }

            // 2. Brand check (e.g. Samsung, Apple, Xiaomi)
            if (matches && brand && brand.toLowerCase() !== 'all' && brand !== '') {
                const b = brand.toLowerCase().trim();
                if (!cardBrand.includes(b) && !cardTitle.includes(b)) {
                    matches = false;
                }
            }

            // 3. Search query check
            if (matches && query) {
                const q = query.toLowerCase().trim();
                if (!cardText.includes(q)) {
                    matches = false;
                }
            }

            const targetEl = card.closest('a') || card;
            if (matches) {
                targetEl.style.display = '';
                card.style.display = '';
                visibleCount++;
            } else {
                targetEl.style.display = 'none';
            }
        });

        console.log("Filtered ads count: " + visibleCount);

        // Keep category buttons active state synchronized
        if (category !== undefined) {
            document.querySelectorAll('.filter-pill.category-button, .category-buttons button').forEach(btn => {
                const val = (btn.getAttribute('data-value') || '').toLowerCase().trim();
                if (isAll) {
                    if (!val || val === 'all' || val === 'hamısı') btn.classList.add('active');
                    else btn.classList.remove('active');
                } else if (val === rawCat || (catAliases[rawCat] && catAliases[rawCat].includes(val))) {
                    btn.classList.add('active');
                } else {
                    btn.classList.remove('active');
                }
            });
        }

        if (query !== undefined && typeof window.showSearchFeedback === 'function') {
            window.showSearchFeedback(query, visibleCount);
        }

        return visibleCount;
    }

    window.filterAds = filterAds;
    window.filterCatalogAds = filterAds;


});


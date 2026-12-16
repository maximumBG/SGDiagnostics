const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");

function closeMobileMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", document.documentElement.lang === "en" ? "Open menu" : "Отвори менюто");
  mainNav.classList.remove("open");
}

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", document.documentElement.lang === "en" ? (isOpen ? "Open menu" : "Close menu") : (isOpen ? "Отвори менюто" : "Затвори менюто"));
    mainNav.classList.toggle("open", !isOpen);
  });

  mainNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMobileMenu();
  });
}

function addSparePartsLink(container) {
  if (!container || container.querySelector('a[href="spare-parts.html"]')) return;

  const link = document.createElement("a");
  link.href = "spare-parts.html";
  link.textContent = "Резервни части";
  const servicesLink = container.querySelector('a[href="services.html"]');
  if (servicesLink) servicesLink.after(link);
  else container.append(link);
}

function addAboutLink(container) {
  if (!container || container.querySelector('a[href="about.html"]')) return;

  const link = document.createElement("a");
  link.href = "about.html";
  link.textContent = "За нас";
  const faqLink = container.querySelector('a[href="faq.html"]');
  if (faqLink) faqLink.after(link);
  else container.append(link);

  if (container.classList.contains("main-nav") && window.location.pathname.endsWith("/about.html")) {
    link.setAttribute("aria-current", "page");
  }
}

document.querySelectorAll(".main-nav, .footer-links").forEach((container) => {
  addSparePartsLink(container);
  addAboutLink(container);
});

document.querySelectorAll(".site-footer .footer-bottom").forEach((footerBottom) => {
  if (footerBottom.previousElementSibling?.classList.contains("footer-contact-options")) return;

  const footerContacts = document.createElement("div");
  footerContacts.className = "footer-contact-options";
  const contacts = [
    { label: "WhatsApp · 0897 666 003", href: "https://wa.me/359897666003", icon: "whatsapp" },
    { label: "sg.diagnostic25@gmail.com", href: "mailto:sg.diagnostic25@gmail.com", icon: "email" },
    { label: "Facebook", href: "https://www.facebook.com/SGdiagnostic/", icon: "facebook" }
  ];

  contacts.forEach((contact) => {
    const link = document.createElement("a");
    link.className = `footer-contact-${contact.icon}`;
    link.href = contact.href;
    link.textContent = contact.label;
    if (contact.icon !== "email") {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
    footerContacts.append(link);
  });

  footerBottom.before(footerContacts);
});

const bulgarianText = {
  "Проверка преди покупка": "Технически оглед",
  "Оглед преди": "Технически",
  "покупка": "оглед",
  "От диагностика на адрес до проверка преди покупка — обсъждаме нуждите на машината и уточняваме посещението предварително.": "От диагностика на адрес до технически оглед — обсъждаме нуждите на машината и уточняваме посещението предварително.",
  "03 / ПРЕДИ ПОКУПКА": "03 / ТЕХНИЧЕСКИ ОГЛЕД",
  "ПРЕДИ ДА ВЗЕМЕШ РЕШЕНИЕ": "ТЕХНИЧЕСКИ ОГЛЕД · ПО УГОВОРКА",
  "Провери машината": "Технически оглед",
  "преди покупката.": "и диагностика.",
  "Предварителен технически оглед и диагностика на автомобили, камиони, строителна и земеделска техника.": "Технически оглед и диагностика на автомобили, камиони, строителна и земеделска техника.",
  "ПО-ИНФОРМИРАН ИЗБОР": "ТЕХНИЧЕСКА ОЦЕНКА",
  "Не разчитай само на обявата.": "Ясна представа за състоянието.",
  "Помагаме да прегледаш техническото състояние и наличната диагностична информация, преди да вземеш решение. Услугата се уговаря за конкретната машина и място.": "Проверяваме техническото състояние и наличната диагностична информация. Услугата се уговаря за конкретната машина и място.",
  "Изпрати обявата, модела и местоположението. Ще уточним обхвата и възможността за оглед.": "Изпрати данни за машината и местоположението. Ще уточним обхвата и възможността за оглед.",
  "Подготовка за посещение, услуги и технически оглед преди покупка.": "Подготовка за посещение, услуги и технически оглед.",
  "Може ли оглед преди покупка да се извърши на място?": "Може ли технически оглед да се извърши на място?",
  "Да, при предварителна уговорка можем да направим технически оглед и диагностика на автомобил, камион или техника преди покупка. Изпрати обявата и местоположението.": "Да, при предварителна уговорка можем да направим технически оглед и диагностика на автомобил, камион или техника. Изпрати данните за машината и местоположението.",
  "Оглед преди покупка — SG Diagnostic Service Ltd": "Технически оглед и диагностика — SG Diagnostic Service Ltd",
  "Предварителен технически оглед и диагностика преди покупка на автомобил, камион или строителна и земеделска техника — SG Diagnostic Service Ltd.": "Технически оглед и диагностика на автомобил, камион или строителна и земеделска техника — SG Diagnostic Service Ltd."
};

const englishText = {
  "ТЕХНИЧЕСКИ ОГЛЕД · ПО ЗАЯВКА": "TECHNICAL INSPECTION · BY REQUEST",
  "За нас": "About us",
  "„СГ Диагностик Сървис“ ЕООД е специализирана компания за диагностика, ремонт и софтуерни решения за леки автомобили, камиони, строителна и земеделска техника.": "“SG Diagnostic Service” Ltd. is a specialised company providing diagnostics, repairs and software solutions for cars, trucks, construction and agricultural machinery.",
  "Кои сме ние?": "Who are we?",
  "Създадохме фирмата след повече от 15 години практически опит в сервизната дейност, натрупан в официални представителства и затвърден с множество специализирани обучения в страната и чужбина. Днес прилагаме тези високи стандарти на работа в комбинация с гъвкавост, модерна апаратура и индивидуално отношение към всяка машина.": "We founded the company after more than 15 years of practical experience in service operations, gained at official dealerships and strengthened through numerous specialist training courses in Bulgaria and abroad. Today, we apply these high work standards together with flexibility, modern equipment and an individual approach to every machine.",
  "Какво предлагаме?": "What do we offer?",
  "Осигуряваме цялостно обслужване както в сервизна база, така и чрез мобилен сервиз на място при клиента:": "We provide complete service both at our workshop and through a mobile service at the customer's location:",
  "Механични ремонти и поддръжка": "Mechanical repairs and maintenance",
  "Периодично техническо обслужване": "Periodic maintenance",
  "Ремонт на двигатели и ходова част": "Engine and chassis repairs",
  "Ремонт на хидравлични системи": "Hydraulic system repairs",
  "Ремонт и обслужване на климатична техника": "Air conditioning repair and maintenance",
  "Електроника, диагностика и софтуер": "Electronics, diagnostics and software",
  "Компютърна диагностика, програмиране, клониране и обучение на модули": "Computer diagnostics, programming, cloning and module adaptation",
  "Ремонт на компютри (ECU), електронни модули и електрически системи": "Repair of ECUs, electronic modules and electrical systems",
  "Чип тунинг / ремап": "Chip tuning / remapping",
  "Софтуерни решения за DPF, AdBlue, EGR и други системи": "Software solutions for DPF, AdBlue, EGR and other systems",
  "Кодиране и отключване на фабрично заключени екстри": "Coding and unlocking of factory-locked features",
  "Кодиране на автомобили към европейски стандарт и корекция на светлините": "Coding vehicles to European specifications and headlight adjustment",
  "Актуализация (ъпдейт) на навигационни карти": "Navigation map updates",
  "Защо да ни се доверите?": "Why trust us?",
  "Високи стандарти: Опит от официални представителства и непрекъсната квалификация.": "High standards: Experience from official dealerships and continuous training.",
  "Пълен цикъл услуги: Откриваме и решаваме както механични, така и сложни електронни проблеми.": "Full-service solutions: We identify and resolve both mechanical and complex electronic problems.",
  "Бърза реакция: С мобилния ни сервиз сме насреща там, където техниката ви работи.": "Fast response: With our mobile service, we come to where your machinery is working.",
  "Коректност: Работим с ясна оценка за състоянието на машината и точни решения.": "Integrity: We provide a clear assessment of the machine's condition and precise solutions.",
  "Свържете се с нас": "Contact us",
  "За записване на час, консултация или мобилно посещение ни потърсете на": "To book an appointment, consultation or mobile visit, use",
  "контактите/адресната карта": "our contact details/location map",
  "Оглед и диагностика преди покупка": "Pre-purchase inspection and diagnostics",
  "Планирате покупка на автомобил или тежка техника? Извършваме предварителен технически преглед и пълна диагностика, за да направите сигурен и информиран избор без скрити дефекти.": "Planning to buy a vehicle or heavy machinery? We provide a pre-purchase technical inspection and complete diagnostics so you can make a confident, informed choice without hidden defects.",
  "Резервни части": "Spare parts",
  "Резервни части — SG Diagnostic Service Ltd": "Spare parts — SG Diagnostic Service Ltd",
  "Запитвания за резервни части за автомобили, камиони, земеделска и строителна техника. Проверка на наличност и съвместимост от SG Diagnostic Service Ltd.": "Spare parts enquiries for cars, trucks, agricultural and construction machinery. Availability and compatibility checks by SG Diagnostic Service Ltd.",
  "АВТОМОБИЛИ · КАМИОНИ · ТЕХНИКА": "CARS · TRUCKS · MACHINERY",
  "за твоята машина.": "for your machine.",
  "Изпрати данните на машината и търсената част. Ще проверим съвместимостта, наличността и цената.": "Send us the machine details and the part you need. We will check compatibility, availability and price.",
  "ЧАСТИ СПОРЕД МАШИНАТА": "PARTS FOR YOUR MACHINE",
  "За каква техника": "For which machine",
  "търсиш част?": "do you need a part?",
  "Приемаме запитвания за различни машини. Наличността и възможните варианти се потвърждават индивидуално.": "We accept enquiries for a range of machines. Availability and options are confirmed individually.",
  "01 / АВТОМОБИЛИ И БУСОВЕ": "01 / CARS AND VANS",
  "За ежедневна работа": "For everyday use",
  "Изпрати марка, модел, година и данни за двигателя, за да потърсим подходящата част.": "Send the make, model, year and engine details so we can look for a suitable part.",
  "02 / КАМИОНИ": "02 / TRUCKS",
  "За товарни автомобили": "For heavy vehicles",
  "Посочи марката, модела и VIN или номер на шасито. Снимка или код на старата част също помагат.": "Provide the make, model and VIN or chassis number. A photo or code from the old part also helps.",
  "03 / ЗЕМЕДЕЛСКА ТЕХНИКА": "03 / AGRICULTURAL MACHINERY",
  "Трактори и машини": "Tractors and machinery",
  "Изпрати марка, модел и сериен номер на машината, както и описание или снимка на търсената част.": "Send the machine make, model and serial number, along with a description or photo of the part you need.",
  "04 / СТРОИТЕЛНА ТЕХНИКА": "04 / CONSTRUCTION MACHINERY",
  "Машини и оборудване": "Machinery and equipment",
  "Моделът и серийният номер помагат да проверим точната модификация и съвместимостта.": "The model and serial number help us check the exact configuration and compatibility.",
  "ЗА ПО-БЪРЗА ПРОВЕРКА": "FOR A FASTER CHECK",
  "Изпрати ни тези данни.": "Send us these details.",
  "Машина": "Machine",
  "Марка, модел и година или сериен номер.": "Make, model and year or serial number.",
  "Търсена част": "Part needed",
  "Наименование, каталожен номер или снимка.": "Name, part number or photo.",
  "Количество и местоположение": "Quantity and location",
  "Добави ги, ако са важни за запитването.": "Include these if they are relevant to your enquiry.",
  "ЗАПИТВАНЕ ЗА РЕЗЕРВНА ЧАСТ": "SPARE PART ENQUIRY",
  "Ще уточним наличност и съвместимост.": "We will confirm availability and compatibility.",
  "Цена и ориентировъчен срок се потвърждават след проверка на конкретната част.": "Price and estimated lead time are confirmed after checking the specific part.",
  "Пиши във WhatsApp": "Message us on WhatsApp",
  "Изпрати имейл ↗": "Send an email ↗",
  "Пиши ни във Facebook ↗": "Message us on Facebook ↗",
  "Разгледай страницата за резервни части ↗": "View the spare parts page ↗",
  "Услуги": "Services",
  "Мобилен сервиз": "Mobile service",
  "Проверка преди покупка": "Technical inspection",
  "Въпроси": "FAQ",
  "Свържи се с нас": "Contact us",
  "Контакт": "Contact",
  "Начало": "Home",
  "SG Diagnostic Service Ltd — начало": "SG Diagnostic Service Ltd — home",
  "SG Diagnostic Service Ltd: мобилен сервиз, диагностика, програмиране и ремонт на камиони и земеделска и строителна техника.": "SG Diagnostic Service Ltd: mobile service, diagnostics, programming and repairs for trucks, agricultural and construction machinery.",
  "Основни предимства": "Key benefits",
  "Поддържани марки": "Supported brands",
  "Марка": "Make",
  "Година": "Year",
  "SG Diagnostic Service Ltd за тежка техника и камиони": "SG Diagnostic Service Ltd for heavy machinery and trucks",
  "Отвори изображението в пълен размер за четене": "Open the image at full size",
  "Карта до SG Diagnostic Service Ltd — Завод Мебел, северен портал": "Map to SG Diagnostic Service Ltd — Zavod Mebel, North Gate",
  "Адресна карта": "Location map",
  "Адресна карта ↗": "Location map ↗",
  "Адрес и карта ↗": "Address & map ↗",
  "НАГОРЕ ↑": "BACK TO TOP ↑",
  "МОБИЛЕН СЕРВИЗ": "MOBILE SERVICE",
  "МОБИЛЕН СЕРВИЗ - ПО ЗАЯВКА": "MOBILE SERVICE - BY REQUEST",
  "МОБИЛЕН СЕРВИЗ – ПО ЗАЯВКА": "MOBILE SERVICE – BY REQUEST",
  "МОБИЛЕН СЕРВИЗ — ПО ЗАЯВКА": "MOBILE SERVICE — BY REQUEST",
  "МОБИЛЕН СЕРВИЗ · ПО ЗАЯВКА": "MOBILE SERVICE · BY REQUEST",
  "Мобилен сервиз - по заявка": "Mobile service - by request",
  "Мобилен сервиз – по заявка": "Mobile service – by request",
  "Мобилен сервиз — по заявка": "Mobile service — by request",
  "Мобилен сервиз · по заявка": "Mobile service · by request",
  "МОБИЛЕН СЕРВИЗ · ПО УГОВОРКА": "MOBILE SERVICE · BY APPOINTMENT",
  "-Диагностика": "-Diagnostics",
  "-Диагностика.": "-Diagnostics.",
  "-Ремонт": "-Repairs",
  "-Ремонт.": "-Repairs.",
  "-Ремонт на адрес": "-On-site repair",
  "-Ремонт на адрес.": "-On-site repair.",
  "-Посещение на адрес": "-On-site visit",
  "-Посещение на адрес.": "-On-site visit.",
  "Диагностика.": "Diagnostics.",
  "На място.": "On site.",
  "Мобилен сервиз, диагностика,ремонт и обслужване на камиони, автомобили,строителна и земеделска техника.Софтуерни, хардуерни и електрически услуги.Продажба на резервни части.": "Mobile service, diagnostics, repairs and maintenance for trucks, cars, construction and agricultural machinery. Software, hardware and electrical services. Spare parts sales.",
  "Заяви посещение": "Request a visit",
  "Разгледай услугите": "Explore services",
  "НА МЯСТО": "ON SITE",
  "ОБСЛУЖВАНЕ": "SERVICE",
  "Тежка техника и камиони": "Heavy machinery and trucks",
  "Земеделски · строителни · товарни · леки": "Agricultural · construction · freight · passenger",
  "УСЛУГИ НА АДРЕС": "ON-SITE SERVICES",
  "Диагностика · програмиране · ремонт": "Diagnostics · programming · repairs",
  "АДРЕС НА СЕРВИЗА": "SERVICE LOCATION",
  "Северен портал": "North Gate",
  "Посещения с предварителна уговорка": "Visits by appointment",
  "SG / SERVICE": "SG / SERVICE",
  "МОБИЛНА ПОМОЩ ЗА ТВОЯТА ТЕХНИКА": "MOBILE SUPPORT FOR YOUR MACHINERY",
  "МОБИЛЕН СЕРВИЗ ЗА": "MOBILE SERVICE FOR",
  "ТЕЖКА ТЕХНИКА И КАМИОНИ.": "HEAVY MACHINERY AND TRUCKS.",
  "Диагностика и": "Diagnostics and",
  "програмиране": "programming",
  "Климатични системи": "Climate systems",
  "и поддръжка": "and maintenance",
  "Оглед преди": "Technical",
  "покупка": "inspection",
  "SG DIAGNOSTIC SERVICE LTD · МОБИЛЕН СЕРВИЗ": "SG DIAGNOSTIC SERVICE LTD · MOBILE SERVICE",
  "Точната помощ.": "The right support.",
  "За точната машина.": "For the right machine.",
  "За вашата машина.": "For your machine.",
  "От диагностика на адрес до проверка преди покупка — обсъждаме нуждите на машината и уточняваме посещението предварително.": "From on-site diagnostics to technical inspections, we discuss your machine's needs and arrange every visit in advance.",
  "01 / ДИАГНОСТИКА": "01 / DIAGNOSTICS",
  "Земеделска и строителна техника, камиони и автомобили": "Agricultural and construction machinery, trucks and cars",
  "02 / КЛИМАТИЧНИ СИСТЕМИ": "02 / CLIMATE SYSTEMS",
  "Ремонт и поддръжка на климатици": "Air conditioning repair and maintenance",
  "03 / ПРЕДИ ПОКУПКА": "03 / TECHNICAL INSPECTION",
  "Технически оглед и диагностика": "Technical inspection and diagnostics",
  "Виж всички услуги": "View all services",
  "ЯСЕН ПЪТ ДО ОТГОВОРА": "A CLEAR PATH TO ANSWERS",
  "От симптома": "From symptoms",
  "до следващата стъпка.": "to the next step.",
  "Не е нужно да си механик, за да зададеш правилния въпрос. Започваш с това, което виждаш или чуваш.": "You don't need to be a mechanic to ask the right question. Start with what you can see or hear.",
  "Избери машината": "Choose your machine",
  "Марка, модел и година. Подреждаме информацията според конкретната машина.": "Make, model and year. We organize the information for your specific machine.",
  "ТВОЯТА МАШИНА": "YOUR MACHINE",
  "Опиши симптома": "Describe the symptoms",
  "Лампичка, необичаен шум или промяна в поведението. Всяка подробност помага.": "A warning light, unusual noise or change in performance. Every detail helps.",
  "КАКВО ЗАБЕЛЯЗА?": "WHAT DID YOU NOTICE?",
  "Получи ясни насоки": "Get clear guidance",
  "Възможни причини, какво да провериш и кога е време за сервиз.": "Possible causes, what to check and when it's time for service.",
  "ПЛАН ЗА ДЕЙСТВИЕ": "ACTION PLAN",
  "ИНТЕРАКТИВНО ДЕМО": "INTERACTIVE DEMO",
  "Нека започнем": "Let's start",
  "с": "with",
  "това, което знаеш.": "what you know.",
  "Избери машина и симптом, за да видиш как изглежда един SG диагностичен отчет.": "Choose a machine and symptom to see a sample SG diagnostic report.",
  "Това е демонстрация с примерни насоки, не е реална диагностика на машината.": "This is a sample demonstration, not a real diagnosis of your machine.",
  "ЗЕМЕДЕЛСКА ТЕХНИКА": "AGRICULTURAL MACHINERY",
  "СТРОИТЕЛНА ТЕХНИКА": "CONSTRUCTION MACHINERY",
  "КАМИОНИ": "TRUCKS",
  "Бърз анализ": "Quick analysis",
  "СТЪПКА 01": "STEP 01",
  "КАКВО ЗАБЕЛЯЗВАШ?": "WHAT ARE YOU NOTICING?",
  "Свети лампата за двигателя": "Engine warning light is on",
  "Трудно или невъзможно палене": "Difficult or no-start condition",
  "Необичаен шум при движение": "Unusual noise while moving",
  "Вибрации или неравномерен ход": "Vibration or rough running",
  "Покажи примерен анализ": "Show sample analysis",
  "Без регистрация. Данните остават при теб.": "No sign-up. Your data stays with you.",
  "ПРИМЕРЕН ОТЧЕТ ·": "SAMPLE REPORT ·",
  "Възможен проблем с EGR системата": "Possible EGR system issue",
  "ПРИОРИТЕТ": "PRIORITY",
  "Планирай проверка": "Schedule an inspection",
  "← Промени избора": "← Change selection",
  "Примерен резултат. Потвърди причината с професионална диагностика.": "Sample result. Confirm the cause with professional diagnostics.",
  "СЪЗДАДЕНО ЗА РАЗНООБРАЗНИЯ АВТОПАРК": "BUILT FOR A DIVERSE FLEET",
  "И ОЩЕ МНОГО": "AND MANY MORE",
  "ИЗБЕРИ СВОЯТА СКОРОСТ": "CHOOSE YOUR PACE",
  "Повече яснота.": "More clarity.",
  "Без излишни разходи.": "Without unnecessary costs.",
  "Започни с основното. Надгради, когато бизнесът ти го поиска.": "Start with the essentials. Upgrade when your business is ready.",
  "ЗА НАЧАЛО": "GETTING STARTED",
  "За всеки, който иска по-добра отправна точка.": "For anyone looking for a better starting point.",
  "лв.": "BGN",
  "/ месец": "/ month",
  "Избери Basic": "Choose Basic",
  "Ограничен брой анализи": "Limited number of analyses",
  "Базови насоки за проверка": "Basic inspection guidance",
  "Технически данни за автомобила": "Vehicle technical data",
  "НАЙ-ИЗБИРАН": "MOST POPULAR",
  "ЗА РАБОТЕЩИ СЕРВИЗИ": "FOR ACTIVE WORKSHOPS",
  "За техници, които ценят времето си.": "For technicians who value their time.",
  "Избери Pro": "Choose Pro",
  "Повече анализи на месец": "More analyses per month",
  "Подробни диагностични доклади": "Detailed diagnostic reports",
  "Схеми и електрически диаграми": "Schematics and wiring diagrams",
  "Приоритетна поддръжка": "Priority support",
  "ЗА ПРОФЕСИОНАЛИСТИ": "FOR PROFESSIONALS",
  "За екипи и сервизи с повече автомобили.": "For teams and workshops with larger fleets.",
  "Избери Premium": "Choose Premium",
  "Всичко от Pro": "Everything in Pro",
  "Разширени данни за автопарка": "Advanced fleet data",
  "Екипни профили и история": "Team profiles and history",
  "Достъп до нови данни и функции": "Access to new data and features",
  "Всички цени са ориентировъчни. Абонаментът може да бъде прекратен по всяко време.": "All prices are indicative. You can cancel your subscription at any time.",
  "Машината ти има нужда": "Your machine needs",
  "от точната помощ.": "the right support.",
  "ЧЕСТО ЗАДАВАНИ ВЪПРОСИ": "FREQUENTLY ASKED QUESTIONS",
  "Добри въпроси.": "Good questions.",
  "Честни отговори.": "Honest answers.",
  "Имаш друг въпрос? Пиши ни ↗": "Have another question? Write to us ↗",
  "SG Diagnostic Service Ltd заменя ли сервизната диагностика?": "Does SG Diagnostic Service Ltd replace workshop diagnostics?",
  "Не. Реалното измерване и потвърждение се правят с подходяща сервизна апаратура.": "No. Measurements and confirmation are carried out with suitable workshop equipment.",
  "За какви превозни средства е предназначена?": "Which vehicles and machines is it for?",
  "SG е замислена за леки автомобили, бусове и тежкотоварна техника. Наличните системи и данни зависят от марката, модела и годината.": "SG is designed for cars, vans and heavy-duty machinery. Available systems and data depend on the make, model and year.",
  "Трябва ли да съм механик?": "Do I need to be a mechanic?",
  "Не. Опиши какво се случва с обикновени думи. Насоките са подредени така, че да бъдат полезни както за собственици, така и за професионални техници.": "No. Describe what is happening in everyday language. The guidance is organized for owners and professional technicians alike.",
  "Демо анализът проверява ли колата ми в реално време?": "Does the demo check my vehicle in real time?",
  "Не. Тази страница показва примерен резултат и не се свързва с автомобила или диагностичен интерфейс.": "No. This page shows a sample result and does not connect to a vehicle or diagnostic interface.",
  "Добре зададени въпроси": "Well-answered questions",
  "Мобилна диагностика и технически услуги.": "Mobile diagnostics and technical services.",
  "АВТОМОБИЛИ · КАМИОНИ · ТЕХНИКА": "CARS · TRUCKS · MACHINERY",
  "Техническа помощ": "Technical support",
  "за всяка машина.": "for every machine.",
  "Мобилни услуги с предварителна уговорка според машината и местоположението.": "Mobile services by appointment, based on the machine and location.",
  "01 / ДИАГНОСТИКА": "01 / DIAGNOSTICS",
  "Диагностика и програмиране": "Diagnostics and programming",
  "Диагностика, програмиране, кодиране и обучение (адаптация) на модули за леки и товарни автомобили, строителна и земеделска техника.": "Diagnostics, programming, coding and module adaptation for cars, trucks, construction and agricultural machinery.",
  "02 / МОБИЛЕН СЕРВИЗ": "02 / MOBILE SERVICE",
  "Посещение на адрес": "On-site visit",
  "Мобилна диагностика и техническа помощ за камиони, строителни машини и земеделска техника. Посещенията се уговарят предварително.": "Mobile diagnostics and technical support for trucks, construction machinery and agricultural equipment. Visits are arranged in advance.",
  "За мобилния сервиз ↗": "About mobile service ↗",
  "03 / КЛИМАТИЧНИ СИСТЕМИ": "03 / CLIMATE SYSTEMS",
  "Диагностика, ремонт и поддръжка на климатични системи за автомобили и техника.": "Diagnostics, repair and maintenance of climate systems for vehicles and machinery.",
  "04 / ТУНИНГ И ДОПЪЛНИТЕЛНО ОБОРУДВАНЕ": "04 / TUNING AND ADDITIONAL EQUIPMENT",
  "Ремап, монтажи и оборудване": "Remapping, installations and equipment",
  "Чип тунинг и ремап в съответствие с приложимите изисквания, парктроници, аларми, камери, аудио и видео системи.": "Chip tuning and remapping in accordance with applicable requirements, parking sensors, alarms, cameras, and audio and video systems.",
  "05 / РЕМОНТ НА ЕЛЕКТРОНИКА": "05 / ELECTRONICS REPAIR",
  "Модули и автомобилни компютри": "Control modules and vehicle computers",
  "Диагностика и ремонт на електронни модули и компютри. Кодиране и активиране на налични фабрични функции, когато оборудването го позволява.": "Diagnostics and repair of electronic modules and computers. Coding and activation of available factory features where supported.",
  "06 / ЕМИСИОННИ СИСТЕМИ И ДАТЧИЦИ": "06 / EMISSIONS SYSTEMS AND SENSORS",
  "DPF, EGR, Lambda, AdBlue и други": "DPF, EGR, Lambda, AdBlue and more",
  "Предлагаме софтуернни решения": "We offer software solutions.",
  "07 / АДАПТАЦИЯ И НАВИГАЦИЯ": "07 / ADAPTATION AND NAVIGATION",
  "Преоборудване и актуализации": "Configuration and updates",
  "Кодиране на американски автомобили към европейски настройки и корекция на светлините спрямо приложимите изисквания. Актуализация на навигационни карти до наличната последна версия и генериране на BMW FSC кодове.": "Converting US vehicle settings to European configurations and adjusting lights to applicable requirements. Updating navigation maps to the latest available version and generating BMW FSC codes.",
  "08 / РЕЗЕРВНИ ЧАСТИ": "08 / SPARE PARTS",
  "Продажба на резервни части": "Spare parts sales",
  "Резервни части за автомобили, камиони и земеделска и строителна техника. Свържи се с нас за наличност и съвместимост по модел.": "Spare parts for cars, trucks, agricultural and construction machinery. Contact us for availability and model compatibility.",
  "Не си сигурен коя услуга ти трябва?": "Not sure which service you need?",
  "Опиши ни случая": "Tell us about your case",
  "Камионът не може": "Can't your truck",
  "да стигне до сервиза?": "make it to the workshop?",
  "Уговаряме посещение на място за диагностика и техническа помощ на камиони, строителна и земеделска техника.": "We arrange on-site diagnostics and technical assistance for trucks, construction machinery and agricultural equipment.",
  "КАК ДА ЗАЯВИШ ПОСЕЩЕНИЕ": "HOW TO REQUEST A VISIT",
  "Изпрати ни четири неща.": "Send us four details.",
  "Местоположение": "Location",
  "Къде се намира машината и има ли безопасен достъп до нея.": "Where the machine is and whether it can be accessed safely.",
  "Тип и модел": "Type and model",
  "Камион, строителна или земеделска техника; марка, модел и година, ако са известни.": "Truck, construction or agricultural machinery; make, model and year if known.",
  "Симптом": "Symptoms",
  "Какво се е случило, кои лампи светят и има ли записани кодове за грешка.": "What happened, which warning lights are on and whether any fault codes are recorded.",
  "Кога е удобно": "Preferred time",
  "Ще уточним възможността и часа за посещение предварително.": "We will confirm availability and the visit time in advance.",
  "Завод Мебел,": "Zavod Mebel,",
  "северен портал": "North Gate",
  "Виж адресната карта": "View location map",
  "Виж адресната карта ↓": "View location map ↓",
  "Завод Мебел, северен портал": "Zavod Mebel, North Gate",
  "Базата ни е при северния портал на Завод Мебел.": "Our base is at the North Gate of Zavod Mebel.",
  ". Мобилните посещения се уточняват предварително според местоположението и вида на машината.": ". Mobile visits are arranged in advance based on the location and machine type.",
  "КАМИОНИ · СТРОИТЕЛНА · ЗЕМЕДЕЛСКА": "TRUCKS · CONSTRUCTION · AGRICULTURAL",
  "Изпрати ни": "Send us",
  "локацията и симптома.": "the location and symptoms.",
  "ПРЕДИ ДА ВЗЕМЕШ РЕШЕНИЕ": "TECHNICAL INSPECTION · BY APPOINTMENT",
  "Провери машината": "Technical inspection",
  "преди покупката.": "and diagnostics.",
  "Предварителен технически оглед и диагностика на автомобили, камиони, строителна и земеделска техника.": "Technical inspection and diagnostics for cars, trucks, construction and agricultural machinery.",
  "ПО-ИНФОРМИРАН ИЗБОР": "TECHNICAL ASSESSMENT",
  "Не разчитай само на обявата.": "Understand the machine's condition.",
  "Помагаме да прегледаш техническото състояние и наличната диагностична информация, преди да вземеш решение. Услугата се уговаря за конкретната машина и място.": "We assess the machine's condition and available diagnostic information. The inspection is arranged for a specific machine and location.",
  "Уговори оглед": "Book an inspection",
  "Заявка за оглед": "Request an inspection",
  "Технически оглед": "Technical inspection",
  "Проверка на видимото състояние и основни признаци за проблем.": "Check of visible condition and common signs of problems.",
  "Компютърна диагностика": "Computer diagnostics",
  "Проверка на наличните системи и кодове според автомобила или машината.": "Check of available systems and codes for the vehicle or machine.",
  "Обяснение на констатациите": "Review of findings",
  "Ще обсъдим установеното и какви допълнителни проверки може да са нужни.": "We will explain the findings and any additional checks that may be needed.",
  "Предварителна уговорка": "Advance booking",
  "Изпрати обявата, модела и местоположението. Ще уточним обхвата и възможността за оглед.": "Send the machine details and location. We will confirm the scope and availability of the inspection.",
  "Важно": "Important",
  "Огледът е техническа оценка към момента на проверката и не е гаранция за бъдещото състояние на машината.": "The inspection is a technical assessment at the time of the visit and does not guarantee the machine's future condition.",
  "SG DIAGNOSTIC SERVICE LTD · АДРЕСНА КАРТА": "SG DIAGNOSTIC SERVICE LTD · LOCATION",
  "Често задавани": "Frequently asked",
  "въпроси.": "questions.",
  "Подготовка за посещение, услуги и технически оглед преди покупка.": "Preparing for a visit, services and technical inspections.",
  "Как да заявя мобилно посещение?": "How do I request a mobile visit?",
  "Пиши ни във Facebook, WhatsApp или имейл. Изпрати местоположението, вида и модела на машината, както и кратко описание на проблема. Ще уточним възможностите и часа предварително.": "Contact us on Facebook, WhatsApp or by email. Send the location, machine type and model, and a short description of the problem. We will confirm availability and timing in advance.",
  "Каква техника обслужвате?": "What machinery do you service?",
  "Извършваме диагностика и технически услуги за автомобили, камиони, строителна и земеделска техника. За конкретен модел и услуга се свържи с нас предварително.": "We provide diagnostics and technical services for cars, trucks, construction and agricultural machinery. Contact us in advance about a specific model or service.",
  "Извършваме диагностика и технически услуги за камиони, строителна,земеделска техника и автомобили. За конкретен модел и услуга се свържи с нас предварително.": "We provide diagnostics and technical services for trucks, construction and agricultural machinery, and cars. Contact us in advance about a specific model or service.",
  "Може ли оглед преди покупка да се извърши на място?": "Can a technical inspection be done on site?",
  "Може ли технически оглед да се извърши на място?": "Can a technical inspection be done on site?",
  "Да, при предварителна уговорка можем да направим технически оглед и диагностика на автомобил, камион или техника преди покупка. Изпрати обявата и местоположението.": "Yes. By appointment, we can inspect and diagnose a car, truck or machine. Send us the machine details and location.",
  "Да, при предварителна уговорка можем да направим технически оглед и диагностика на автомобил, камион или техника.За повече инфорация се свържете с нас": "Yes. By appointment, we can inspect and diagnose a car, truck or machine. Contact us for more information.",
  "Какви софтуерни услуги извършвате?": "What software services do you offer?",
  "Предлагаме диагностика,софтуерни решения за DPF,AdBlue и EGR.Също извършваме Ремап/Чип Тунинг,Програмиране,обучение,кодиране и други.": "We offer diagnostics and software solutions for DPF, AdBlue and EGR. We also provide remapping/chip tuning, programming, adaptation, coding and more.",
  "Изключвате ли DPF, EGR, Lambda или AdBlue системи?": "Do you disable DPF, EGR, Lambda or AdBlue systems?",
  "Предлагаме диагностика и ремонт на системите за контрол на емисиите, както и възстановяване на правилната им работа. Не извършваме софтуерно изключване или заобикаляне на такива системи.": "We diagnose and repair emissions-control systems and restore their proper operation. We do not disable or bypass these systems in software.",
  "Къде обслужвате?": "Where do you provide service?",
  "Базата ни е при северния портал на Завод Мебел. Виж адресната карта. Мобилните посещения се уточняват предварително според местоположението и вида на машината.": "Our base is at the north gate of Zavod Mebel. View the location map. Mobile visits are arranged in advance based on location and machine type.",
  "Какви ремонтни части предлагате?": "What repair parts do you offer?",
  "ОЩЕ НЕЩО?": "ANYTHING ELSE?",
  "Питай ни директно.": "Ask us directly.",
  "Пиши ни ↗": "Message us ↗",
  "Разкажи ни": "Tell us",
  "какво ти е нужно.": "what you need.",
  "Изпрати запитване във Facebook, WhatsApp или имейл и ще уточним услугата, местоположението и възможността за посещение.": "Send an inquiry on Facebook, WhatsApp or by email. We will confirm the service, location and visit availability.",
  "СВЪРЖИ СЕ": "GET IN TOUCH",
  "Мобилна диагностика и технически услуги за автомобили, камиони, строителна и земеделска техника.": "Mobile diagnostics and technical services for cars, trucks, construction and agricultural machinery.",
  "ИМЕЙЛ": "EMAIL",
  "АДРЕС": "ADDRESS",
  "МОБИЛНИ ПОСЕЩЕНИЯ": "MOBILE VISITS",
  "С предварителна уговорка": "By appointment",
  "ЗА ПО-БЪРЗ ОТГОВОР": "FOR A FASTER RESPONSE",
  "Изпрати марка, модел, симптом и местоположение.": "Send the make, model, symptoms and location.",
  "Отвори в Google Maps": "Open in Google Maps",
  "Услуги — SG Diagnostic Service Ltd": "Services — SG Diagnostic Service Ltd",
  "Мобилен сервиз — SG Diagnostic Service Ltd": "Mobile service — SG Diagnostic Service Ltd",
  "Оглед преди покупка — SG Diagnostic Service Ltd": "Technical inspection and diagnostics — SG Diagnostic Service Ltd",
  "Въпроси и отговори — SG Diagnostic Service Ltd": "FAQ — SG Diagnostic Service Ltd",
  "Контакт — SG Diagnostic Service Ltd": "Contact — SG Diagnostic Service Ltd",
  "SG Diagnostic Service Ltd — Мобилна диагностика и сервиз": "SG Diagnostic Service Ltd — Mobile diagnostics and service",
  "SG Diagnostic Service Ltd предлага мобилна диагностика и технически услуги за земеделска и строителна техника, камиони и автомобили. Посещения по уговорка.": "SG Diagnostic Service Ltd provides mobile diagnostics and technical services for agricultural and construction machinery, trucks and cars. Visits by appointment.",
  "Основна навигация": "Main navigation",
  "Отвори менюто": "Open menu",
  "Затвори менюто": "Close menu",
  "Мобилен сервиз, диагностика и ремонт за камиони и тежка техника": "Mobile service, diagnostics and repairs for trucks and heavy machinery",
  "Мобилен сервиз за земеделска и строителна техника и камиони": "Mobile service for agricultural and construction machinery and trucks",
  "Мобилна диагностика и технически услуги за автомобили, камиони и земеделска и строителна техника. Посещения по уговорка.": "Mobile diagnostics and technical services for cars, trucks, agricultural and construction machinery. Visits by appointment.",
  "Диагностика, програмиране, ремонт на модули, климатични системи и допълнително оборудване за автомобили и техника.": "Diagnostics, programming, module repair, climate systems and additional equipment for vehicles and machinery.",
  "Диагностика, програмиране, ремонт на модули, климатични системи, допълнително оборудване и продажба на резервни части за автомобили и техника.": "Diagnostics, programming, module repair, climate systems, additional equipment and spare parts sales for vehicles and machinery.",
  "Мобилен сервиз и диагностика на камиони, строителна и земеделска техника с предварителна уговорка — SG Diagnostic Service Ltd.": "Mobile service and diagnostics for trucks, construction and agricultural machinery by appointment — SG Diagnostic Service Ltd.",
  "Предварителен технически оглед и диагностика преди покупка на автомобил, камион или строителна и земеделска техника — SG Diagnostic Service Ltd.": "Technical inspection and diagnostics for cars, trucks, construction and agricultural machinery — SG Diagnostic Service Ltd.",
  "Свържи се със SG Diagnostic Service Ltd на адрес Завод Мебел, северен портал, Southern Industrial Zone, 6006 Stara Zagora за мобилна диагностика и технически услуги.": "Contact SG Diagnostic Service Ltd at Zavod Mebel, North Gate, Southern Industrial Zone, 6006 Stara Zagora for mobile diagnostics and technical services."
};

const languageButton = document.createElement("button");
languageButton.className = "language-toggle notranslate";
languageButton.type = "button";
languageButton.setAttribute("translate", "no");
document.querySelector(".site-header")?.append(languageButton);

let currentLanguage = "bg";
try {
  currentLanguage = localStorage.getItem("sg-site-language") === "en" ? "en" : "bg";
} catch {}

const originalText = new WeakMap();
const originalAttributes = new WeakMap();
const translatedAttributes = ["aria-label", "alt", "title", "placeholder"];
const originalTitle = document.title;
const descriptionMeta = document.querySelector('meta[name="description"]');
const originalDescription = descriptionMeta?.content;

function translateTextNode(node) {
  if (!originalText.has(node)) originalText.set(node, node.nodeValue);
  const source = originalText.get(node);
  const leading = source.match(/^\s*/)?.[0] ?? "";
  const trailing = source.match(/\s*$/)?.[0] ?? "";
  const phrase = source.slice(leading.length, source.length - trailing.length);
  if (currentLanguage === "bg") {
    node.nodeValue = `${leading}${bulgarianText[phrase] ?? phrase}${trailing}`;
    return;
  }

  let translated = englishText[phrase];
  if (!translated) {
    const matches = Object.keys(englishText)
      .filter((key) => key.length > 3 && phrase.includes(key))
      .sort((a, b) => b.length - a.length);
    translated = phrase;
    matches.forEach((key) => {
      translated = translated.replaceAll(key, englishText[key]);
    });
  }
  node.nodeValue = `${leading}${translated ?? phrase}${trailing}`;
}

function translateAttribute(element, attribute) {
  if (!originalAttributes.has(element)) originalAttributes.set(element, {});
  const saved = originalAttributes.get(element);
  if (!(attribute in saved)) saved[attribute] = element.getAttribute(attribute);
  const source = saved[attribute];
  if (source) element.setAttribute(attribute, currentLanguage === "en" ? (englishText[source] ?? source) : source);
}

function translatePage() {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (!node.nodeValue.trim() || node.parentElement.closest(".language-toggle, script, style")) continue;
    translateTextNode(node);
  }

  document.querySelectorAll("[aria-label], [alt], [title], [placeholder]").forEach((element) => {
    if (!element.closest(".language-toggle")) translatedAttributes.forEach((attribute) => translateAttribute(element, attribute));
  });

  document.documentElement.lang = currentLanguage;
  document.title = currentLanguage === "en" ? (englishText[originalTitle] ?? originalTitle) : (bulgarianText[originalTitle] ?? originalTitle);
  if (descriptionMeta && originalDescription) descriptionMeta.content = currentLanguage === "en" ? (englishText[originalDescription] ?? originalDescription) : (bulgarianText[originalDescription] ?? originalDescription);

  const menuToggle = document.querySelector(".menu-toggle");
  if (menuToggle) {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-label", currentLanguage === "en" ? (isOpen ? "Close menu" : "Open menu") : (isOpen ? "Затвори менюто" : "Отвори менюто"));
  }

  languageButton.textContent = currentLanguage === "en" ? "БГ" : "EN";
  languageButton.setAttribute("aria-label", currentLanguage === "en" ? "Switch to Bulgarian" : "Switch to English");
  languageButton.title = languageButton.getAttribute("aria-label");
}

languageButton.addEventListener("click", () => {
  currentLanguage = currentLanguage === "bg" ? "en" : "bg";
  try {
    localStorage.setItem("sg-site-language", currentLanguage);
  } catch {}
  translatePage();
});

translatePage();

const translationObserver = new MutationObserver((mutations) => {
  if (currentLanguage !== "en") return;
  mutations.forEach((mutation) => mutation.addedNodes.forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE) translateTextNode(node);
    else if (node.nodeType === Node.ELEMENT_NODE) {
      const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) translateTextNode(walker.currentNode);
    }
  }));
});
translationObserver.observe(document.body, { childList: true, subtree: true });
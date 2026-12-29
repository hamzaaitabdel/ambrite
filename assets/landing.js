"use strict";

const translations = {
  fr: {
    pageTitle: "Ambrite — Appareil photo argentique pour iPhone",
    pageDescription: "Ambrite retrouve le rituel de la photographie argentique sur votre iPhone. Bientôt disponible sur l’App Store.",
    skip: "Aller au contenu",
    mainNavigation: "Navigation principale",
    home: "Accueil Ambrite",
    navCamera: "Appareil photo",
    navGallery: "Galerie",
    navHelp: "Aide",
    navPrivacy: "Confidentialité",
    language: "Langue",
    deviceLanguage: "Langue de l’appareil",
    heroTitle1: "L’argentique",
    heroTitle2: "sur votre iPhone.",
    heroDescription: "Choisissez une pellicule, chargez un rouleau et prenez 36 photos. Ambrite recrée le rituel de l’argentique sur l’appareil qui vous accompagne partout.",
    comingSoon: "Bientôt sur l’App Store",
    requiresIOS: "Nécessite iOS 17 ou version ultérieure",
    heroCameraAlt: "Appareil photo Ambrite avec molette de pellicule en laiton, déclencheur et viseur en direct",
    heroPhotoAlt: "Une aile d’avion vue par le hublot au coucher du soleil, avec la date en orange",
    heroCaption: "Aperçu de l’appareil et photo prise pendant le développement.",
    galleryTitle: "Dans notre pellicule.",
    galleryDescription: "Six photos de nos voyages en décembre, prises avec Ambrite pendant son développement.",
    selectPhoto: "Sélectionner une photo",
    bratislava: "Bratislava",
    vienna: "Vienne",
    photo310Alt: "Une étroite rue pavée, bordée de façades dorées et dominée par un clocher vert",
    photo270Alt: "Une église illuminée et son clocher pointu dans la nuit",
    photo365Alt: "Un tramway rouge traverse un pont métallique sous un ciel nuageux",
    photo407Alt: "Regard vers le ciel à travers une grande arche en pierre et une cour",
    photo366Alt: "Une église bleu pâle sous un ciel bleu et nuageux",
    photo373Alt: "Circulation et lampadaires le long d’une rue au crépuscule",
    previousPhoto: "Photo précédente",
    nextPhoto: "Photo suivante",
    galleryCaption: "Sélectionnez une image pour l’agrandir.",
    cameraTitle: "Avant et après le déclenchement.",
    cameraDescription: "Avec Ambrite, choisir une pellicule, prendre une photo et redécouvrir un rouleau font partie de la même expérience.",
    filmAlt: "Sélection de pellicules Ambrite présentant quatre simulations",
    filmTitle: "Choisir sa pellicule.",
    filmDescription: "30 rendus inspirés des pierres. Observez les couleurs et la lumière de chaque pellicule dans le viseur, avant même de prendre votre photo.",
    rollAlt: "Planche-contact Ambrite de 36 vues",
    rollTitle: "Garder son rouleau.",
    rollDescription: "Prenez 36 photos et retrouvez-les ensemble. Chaque image conserve le souvenir de la pellicule utilisée.",
    printAlt: "Photo dans Ambrite avec bordure papier et date",
    printTitle: "Créer un tirage.",
    printDescription: "Retouchez ou partagez une photo avec une bordure papier et la date. Choisissez un cadre à la hauteur du moment.",
    alsoInApp: "Également dans Ambrite",
    details: "Cinq formats d’image, des rendus argentiques en vidéo, un éditeur photo et neuf rendus d’objectifs de 13 à 120 mm, selon votre iPhone.",
    filmCredit1: "Simulations de pellicules GlassMeter par",
    filmCredit2: ", sous licence CC BY 4.0.",
    privacyTitle: "Votre appareil, à vous.",
    privacyDescription: "Vos photos et vidéos restent sur votre iPhone. Ambrite respecte votre vie privée et peut enregistrer des copies dans votre photothèque.",
    privacyLink: "Politique de confidentialité",
    noAccount: "Aucun compte requis",
    noAds: "Aucune publicité",
    noTracking: "Aucun suivi ni collecte de données",
    footerTitle: "Ambrite pour iPhone",
    supportLink: "Aide et contact",
    copyright: "© 2026 Ambrite",
    createdBy: "Créé par Hamza Ait Abdelouahab"
  },
  de: {
    pageTitle: "Ambrite — Filmkamera für iPhone",
    pageDescription: "Ambrite bringt das Ritual der Filmfotografie auf dein iPhone. Bald im App Store erhältlich.",
    skip: "Zum Inhalt springen",
    mainNavigation: "Hauptnavigation",
    home: "Ambrite Startseite",
    navCamera: "Kamera",
    navGallery: "Galerie",
    navHelp: "Hilfe",
    navPrivacy: "Datenschutz",
    language: "Sprache",
    deviceLanguage: "Gerätesprache verwenden",
    heroTitle1: "Eine Filmkamera",
    heroTitle2: "für dein iPhone.",
    heroDescription: "Wähle einen Film, lade eine Rolle und mache 36 Aufnahmen. Ambrite bringt das vertraute Ritual der Filmfotografie auf die Kamera, die du immer dabeihast.",
    comingSoon: "Bald im App Store",
    requiresIOS: "Erfordert iOS 17 oder neuer",
    heroCameraAlt: "Ambrite-Kamera mit Filmrad aus Messing, Auslöser und Live-Sucher",
    heroPhotoAlt: "Eine Flugzeugtragfläche durch das Fenster im Sonnenuntergang, mit orangefarbenem Datum",
    heroCaption: "Kameravorschau und Foto aus der Entwicklungsphase.",
    galleryTitle: "Aus unserer Filmrolle.",
    galleryDescription: "Sechs Aufnahmen von unseren Reisen im Dezember, fotografiert mit Ambrite während der Entwicklung.",
    selectPhoto: "Foto auswählen",
    bratislava: "Bratislava",
    vienna: "Wien",
    photo310Alt: "Eine schmale Kopfsteinpflasterstraße zwischen goldfarbenen Häusern mit einem grünen Kirchturm",
    photo270Alt: "Eine beleuchtete Kirche mit spitzem Turm vor dem Nachthimmel",
    photo365Alt: "Eine rote Straßenbahn auf einer Stahlbrücke unter bewölktem Himmel",
    photo407Alt: "Blick nach oben durch einen großen Steinbogen und Innenhof",
    photo366Alt: "Eine hellblaue Kirche unter einem wolkigen blauen Himmel",
    photo373Alt: "Verkehr und Straßenlaternen entlang einer Stadtstraße in der Dämmerung",
    previousPhoto: "Vorheriges Foto",
    nextPhoto: "Nächstes Foto",
    galleryCaption: "Wähle ein Bild aus, um es zu vergrößern.",
    cameraTitle: "Vor und nach dem Auslösen.",
    cameraDescription: "Mit Ambrite gehören die Wahl des Films, die Aufnahme und der Blick zurück auf eine Rolle zum selben Erlebnis.",
    filmAlt: "Filmauswahl in Ambrite mit vier Filmsimulationen",
    filmTitle: "Wähle deinen Film.",
    filmDescription: "30 Filmlooks, benannt nach Steinen. Sieh schon im Sucher, wie jeder Film Farben und Licht wiedergibt, bevor du fotografierst.",
    rollAlt: "Kontaktbogen in Ambrite mit 36 Bildern",
    rollTitle: "Bewahre deine Rolle.",
    rollDescription: "Mache 36 Aufnahmen und betrachte sie zusammen. Jedes Bild merkt sich, auf welchem Film es aufgenommen wurde.",
    printAlt: "Foto in Ambrite mit Papierrand und Datum",
    printTitle: "Gestalte einen Abzug.",
    printDescription: "Bearbeite oder teile Fotos mit Papierrand und Datum. Gib dem Bild einen Rahmen, der zum Moment passt.",
    alsoInApp: "Auch in Ambrite",
    details: "Fünf Bildformate, Filmlooks für Videos, ein Fotoeditor und neun Objektivlooks von 13 bis 120 mm, je nach iPhone.",
    filmCredit1: "Filmsimulationen von GlassMeter von",
    filmCredit2: ", lizenziert unter CC BY 4.0.",
    privacyTitle: "Deine eigene Kamera.",
    privacyDescription: "Deine Fotos und Videos bleiben auf deinem iPhone. Ambrite schützt deine Privatsphäre, mit optionalen Kopien in deiner Fotomediathek.",
    privacyLink: "Datenschutzerklärung",
    noAccount: "Kein Konto erforderlich",
    noAds: "Keine Werbung",
    noTracking: "Kein Tracking oder Datensammeln",
    footerTitle: "Ambrite für iPhone",
    supportLink: "Hilfe und Kontakt",
    copyright: "© 2026 Ambrite",
    createdBy: "Erstellt von Hamza Ait Abdelouahab"
  },
  ar: {
    pageTitle: "Ambrite — كاميرا بطابع الفيلم للآيفون",
    pageDescription: "استمتع بطقوس التصوير الفيلمي على الآيفون مع Ambrite. قريبًا على App Store.",
    skip: "الانتقال إلى المحتوى",
    mainNavigation: "التنقل الرئيسي",
    home: "الصفحة الرئيسية لـ Ambrite",
    navCamera: "الكاميرا",
    navGallery: "المعرض",
    navHelp: "المساعدة",
    navPrivacy: "الخصوصية",
    language: "اللغة",
    deviceLanguage: "استخدام لغة الجهاز",
    heroTitle1: "كاميرا بطابع الفيلم",
    heroTitle2: "على الآيفون.",
    heroDescription: "اختر فيلمًا، وحمّل لفة، والتقط ٣٦ صورة. يعيد Ambrite متعة التصوير الفيلمي إلى الكاميرا التي ترافقك أينما ذهبت.",
    comingSoon: "قريبًا على App Store",
    requiresIOS: "يتطلب iOS 17 أو أحدث",
    heroCameraAlt: "كاميرا Ambrite مع قرص نحاسي لاختيار الفيلم وزر الالتقاط ومعاينة حية",
    heroPhotoAlt: "جناح طائرة من نافذة عند غروب الشمس، مع ختم تاريخ برتقالي",
    heroCaption: "معاينة الكاميرا وصورة التُقطت أثناء تطوير التطبيق.",
    galleryTitle: "من لفة الصور.",
    galleryDescription: "ست صور من رحلاتنا في ديسمبر، التقطناها باستخدام Ambrite أثناء تطويره.",
    selectPhoto: "اختر صورة",
    bratislava: "براتيسلافا",
    vienna: "فيينا",
    photo310Alt: "شارع ضيق مرصوف بالحجارة بين مبانٍ ذهبية الألوان وبرج كنيسة أخضر",
    photo270Alt: "كنيسة مضاءة ببرج مدبب أمام سماء الليل",
    photo365Alt: "ترام أحمر يعبر جسرًا فولاذيًا تحت سماء غائمة",
    photo407Alt: "نظرة نحو السماء من خلال قوس حجري كبير وفناء",
    photo366Alt: "كنيسة زرقاء فاتحة تحت سماء زرقاء تغطيها الغيوم",
    photo373Alt: "حركة المرور وأضواء الشوارع في المدينة عند الغسق",
    previousPhoto: "الصورة السابقة",
    nextPhoto: "الصورة التالية",
    galleryCaption: "اختر إحدى اللقطات لمشاهدة الصورة بحجم أكبر.",
    cameraTitle: "قبل الالتقاط وبعده.",
    cameraDescription: "مع Ambrite، يصبح اختيار الفيلم والتقاط الصورة والعودة إلى اللفة جزءًا من تجربة واحدة.",
    filmAlt: "واجهة اختيار الفيلم في Ambrite تعرض أربعة تأثيرات مختلفة",
    filmTitle: "اختر فيلمك.",
    filmDescription: "٣٠ تأثيرًا بأسماء مستوحاة من الأحجار. شاهد كيف يعكس كل فيلم الألوان والضوء في معاينة الكاميرا قبل التقاط الصورة.",
    rollAlt: "لوحة معاينة اللفة في Ambrite وتضم ٣٦ لقطة",
    rollTitle: "احتفظ بلفتك.",
    rollDescription: "التقط ٣٦ صورة واسترجعها معًا. تحتفظ كل صورة بمعلومات الفيلم الذي استخدمته عند التقاطها.",
    printAlt: "صورة في Ambrite بإطار ورقي وتاريخ",
    printTitle: "صمّم طبعتك.",
    printDescription: "عدّل صورك أو شاركها بإطار ورقي وتاريخ الالتقاط. اختر إطارًا يناسب اللحظة.",
    alsoInApp: "المزيد في Ambrite",
    details: "خمسة تنسيقات للصور، وتأثيرات الفيلم في الفيديو، ومحرّر للصور، وتسعة تأثيرات للعدسات من ١٣ إلى ١٢٠ مم بحسب جهازك.",
    filmCredit1: "تأثيرات الفيلم من GlassMeter، من تطوير",
    filmCredit2: "، بترخيص CC BY 4.0.",
    privacyTitle: "كاميرا تخصّك وحدك.",
    privacyDescription: "تبقى صورك ومقاطع الفيديو على الآيفون الخاص بك. صُمّم Ambrite ليحافظ على خصوصيتك، مع إمكانية حفظ نسخ في مكتبة الصور.",
    privacyLink: "سياسة الخصوصية",
    noAccount: "لا حاجة إلى حساب",
    noAds: "بدون إعلانات",
    noTracking: "بدون تتبّع أو جمع بيانات",
    footerTitle: "Ambrite للآيفون",
    supportLink: "المساعدة والتواصل",
    copyright: "© ٢٠٢٦ Ambrite",
    createdBy: "من تطوير حمزة آيت عبد الوهاب"
  }
};

const textTargets = Array.from(document.querySelectorAll("[data-i18n]"));
const altTargets = Array.from(document.querySelectorAll("[data-i18n-alt]"));
const ariaTargets = Array.from(document.querySelectorAll("[data-i18n-aria]"));
const descriptionMeta = document.querySelector('meta[name="description"]');

translations.en = {
  pageTitle: document.title,
  pageDescription: descriptionMeta.content
};
for (const element of textTargets) {
  translations.en[element.dataset.i18n] = element.textContent;
}
for (const element of altTargets) {
  translations.en[element.dataset.i18nAlt] = element.alt;
}
for (const element of ariaTargets) {
  translations.en[element.dataset.i18nAria] = element.getAttribute("aria-label");
}

const supported = ["en", "fr", "de", "ar"];
const locales = { en: "en-GB", fr: "fr-FR", de: "de-DE", ar: "ar" };
const preferenceKey = "ambrite-language";
const languagePicker = document.getElementById("site-language");
const frames = Array.from(document.querySelectorAll(".frame"));
const selectedPhoto = document.getElementById("selected-photo");
const locationLabel = document.getElementById("photo-location");
const dateLabel = document.getElementById("photo-date");
let currentIndex = 0;
let currentLanguage = "en";

// Browser language lists are in preference order. Regional variants share the same translation.
function deviceLanguage() {
  const preferredLanguages = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const locale of preferredLanguages) {
    const baseLanguage = locale?.toLowerCase().split("-")[0];
    if (supported.includes(baseLanguage)) {
      return baseLanguage;
    }
  }
  return "en";
}

function storedLanguage() {
  try {
    const saved = localStorage.getItem(preferenceKey);
    return supported.includes(saved) ? saved : null;
  } catch {
    return null;
  }
}

function saveLanguage(language) {
  try {
    if (language === "device") {
      localStorage.removeItem(preferenceKey);
    } else {
      localStorage.setItem(preferenceKey, language);
    }
  } catch {
    // The selection still works during this visit if storage is unavailable.
  }
}

function selectFrame(index) {
  currentIndex = (index + frames.length) % frames.length;
  const frame = frames[currentIndex];
  frames.forEach((item, position) => {
    item.setAttribute("aria-pressed", String(position === currentIndex));
  });
  const image = frame.querySelector("img");
  selectedPhoto.src = frame.dataset.src;
  selectedPhoto.alt = image.alt;
  locationLabel.textContent = translations[currentLanguage][frame.dataset.city];
  dateLabel.textContent = new Intl.DateTimeFormat(locales[currentLanguage], {
    day: "numeric",
    month: "long",
    year: "numeric",
    calendar: "gregory",
    timeZone: "UTC"
  }).format(new Date(frame.dataset.date));
}

function applyLanguage(language) {
  currentLanguage = supported.includes(language) ? language : "en";
  const strings = translations[currentLanguage];
  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = currentLanguage === "ar" ? "rtl" : "ltr";
  document.title = strings.pageTitle;
  descriptionMeta.content = strings.pageDescription;
  languagePicker.value = currentLanguage;

  for (const element of textTargets) {
    element.textContent = strings[element.dataset.i18n] ?? translations.en[element.dataset.i18n];
  }
  for (const element of altTargets) {
    element.alt = strings[element.dataset.i18nAlt] ?? translations.en[element.dataset.i18nAlt];
  }
  for (const element of ariaTargets) {
    element.setAttribute("aria-label", strings[element.dataset.i18nAria] ?? translations.en[element.dataset.i18nAria]);
  }
  selectFrame(currentIndex);
}

let chosenLanguage = storedLanguage();
languagePicker.addEventListener("change", () => {
  const selection = languagePicker.value;
  chosenLanguage = selection === "device" ? null : selection;
  saveLanguage(selection);
  applyLanguage(chosenLanguage ?? deviceLanguage());
});
window.addEventListener("languagechange", () => {
  if (!chosenLanguage) applyLanguage(deviceLanguage());
});

frames.forEach((frame, index) => {
  frame.addEventListener("click", () => selectFrame(index));
});
document.getElementById("previous-photo").addEventListener("click", () => selectFrame(currentIndex - 1));
document.getElementById("next-photo").addEventListener("click", () => selectFrame(currentIndex + 1));

applyLanguage(chosenLanguage ?? deviceLanguage());

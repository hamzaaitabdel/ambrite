"use strict";

const translations = {
  fr: {
    pageTitle: "Ambrite — Appareil photo argentique pour iPhone",
    pageDescription: "Ambrite, le plaisir de la photo argentique sur votre iPhone. Bientôt sur l’App Store.",
    skip: "Aller au contenu",
    mainNavigation: "Navigation principale",
    home: "Accueil d’Ambrite",
    navCamera: "Appareil photo",
    navGallery: "Galerie",
    navHelp: "Aide",
    navPrivacy: "Confidentialité",
    language: "Langue",
    deviceLanguage: "Langue de l’appareil",
    heroTitle1: "L’argentique",
    heroTitle2: "sur votre iPhone.",
    heroDescription: "Choisissez une pellicule, chargez-la et prenez 36 photos. Ambrite ramène le plaisir de l’argentique sur l’appareil que vous avez toujours sur vous.",
    comingSoon: "Bientôt sur l’App Store",
    requiresIOS: "Nécessite iOS 17 ou une version ultérieure",
    heroCameraAlt: "Appareil photo Ambrite avec molette de pellicule en laiton, déclencheur et viseur en direct",
    heroPhotoAlt: "Une aile d’avion vue par le hublot au coucher du soleil, avec la date en orange",
    heroCaption: "Aperçu de l’app et photo prise pendant son développement.",
    galleryTitle: "Dans notre pellicule.",
    galleryDescription: "Six photos de nos voyages de décembre, prises avec Ambrite pendant que nous le développions.",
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
    galleryCaption: "Choisissez une photo pour la voir en grand.",
    cameraTitle: "Avant et après le déclic.",
    cameraDescription: "Choisir une pellicule, prendre une photo, revoir toute la planche-contact : avec Ambrite, tout se suit naturellement.",
    filmAlt: "Sélection de pellicules Ambrite présentant quatre simulations",
    filmTitle: "Choisissez votre pellicule.",
    filmDescription: "30 rendus qui portent des noms de pierres. Le viseur vous montre les couleurs et la lumière de chaque pellicule avant même de déclencher.",
    rollAlt: "Planche-contact Ambrite de 36 vues",
    rollTitle: "Toute la pellicule d’un coup d’œil.",
    rollDescription: "Prenez 36 photos et retrouvez-les sur une même planche-contact. Chaque image garde le nom de sa pellicule.",
    printAlt: "Photo dans Ambrite avec bordure papier et date",
    printTitle: "Comme un tirage papier.",
    printDescription: "Retouchez votre photo ou partagez-la avec une bordure papier et sa date.",
    alsoInApp: "Également dans Ambrite",
    details: "Cinq formats d’image, le rendu argentique aussi en vidéo, un éditeur photo et neuf rendus d’objectifs de 13 à 120 mm, selon votre iPhone.",
    filmCredit1: "Simulations de pellicules GlassMeter par",
    filmCredit2: ", sous licence CC BY 4.0.",
    privacyTitle: "Un appareil rien qu’à vous.",
    privacyDescription: "Vos photos et vidéos restent sur votre iPhone. Si vous le souhaitez, Ambrite en enregistre aussi une copie dans Photos.",
    privacyLink: "Politique de confidentialité",
    noAccount: "Pas de compte à créer",
    noAds: "Pas de publicité",
    noTracking: "Ni suivi, ni collecte de données",
    footerTitle: "Ambrite pour iPhone",
    supportLink: "Aide et contact",
    copyright: "© 2026 Ambrite",
    createdBy: "Créé par Hamza Ait Abdelouahab"
  },
  de: {
    pageTitle: "Ambrite — Analogkamera für dein iPhone",
    pageDescription: "Ambrite bringt das Gefühl analoger Fotografie auf dein iPhone. Bald im App Store.",
    skip: "Zum Inhalt springen",
    mainNavigation: "Hauptnavigation",
    home: "Ambrite-Startseite",
    navCamera: "Kamera",
    navGallery: "Galerie",
    navHelp: "Hilfe",
    navPrivacy: "Datenschutz",
    language: "Sprache",
    deviceLanguage: "Gerätesprache",
    heroTitle1: "Analogkamera",
    heroTitle2: "für dein iPhone.",
    heroDescription: "Such dir einen Film aus, leg ihn ein und mach 36 Bilder. Ambrite bringt das Gefühl analoger Fotografie auf die Kamera, die du immer dabeihast.",
    comingSoon: "Bald im App Store",
    requiresIOS: "Ab iOS 17",
    heroCameraAlt: "Ambrite-Kamera mit Filmrad aus Messing, Auslöser und Live-Sucher",
    heroPhotoAlt: "Blick aus dem Flugzeugfenster auf die Tragfläche bei Sonnenuntergang, mit orangefarbenem Datum",
    heroCaption: "Die App und ein Foto aus der Entwicklungszeit.",
    galleryTitle: "Unterwegs fotografiert.",
    galleryDescription: "Sechs Bilder von unseren Reisen im Dezember, aufgenommen mit Ambrite, als wir noch daran gebaut haben.",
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
    galleryCaption: "Tippe auf ein Bild, um es größer zu sehen.",
    cameraTitle: "Vor und nach dem Auslösen.",
    cameraDescription: "Film aussuchen, fotografieren, alle Bilder zusammen ansehen: Bei Ambrite gehört das zusammen.",
    filmAlt: "Filmauswahl in Ambrite mit vier Filmsimulationen",
    filmTitle: "Such dir einen Film aus.",
    filmDescription: "30 Filmlooks, benannt nach Steinen. Schon im Sucher siehst du, wie jeder Film Farben und Licht wiedergibt.",
    rollAlt: "Kontaktbogen in Ambrite mit 36 Bildern",
    rollTitle: "Der ganze Film auf einen Blick.",
    rollDescription: "Mach 36 Bilder und sieh sie dir zusammen auf dem Kontaktbogen an. Bei jedem Bild steht, mit welchem Film es entstanden ist.",
    printAlt: "Foto in Ambrite mit Papierrand und Datum",
    printTitle: "Wie ein echter Abzug.",
    printDescription: "Bearbeite dein Foto oder teile es mit Papierrand und Datum.",
    alsoInApp: "Außerdem in Ambrite",
    details: "Fünf Bildformate, Filmlooks auch für Videos, Bildbearbeitung und neun Objektivlooks von 13 bis 120 mm, je nach iPhone.",
    filmCredit1: "Filmsimulationen: GlassMeter von",
    filmCredit2: ", lizenziert unter CC BY 4.0.",
    privacyTitle: "Eine Kamera nur für dich.",
    privacyDescription: "Deine Fotos und Videos bleiben auf deinem iPhone. Wenn du möchtest, legt Ambrite auch Kopien in Fotos ab.",
    privacyLink: "Datenschutzerklärung",
    noAccount: "Kein Konto nötig",
    noAds: "Keine Werbung",
    noTracking: "Kein Tracking, keine Datensammlung",
    footerTitle: "Ambrite für iPhone",
    supportLink: "Hilfe und Kontakt",
    copyright: "© 2026 Ambrite",
    createdBy: "Entwickelt von Hamza Ait Abdelouahab"
  },
  ar: {
    pageTitle: "Ambrite — كاميرا فيلمية للآيفون",
    pageDescription: "يعيد إليك Ambrite متعة التصوير بالفيلم على الآيفون. قريبًا على App Store.",
    skip: "انتقل إلى المحتوى",
    mainNavigation: "القائمة الرئيسية",
    home: "الصفحة الرئيسية لـ Ambrite",
    navCamera: "الكاميرا",
    navGallery: "المعرض",
    navHelp: "المساعدة",
    navPrivacy: "الخصوصية",
    language: "اللغة",
    deviceLanguage: "لغة الجهاز",
    heroTitle1: "كاميرا فيلمية",
    heroTitle2: "على الآيفون",
    heroDescription: "اختر فيلمًا، ركّبه في الكاميرا، والتقط 36 صورة. يعيد إليك Ambrite متعة التصوير بالفيلم، بالكاميرا التي لا تفارقك.",
    comingSoon: "قريبًا على App Store",
    requiresIOS: "يتطلب iOS 17 أو إصدارًا أحدث",
    heroCameraAlt: "كاميرا Ambrite: حلقة نحاسية لاختيار الفيلم، وزر التصوير، ومعاينة مباشرة",
    heroPhotoAlt: "جناح طائرة من النافذة عند الغروب، وعلى الصورة تاريخ التقاطها باللون البرتقالي",
    heroCaption: "واجهة التطبيق، وصورة التقطناها أثناء تطويره.",
    galleryTitle: "بعدستنا",
    galleryDescription: "ست صور من رحلاتنا في ديسمبر، التقطناها بتطبيق Ambrite أثناء تطويره.",
    selectPhoto: "اختر صورة",
    bratislava: "براتيسلافا",
    vienna: "فيينا",
    photo310Alt: "زقاق مرصوف بالحجارة بين مبانٍ ذهبية اللون، وفي آخره برج كنيسة أخضر",
    photo270Alt: "كنيسة مضاءة ذات برج مدبب في الليل",
    photo365Alt: "ترام أحمر يعبر جسرًا معدنيًا تحت سماء غائمة",
    photo407Alt: "السماء كما تظهر من داخل فناء، عبر قوس حجري كبير",
    photo366Alt: "كنيسة بلون أزرق فاتح تحت سماء زرقاء فيها غيوم",
    photo373Alt: "سيارات وأضواء على طريق في المدينة عند الغسق",
    previousPhoto: "الصورة السابقة",
    nextPhoto: "الصورة التالية",
    galleryCaption: "اختر صورة لتراها بحجم أكبر.",
    cameraTitle: "قبل اللقطة وبعدها",
    cameraDescription: "تختار الفيلم، تلتقط الصورة، ثم تعود إلى صورك كلها: تجربة واحدة من البداية إلى النهاية.",
    filmAlt: "صفحة اختيار الفيلم في Ambrite وفيها أربعة أفلام",
    filmTitle: "اختر فيلمك",
    filmDescription: "30 فيلمًا بأسماء أحجار، ولكل فيلم ألوانه وطابعه. شاهد النتيجة على الشاشة قبل أن تلتقط الصورة.",
    rollAlt: "صفحة في Ambrite تعرض لقطات الفيلم الـ36 معًا",
    rollTitle: "الفيلم كله أمامك",
    rollDescription: "التقط 36 صورة ثم شاهدها معًا في صفحة واحدة. ومع كل صورة تجد اسم الفيلم الذي التُقطت به.",
    printAlt: "صورة في Ambrite بإطار ورقي وتاريخ الالتقاط",
    printTitle: "كأنها صورة مطبوعة",
    printDescription: "عدّل صورتك، أو شاركها بإطار ورقي يحمل تاريخ التقاطها.",
    alsoInApp: "وفي Ambrite أيضًا",
    details: "خمسة مقاسات للصور، وطابع الفيلم في الفيديو أيضًا، وأدوات لتعديل الصور، وطابع تسع عدسات من 13 إلى 120 مم، بحسب طراز الآيفون.",
    filmCredit1: "محاكاة الأفلام من GlassMeter، من تطوير",
    filmCredit2: "، بموجب رخصة CC BY 4.0.",
    privacyTitle: "كاميرا تخصّك وحدك",
    privacyDescription: "تبقى صورك وفيديوهاتك على جهازك. وإن أردت، يحفظ Ambrite نسخًا منها في تطبيق الصور أيضًا.",
    privacyLink: "سياسة الخصوصية",
    noAccount: "لا حاجة إلى حساب",
    noAds: "بلا إعلانات",
    noTracking: "بلا تتبّع ولا جمع للبيانات",
    footerTitle: "Ambrite للآيفون",
    supportLink: "المساعدة والتواصل",
    copyright: "© 2026 Ambrite",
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
const locales = { en: "en-GB", fr: "fr-FR", de: "de-DE", ar: "ar-u-nu-latn" };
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

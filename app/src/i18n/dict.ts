export const LANGS = ["fr", "ar", "en"] as const;
export type Lang = (typeof LANGS)[number];
export const isLang = (l: string): l is Lang => (LANGS as readonly string[]).includes(l);
export const LANG_LABEL: Record<Lang, string> = { fr: "FR", ar: "العربية", en: "EN" };

type T = {
  nav: { models: string; work: string; about: string; contact: string; start: string };
  hero: { tag: string; h1a: string; h1hl: string; h1b: string; lead: string; cta: string; wa: string };
  demo: { assistant: string; m1: string; m2: string; m3: string; m4: string; pvTag: string; pvTitle: string; pvText: string; pvCta: string; pvItems: [string, string, string] };
  models: { title: string; sub: string; go: string; names: Record<"agency" | "restaurant" | "clinic" | "shop", string> };
  work: { title: string; sub: string; see: string; goodflyType: string; goodflyTags: string[]; pfType: string; pfTags: string[] };
  badges: { title: string; sub: string; verify: string };
  steps: { title: string; sub: string; items: [string, string][] };
  end: { title: string; sub: string; cta: string };
  about: { title: string; lead: string; storyTitle: string; story: string[]; valuesTitle: string; values: [string, string][]; cta: string };
  form: { intro: string; name: string; tagline: string; taglineHint: string; about: string; services: string; servicesHint: string; phone: string; address: string; send: string;
    errors: Record<"template" | "name" | "phone" | "limit" | "server", string> };
  merci: { title: string; hl: string; text: string; wa: string; waMsg: string };
  footer: { rights: string };
};

export const DICT: Record<Lang, T> = {
  fr: {
    nav: { models: "Modèles", work: "Réalisations", about: "Qui sommes-nous", contact: "Contact", start: "Commencer" },
    hero: { tag: "Sites web pour les commerces au Maroc", h1a: "Parlez-nous de vous.", h1hl: "Votre site", h1b: "est prêt.",
      lead: "Choisissez un modèle, répondez à quelques questions sur votre activité, et nous construisons votre site professionnel en 48 heures.",
      cta: "Choisir un modèle", wa: "Écrire sur WhatsApp" },
    demo: { assistant: "Assistant", m1: "Bonjour ! Quel est le nom de votre agence, et que proposez-vous surtout ?", m2: "Atlas Voyages, Casablanca. Surtout la Omra et le Hajj.",
      m3: "Parfait. Vous préférez un style sérieux et classique, ou moderne ?", m4: "Classique, avec des couleurs chaudes.",
      pvTag: "AGENCE DE VOYAGE · CASABLANCA", pvTitle: "Omra et Hajj, en confiance depuis 2009.", pvText: "Visas, vols, hôtel près du Haram. On s'occupe de tout.",
      pvCta: "Écrire sur WhatsApp", pvItems: ["Omra", "Hajj 2027", "Voyages"] },
    models: { title: "Choisissez votre modèle.", sub: "Chaque modèle s'adapte à votre activité : couleurs, textes, services.", go: "Commencer →",
      names: { agency: "Agence de voyage", restaurant: "Restaurant / Café", clinic: "Cabinet (médecin, avocat…)", shop: "Boutique" } },
    work: { title: "Nos réalisations.", sub: "De vrais projets, en ligne aujourd'hui.", see: "Voir le site →",
      goodflyType: "Agence de voyage · Rabat-Salé", goodflyTags: ["Français et arabe", "Demandes de réservation", "Espace agence", "Bouton WhatsApp"],
      pfType: "Portfolio · développeur", pfTags: ["Animation en direct", "Projets et certifications", "Testé sur iPhone et Android"] },
    badges: { title: "Certifiés par Anthropic.", sub: "Formations officielles Claude Academy, vérifiables en un clic.", verify: "Vérifier →" },
    steps: { title: "3 étapes, c'est tout.", sub: "Aucune connaissance technique nécessaire.",
      items: [["Choisissez un modèle", "Agence, restaurant, cabinet ou boutique."], ["Parlez-nous de vous", "Nom, services, couleurs, et l'image que vous voulez donner."], ["Votre site en ligne", "En 48 heures, avec un bouton WhatsApp pour vos clients."]] },
    end: { title: "Vos clients vous cherchent déjà.", sub: "Chaque jour sans site, ils vont chez quelqu'un d'autre.", cta: "Créer mon site" },
    about: { title: "Qui sommes-nous", lead: "Un studio web marocain qui construit des sites rapides, sûrs et faciles à gérer pour les petits commerces.",
      storyTitle: "Notre histoire", story: ["Tout a commencé avec GoodFly, l'agence de voyage familiale : il lui fallait un vrai site, en français et en arabe, avec des demandes de réservation et un espace pour l'équipe.", "Nous l'avons construit avec les mêmes outils que les grandes équipes : tests automatiques, sécurité dans la base de données, et l'IA de Claude pour aller plus vite sans couper dans la qualité.", "Aujourd'hui, nous proposons la même chose à tous les commerces qui n'ont ni le temps ni le budget d'une grande agence."],
      valuesTitle: "Ce qui compte pour nous", values: [["Rapide", "Votre site en ligne en 48 heures, pas en 3 mois."], ["Sûr", "Formulaires protégés, données chiffrées, sauvegardes."], ["Proche", "On se parle sur WhatsApp, en darija, en français ou en anglais."]],
      cta: "Commencer mon site" },
    form: { intro: "Remplissez ces informations. Nous construisons votre site et vous l'envoyons sur WhatsApp.", name: "Nom de votre activité", tagline: "Phrase courte", taglineHint: "ex : « La Omra en toute sérénité »",
      about: "À propos de votre activité", services: "Services", servicesHint: "un par ligne", phone: "Téléphone / WhatsApp", address: "Adresse", send: "Envoyer",
      errors: { template: "Ce modèle n'existe pas.", name: "Écrivez le nom de votre activité.", phone: "Numéro invalide (ex : 0612345678).", limit: "Trop de demandes. Réessayez dans 10 minutes ou écrivez-nous sur WhatsApp.", server: "Un problème de notre côté. Réessayez, ou écrivez-nous sur WhatsApp." } },
    merci: { title: "Nous avons reçu", hl: "votre demande", text: "Nous vous envoyons votre site sur WhatsApp. Vous voulez ajouter quelque chose ? Écrivez-nous.", wa: "Écrire sur WhatsApp", waMsg: "Bonjour, j'ai envoyé une demande de site" },
    footer: { rights: "Tous droits réservés." },
  },
  ar: {
    nav: { models: "النماذج", work: "أعمالنا", about: "من نحن", contact: "اتصل بنا", start: "ابدأ" },
    hero: { tag: "مواقع إلكترونية للمحلات في المغرب", h1a: "حدّثنا عنك.", h1hl: "موقعك", h1b: "جاهز.",
      lead: "اختر نموذجاً، أجب على بعض الأسئلة عن نشاطك، ونبني لك موقعاً احترافياً في 48 ساعة.",
      cta: "اختر نموذجاً", wa: "راسلنا على واتساب" },
    demo: { assistant: "المساعد", m1: "مرحباً! ما اسم وكالتك، وما الذي تقدمونه أكثر؟", m2: "أطلس للأسفار، الدار البيضاء. العمرة والحج أكثر.",
      m3: "ممتاز. هل تفضل أسلوباً كلاسيكياً جاداً أم عصرياً؟", m4: "كلاسيكي، بألوان دافئة.",
      pvTag: "وكالة أسفار · الدار البيضاء", pvTitle: "العمرة والحج، بثقة منذ 2009.", pvText: "التأشيرة، الطيران، فندق قرب الحرم. نهتم بكل شيء.",
      pvCta: "راسلنا على واتساب", pvItems: ["العمرة", "حج 2027", "رحلات"] },
    models: { title: "اختر نموذجك.", sub: "كل نموذج يتكيف مع نشاطك: الألوان، النصوص، الخدمات.", go: "ابدأ ←",
      names: { agency: "وكالة أسفار", restaurant: "مطعم / مقهى", clinic: "عيادة أو مكتب", shop: "متجر" } },
    work: { title: "أعمالنا.", sub: "مشاريع حقيقية، متاحة الآن على الإنترنت.", see: "زر الموقع ←",
      goodflyType: "وكالة أسفار · الرباط-سلا", goodflyTags: ["الفرنسية والعربية", "طلبات الحجز", "فضاء الوكالة", "زر واتساب"],
      pfType: "معرض أعمال · مطوّر", pfTags: ["رسوم متحركة حية", "مشاريع وشهادات", "مُختبر على آيفون وأندرويد"] },
    badges: { title: "شهادات من Anthropic.", sub: "تكوينات رسمية من Claude Academy، يمكن التحقق منها بنقرة.", verify: "تحقق ←" },
    steps: { title: "3 خطوات، وهذا كل شيء.", sub: "لا تحتاج أي معرفة تقنية.",
      items: [["اختر نموذجاً", "وكالة، مطعم، عيادة أو متجر."], ["حدّثنا عنك", "الاسم، الخدمات، الألوان، والصورة التي تريدها."], ["موقعك على الإنترنت", "في 48 ساعة، مع زر واتساب لزبائنك."]] },
    end: { title: "زبائنك يبحثون عنك الآن.", sub: "كل يوم بدون موقع، يذهبون إلى غيرك.", cta: "أنشئ موقعي" },
    about: { title: "من نحن", lead: "استوديو مغربي يبني مواقع سريعة وآمنة وسهلة التسيير للمحلات الصغيرة.",
      storyTitle: "قصتنا", story: ["بدأ كل شيء مع GoodFly، وكالة الأسفار العائلية: كانت تحتاج موقعاً حقيقياً بالفرنسية والعربية، مع طلبات الحجز وفضاء للفريق.", "بنيناه بنفس أدوات الفرق الكبيرة: اختبارات آلية، أمان داخل قاعدة البيانات، وذكاء Claude الاصطناعي لنعمل أسرع دون التنازل عن الجودة.", "واليوم نقدم نفس الشيء لكل المحلات التي لا تملك الوقت ولا ميزانية وكالة كبيرة."],
      valuesTitle: "ما يهمنا", values: [["سريع", "موقعك على الإنترنت في 48 ساعة، لا في 3 أشهر."], ["آمن", "استمارات محمية، بيانات مشفرة، نسخ احتياطية."], ["قريب منك", "نتواصل على واتساب، بالدارجة أو الفرنسية أو الإنجليزية."]],
      cta: "ابدأ موقعي" },
    form: { intro: "املأ هذه المعلومات. نبني موقعك ونرسله لك على واتساب.", name: "اسم نشاطك", tagline: "جملة قصيرة", taglineHint: "مثال: «العمرة براحة وثقة»",
      about: "عن نشاطك", services: "الخدمات", servicesHint: "خدمة في كل سطر", phone: "الهاتف / واتساب", address: "العنوان", send: "إرسال",
      errors: { template: "هذا النموذج غير موجود.", name: "اكتب اسم نشاطك.", phone: "رقم غير صحيح (مثال: 0612345678).", limit: "طلبات كثيرة. حاول بعد 10 دقائق أو راسلنا على واتساب.", server: "مشكل من جهتنا. حاول مرة أخرى أو راسلنا على واتساب." } },
    merci: { title: "توصلنا", hl: "بطلبك", text: "سنرسل لك موقعك على واتساب. تريد إضافة شيء؟ راسلنا.", wa: "راسلنا على واتساب", waMsg: "السلام، أرسلت طلب موقع" },
    footer: { rights: "جميع الحقوق محفوظة." },
  },
  en: {
    nav: { models: "Templates", work: "Our work", about: "Who we are", contact: "Contact", start: "Get started" },
    hero: { tag: "Websites for businesses in Morocco", h1a: "Tell us who you are.", h1hl: "Your site", h1b: "is ready.",
      lead: "Pick a template, answer a few questions about your business, and we build your professional website in 48 hours.",
      cta: "Pick a template", wa: "Message us on WhatsApp" },
    demo: { assistant: "Assistant", m1: "Hi! What's your agency called, and what do you offer most?", m2: "Atlas Voyages, Casablanca. Mostly Umrah and Hajj.",
      m3: "Great. Do you prefer a serious, classic style or a modern one?", m4: "Classic, with warm colours.",
      pvTag: "TRAVEL AGENCY · CASABLANCA", pvTitle: "Umrah and Hajj, trusted since 2009.", pvText: "Visas, flights, hotels near the Haram. We handle it all.",
      pvCta: "Message us on WhatsApp", pvItems: ["Umrah", "Hajj 2027", "Trips"] },
    models: { title: "Pick your template.", sub: "Each template adapts to your business: colours, text, services.", go: "Start →",
      names: { agency: "Travel agency", restaurant: "Restaurant / Café", clinic: "Practice (doctor, lawyer…)", shop: "Shop" } },
    work: { title: "Our work.", sub: "Real projects, live today.", see: "Visit site →",
      goodflyType: "Travel agency · Rabat-Salé", goodflyTags: ["French and Arabic", "Booking requests", "Agency dashboard", "WhatsApp button"],
      pfType: "Portfolio · developer", pfTags: ["Live animation", "Projects and certifications", "Tested on iPhone and Android"] },
    badges: { title: "Certified by Anthropic.", sub: "Official Claude Academy courses, verifiable in one click.", verify: "Verify →" },
    steps: { title: "3 steps, that's it.", sub: "No technical knowledge needed.",
      items: [["Pick a template", "Agency, restaurant, practice or shop."], ["Tell us about you", "Name, services, colours, and how you want to look."], ["Your site goes live", "In 48 hours, with a WhatsApp button for your customers."]] },
    end: { title: "Your customers are already searching.", sub: "Every day without a site, they go to someone else.", cta: "Build my site" },
    about: { title: "Who we are", lead: "A Moroccan web studio building fast, secure, easy-to-run websites for small businesses.",
      storyTitle: "Our story", story: ["It started with GoodFly, the family travel agency: it needed a real website, in French and Arabic, with booking requests and a space for the team.", "We built it with the same tools big teams use: automated tests, security inside the database, and Claude AI to move faster without cutting corners.", "Today we offer the same to every business that has neither the time nor the budget for a big agency."],
      valuesTitle: "What matters to us", values: [["Fast", "Your site live in 48 hours, not 3 months."], ["Secure", "Protected forms, encrypted data, backups."], ["Close to you", "We talk on WhatsApp, in Darija, French or English."]],
      cta: "Start my site" },
    form: { intro: "Fill in these details. We build your site and send it to you on WhatsApp.", name: "Business name", tagline: "Short tagline", taglineHint: "e.g. \"Umrah with peace of mind\"",
      about: "About your business", services: "Services", servicesHint: "one per line", phone: "Phone / WhatsApp", address: "Address", send: "Send",
      errors: { template: "This template doesn't exist.", name: "Write your business name.", phone: "Invalid number (e.g. 0612345678).", limit: "Too many requests. Try again in 10 minutes or message us on WhatsApp.", server: "Something went wrong on our side. Try again, or message us on WhatsApp." } },
    merci: { title: "We received", hl: "your request", text: "We'll send your site on WhatsApp. Want to add something? Message us.", wa: "Message us on WhatsApp", waMsg: "Hello, I sent a website request" },
    footer: { rights: "All rights reserved." },
  },
};

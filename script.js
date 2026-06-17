const topbar = document.querySelector('.topbar');
const langSelect = document.querySelector('#langSelect');

const translations = {
  uk: {
    navMenu: 'Меню', navAbout: 'Про нас', navGallery: 'Галерея', navContact: 'Контакти', langLabel: 'Мова', orderNow: 'Замовити',
    heroPill: 'Твій перший wow-клієнт ✨',
    heroTitle: 'Сайт, який <span>пахне свіжою випічкою</span> і продає з першого екрана.',
    heroLead: 'Преміальна домашня пекарня з французьким характером. Теплий дизайн, чітке меню, простий шлях до замовлення.',
    heroBtnPrimary: 'Оформити замовлення', heroBtnGhost: 'Дивитися карту',
    menuTitle: 'Карта пекарні', menuLead: 'Популярні позиції, які можна оновлювати без переробки дизайну.',
    catCroissants: 'Круасани', catBread: 'Хліб', catDesserts: 'Десерти',
    itemCroissantClassic: 'Класичний масляний', itemCroissantAlmond: 'Мигдальний', itemCroissantChoco: 'Шоколадний pain au chocolat',
    itemBreadLevain: 'Левен на заквасці', itemBreadBaguette: 'Багет традиційний', itemBreadFocaccia: 'Фокача з розмарином',
    itemDessertEclair: 'Еклер ванільний', itemDessertTart: 'Тарт лимонний', itemDessertMacaron: 'Макарон (набір 6 шт.)',
    aboutTitle: 'Чому цей сайт «дуже крутий»', aboutLead: 'Ми зробили фокус на першому враженні: чіткий заголовок, емоція бренду, контрастні кнопки та блоки довіри. Це допомагає перетворювати відвідувачів у замовлення.',
    stat1: 'більше заявок', stat2: 'до першої дії', stat3: 'прийом замовлень',
    quoteText: '«Ми хотіли сайт як Instagram, тільки швидший і з реальною конверсією. Вийшло стильно, смачно і дуже зручно для гостей.»', quoteAuthor: '— Власниця L\'Oasis',
    galleryTitle: 'Атмосфера закладу', galleryLead: 'Легко замінити реальними фото клієнта.',
    launchTitle: 'Зробимо перший запуск за 3 дні', launchLead: 'Додайте позиції меню, Instagram, WhatsApp/Telegram і кнопку швидкого замовлення. Сайт готовий до реклами та SEO.',
    labelName: 'Ваше ім\'я', labelPhone: 'Телефон', labelNeed: 'Що потрібно',
    placeholderName: 'Марія', placeholderPhone: '+380...', placeholderNeed: 'Лендінг + меню + форма',
    sendRequest: 'Надіслати запит', footerCopy: '© 2026 Boulangerie L\'Oasis', footerContact: 'Instagram: @boulangerie.oasis · Тел: +33 6 00 00 00 00',
    alertThanksNamed: "Дякуємо, {name}! Ми скоро зв'яжемося з вами.", alertThanks: "Дякуємо! Ми скоро зв'яжемося з вами."
  },
  en: {
    navMenu: 'Menu', navAbout: 'About', navGallery: 'Gallery', navContact: 'Contact', langLabel: 'Language', orderNow: 'Order',
    heroPill: 'Your first wow-client ✨',
    heroTitle: 'A website that <span>smells like fresh pastries</span> and sells from the first screen.',
    heroLead: 'A premium artisan bakery with a French character. Warm design, clear menu, and a smooth order flow.',
    heroBtnPrimary: 'Place an order', heroBtnGhost: 'View menu', menuTitle: 'Bakery menu', menuLead: 'Top items that can be updated without redesign.',
    catCroissants: 'Croissants', catBread: 'Bread', catDesserts: 'Desserts', itemCroissantClassic: 'Classic butter', itemCroissantAlmond: 'Almond', itemCroissantChoco: 'Chocolate pain au chocolat',
    itemBreadLevain: 'Sourdough levain', itemBreadBaguette: 'Traditional baguette', itemBreadFocaccia: 'Rosemary focaccia', itemDessertEclair: 'Vanilla éclair', itemDessertTart: 'Lemon tart', itemDessertMacaron: 'Macarons (box of 6)',
    aboutTitle: 'Why this site is truly cool', aboutLead: 'We focused on first impression: a sharp headline, brand emotion, high-contrast buttons, and trust blocks that convert visitors into orders.',
    stat1: 'more requests', stat2: 'to first action', stat3: 'order intake',
    quoteText: '“We wanted a site like Instagram, only faster and with real conversion. It turned out stylish, tasty, and very convenient for guests.”', quoteAuthor: '— Owner of L\'Oasis',
    galleryTitle: 'Venue atmosphere', galleryLead: 'Easy to replace with real client photos.', launchTitle: 'Launch your first version in 3 days', launchLead: 'Add menu items, Instagram, WhatsApp/Telegram, and a quick-order button. The site is ready for ads and SEO.',
    labelName: 'Your name', labelPhone: 'Phone', labelNeed: 'What you need', placeholderName: 'Maria', placeholderPhone: '+33...', placeholderNeed: 'Landing + menu + form',
    sendRequest: 'Send request', footerCopy: '© 2026 Boulangerie L\'Oasis', footerContact: 'Instagram: @boulangerie.oasis · Phone: +33 6 00 00 00 00',
    alertThanksNamed: 'Thanks, {name}! We will contact you soon.', alertThanks: 'Thank you! We will contact you soon.'
  },
  fr: {
    navMenu: 'Carte', navAbout: 'À propos', navGallery: 'Galerie', navContact: 'Contact', langLabel: 'Langue', orderNow: 'Commander',
    heroPill: 'Votre premier client wow ✨',
    heroTitle: 'Un site qui <span>sent les viennoiseries fraîches</span> et vend dès le premier écran.',
    heroLead: 'Boulangerie artisanale premium au caractère français. Design chaleureux, carte claire, commande rapide.',
    heroBtnPrimary: 'Passer commande', heroBtnGhost: 'Voir la carte', menuTitle: 'Carte de la boulangerie', menuLead: 'Produits phares, faciles à mettre à jour sans refonte.',
    catCroissants: 'Croissants', catBread: 'Pains', catDesserts: 'Desserts', itemCroissantClassic: 'Beurre classique', itemCroissantAlmond: 'Amande', itemCroissantChoco: 'Pain au chocolat',
    itemBreadLevain: 'Levain', itemBreadBaguette: 'Baguette tradition', itemBreadFocaccia: 'Focaccia au romarin', itemDessertEclair: 'Éclair vanille', itemDessertTart: 'Tarte au citron', itemDessertMacaron: 'Macarons (boîte de 6)',
    aboutTitle: 'Pourquoi ce site est vraiment top', aboutLead: 'Nous avons mis l’accent sur la première impression : titre fort, émotion de marque, boutons contrastés et blocs de confiance.',
    stat1: 'plus de demandes', stat2: 'jusqu\'à la 1ère action', stat3: 'prise de commande',
    quoteText: '« Nous voulions un site comme Instagram, mais plus rapide et avec une vraie conversion. Résultat : stylé, gourmand et pratique. »', quoteAuthor: '— Propriétaire de L\'Oasis',
    galleryTitle: 'Ambiance du lieu', galleryLead: 'Remplaçable facilement par de vraies photos.', launchTitle: 'Premier lancement en 3 jours', launchLead: 'Ajoutez la carte, Instagram, WhatsApp/Telegram et un bouton de commande rapide. Site prêt pour pub et SEO.',
    labelName: 'Votre nom', labelPhone: 'Téléphone', labelNeed: 'Votre besoin', placeholderName: 'Marie', placeholderPhone: '+33...', placeholderNeed: 'Landing + carte + formulaire',
    sendRequest: 'Envoyer la demande', footerCopy: '© 2026 Boulangerie L\'Oasis', footerContact: 'Instagram: @boulangerie.oasis · Tél: +33 6 00 00 00 00',
    alertThanksNamed: 'Merci, {name} ! Nous vous contacterons bientôt.', alertThanks: 'Merci ! Nous vous contacterons bientôt.'
  },
  it: {
    navMenu: 'Menu', navAbout: 'Chi siamo', navGallery: 'Galleria', navContact: 'Contatti', langLabel: 'Lingua', orderNow: 'Ordina',
    heroPill: 'Il tuo primo cliente wow ✨',
    heroTitle: 'Un sito che <span>profuma di pasticceria fresca</span> e vende dal primo schermo.',
    heroLead: 'Panetteria artigianale premium con carattere francese. Design caldo, menu chiaro e ordini semplici.',
    heroBtnPrimary: 'Fai un ordine', heroBtnGhost: 'Vedi menu', menuTitle: 'Menu della boulangerie', menuLead: 'Prodotti top aggiornabili senza rifare il design.',
    catCroissants: 'Croissant', catBread: 'Pane', catDesserts: 'Dolci', itemCroissantClassic: 'Classico al burro', itemCroissantAlmond: 'Mandorla', itemCroissantChoco: 'Pain au chocolat',
    itemBreadLevain: 'Levain a lievito madre', itemBreadBaguette: 'Baguette tradizionale', itemBreadFocaccia: 'Focaccia al rosmarino', itemDessertEclair: 'Éclair alla vaniglia', itemDessertTart: 'Crostata al limone', itemDessertMacaron: 'Macaron (scatola da 6)',
    aboutTitle: 'Perché questo sito è davvero forte', aboutLead: 'Focus sulla prima impressione: titolo chiaro, emozione del brand, pulsanti in contrasto e blocchi fiducia.',
    stat1: 'più richieste', stat2: 'alla prima azione', stat3: 'ordini attivi',
    quoteText: '« Volevamo un sito tipo Instagram, ma più veloce e con conversione reale. È uscito elegante, goloso e comodissimo. »', quoteAuthor: '— Proprietaria di L\'Oasis',
    galleryTitle: 'Atmosfera del locale', galleryLead: 'Facile da sostituire con foto reali del cliente.', launchTitle: 'Primo lancio in 3 giorni', launchLead: 'Aggiungi menu, Instagram, WhatsApp/Telegram e pulsante ordine veloce. Sito pronto per ads e SEO.',
    labelName: 'Il tuo nome', labelPhone: 'Telefono', labelNeed: 'Di cosa hai bisogno', placeholderName: 'Maria', placeholderPhone: '+39...', placeholderNeed: 'Landing + menu + form',
    sendRequest: 'Invia richiesta', footerCopy: '© 2026 Boulangerie L\'Oasis', footerContact: 'Instagram: @boulangerie.oasis · Tel: +33 6 00 00 00 00',
    alertThanksNamed: 'Grazie, {name}! Ti contatteremo presto.', alertThanks: 'Grazie! Ti contatteremo presto.'
  },
  de: {
    navMenu: 'Menü', navAbout: 'Über uns', navGallery: 'Galerie', navContact: 'Kontakt', langLabel: 'Sprache', orderNow: 'Bestellen',
    heroPill: 'Dein erster Wow-Kunde ✨',
    heroTitle: 'Eine Website, die <span>nach frischem Gebäck duftet</span> und ab dem ersten Screen verkauft.',
    heroLead: 'Premium-Handwerksbäckerei mit französischem Charakter. Warmes Design, klares Menü, einfacher Bestellweg.',
    heroBtnPrimary: 'Jetzt bestellen', heroBtnGhost: 'Menü ansehen', menuTitle: 'Bäckerei-Menü', menuLead: 'Beliebte Produkte, die ohne Redesign aktualisiert werden können.',
    catCroissants: 'Croissants', catBread: 'Brot', catDesserts: 'Desserts', itemCroissantClassic: 'Klassisch mit Butter', itemCroissantAlmond: 'Mandel', itemCroissantChoco: 'Schoko pain au chocolat',
    itemBreadLevain: 'Levain Sauerteig', itemBreadBaguette: 'Traditionelles Baguette', itemBreadFocaccia: 'Rosmarin-Focaccia', itemDessertEclair: 'Vanille-Éclair', itemDessertTart: 'Zitronentarte', itemDessertMacaron: 'Macarons (6er Box)',
    aboutTitle: 'Warum diese Seite richtig stark ist', aboutLead: 'Fokus auf den ersten Eindruck: starke Headline, Markenemotion, kontrastreiche Buttons und Vertrauens-Elemente.',
    stat1: 'mehr Anfragen', stat2: 'bis zur ersten Aktion', stat3: 'Bestellannahme',
    quoteText: '„Wir wollten eine Website wie Instagram, nur schneller und mit echter Conversion. Das Ergebnis: stilvoll, lecker und bequem.“', quoteAuthor: '— Inhaberin von L\'Oasis',
    galleryTitle: 'Atmosphäre im Laden', galleryLead: 'Einfach durch echte Kundenfotos ersetzbar.', launchTitle: 'Erster Launch in 3 Tagen', launchLead: 'Füge Menü, Instagram, WhatsApp/Telegram und einen Schnellbestell-Button hinzu. Website ist bereit für Ads und SEO.',
    labelName: 'Ihr Name', labelPhone: 'Telefon', labelNeed: 'Was Sie brauchen', placeholderName: 'Maria', placeholderPhone: '+49...', placeholderNeed: 'Landing + Menü + Formular',
    sendRequest: 'Anfrage senden', footerCopy: '© 2026 Boulangerie L\'Oasis', footerContact: 'Instagram: @boulangerie.oasis · Tel: +33 6 00 00 00 00',
    alertThanksNamed: 'Danke, {name}! Wir melden uns bald bei Ihnen.', alertThanks: 'Danke! Wir melden uns bald bei Ihnen.'
  }
};

const applyTranslations = (lang) => {
  const dict = translations[lang] || translations.uk;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });

  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.dataset.i18nHtml;
    if (dict[key]) el.innerHTML = dict[key];
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (dict[key]) el.placeholder = dict[key];
  });

  document.documentElement.lang = lang;
  localStorage.setItem('preferredLanguage', lang);
};

window.addEventListener('scroll', () => {
  const isScrolled = window.scrollY > 8;
  if (topbar) {
    topbar.style.borderBottomColor = isScrolled
      ? 'rgba(255,255,255,0.22)'
      : 'rgba(255,255,255,0.12)';
  }
});

const savedLanguage = localStorage.getItem('preferredLanguage') || 'uk';
if (langSelect) {
  langSelect.value = savedLanguage;
  applyTranslations(savedLanguage);

  langSelect.addEventListener('change', (event) => {
    applyTranslations(event.target.value);
  });
}

document.querySelector('.order-form button')?.addEventListener('click', () => {
  const name = document.querySelector('input[name="name"]')?.value?.trim();
  const lang = localStorage.getItem('preferredLanguage') || 'uk';
  const dict = translations[lang] || translations.uk;

  alert(name ? dict.alertThanksNamed.replace('{name}', name) : dict.alertThanks);
});


const products = [
  {
    id: 1, name: "Zamonaviy yumshoq divan", category: "sofa",
    price: 4500000, oldPrice: 5200000, rating: 4.9,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=700&q=85",
    description: "Mehmonxonangiz uchun qulay, yumshoq va zamonaviy divan. Sifatli mato va mustahkam karkas."
  },
  {
    id: 2, name: "Kulrang burchak divan", category: "sofa",
    price: 6200000, oldPrice: 7000000, rating: 4.8,
    image: "https://images.unsplash.com/photo-1550254478-ead40cc54513?w=700&q=85",
    description: "Keng va shinam burchak divan. Oilaviy dam olish uchun juda qulay."
  },
  {
    id: 3, name: "Minimalist kreslo", category: "sofa",
    price: 1800000, oldPrice: 0, rating: 4.7,
    image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=700&q=85",
    description: "Minimalist uslubdagi yumshoq kreslo. Uy yoki ofis uchun mos."
  },
  {
    id: 4, name: "Klassik ikki kishilik krovat", category: "bed",
    price: 3900000, oldPrice: 4500000, rating: 4.9,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=700&q=85",
    description: "Mustahkam va chiroyli ikki kishilik krovat. Yotoqxonangizga zamonaviy ko‘rinish beradi."
  },
  {
    id: 5, name: "Yumshoq bosh qismli krovat", category: "bed",
    price: 5200000, oldPrice: 0, rating: 4.8,
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=700&q=85",
    description: "Yumshoq bosh qismli, qulay va zamonaviy krovat."
  },
  {
    id: 6, name: "Bolalar uchun krovat", category: "bed",
    price: 2400000, oldPrice: 2800000, rating: 4.6,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=700&q=85",
    description: "Bolalar xonasi uchun qulay va mustahkam krovat."
  },
  {
    id: 7, name: "Oq rangli kiyim shkafi", category: "wardrobe",
    price: 3400000, oldPrice: 3900000, rating: 4.8,
    image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=700&q=85",
    description: "Kiyim va buyumlaringizni tartibli saqlash uchun keng shkaf."
  },
  {
    id: 8, name: "Zamonaviy oynali shkaf", category: "wardrobe",
    price: 4800000, oldPrice: 5500000, rating: 4.9,
    image: "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?w=700&q=85",
    description: "Oynali eshiklari va keng ichki bo‘limlariga ega zamonaviy shkaf."
  },
  {
    id: 9, name: "Kitoblar uchun javon", category: "wardrobe",
    price: 1450000, oldPrice: 0, rating: 4.7,
    image: "https://images.unsplash.com/photo-1594620302200-9a762244a156?w=700&q=85",
    description: "Kitoblar va bezak buyumlari uchun ixcham javon."
  },
  {
    id: 10, name: "Yog‘och ovqatlanish stoli", category: "table",
    price: 2100000, oldPrice: 2500000, rating: 4.8,
    image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=700&q=85",
    description: "Oilaviy ovqatlanish uchun qulay va mustahkam yog‘och stol."
  },
  {
    id: 11, name: "Zamonaviy stullar to‘plami", category: "table",
    price: 1250000, oldPrice: 0, rating: 4.6,
    image: "https://images.unsplash.com/photo-1503602642458-232111445657?w=700&q=85",
    description: "Yengil, qulay va zamonaviy dizayndagi stullar."
  },
  {
    id: 12, name: "Kichik kofe stoli", category: "table",
    price: 950000, oldPrice: 1150000, rating: 4.7,
    image: "https://images.unsplash.com/photo-1499933374294-4584851497cc?w=700&q=85",
    description: "Mehmonxona uchun ixcham va chiroyli kofe stoli."
  },
  {
    id: 13, name: "Zamonaviy oshxona garnituri", category: "kitchen",
    price: 8500000, oldPrice: 9500000, rating: 4.9,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=700&q=85",
    description: "Oshxonangiz uchun zamonaviy va qulay mebel garnituri."
  },
  {
    id: 14, name: "Oshxona uchun javon", category: "kitchen",
    price: 1900000, oldPrice: 0, rating: 4.6,
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=700&q=85",
    description: "Oshxona buyumlarini tartibli saqlash uchun javon."
  },
  {
    id: 15, name: "Oshxona stoli va stullari", category: "kitchen",
    price: 3200000, oldPrice: 3700000, rating: 4.8,
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=700&q=85",
    description: "Oshxonangiz uchun stol va stullardan iborat to‘plam."
  },
  {
    id: 16, name: "Ofis ish stoli", category: "office",
    price: 1750000, oldPrice: 0, rating: 4.7,
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=700&q=85",
    description: "Ish va o‘qish uchun qulay, keng va zamonaviy stol."
  },
  {
    id: 17, name: "Ergonomik ofis kreslosi", category: "office",
    price: 2200000, oldPrice: 2600000, rating: 4.9,
    image: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?w=700&q=85",
    description: "Uzoq vaqt ishlash uchun qulay ergonomik kreslo."
  },
  {
    id: 18, name: "Ofis hujjat javoni", category: "office",
    price: 1650000, oldPrice: 0, rating: 4.6,
    image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=700&q=85",
    description: "Hujjatlar va ofis buyumlari uchun qulay javon."
  },
  {
    id: 19, name: "Bolalar xonasi to‘plami", category: "kids",
    price: 4900000, oldPrice: 5600000, rating: 4.8,
    image: "https://images.unsplash.com/photo-1617104678098-de229db51175?w=700&q=85",
    description: "Bolalar xonasi uchun krovat, javon va stol uyg‘unligi."
  },
  {
    id: 20, name: "Bolalar yozuv stoli", category: "kids",
    price: 1350000, oldPrice: 0, rating: 4.7,
    image: "https://images.unsplash.com/photo-1618220179428-22790b461013?w=700&q=85",
    description: "Dars tayyorlash va ijod qilish uchun qulay yozuv stoli."
  },
  {
    id: 21, name: "Televizor uchun tumba", category: "wardrobe",
    price: 1550000, oldPrice: 1800000, rating: 4.6,
    image: "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=700&q=85",
    description: "Televizor va boshqa qurilmalar uchun zamonaviy tumba."
  },
  {
    id: 22, name: "Klassik yumshoq kreslo", category: "sofa",
    price: 1950000, oldPrice: 0, rating: 4.8,
    image: "https://images.unsplash.com/photo-1598300053653-7a4b2f6c2f7c?w=700&q=85",
    description: "Uy interyeriga mos, qulay va yumshoq kreslo."
  },
  {
    id: 23, name: "Yotoqxona tumba", category: "bed",
    price: 750000, oldPrice: 900000, rating: 4.5,
    image: "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?w=700&q=85",
    description: "Krovat yoniga qo‘yiladigan ixcham tumba."
  },
  {
    id: 24, name: "Zamonaviy kitob javoni", category: "wardrobe",
    price: 2300000, oldPrice: 0, rating: 4.7,
    image: "https://images.unsplash.com/photo-1594620302200-9a762244a156?w=700&q=85",
    description: "Uy va ofis uchun ko‘p bo‘limli zamonaviy kitob javoni."
  }
];

const categoryKeys = [
  { id: "sofa", name: "Divan va kreslolar", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80" },
  { id: "bed", name: "Krovatlar", image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600&q=80" },
  { id: "wardrobe", name: "Shkaf va javonlar", image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=600&q=80" },
  { id: "table", name: "Stol va stullar", image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=600&q=80" },
  { id: "kitchen", name: "Oshxona mebellari", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80" },
  { id: "office", name: "Ofis mebellari", image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=600&q=80" },
  { id: "kids", name: "Bolalar mebellari", image: "https://images.unsplash.com/photo-1617104678098-de229db51175?w=600&q=80" }
];

const translations = {
  uz: {
    topMessage: "🚚 O‘zbekiston bo‘ylab yetkazib berish xizmati",
    home: "Bosh sahifa", catalog: "Katalog", categories: "Kategoriyalar",
    sales: "Aksiyalar", about: "Biz haqimizda", contact: "Aloqa",
    heroEyebrow: "UYINGIZ UCHUN ENG YAXSHISI",
    heroTitle: "Uyingizga <span>qulaylik</span> va go‘zallik olib kiring",
    heroText: "Zamonaviy dizayn, yuqori sifat va hamyonbop narxlardagi mebellar bir joyda.",
    shopNow: "Xarid qilish →", viewCategories: "Kategoriyalar",
    statProducts: "Mahsulot", statYears: "Yillik tajriba", statRating: "Mijozlar bahosi",
    heroTag: "Yangi kolleksiya",
    delivery: "Tez yetkazib berish", deliveryText: "Manzilingizgacha",
    quality: "Sifat kafolati", qualityText: "Ishonchli mahsulotlar",
    payment: "Qulay to‘lov", paymentText: "Turli to‘lov usullari",
    discount: "Maxsus chegirmalar", discountText: "Har hafta yangi aksiya",
    chooseFurniture: "O‘ZINGIZGA MOSINI TANLANG",
    popularCategories: "Mashhur kategoriyalar", allProducts: "Barcha mahsulotlar →",
    ourCollection: "BIZNING KOLLEKSIYAMIZ", allFurniture: "Barcha mebellar",
    searchPlaceholder: "Mebel qidirish...", allCategories: "Barcha kategoriyalar",
    sortDefault: "Saralash", sortLow: "Arzonidan qimmatiga",
    sortHigh: "Qimmatidan arzoniga", sortRating: "Reyting bo‘yicha",
    emptyProducts: "Mahsulot topilmadi.", specialOffer: "MAXSUS TAKLIF",
    saleTitle: "Orzuingizdagi mebelni chegirma bilan xarid qiling!",
    saleText: "Tanlangan mahsulotlarga 30% gacha chegirmalar.",
    seeOffers: "Aksiyalarni ko‘rish →", whoWeAre: "BIZ KIMMIZ?",
    aboutTitle: "MEGA MEBEL — qulaylik va sifat manzili",
    aboutText: "Biz xonadoningizni yanada chiroyli va shinam qilish uchun zamonaviy, sifatli va qulay mebellarni taklif qilamiz. Har bir mahsulotni tanlashda dizayn va qulaylikka alohida e’tibor beramiz.",
    aboutPoint1: "Sifatli materiallar", aboutPoint2: "Zamonaviy dizayn",
    aboutPoint3: "Mijozlar uchun qulay xizmat", contactUs: "Biz bilan bog‘lanish",
    getInTouch: "BIZ BILAN BOG‘LANING", contactTitle: "Savollaringiz bormi?",
    contactText: "Bizga yozing yoki telefon orqali bog‘laning. Sizga yordam berishdan mamnunmiz.",
    address: "Toshkent, O‘zbekiston", yourName: "Ismingiz",
    yourPhone: "Telefon raqamingiz", yourMessage: "Xabaringiz...",
    sendMessage: "Xabar yuborish", footerText: "Uyingiz uchun qulaylik va go‘zallik.",
    rights: "Barcha huquqlar himoyalangan.", yourCart: "Savatchangiz",
    total: "Jami:", checkout: "Buyurtma berish",
    yourFavorites: "Sevimli mahsulotlar", orderTitle: "Buyurtmani rasmiylashtirish",
    yourAddress: "Yetkazib berish manzili", comment: "Qo‘shimcha izoh (ixtiyoriy)",
    confirmOrder: "Buyurtmani tasdiqlash", addCart: "🛒 Savatchaga qo‘shish",
    added: "Mahsulot savatchaga qo‘shildi!", removed: "Mahsulot o‘chirildi",
    noCart: "Savatchangiz hozircha bo‘sh.", noFavorites: "Sevimli mahsulotlar yo‘q.",
    orderSuccess: "Buyurtmangiz qabul qilindi! Tez orada siz bilan bog‘lanamiz.",
    contactSuccess: "Xabaringiz qabul qilindi. Rahmat!",
    detailCategory: "Kategoriya", detailRating: "Reyting",
    remove: "O‘chirish", nameRequired: "Iltimos, barcha kerakli maydonlarni to‘ldiring.",
    cartEmpty: "Savatcha bo‘sh!", categoryNames: {
      sofa: "Divan va kreslolar", bed: "Krovatlar", wardrobe: "Shkaf va javonlar",
      table: "Stol va stullar", kitchen: "Oshxona mebellari",
      office: "Ofis mebellari", kids: "Bolalar mebellari"
    }
  },

  ru: {
    topMessage: "🚚 Доставка по всему Узбекистану",
    home: "Главная", catalog: "Каталог", categories: "Категории",
    sales: "Акции", about: "О нас", contact: "Контакты",
    heroEyebrow: "ЛУЧШЕЕ ДЛЯ ВАШЕГО ДОМА",
    heroTitle: "Добавьте <span>уют</span> и красоту в ваш дом",
    heroText: "Современный дизайн, высокое качество и доступные цены в одном месте.",
    shopNow: "К покупкам →", viewCategories: "Категории",
    statProducts: "Товаров", statYears: "Лет опыта", statRating: "Оценка клиентов",
    heroTag: "Новая коллекция",
    delivery: "Быстрая доставка", deliveryText: "До вашего адреса",
    quality: "Гарантия качества", qualityText: "Надёжные товары",
    payment: "Удобная оплата", paymentText: "Разные способы оплаты",
    discount: "Специальные скидки", discountText: "Новые акции каждую неделю",
    chooseFurniture: "ВЫБЕРИТЕ ПОДХОДЯЩЕЕ",
    popularCategories: "Популярные категории", allProducts: "Все товары →",
    ourCollection: "НАША КОЛЛЕКЦИЯ", allFurniture: "Вся мебель",
    searchPlaceholder: "Поиск мебели...", allCategories: "Все категории",
    sortDefault: "Сортировка", sortLow: "Сначала дешевле",
    sortHigh: "Сначала дороже", sortRating: "По рейтингу",
    emptyProducts: "Товары не найдены.", specialOffer: "СПЕЦИАЛЬНОЕ ПРЕДЛОЖЕНИЕ",
    saleTitle: "Покупайте мебель своей мечты со скидкой!",
    saleText: "Скидки до 30% на выбранные товары.",
    seeOffers: "Посмотреть акции →", whoWeAre: "КТО МЫ?",
    aboutTitle: "MEGA MEBEL — территория комфорта и качества",
    aboutText: "Мы предлагаем современную, качественную и удобную мебель, чтобы сделать ваш дом красивее и уютнее. Мы уделяем особое внимание дизайну и комфорту.",
    aboutPoint1: "Качественные материалы", aboutPoint2: "Современный дизайн",
    aboutPoint3: "Удобный сервис для клиентов", contactUs: "Связаться с нами",
    getInTouch: "СВЯЖИТЕСЬ С НАМИ", contactTitle: "Есть вопросы?",
    contactText: "Напишите нам или позвоните. Мы будем рады вам помочь.",
    address: "Ташкент, Узбекистан", yourName: "Ваше имя",
    yourPhone: "Ваш номер телефона", yourMessage: "Ваше сообщение...",
    sendMessage: "Отправить сообщение", footerText: "Комфорт и красота для вашего дома.",
    rights: "Все права защищены.", yourCart: "Ваша корзина",
    total: "Итого:", checkout: "Оформить заказ",
    yourFavorites: "Избранные товары", orderTitle: "Оформление заказа",
    yourAddress: "Адрес доставки", comment: "Дополнительный комментарий (необязательно)",
    confirmOrder: "Подтвердить заказ", addCart: "🛒 В корзину",
    added: "Товар добавлен в корзину!", removed: "Товар удалён",
    noCart: "Ваша корзина пока пуста.", noFavorites: "Избранных товаров пока нет.",
    orderSuccess: "Ваш заказ принят! Скоро мы с вами свяжемся.",
    contactSuccess: "Ваше сообщение принято. Спасибо!",
    detailCategory: "Категория", detailRating: "Рейтинг",
    remove: "Удалить", nameRequired: "Пожалуйста, заполните все обязательные поля.",
    cartEmpty: "Корзина пуста!", categoryNames: {
      sofa: "Диваны и кресла", bed: "Кровати", wardrobe: "Шкафы и полки",
      table: "Столы и стулья", kitchen: "Кухонная мебель",
      office: "Офисная мебель", kids: "Детская мебель"
    }
  },

  en: {
    topMessage: "🚚 Delivery across Uzbekistan",
    home: "Home", catalog: "Catalog", categories: "Categories",
    sales: "Offers", about: "About us", contact: "Contact",
    heroEyebrow: "THE BEST FOR YOUR HOME",
    heroTitle: "Bring <span>comfort</span> and beauty into your home",
    heroText: "Modern design, high quality and affordable furniture in one place.",
    shopNow: "Shop now →", viewCategories: "Categories",
    statProducts: "Products", statYears: "Years of experience", statRating: "Customer rating",
    heroTag: "New collection",
    delivery: "Fast delivery", deliveryText: "To your address",
    quality: "Quality guarantee", qualityText: "Reliable products",
    payment: "Easy payment", paymentText: "Different payment methods",
    discount: "Special discounts", discountText: "New offers every week",
    chooseFurniture: "CHOOSE WHAT SUITS YOU",
    popularCategories: "Popular categories", allProducts: "All products →",
    ourCollection: "OUR COLLECTION", allFurniture: "All furniture",
    searchPlaceholder: "Search furniture...", allCategories: "All categories",
    sortDefault: "Sort by", sortLow: "Price: low to high",
    sortHigh: "Price: high to low", sortRating: "By rating",
    emptyProducts: "No products found.", specialOffer: "SPECIAL OFFER",
    saleTitle: "Get the furniture of your dreams at a discount!",
    saleText: "Up to 30% off selected products.",
    seeOffers: "View offers →", whoWeAre: "WHO ARE WE?",
    aboutTitle: "MEGA MEBEL — comfort and quality",
    aboutText: "We offer modern, quality and comfortable furniture to make your home more beautiful and cozy. We pay special attention to design and comfort.",
    aboutPoint1: "Quality materials", aboutPoint2: "Modern design",
    aboutPoint3: "Convenient customer service", contactUs: "Contact us",
    getInTouch: "GET IN TOUCH", contactTitle: "Have questions?",
    contactText: "Write to us or call. We will be happy to help you.",
    address: "Tashkent, Uzbekistan", yourName: "Your name",
    yourPhone: "Your phone number", yourMessage: "Your message...",
    sendMessage: "Send message", footerText: "Comfort and beauty for your home.",
    rights: "All rights reserved.", yourCart: "Your cart",
    total: "Total:", checkout: "Checkout",
    yourFavorites: "Favorites", orderTitle: "Place your order",
    yourAddress: "Delivery address", comment: "Additional comment (optional)",
    confirmOrder: "Confirm order", addCart: "🛒 Add to cart",
    added: "Product added to cart!", removed: "Product removed",
    noCart: "Your cart is currently empty.", noFavorites: "No favorite products yet.",
    orderSuccess: "Your order has been received! We will contact you soon.",
    contactSuccess: "Your message has been received. Thank you!",
    detailCategory: "Category", detailRating: "Rating",
    remove: "Remove", nameRequired: "Please fill in all required fields.",
    cartEmpty: "Your cart is empty!", categoryNames: {
      sofa: "Sofas and armchairs", bed: "Beds", wardrobe: "Wardrobes and shelves",
      table: "Tables and chairs", kitchen: "Kitchen furniture",
      office: "Office furniture", kids: "Kids furniture"
    }
  }
};

let currentLanguage = localStorage.getItem("megaLanguage") || "uz";
let cart = JSON.parse(localStorage.getItem("megaCart") || "[]");
let favorites = JSON.parse(localStorage.getItem("megaFavorites") || "[]");

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

const t = (key) => translations[currentLanguage][key] || translations.uz[key] || key;

function formatPrice(price) {
  return new Intl.NumberFormat("uz-UZ").format(price) + " so‘m";
}

function saveData() {
  localStorage.setItem("megaCart", JSON.stringify(cart));
  localStorage.setItem("megaFavorites", JSON.stringify(favorites));
  updateCounters();
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2400);
}

function categoryName(id) {
  return translations[currentLanguage].categoryNames[id] ||
    translations.uz.categoryNames[id] || id;
}

function renderCategories() {
  $("#categoryGrid").innerHTML = categoryKeys.map(category => `
    <article class="category-card" data-category="${category.id}">
      <img src="${category.image}" alt="${categoryName(category.id)}" loading="lazy">
      <h3>${categoryName(category.id)} →</h3>
    </article>
  `).join("");

  $("#categoryFilter").innerHTML = `
    <option value="all">${t("allCategories")}</option>
    ${categoryKeys.map(category => `
      <option value="${category.id}">${categoryName(category.id)}</option>
    `).join("")}
  `;
}

function renderProducts() {
  const search = $("#searchInput").value.trim().toLowerCase();
  const category = $("#categoryFilter").value;
  const sort = $("#sortSelect").value;

  let filtered = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(search) ||
      product.description.toLowerCase().includes(search) ||
      categoryName(product.category).toLowerCase().includes(search);

    const matchesCategory = category === "all" || product.category === category;
    return matchesSearch && matchesCategory;
  });

  if (sort === "low") filtered.sort((a, b) => a.price - b.price);
  if (sort === "high") filtered.sort((a, b) => b.price - a.price);
  if (sort === "rating") filtered.sort((a, b) => b.rating - a.rating);

  $("#productTotal").textContent = `${filtered.length} ta mahsulot`;
  $("#emptyMessage").classList.toggle("hidden", filtered.length !== 0);

  $("#productGrid").innerHTML = filtered.map(product => {
    const isFavorite = favorites.includes(product.id);
    const discount = product.oldPrice
      ? Math.round((1 - product.price / product.oldPrice) * 100)
      : 0;

    return `
      <article class="product-card">
        <div class="product-image" data-detail="${product.id}">
          <img src="${product.image}" alt="${product.name}" loading="lazy">
          ${discount ? `<span class="discount-badge">-${discount}%</span>` : ""}
          <button class="favorite-btn ${isFavorite ? "active" : ""}"
            data-favorite="${product.id}" aria-label="Sevimlilarga qo‘shish">
            ${isFavorite ? "♥" : "♡"}
          </button>
        </div>
        <div class="product-info">
          <span class="product-category">${categoryName(product.category)}</span>
          <h3 data-detail="${product.id}">${product.name}</h3>
          <div class="rating">★ ${product.rating.toFixed(1)} <span style="color:var(--muted)">(${t("detailRating")})</span></div>
          <div class="price-row">
            <span class="price">${formatPrice(product.price)}</span>
            ${product.oldPrice ? `<span class="old-price">${formatPrice(product.oldPrice)}</span>` : ""}
          </div>
          <button class="add-cart" data-add="${product.id}">${t("addCart")}</button>
        </div>
      </article>
    `;
  }).join("");
}

function updateCounters() {
  $("#cartCount").textContent = cart.reduce((sum, item) => sum + item.qty, 0);
  $("#favoriteCount").textContent = favorites.length;
}

function addToCart(id) {
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id, qty: 1 });
  }

  saveData();
  renderCart();
  showToast(t("added"));
}

function toggleFavorite(id) {
  if (favorites.includes(id)) {
    favorites = favorites.filter(item => item !== id);
    showToast(t("removed"));
  } else {
    favorites.push(id);
    showToast(t("added"));
  }

  saveData();
  renderProducts();
  renderFavorites();
}

function renderCart() {
  const container = $("#cartItems");

  if (cart.length === 0) {
    container.innerHTML = `<p class="empty-message">${t("noCart")}</p>`;
    $("#cartTotal").textContent = formatPrice(0);
    return;
  }

  container.innerHTML = cart.map(item => {
    const product = products.find(p => p.id === item.id);
    if (!product) return "";

    return `
      <div class="cart-row">
        <img src="${product.image}" alt="${product.name}">
        <div>
          <h4>${product.name}</h4>
          <p>${formatPrice(product.price)}</p>
          <div class="qty-controls">
            <button data-qty="${product.id}" data-change="-1">−</button>
            <span>${item.qty}</span>
            <button data-qty="${product.id}" data-change="1">+</button>
          </div>
        </div>
        <button class="remove-btn" data-remove="${product.id}">×</button>
      </div>
    `;
  }).join("");

  const total = cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.id);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);

  $("#cartTotal").textContent = formatPrice(total);
}

function renderFavorites() {
  const container = $("#favoriteItems");

  if (favorites.length === 0) {
    container.innerHTML = `<p class="empty-message">${t("noFavorites")}</p>`;
    return;
  }

  container.innerHTML = favorites.map(id => {
    const product = products.find(p => p.id === id);
    if (!product) return "";

    return `
      <div class="favorite-row">
        <img src="${product.image}" alt="${product.name}">
        <div>
          <h4>${product.name}</h4>
          <p>${formatPrice(product.price)}</p>
          <button class="add-cart" data-add="${product.id}">${t("addCart")}</button>
        </div>
        <button class="remove-btn" data-unfavorite="${product.id}">×</button>
      </div>
    `;
  }).join("");
}

function showProductDetails(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;

  $("#productModalBody").innerHTML = `
    <div class="product-detail">
      <img src="${product.image}" alt="${product.name}">
      <div>
        <span class="product-category">${categoryName(product.category)}</span>
        <h2>${product.name}</h2>
        <div class="rating">★ ${product.rating.toFixed(1)}</div>
        <div class="detail-price">${formatPrice(product.price)}</div>
        ${product.oldPrice ? `<div class="old-price">${formatPrice(product.oldPrice)}</div>` : ""}
        <p>${product.description}</p>
        <p class="detail-meta">${t("detailCategory")}: ${categoryName(product.category)}</p>
        <button class="btn btn-primary full-btn" data-add="${product.id}">${t("addCart")}</button>
      </div>
    </div>
  `;

  openModal("productModal");
}

function openModal(id) {
  $("#" + id).classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal(id) {
  $("#" + id).classList.remove("open");

  if (!$(".modal.open")) {
    document.body.style.overflow = "";
  }
}

function changeLanguage(language) {
  if (!translations[language]) return;

  currentLanguage = language;
  localStorage.setItem("megaLanguage", language);
  document.documentElement.lang = language;
  $("#languageSelect").value = language;

  $$("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (translations[language][key]) {
      element.innerHTML = translations[language][key];
    }
  });

  $$("[data-i18n-placeholder]").forEach(element => {
    const key = element.dataset.i18nPlaceholder;
    if (translations[language][key]) {
      element.placeholder = translations[language][key];
    }
  });

  renderCategories();
  renderProducts();
  renderCart();
  renderFavorites();
}

function changeQuantity(id, amount) {
  const item = cart.find(product => product.id === id);
  if (!item) return;

  item.qty += amount;

  if (item.qty <= 0) {
    cart = cart.filter(product => product.id !== id);
  }

  saveData();
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  saveData();
  renderCart();
  showToast(t("removed"));
}

function startCheckout() {
  if (cart.length === 0) {
    showToast(t("cartEmpty"));
    return;
  }

  closeModal("cartModal");
  openModal("checkoutModal");
}

function initTheme() {
  const savedTheme = localStorage.getItem("megaTheme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark");
    $("#themeToggle").textContent = "☀️";
  }
}

$("#themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const dark = document.body.classList.contains("dark");
  $("#themeToggle").textContent = dark ? "☀️" : "🌙";
  localStorage.setItem("megaTheme", dark ? "dark" : "light");
});

$("#languageSelect").addEventListener("change", event => {
  changeLanguage(event.target.value);
});

$("#menuBtn").addEventListener("click", () => {
  $("#nav").classList.toggle("active");
  $("#menuBtn").textContent = $("#nav").classList.contains("active") ? "✕" : "☰";
});

$("#nav").addEventListener("click", event => {
  if (event.target.closest("a")) {
    $("#nav").classList.remove("active");
    $("#menuBtn").textContent = "☰";
  }
});

$("#searchInput").addEventListener("input", renderProducts);
$("#categoryFilter").addEventListener("change", renderProducts);
$("#sortSelect").addEventListener("change", renderProducts);

$("#categoryGrid").addEventListener("click", event => {
  const card = event.target.closest("[data-category]");
  if (!card) return;

  $("#categoryFilter").value = card.dataset.category;
  renderProducts();
  $("#products").scrollIntoView({ behavior: "smooth" });
});

document.addEventListener("click", event => {
  const addButton = event.target.closest("[data-add]");
  if (addButton) {
    addToCart(Number(addButton.dataset.add));
    return;
  }

  const favoriteButton = event.target.closest("[data-favorite]");
  if (favoriteButton) {
    toggleFavorite(Number(favoriteButton.dataset.favorite));
    return;
  }

  const detailButton = event.target.closest("[data-detail]");
  if (detailButton) {
    showProductDetails(Number(detailButton.dataset.detail));
    return;
  }

  const quantityButton = event.target.closest("[data-qty]");
  if (quantityButton) {
    changeQuantity(
      Number(quantityButton.dataset.qty),
      Number(quantityButton.dataset.change)
    );
    return;
  }

  const removeButton = event.target.closest("[data-remove]");
  if (removeButton) {
    removeFromCart(Number(removeButton.dataset.remove));
    return;
  }

  const unfavoriteButton = event.target.closest("[data-unfavorite]");
  if (unfavoriteButton) {
    toggleFavorite(Number(unfavoriteButton.dataset.unfavorite));
    return;
  }

  const closeButton = event.target.closest("[data-close]");
  if (closeButton) {
    closeModal(closeButton.dataset.close);
  }
});

$("#cartBtn").addEventListener("click", () => {
  renderCart();
  openModal("cartModal");
});

$("#favoritesBtn").addEventListener("click", () => {
  renderFavorites();
  openModal("favoritesModal");
});

$("#checkoutBtn").addEventListener("click", startCheckout);

$$(".modal").forEach(modal => {
  modal.addEventListener("click", event => {
    if (event.target === modal) closeModal(modal.id);
  });
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    $$(".modal.open").forEach(modal => closeModal(modal.id));
  }
});

$("#contactForm").addEventListener("submit", event => {
  event.preventDefault();

  const name = $("#contactName").value.trim();
  const phone = $("#contactPhone").value.trim();
  const message = $("#contactMessage").value.trim();

  if (!name || !phone || !message) {
    $("#contactStatus").textContent = t("nameRequired");
    return;
  }

  $("#contactStatus").textContent = t("contactSuccess");
  event.target.reset();
});

$("#checkoutForm").addEventListener("submit", event => {
  event.preventDefault();

  const name = $("#buyerName").value.trim();
  const phone = $("#buyerPhone").value.trim();
  const address = $("#buyerAddress").value.trim();

  if (!name || !phone || !address) {
    $("#checkoutStatus").textContent = t("nameRequired");
    return;
  }

  const order = {
    customer: name,
    phone,
    address,
    comment: $("#buyerComment").value.trim(),
    items: cart,
    total: cart.reduce((sum, item) => {
      const product = products.find(p => p.id === item.id);
      return sum + (product ? product.price * item.qty : 0);
    }, 0),
    date: new Date().toISOString()
  };

  const orders = JSON.parse(localStorage.getItem("megaOrders") || "[]");
  orders.push(order);
  localStorage.setItem("megaOrders", JSON.stringify(orders));

  cart = [];
  saveData();
  renderCart();

  $("#checkoutStatus").textContent = t("orderSuccess");
  event.target.reset();

  setTimeout(() => {
    closeModal("checkoutModal");
    $("#checkoutStatus").textContent = "";
  }, 2500);
});

$("#year").textContent = new Date().getFullYear();

initTheme();
renderCategories();
renderProducts();
renderCart();
renderFavorites();
updateCounters();
changeLanguage(currentLanguage);

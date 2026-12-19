// Update these details and the product array when customizing the restaurant.
const RESTAURANT = {
  name: "Nahon Restaurant and cafe",
  address: "ፈረንሳይ ለጋሲዮን",
  phone: "+251 902 153 505",
  email: "",
  whatsapp: "251972104741",
  telegram: "fre_w3yni",
  hours: "1:00 AM - 3:30 PM",
  websiteUrl: "https://devsmon21.github.io/Nahon/"
};

const DEVELOPER = {
  name: "Simon H",
  email: "nahon219@gmail.com",
  telegram: "peton7",
  address: "",
  photo: "",
  profileUrl: "",
  websiteUrl: ""
};

const SOCIAL_LINKS = {
  facebook: "",
  tiktok: "",
  instagram: ""
};

// Keep product IDs unique. Add or edit products here; category/recommendations are editable too.
const products = [
  {
    id: 1,
    name: "በየዐይነቱ የጾም",
    description: "የኣትክልትና ጥራጥሬ ውጤት ለጤናዎ",
    nameEn: "Assorted Fasting Platter",
    descriptionEn: "A wholesome assortment of vegetables and legumes.",
    price: 320,
    image: "images/special.jpg",
    category: "ባህላዊ ምግቦች",
    featured: true,
    recommendations: [7]
  },
  {
    id: 2,
    name: "የባህል ክትፎ",
    description: "ተመራጭና ተወዳጁ ምግብ የጉራጌ ባህላዊ ምግብ",
    nameEn: "Traditional Kitfo",
    descriptionEn: "A popular traditional Gurage dish.",
    price: 280,
    image: "images/ktfo.jpeg",
    category: "ባህላዊ ምግቦች",
    featured: true,
    recommendations: [4]
  },
  {
    id: 3,
    name: "Margherita Pizza",
    description: "Tomato sauce, mozzarella, basil, and olive oil.",
    nameAm: "ማርጋሪታ ፒዛ",
    descriptionAm: "በቲማቲም ሶስ፣ ሞዛሬላ፣ ባሲል እና የወይራ ዘይት የተዘጋጀ።",
    price: 360,
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80",
    category: "ዋና ምግቦች",
    recommendations: [7, 6]
  },
  {
    id: 4,
    name: "Fresh Garden Salad",
    description: "Seasonal greens, vegetables, and lemon dressing.",
    nameAm: "ትኩስ የአትክልት ሰላጣ",
    descriptionAm: "ወቅታዊ አረንጓዴ ቅጠሎች፣ አትክልቶች እና የሎሚ ማጣፈጫ።",
    price: 190,
    image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?auto=format&fit=crop&w=800&q=80",
    category: "ቀላል ምግቦች",
    recommendations: [5]
  },
  {
    id: 5,
    name: "Chicken Sandwich",
    description: "Grilled chicken, lettuce, tomato, and garlic mayo.",
    nameAm: "የዶሮ ሳንድዊች",
    descriptionAm: "የተጠበሰ ዶሮ፣ ሰላጣ፣ ቲማቲም እና የነጭ ሽንኩርት ማዮኔዝ።",
    price: 300,
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80",
    category: "ዋና ምግቦች",
    recommendations: [7]
  },
  {
    id: 6,
    name: "Chocolate Cake",
    description: "Rich chocolate sponge topped with chocolate cream.",
    nameAm: "የቸኮሌት ኬክ",
    descriptionAm: "በቸኮሌት ክሬም የተሸፈነ ጣፋጭ የቸኮሌት ኬክ።",
    price: 220,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
    category: "ጣፋጮች",
    recommendations: [7]
  },
  {
    id: 7,
    name: "Pepsi",
    description: "Chilled Pepsi, a refreshing match for your meal.",
    nameAm: "ፔፕሲ",
    descriptionAm: "ከምግብዎ ጋር የሚስማማ ቀዝቃዛ ፔፕሲ።",
    price: 65,
    image: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?auto=format&fit=crop&w=800&q=80",
    category: "መጠጦች",
    recommendations: [6]
  },
  {
    id: 8,
    name: "Coca-Cola",
    description: "Chilled Coca cola, a refreshing match for your meal.",
    nameAm: "ኮካ-ኮላ",
    descriptionAm: "ቀዝቃዛ ኮካ-ኮላ።",
    price: 65,
    image: "images/coca.jpg",
    category: "መጠጦች",
    recommendations: [6]
  },
  {
    id: 9,
    name: "Mirinda",
    description: "Mirinda best chioce for your child!",
    nameAm: "ሚሪንዳ",
    descriptionAm: "የሚሪንዳ ብርቱካናማ መጠጥ።",
    price: 65,
    image: "images/orang.jpeg",
    category: "መጠጦች",
    recommendations: [6]
  },
  {
    id: 10,
    name: "Sprite",
    description: "Best with Steak and Meat.",
    nameAm: "ስፕራይት",
    descriptionAm: "ከስጋ ምግቦች ጋር የሚስማማ ቀዝቃዛ ስፕራይት።",
    price: 65,
    image: "images/sprite.jpeg",
    category: "መጠጦች",
    recommendations: [6]
  },
  {
    id: 11,
    name: "Habeshan Tibs",
    description: "Fresh and well fried steak.",
    nameAm: "የሀበሻ ጥብስ",
    descriptionAm: "ትኩስ የሀበሻ ጥብስ።",
    price: 650,
    image: "images/liyu%20tibs.jpeg",
    category: "ባህላዊ ምግቦች",
    featured: true,
    recommendations: [7]
  }
];

const TRANSLATIONS = {
  am: {
    "nav.aria": "ዋና ማውጫ",
    "menu.open": "ማውጫ ክፈት",
    "menu.close": "ማውጫ ዝጋ",
    "nav.home": "መነሻ",
    "nav.menu": "ምናሌ",
    "nav.categories": "ምድቦች",
    "nav.about": "ስለ እኛ",
    "nav.contact": "ያግኙን",
    "language.label": "ቋንቋ",
    "theme.dark": "ጨለማ",
    "theme.light": "ብርሃን",
    "theme.switchDark": "ወደ ጨለማ ገጽታ ቀይር",
    "theme.switchLight": "ወደ ብርሃን ገጽታ ቀይር",
    "cart.aria": "የግዢ ጋሪውን ይመልከቱ",
    "cart.label": "ጋሪ",
    "hero.aria": "የምግብ ማስታወቂያ",
    "hero.eyebrow": "Nahon Restaurant and cafe",
    "hero.title": "ጣዕም ያለው ጊዜ፣ በናሆን",
    "hero.description": "የኢትዮጵያ ባህላዊ ጣዕሞችንና ተወዳጅ መጠጦችን ያጣጥሙ። በቦታው ይመገቡ፣ ይዘው ይሂዱ ወይም እንዲደርስልዎ ይዘዙ።",
    "hero.cta": "ምናሌውን ይመልከቱ",
    "slide.cta": "ምናሌውን ይመልከቱ",
    "slider.previous": "ያለፈው ምስል",
    "slider.next": "ቀጣዩ ምስል",
    "slider.dots": "የምስል ምርጫ",
    "slider.image": "ምስል",
    "specialties.eyebrow": "የናሆን ምርጫ",
    "specialties.title": "የቤታችን ልዩ ጣዕሞች",
    "specialties.traditional.alt": "የባህል ክትፎ",
    "specialties.traditional.title": "የባህል ምግቦች",
    "specialties.traditional.body": "በተወዳጅ የኢትዮጵያ ጣዕም የተዘጋጁ ምርጫዎች።",
    "specialties.fresh.alt": "ትኩስ ጥብስ",
    "specialties.fresh.title": "ትኩስ ምግብ",
    "specialties.fresh.body": "ለመጋራትም ሆነ ብቻዎን ለመደሰት የሚመች።",
    "specialties.fasting.alt": "የጾም ምግብ",
    "specialties.fasting.title": "የጾም ምርጫዎች",
    "specialties.fasting.body": "ከተለያዩ የአትክልትና ጥራጥሬ ምግቦች ይምረጡ።",
    "featured.eyebrow": "የደንበኞቻችን ተወዳጅ",
    "featured.title": "ተወዳጅ ምርጫዎች",
    "menu.eyebrow": "በፍቅር የተዘጋጀ",
    "menu.title": "ምናሌችን",
    "menu.categories": "የምግብ ምድቦች",
    "category.all": "ሁሉም",
    "category.traditional": "ባህላዊ ምግቦች",
    "category.main": "ዋና ምግቦች",
    "category.light": "ቀላል ምግቦች",
    "category.desserts": "ጣፋጮች",
    "category.drinks": "መጠጦች",
    "category.other": "ሌሎች",
    "about.imageAlt": "የናሆን ባህላዊ ምግብ",
    "about.eyebrow": "ስለ እኛ",
    "about.title": "የናሆን ታሪክ",
    "about.body": "ናሆን ሬስቶራንት ከአምስት ዓመታት በላይ ለደንበኞቹ ሲያገለግል ቆይቷል። በጥራት ያለው ምግብ፣ በሞቅ ያለ አቀባበል እና የማይረሱ የመመገቢያ ተሞክሮዎች ላይ በማተኮር ታማኝ የደንበኞች ማህበረሰብ ገንብቷል።",
    "about.missionTitle": "ተልዕኳችን",
    "about.missionBody": "እንግዶቻችን በምቾት የሚደሰቱበትን ጥሩ የምግብ ተሞክሮ ማቅረብ።",
    "about.contact": "ያግኙን",
    "contact.eyebrow": "እንገናኝ",
    "contact.title": "ያግኙን",
    "contact.body": "ትዕዛዝ ወይም ጥያቄ ካለዎት በስልክ ወይም በመልዕክት ያግኙን።",
    "contact.address": "አድራሻ",
    "contact.phone": "ስልክ",
    "contact.email": "ኢሜይል",
    "contact.hours": "የስራ ሰዓት",
    "contact.map": "አድራሻውን በካርታ ይመልከቱ",
    "contact.formTitle": "መልዕክት ይላኩልን",
    "contact.prepare": "የWhatsApp መልዕክት አዘጋጅ",
    "contact.openMessage": "WhatsApp ክፈትና መልዕክቱን ላክ",
    "contact.note": "መልዕክቱ በWhatsApp ይከፈታል፤ ለመላክ Send ይጫኑ።",
    "contact.status": "መልዕክቱ ተዘጋጅቷል፤ WhatsApp ክፈትና Send ይጫኑ።",
    "form.name": "ሙሉ ስም",
    "form.email": "ኢሜይል",
    "form.subject": "ርዕስ",
    "form.message": "መልዕክት",
    "cart.eyebrow": "ትዕዛዝዎ",
    "cart.title": "የግዢ ጋሪ",
    "cart.orderId": "የትዕዛዝ ቁጥር",
    "cart.date": "ቀን",
    "cart.empty": "ጋሪዎ ባዶ ነው። ከምናሌው ምግብ ይምረጡ።",
    "cart.recommendations": "ከዚህ ጋር ይህንም ይምረጡ",
    "cart.total": "ጠቅላላ ድምር",
    "cart.add": "ወደ ጋሪ ጨምር",
    "cart.productId": "የምርት መለያ",
    "cart.decrease": "ቀንስ",
    "cart.increase": "ጨምር",
    "cart.remove": "ከጋሪ አስወግድ",
    "cart.each": "እያንዳንዱ",
    "checkout.title": "የደንበኛ እና የትዕዛዝ መረጃ",
    "checkout.phone": "ስልክ ቁጥር (+251)",
    "checkout.phonePlaceholder": "9 አሃዞች",
    "checkout.phoneHint": "ከ+251 በኋላ ያሉትን 9 አሃዞች ያስገቡ።",
    "checkout.phoneError": "ከ+251 በኋላ ትክክለኛ 9 አሃዞችን ያስገቡ።",
    "checkout.service": "የትዕዛዝ አይነት",
    "checkout.payment": "የክፍያ አማራጭ",
    "checkout.table": "የጠረጴዛ መለያ (Table ID)",
    "checkout.takeawayInfo": "ትዕዛዝዎን ከሬስቶራንቱ ይዘው ይሄዳሉ።",
    "checkout.subcity": "ክፍለ ከተማ (Subcity)",
    "checkout.landmark": "አቅራቢያ ያለ ታዋቂ ቦታ",
    "checkout.notes": "ተጨማሪ ማስታወሻ (ካለ)",
    "checkout.review": "ከማረጋገጥዎ በፊት ትዕዛዝዎን ይመልከቱ",
    "checkout.emptyReview": "በመጀመሪያ ምርት ይምረጡ።",
    "checkout.paymentNote": "ይህ ጣቢያ ክፍያ አያከናውንም። የክፍያ አማራጩ ለሬስቶራንቱ ብቻ ይገለጻል፤ ክፍያዎ ከሬስቶራንቱ ማረጋገጫ በኋላ ይፈጸማል።",
    "checkout.confirm": "ትዕዛዝን አረጋግጥ",
    "checkout.whatsapp": "በWhatsApp ይላኩ",
    "checkout.telegram": "በTelegram ይላኩ",
    "checkout.shareNote": "የተዘጋጀውን መልዕክት ይመልከቱና Send ይጫኑ።",
    "service.dineIn": "በሬስቶራንቱ መመገብ",
    "service.takeaway": "ይዞ መሄድ",
    "service.delivery": "ማድረስ",
    "service.details": "የአገልግሎት ዝርዝር",
    "service.tableId": "የጠረጴዛ መለያ",
    "service.subcity": "ክፍለ ከተማ",
    "service.landmark": "አቅራቢያ ያለ ቦታ",
    "review.orderId": "የትዕዛዝ ቁጥር",
    "review.date": "ቀን",
    "review.customer": "ደንበኛ",
    "review.phone": "ስልክ",
    "review.orderType": "የትዕዛዝ አይነት",
    "review.payment": "ክፍያ",
    "review.total": "ጠቅላላ ድምር",
    "order.empty": "ከመቀጠልዎ በፊት ምርት ይምረጡ።",
    "order.ready": "ትዕዛዝዎ ዝግጁ ነው። መልዕክቱን ለመላክ WhatsApp ወይም Telegram ይምረጡና Send ይጫኑ።",
    "order.new": "አዲስ ትዕዛዝ",
    "order.products": "ምርቶች",
    "order.notes": "ማስታወሻ",
    "order.none": "የለም",
    "order.paymentNotProcessed": "ክፍያ በድረ-ገጹ አልተከናወነም።",
    "contact.messageTitle": "መልዕክት",
    "contact.website": "ድረ-ገጽ",
    "contact.senderEmail": "ኢሜይል",
    "contact.statusReady": "መልዕክቱ ተዘጋጅቷል፤ WhatsApp ክፈትና Send ይጫኑ።",
    "footer.tagline": "ጥሩ ምግብ፣ ሞቅ ያለ አቀባበል።",
    "footer.quickLinks": "ፈጣን ማውጫ",
    "footer.order": "ትዕዛዝዎ",
    "footer.contact": "ያግኙን",
    "footer.social": "በማህበራዊ ሚዲያ",
    "footer.copyright": "መብቱ በህግ የተጠበቀ ነው።",
    "developer.eyebrow": "የድረ-ገጹ አበልጻጊ",
    "developer.address": "አድራሻ",
    "developer.profile": "የአበልጻጊው ፕሮፋይል",
    "developer.promo": "ለተጨማሪ የድረ-ገጽና ዲጂታል አገልግሎቶች ይጎብኙ፦",
    "developer.websitePlaceholder": "የድረ-ገጽ አድራሻውን እዚህ ያስገቡ",
    "social.add": "{name} ማገናኛን script.js ውስጥ ያስገቡ"
  },
  en: {
    "nav.aria": "Main navigation",
    "menu.open": "Open menu",
    "menu.close": "Close menu",
    "nav.home": "Home",
    "nav.menu": "Menu",
    "nav.categories": "Categories",
    "nav.about": "About",
    "nav.contact": "Contact",
    "language.label": "Language",
    "theme.dark": "Dark",
    "theme.light": "Light",
    "theme.switchDark": "Switch to dark theme",
    "theme.switchLight": "Switch to light theme",
    "cart.aria": "View shopping cart",
    "cart.label": "Cart",
    "hero.aria": "Restaurant promotions",
    "hero.eyebrow": "Nahon Restaurant and cafe",
    "hero.title": "A delicious moment at Nahon",
    "hero.description": "Enjoy traditional Ethiopian flavors and favorite drinks. Dine in, take away, or order delivery.",
    "hero.cta": "Explore the menu",
    "slide.cta": "Explore Menu",
    "slider.previous": "Previous image",
    "slider.next": "Next image",
    "slider.dots": "Choose a slide",
    "slider.image": "Slide",
    "specialties.eyebrow": "Nahon favorites",
    "specialties.title": "Our specialties",
    "specialties.traditional.alt": "Traditional kitfo",
    "specialties.traditional.title": "Traditional dishes",
    "specialties.traditional.body": "Favorites prepared with beloved Ethiopian flavors.",
    "specialties.fresh.alt": "Fresh tibs",
    "specialties.fresh.title": "Freshly prepared",
    "specialties.fresh.body": "Great for sharing or enjoying on your own.",
    "specialties.fasting.alt": "Fasting platter",
    "specialties.fasting.title": "Fasting choices",
    "specialties.fasting.body": "Choose from a variety of vegetable and legume dishes.",
    "featured.eyebrow": "Customer favorites",
    "featured.title": "Popular picks",
    "menu.eyebrow": "Made with care",
    "menu.title": "Our menu",
    "menu.categories": "Food categories",
    "category.all": "All",
    "category.traditional": "Traditional dishes",
    "category.main": "Main dishes",
    "category.light": "Light meals",
    "category.desserts": "Desserts",
    "category.drinks": "Drinks",
    "category.other": "Other",
    "about.imageAlt": "Traditional food at Nahon",
    "about.eyebrow": "About us",
    "about.title": "Our story",
    "about.body": "Nahon Restaurant has been serving guests for more than five years. Through quality food, welcoming service, and memorable dining experiences, we have built a loyal customer community in Ferensay Legasiyon.",
    "about.missionTitle": "Our mission",
    "about.missionBody": "To offer our guests a comfortable place to enjoy a satisfying meal.",
    "about.contact": "Contact us",
    "contact.eyebrow": "Get in touch",
    "contact.title": "Contact us",
    "contact.body": "Call or message us if you have an order or a question.",
    "contact.address": "Address",
    "contact.phone": "Phone",
    "contact.email": "Email",
    "contact.hours": "Opening hours",
    "contact.map": "View location on map",
    "contact.formTitle": "Send us a message",
    "contact.prepare": "Prepare WhatsApp message",
    "contact.openMessage": "Open WhatsApp and send the message",
    "contact.note": "Your message opens in WhatsApp; tap Send to deliver it.",
    "contact.status": "Your message is ready; open WhatsApp and tap Send.",
    "form.name": "Full name",
    "form.email": "Email",
    "form.subject": "Subject",
    "form.message": "Message",
    "cart.eyebrow": "Your order",
    "cart.title": "Shopping cart",
    "cart.orderId": "Order ID",
    "cart.date": "Date",
    "cart.empty": "Your cart is empty. Choose an item from the menu.",
    "cart.recommendations": "You might also like",
    "cart.total": "Total",
    "cart.add": "Add to cart",
    "cart.productId": "Product ID",
    "cart.decrease": "Decrease quantity",
    "cart.increase": "Increase quantity",
    "cart.remove": "Remove from cart",
    "cart.each": "each",
    "checkout.title": "Customer and order details",
    "checkout.phone": "Phone number (+251)",
    "checkout.phonePlaceholder": "9 digits",
    "checkout.phoneHint": "Enter the 9 digits after +251.",
    "checkout.phoneError": "Enter exactly 9 digits after +251.",
    "checkout.service": "Order type",
    "checkout.payment": "Payment option",
    "checkout.table": "Table ID",
    "checkout.takeawayInfo": "Pick up your order from the restaurant.",
    "checkout.subcity": "Subcity",
    "checkout.landmark": "Nearby landmark",
    "checkout.notes": "Additional notes (optional)",
    "checkout.review": "Review your order before confirming",
    "checkout.emptyReview": "Choose a product to get started.",
    "checkout.paymentNote": "This website does not process payments. Your payment choice is shared with the restaurant; pay only after the restaurant confirms your order.",
    "checkout.confirm": "Prepare order confirmation",
    "checkout.whatsapp": "Send with WhatsApp",
    "checkout.telegram": "Send with Telegram",
    "checkout.shareNote": "Review the prepared message in the app, then tap Send.",
    "service.dineIn": "Dine in",
    "service.takeaway": "Take away",
    "service.delivery": "Delivery",
    "service.details": "Service details",
    "service.tableId": "Table ID",
    "service.subcity": "Subcity",
    "service.landmark": "Nearby landmark",
    "review.orderId": "Order ID",
    "review.date": "Date",
    "review.customer": "Customer",
    "review.phone": "Phone",
    "review.orderType": "Order type",
    "review.payment": "Payment",
    "review.total": "Total",
    "order.empty": "Please add an item before continuing.",
    "order.ready": "Your order is ready. Choose WhatsApp or Telegram, then tap Send to share it.",
    "order.new": "New order",
    "order.products": "Products",
    "order.notes": "Notes",
    "order.none": "None",
    "order.paymentNotProcessed": "Payment has not been processed by the website.",
    "contact.messageTitle": "Contact message",
    "contact.website": "Website",
    "contact.senderEmail": "Email",
    "contact.statusReady": "Your message is ready; open WhatsApp and tap Send.",
    "footer.tagline": "Good food and a warm welcome.",
    "footer.quickLinks": "Quick links",
    "footer.order": "Your order",
    "footer.contact": "Contact",
    "footer.social": "Follow us",
    "footer.copyright": "All rights reserved.",
    "developer.eyebrow": "Website developer",
    "developer.address": "Address",
    "developer.profile": "Developer profile",
    "developer.promo": "For more website and digital services, visit:",
    "developer.websitePlaceholder": "Add the developer website URL here",
    "social.add": "Add the {name} link in script.js"
  }
};

const menuGrid = document.getElementById("menuGrid");
const featuredGrid = document.getElementById("featuredGrid");
const categoryFilters = document.getElementById("categoryFilters");
const cartCount = document.getElementById("cartCount");
const orderItems = document.getElementById("orderItems");
const orderTotal = document.getElementById("orderTotal");
const orderReview = document.getElementById("orderReview");
const orderIdElement = document.getElementById("orderId");
const orderDateElement = document.getElementById("orderDate");
const recommendations = document.getElementById("recommendations");
const recommendationItems = document.getElementById("recommendationItems");
const orderForm = document.getElementById("orderForm");
const orderMessage = document.getElementById("orderMessage");
const shareOptions = document.getElementById("shareOptions");
const whatsappLink = document.getElementById("whatsappLink");
const telegramLink = document.getElementById("telegramLink");
const serviceType = document.getElementById("serviceType");
const dineInFields = document.getElementById("dineInFields");
const takeawayFields = document.getElementById("takeawayFields");
const deliveryFields = document.getElementById("deliveryFields");
const tableId = document.getElementById("tableId");
const subcity = document.getElementById("subcity");
const landmark = document.getElementById("landmark");
const cart = {};
let activeCategory = "all";
let currentOrder = createOrderReference();
let currentLanguage = localStorage.getItem("nahon-language") === "en" ? "en" : "am";
let currentTheme = localStorage.getItem("nahon-theme") === "dark" ? "dark" : "light";

function t(key) {
  return TRANSLATIONS[currentLanguage][key] || TRANSLATIONS.am[key] || key;
}

function getProductName(product) {
  return currentLanguage === "en"
    ? (product.nameEn || product.name)
    : (product.nameAm || product.name);
}

function getProductDescription(product) {
  return currentLanguage === "en"
    ? (product.descriptionEn || product.description)
    : (product.descriptionAm || product.description);
}

function getCategoryLabel(category) {
  const keys = {
    all: "category.all",
    "ባህላዊ ምግቦች": "category.traditional",
    "ዋና ምግቦች": "category.main",
    "ቀላል ምግቦች": "category.light",
    "ጣፋጮች": "category.desserts",
    "መጠጦች": "category.drinks",
    "ሌሎች": "category.other"
  };
  return keys[category] ? t(keys[category]) : category;
}

function applyLanguage(language) {
  currentLanguage = language === "en" ? "en" : "am";
  document.documentElement.lang = currentLanguage;
  localStorage.setItem("nahon-language", currentLanguage);

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    element.setAttribute("aria-label", t(element.dataset.i18nAriaLabel));
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
    element.alt = t(element.dataset.i18nAlt);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });

  document.querySelectorAll("[data-language]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.language === currentLanguage));
  });
  const menuToggle = document.getElementById("menuToggle");
  if (menuToggle) {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-label", t(isExpanded ? "menu.close" : "menu.open"));
  }
  updateThemeControl();
}

function updateThemeControl() {
  const themeToggle = document.getElementById("themeToggle");
  if (!themeToggle) return;

  const isDark = currentTheme === "dark";
  document.documentElement.dataset.theme = currentTheme;
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute("aria-label", t(isDark ? "theme.switchLight" : "theme.switchDark"));
  document.getElementById("themeLabel").textContent = t(isDark ? "theme.light" : "theme.dark");
  themeToggle.querySelector(".theme-icon").textContent = isDark ? "☀" : "☾";
  localStorage.setItem("nahon-theme", currentTheme);
}

function formatPrice(price) {
  return `${Number(price).toLocaleString("en-US")} ETB`;
}

// A browser-generated reference is useful for a static demo, but is not a server-guaranteed ID.
function createOrderReference(type = serviceType.value, productId = Object.keys(cart)[0]) {
  const now = new Date();
  const weekday = new Intl.DateTimeFormat("en-US", { weekday: "long" }).format(now);
  const weekdayCode = `${weekday[0]}${weekday[weekday.length - 1]}`.toUpperCase();
  const typeCodes = { "dine-in": "DN", takeaway: "TW", delivery: "DL" };
  const hour = String(now.getHours() % 12 || 12).padStart(2, "0");
  const productCode = String(productId || 0).padStart(2, "0").slice(-2);

  return { id: `${weekdayCode}-${typeCodes[type] || "DN"}-${hour}-${productCode}`, date: now };
}

function getCustomerPhone(formData) {
  return `+251${String(formData.get("phoneNumber") || "").trim()}`;
}

function displayDate(date) {
  const locale = currentLanguage === "am" ? "am-ET" : "en-GB";
  return date.toLocaleString(locale, { dateStyle: "medium", timeStyle: "short" });
}

function getCategory(product) {
  return product.category || "ሌሎች";
}

function getCartQuantity() {
  return Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
}

function getCartTotal() {
  return Object.keys(cart).reduce((sum, id) => {
    const product = products.find((item) => item.id === Number(id));
    return sum + product.price * cart[id];
  }, 0);
}

function renderProductCard(product) {
  const name = getProductName(product);
  return `
    <article class="product-card">
      <img src="${product.image}" alt="${name}" loading="lazy">
      <div class="product-details">
        <div class="product-meta">
          <span>${getCategoryLabel(getCategory(product))}</span>
          <span>ID: ${product.id}</span>
        </div>
        <h3>${name}</h3>
        <p>${getProductDescription(product)}</p>
        <div class="product-footer">
          <span class="price">${formatPrice(product.price)}</span>
          <button class="order-button" type="button" data-product-id="${product.id}">${t("cart.add")}</button>
        </div>
      </div>
    </article>
  `;
}

function renderFeaturedProducts() {
  featuredGrid.innerHTML = products
    .filter((product) => product.featured)
    .slice(0, 3)
    .map(renderProductCard)
    .join("");
}

function renderCategoryFilters() {
  const categories = ["all", ...new Set(products.map(getCategory))];

  categoryFilters.innerHTML = categories.map((category) => `
    <button class="category-button${category === activeCategory ? " active" : ""}"
      type="button" data-category="${category}" aria-pressed="${category === activeCategory}">
      ${getCategoryLabel(category)}
    </button>
  `).join("");
}

function renderMenu() {
  const visibleProducts = activeCategory === "all"
    ? products
    : products.filter((product) => getCategory(product) === activeCategory);

  menuGrid.innerHTML = visibleProducts.map(renderProductCard).join("");
}

function renderRecommendations() {
  const suggestedIds = new Set();

  Object.keys(cart).forEach((id) => {
    const product = products.find((item) => item.id === Number(id));
    (product.recommendations || []).forEach((suggestedId) => {
      if (!cart[suggestedId]) {
        suggestedIds.add(suggestedId);
      }
    });
  });

  const suggestions = products.filter((product) => suggestedIds.has(product.id));
  recommendations.hidden = suggestions.length === 0;
  recommendationItems.innerHTML = suggestions.map((product) => `
    <div class="recommendation-card">
      <span>${getProductName(product)} - ${formatPrice(product.price)}</span>
      <button class="order-button" type="button" data-product-id="${product.id}">${t("cart.add")}</button>
    </div>
  `).join("");
}

function appendReviewLine(label, value) {
  const row = document.createElement("div");
  const labelElement = document.createElement("span");
  const valueElement = document.createElement("strong");

  row.className = "review-line";
  labelElement.textContent = label;
  valueElement.textContent = value;
  row.append(labelElement, valueElement);
  orderReview.append(row);
}

function getServiceDetails(formData) {
  const type = formData.get("serviceType");

  if (type === "delivery") {
    return {
      label: t("service.delivery"),
      details: `${t("service.subcity")}: ${formData.get("subcity").trim()}, ${t("service.landmark")}: ${formData.get("landmark").trim()}`
    };
  }

  if (type === "takeaway") {
    return { label: t("service.takeaway"), details: t("checkout.takeawayInfo") };
  }

  return { label: t("service.dineIn"), details: `${t("service.tableId")}: ${formData.get("tableId").trim()}` };
}

function renderOrderReview() {
  orderReview.replaceChildren();

  if (Object.keys(cart).length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-order";
    empty.textContent = t("checkout.emptyReview");
    orderReview.append(empty);
    return;
  }

  const formData = new FormData(orderForm);
  const service = getServiceDetails(formData);
  appendReviewLine(t("review.orderId"), currentOrder.id);
  appendReviewLine(t("review.date"), displayDate(currentOrder.date));

  const name = formData.get("customerName").trim();
  const phone = getCustomerPhone(formData);
  if (name) appendReviewLine(t("review.customer"), name);
  if (phone) appendReviewLine(t("review.phone"), phone);

  appendReviewLine(t("review.orderType"), service.label);
  appendReviewLine(t("service.details"), service.details);
  appendReviewLine(t("review.payment"), formData.get("paymentOption"));

  Object.keys(cart).forEach((id) => {
    const product = products.find((item) => item.id === Number(id));
    appendReviewLine(
      `${getProductName(product)} (ID ${product.id}) x${cart[id]} · ${formatPrice(product.price)} × ${cart[id]}`,
      formatPrice(product.price * cart[id])
    );
  });

  appendReviewLine(t("review.total"), formatPrice(getCartTotal()));
}

function updateOrderReference() {
  orderIdElement.textContent = currentOrder.id;
  orderDateElement.textContent = displayDate(currentOrder.date);
}

function renderCart() {
  const ids = Object.keys(cart);
  cartCount.textContent = getCartQuantity();
  orderTotal.textContent = formatPrice(getCartTotal());

  if (ids.length === 0) {
    orderItems.innerHTML = `<p class="empty-order">${t("cart.empty")}</p>`;
  } else {
    orderItems.innerHTML = ids.map((id) => {
      const product = products.find((item) => item.id === Number(id));
      const quantity = cart[id];
      const subtotal = product.price * quantity;

      return `
        <article class="order-row">
          <img src="${product.image}" alt="${getProductName(product)}">
          <div class="order-product">
          <h4>${getProductName(product)}</h4>
          <p class="order-product-id">${t("cart.productId")}: ${product.id}</p>
          <p>${getProductDescription(product)}</p>
            <p>${formatPrice(product.price)} × ${quantity} = <strong>${formatPrice(subtotal)}</strong></p>
          </div>
          <div class="quantity-controls">
            <button type="button" data-action="decrease" data-product-id="${product.id}" aria-label="${t("cart.decrease")}">−</button>
            <strong>${quantity}</strong>
            <button type="button" data-action="increase" data-product-id="${product.id}" aria-label="${t("cart.increase")}">+</button>
            <button class="remove-item" type="button" data-action="remove" data-product-id="${product.id}" aria-label="${t("cart.remove")}">×</button>
          </div>
        </article>
      `;
    }).join("");
  }

  renderRecommendations();
  renderOrderReview();
}

function clearShareOptions() {
  shareOptions.hidden = true;
  orderMessage.textContent = "";
}

function addProduct(productId) {
  cart[productId] = (cart[productId] || 0) + 1;
  currentOrder = createOrderReference(serviceType.value, Object.keys(cart)[0]);
  updateOrderReference();
  clearShareOptions();
  renderCart();
}

function updateQuantity(productId, action) {
  if (!cart[productId]) return;

  if (action === "remove") {
    delete cart[productId];
  } else {
    cart[productId] += action === "increase" ? 1 : -1;
    if (cart[productId] <= 0) delete cart[productId];
  }

  currentOrder = createOrderReference(serviceType.value, Object.keys(cart)[0]);
  updateOrderReference();

  clearShareOptions();
  renderCart();
}

// Only the fields for the chosen service are shown and required.
function updateServiceFields() {
  const type = serviceType.value;
  dineInFields.hidden = type !== "dine-in";
  takeawayFields.hidden = type !== "takeaway";
  deliveryFields.hidden = type !== "delivery";
  tableId.required = type === "dine-in";
  subcity.required = type === "delivery";
  landmark.required = type === "delivery";
  currentOrder = createOrderReference(type);
  updateOrderReference();
  clearShareOptions();
  renderOrderReview();
}

function configureRestaurantDetails() {
  document.title = RESTAURANT.name;
  document.querySelectorAll("[data-restaurant-name]").forEach((element) => {
    element.textContent = RESTAURANT.name;
  });

  document.getElementById("restaurantAddress").textContent = RESTAURANT.address;
  document.getElementById("restaurantHours").textContent = RESTAURANT.hours;

  const phoneLink = document.getElementById("restaurantPhone");
  phoneLink.textContent = RESTAURANT.phone;
  phoneLink.href = `tel:${RESTAURANT.phone.replace(/[^\d+]/g, "")}`;

  if (RESTAURANT.email) {
    const emailLink = document.getElementById("restaurantEmail");
    emailLink.textContent = RESTAURANT.email;
    emailLink.href = `mailto:${RESTAURANT.email}`;
    document.getElementById("restaurantEmailRow").hidden = false;
  }

  const whatsappElement = document.getElementById("restaurantWhatsapp");
  whatsappElement.textContent = `+${RESTAURANT.whatsapp}`;
  whatsappElement.href = `https://wa.me/${RESTAURANT.whatsapp}`;

  document.getElementById("copyrightYear").textContent = new Date().getFullYear();
}

const SOCIAL_ICONS = {
  facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.6 1.6-1.6h1.7V3.5c-.3 0-1.3-.1-2.4-.1-2.5 0-4.2 1.5-4.2 4.3v2.2H7.4V13h2.8v8z"/></svg>',
  tiktok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.6 7.3a5.8 5.8 0 0 1-3.5-1.2v8a5.5 5.5 0 1 1-5.5-5.5c.4 0 .8 0 1.2.1v3.1a2.5 2.5 0 1 0 1.7 2.3V2.5h3.1c.2 2 1.6 3.6 3.5 4.1z"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10m0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6m5.5-3a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4"/></svg>',
  telegram: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m21.8 4.6-3.3 15.6c-.2 1.1-.8 1.4-1.7.9l-4.7-3.5-2.3 2.2c-.3.3-.5.5-1 .5l.4-4.8 8.8-8c.4-.4-.1-.6-.6-.2L6.5 14.2 1.9 12.8c-1-.3-1-1 .2-1.5L20 4.2c.9-.3 1.7.2 1.8.4"/></svg>'
};

function renderSocialLinks() {
  const container = document.getElementById("restaurantSocialLinks");
  const labels = {
    facebook: "Facebook",
    tiktok: "TikTok",
    instagram: "Instagram",
    telegram: "Telegram"
  };

  container.innerHTML = Object.keys(labels).map((network) => {
    const url = network === "telegram"
      ? `https://t.me/${RESTAURANT.telegram.replace(/^@/, "")}`
      : SOCIAL_LINKS[network];
    return `
      <a class="social-link${url ? "" : " unconfigured"}" href="${url || "#"}"
        data-social="${network}" aria-label="${labels[network]}"
        title="${url ? labels[network] : `Add ${labels[network]} URL in script.js`}"
        ${url ? 'target="_blank" rel="noopener noreferrer"' : 'aria-disabled="true"'}>
        ${SOCIAL_ICONS[network]}
      </a>
    `;
  }).join("");
}

function configureDeveloperDetails() {
  document.getElementById("developerTitle").textContent = DEVELOPER.name;
  const avatar = document.getElementById("developerAvatar");

  if (DEVELOPER.photo) {
    const image = document.createElement("img");
    image.src = DEVELOPER.photo;
    image.alt = `${DEVELOPER.name} profile`;
    avatar.replaceChildren(image);
  } else {
    avatar.textContent = DEVELOPER.name.split(/\s+/).map((part) => part[0]).join("").slice(0, 2).toUpperCase();
  }

  const emailLink = document.getElementById("developerEmail");
  if (DEVELOPER.email) {
    emailLink.href = `mailto:${DEVELOPER.email}`;
    emailLink.textContent = DEVELOPER.email;
  } else {
    emailLink.hidden = true;
  }

  const address = document.getElementById("developerAddress");
  if (DEVELOPER.address) {
    address.textContent = `${t("developer.address")}: ${DEVELOPER.address}`;
    address.hidden = false;
  }

  const profileLink = document.getElementById("developerProfileLink");
  if (DEVELOPER.profileUrl) {
    profileLink.href = DEVELOPER.profileUrl;
    profileLink.hidden = false;
  }

  const websiteLink = document.getElementById("developerWebsiteLink");
  if (DEVELOPER.websiteUrl) {
    websiteLink.href = DEVELOPER.websiteUrl;
    websiteLink.textContent = DEVELOPER.websiteUrl;
  } else {
    websiteLink.textContent = t("developer.websitePlaceholder");
    websiteLink.setAttribute("aria-disabled", "true");
  }

  const telegramLink = document.getElementById("developerTelegram");
  telegramLink.href = `https://t.me/${DEVELOPER.telegram.replace(/^@/, "")}`;
  telegramLink.textContent = `Telegram: @${DEVELOPER.telegram.replace(/^@/, "")}`;
}

const slides = [
  {
    image: "images/special.jpg",
    alt: "የጾም ምግብ",
    altEn: "Ethiopian fasting platter",
    headingAm: "የባህል ጣዕም፣ በናሆን",
    descriptionAm: "በፍቅር የተዘጋጁ ትኩስ የኢትዮጵያ ምግቦችን ያጣጥሙ።",
    headingEn: "A taste of tradition",
    descriptionEn: "Enjoy freshly prepared Ethiopian favorites, made with care."
  },
  {
    image: "images/tibs.jpeg",
    alt: "የኢትዮጵያ ጥብስ",
    altEn: "Ethiopian tibs",
    headingAm: "ልዩ የጥብስ ጣዕም",
    descriptionAm: "ጣፋጭ ጥብስና ባህላዊ ማጣፈጫዎች ለማይረሳ ጊዜ።",
    headingEn: "Savor our signature tibs",
    descriptionEn: "Tender, flavorful tibs and traditional sides for a memorable meal."
  },
  {
    image: "images/wet.jpeg",
    alt: "የኢትዮጵያ ወጥ",
    altEn: "Ethiopian stew",
    headingAm: "አብረው የሚያጣጥሙት ጣዕም",
    descriptionAm: "ከቤተሰብዎና ከጓደኞችዎ ጋር በሞቅ ያለ አቀባበል ይመገቡ።",
    headingEn: "Good food, shared moments",
    descriptionEn: "Gather with family and friends for comforting food and a warm welcome."
  }
];
let activeSlide = 0;
let slideTimer;

function showSlide(index) {
  activeSlide = (index + slides.length) % slides.length;
  const image = document.getElementById("heroImage");
  image.src = slides[activeSlide].image;
  image.alt = currentLanguage === "en" ? slides[activeSlide].altEn : slides[activeSlide].alt;
  document.getElementById("slideHeading").textContent = currentLanguage === "en"
    ? slides[activeSlide].headingEn
    : slides[activeSlide].headingAm;
  document.getElementById("slideDescription").textContent = currentLanguage === "en"
    ? slides[activeSlide].descriptionEn
    : slides[activeSlide].descriptionAm;
  document.querySelectorAll(".slider-dot").forEach((dot, dotIndex) => {
    dot.classList.toggle("active", dotIndex === activeSlide);
    dot.setAttribute("aria-pressed", String(dotIndex === activeSlide));
  });
}

function renderSliderDots() {
  const dots = document.getElementById("sliderDots");
  dots.innerHTML = slides.map((slide, index) => `
    <button class="slider-dot${index === activeSlide ? " active" : ""}" type="button"
      data-slide="${index}" aria-label="${t("slider.image")} ${index + 1}" aria-pressed="${index === activeSlide}"></button>
  `).join("");
}

function startSlider() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  slideTimer = window.setInterval(() => showSlide(activeSlide + 1), 6000);
}

function createOrderMessage() {
  const formData = new FormData(orderForm);
  const serviceTypeValue = formData.get("serviceType");
  const customerName = String(formData.get("customerName")).trim();
  const serviceMessages = {
    "dine-in": `Hello Nahon Restaurant! My name is ${customerName}. I'd like to enjoy a meal at your restaurant.`,
    takeaway: `Hello Nahon Restaurant! My name is ${customerName}. I'd like to order the following items for takeaway.`,
    delivery: `Hello Nahon Restaurant! My name is ${customerName}. I'd like to have these items delivered to my location.`
  };
  const items = Object.keys(cart).map((id) => {
    const product = products.find((item) => item.id === Number(id));
    return [
      `• ${getProductName(product)} (ID ${product.id})`,
      `  Quantity: ${cart[id]} | Unit price: ${formatPrice(product.price)} | Subtotal: ${formatPrice(product.price * cart[id])}`
    ].join("\n");
  });
  const deliveryLocation = serviceTypeValue === "delivery"
    ? `Delivery location: ${String(formData.get("subcity")).trim()}, ${String(formData.get("landmark")).trim()}`
    : "";
  const tableDetails = serviceTypeValue === "dine-in"
    ? `Table ID: ${String(formData.get("tableId")).trim()}`
    : "";
  const notes = String(formData.get("orderNotes") || "").trim();
  const websiteUrl = RESTAURANT.websiteUrl.trim() || "[Website URL]";

  return [
    `*Date:* ${displayDate(currentOrder.date)} | *Order ID: ${currentOrder.id}*`,
    `*Customer Message*\n${serviceMessages[serviceTypeValue]}`,
    "",
    "*Customer Information*",
    `Full name: ${customerName}`,
    `Phone number: ${getCustomerPhone(formData)}`,
    `Order type: ${t(`service.${serviceTypeValue === "dine-in" ? "dineIn" : serviceTypeValue}`)}`,
    ...(deliveryLocation ? [deliveryLocation] : []),
    ...(tableDetails ? [tableDetails] : []),
    `Payment preference: ${formData.get("paymentOption")}`,
    "",
    "*Order Details*",
    ...items,
    "",
    `*TOTAL: ${formatPrice(getCartTotal())}*`,
    `*Order date & time:* ${displayDate(currentOrder.date)}`,
    ...(notes ? [`Notes: ${notes}`] : []),
    "",
    `For more information and services, visit Nahon Restaurant's website: ${websiteUrl}`
  ].join("\n");
}

function setShareLinks(message) {
  const encodedMessage = encodeURIComponent(message);
  whatsappLink.href = `https://wa.me/${RESTAURANT.whatsapp}?text=${encodedMessage}`;
  telegramLink.href = `https://t.me/${RESTAURANT.telegram.replace(/^@/, "")}?text=${encodedMessage}`;
  shareOptions.hidden = false;
}

function refreshLocalizedContent() {
  renderFeaturedProducts();
  renderCategoryFilters();
  renderMenu();
  renderSliderDots();
  showSlide(activeSlide);
  updateOrderReference();
  renderCart();

  if (DEVELOPER.address) {
    document.getElementById("developerAddress").textContent = `${t("developer.address")}: ${DEVELOPER.address}`;
  }
  if (!DEVELOPER.websiteUrl) {
    document.getElementById("developerWebsiteLink").textContent = t("developer.websitePlaceholder");
  }
}

document.querySelectorAll("[data-language]").forEach((button) => {
  button.addEventListener("click", () => {
    applyLanguage(button.dataset.language);
    refreshLocalizedContent();
  });
});

document.getElementById("themeToggle").addEventListener("click", () => {
  currentTheme = currentTheme === "dark" ? "light" : "dark";
  updateThemeControl();
});

menuGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-product-id]");
  if (button) addProduct(button.dataset.productId);
});

featuredGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-product-id]");
  if (button) addProduct(button.dataset.productId);
});

categoryFilters.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;

  activeCategory = button.dataset.category === "all" ? "all" : button.dataset.category;
  renderCategoryFilters();
  renderMenu();
});

orderItems.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (button) updateQuantity(button.dataset.productId, button.dataset.action);
});

recommendationItems.addEventListener("click", (event) => {
  const button = event.target.closest("[data-product-id]");
  if (button) addProduct(button.dataset.productId);
});

document.getElementById("menuToggle").addEventListener("click", (event) => {
  const button = event.currentTarget;
  const isExpanded = button.getAttribute("aria-expanded") === "true";
  button.setAttribute("aria-expanded", String(!isExpanded));
  button.setAttribute("aria-label", t(isExpanded ? "menu.open" : "menu.close"));
  document.getElementById("navLinks").classList.toggle("is-open", !isExpanded);
});

document.getElementById("navLinks").addEventListener("click", (event) => {
  if (!event.target.closest("a")) return;
  document.getElementById("navLinks").classList.remove("is-open");
  const toggle = document.getElementById("menuToggle");
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-label", t("menu.open"));
});

document.getElementById("cartToggle").addEventListener("click", () => {
  document.getElementById("cart").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("previousSlide").addEventListener("click", () => showSlide(activeSlide - 1));
document.getElementById("nextSlide").addEventListener("click", () => showSlide(activeSlide + 1));
document.getElementById("sliderDots").addEventListener("click", (event) => {
  const dot = event.target.closest("[data-slide]");
  if (dot) showSlide(Number(dot.dataset.slide));
});

document.getElementById("heroImage").addEventListener("mouseenter", () => window.clearInterval(slideTimer));
document.getElementById("heroImage").addEventListener("mouseleave", startSlider);
serviceType.addEventListener("change", updateServiceFields);
const phoneInput = document.getElementById("phoneNumber");
phoneInput.addEventListener("input", () => {
  const isValidPhone = /^\d{9}$/.test(phoneInput.value);
  phoneInput.setCustomValidity(phoneInput.value && !isValidPhone ? t("checkout.phoneError") : "");
});
orderForm.addEventListener("input", () => {
  clearShareOptions();
  renderOrderReview();
});

orderForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (Object.keys(cart).length === 0) {
    orderMessage.textContent = t("order.empty");
    return;
  }

  currentOrder = createOrderReference(serviceType.value, Object.keys(cart)[0]);
  updateOrderReference();
  renderOrderReview();
  setShareLinks(createOrderMessage());
  orderMessage.textContent = t("order.ready");
});

document.getElementById("contactForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const formData = new FormData(form);
  const message = [
    `${RESTAURANT.name} - ${t("contact.messageTitle")}`,
    `${t("form.name")}: ${formData.get("name").trim()}`,
    `${t("contact.senderEmail")}: ${formData.get("email").trim()}`,
    `${t("form.subject")}: ${formData.get("subject").trim()}`,
    `${t("form.message")}: ${formData.get("message").trim()}`
  ].join("\n");

  const sendLink = document.getElementById("contactWhatsAppLink");
  sendLink.href = `https://wa.me/${RESTAURANT.whatsapp}?text=${encodeURIComponent(message)}`;
  sendLink.hidden = false;
  document.getElementById("contactStatus").textContent = t("contact.statusReady");
});

document.querySelectorAll("[data-social]").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (link.getAttribute("aria-disabled") === "true") event.preventDefault();
  });
});

document.getElementById("developerWebsiteLink").addEventListener("click", (event) => {
  if (DEVELOPER.websiteUrl) return;
  event.preventDefault();
});

document.getElementById("contactForm").addEventListener("input", () => {
  document.getElementById("contactWhatsAppLink").hidden = true;
  document.getElementById("contactStatus").textContent = "";
});

configureRestaurantDetails();
configureDeveloperDetails();
applyLanguage(currentLanguage);
renderSocialLinks();
renderSliderDots();
renderFeaturedProducts();
renderCategoryFilters();
renderMenu();
updateServiceFields();
updateOrderReference();
renderCart();
showSlide(0);
startSlider();

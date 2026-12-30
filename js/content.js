/* =====================================================================
   ВМІСТ САЙТУ
   Усе, що ви міняєте, лежить у цьому файлі. Код сайту чіпати не треба.
   Кожен текст має два варіанти: uk (українська) та en (англійська).
   ===================================================================== */

const SITE = {

  /* --- хто ви --- */
  name: { uk: "Аліна", en: "Alina" },
  city: { uk: "Аліканте · Коста-Бланка", en: "Alicante · Costa Blanca" },

  /* --- контакти: нік або повне посилання --- */
  contacts: {
    telegram: "@alinasitka",
    instagram: "https://www.instagram.com/alina.sitka/",
    email: "alina.sitka.work@gmail.com"
  },

  /* --- ваші фото лежать у теці assets ---
     Focus каже, яку частину фото тримати в кадрі, коли воно обрізається:
     перше число — зліва направо, друге — згори донизу. */
  heroPhoto: "assets/alina-hero.webp",   // кадр у шапці
  heroPhotoFocus: "64% 40%",
  portrait: "assets/alina-2.jpg",        // фото в розділі «привіт»
  portraitFocus: "45% 22%",
  portrait2: "",                         // друге, мале фото поверх першого (порожньо = не показувати)
  portrait2Focus: "50% 18%",
  heroVideo: "",     // необов'язково: короткий беззвучний ролик на фоні шапки,
                     // 5–10 секунд, до 5 МБ. наприклад "assets/hero.mp4"

  /* --- якість відео на старті: "1080p", "720p" або "auto" (Vimeo сам підбирає під інтернет глядача) --- */
  videoQuality: "1080p",

  /* --- програми, якими ви працюєте --- */
  tools: ["davinci resolve", "capcut", "lightroom", "photoshop"],

  /* Три показники на першому екрані: число і підпис двома мовами */
  stats: [
    { n: "3",   uk: "роки досвіду",         en: "years of experience" },
    { n: "50+", uk: "задоволених клієнтів", en: "happy clients" },
    { n: "120+", uk: "знятих проєктів",     en: "projects shot" }
  ],

  /* Відгуки: вирізані скріншоти повідомлень із теки reviews.
     Один відгук: файл, ширина, висота, text — текст українською (для пошуковиків і екранних читалок),
     en — переклад, який показується під скріншотом в англійській версії сайту.
     Щоб додати відгук, покладіть картинку в теку reviews і додайте рядок. */
  reviews: [
    { img: "reviews/03.jpg", w: 1070, h: 757, text: "Привіт)) Відео просто нереальне. Зараз викладу. Мільйон разів дякую. Я навіть не уявляла що настільки круте відео буде",
      en: "Hi)) The video is just unreal 😍😍 Posting it right now. A million thanks. I couldn't even imagine the video would turn out this cool 🥹" },
    { img: "reviews/01.jpg", w: 700,  h: 519, text: "Вауууууу. Всі дуууже",
      en: "Wowwwww 😍😍😍😍 They're all sooo good" },
    { img: "reviews/04.jpg", w: 778,  h: 152, text: "Дуже гарні фото і відео подивлюсь як буду вдома",
      en: "Really beautiful photos, and I'll watch the video once I'm home ❤️" },
    { img: "reviews/05.jpg", w: 852,  h: 195, text: "Ну яка красааа, вау вау. Щиро дякууууую",
      en: "What a beauty, wow wow. Thank you sooo much 🥹😍☺️" },
    { img: "reviews/02.jpg", w: 700,  h: 120, text: "Привііт дякую, дуже гарні фото",
      en: "Hiii, thank you, the photos are really beautiful 🥰" }
  ],

  /* --- жанри: це фільтри над роботами й теки в шапці ---
     uk / en — назва на кнопці, one — як підписати одну роботу цього жанру */
  cats: {
    expert:     { uk: "експертні",   en: "expert",     one: { uk: "експертне відео",   en: "expert video" } },
    commercial: { uk: "комерція",    en: "commercial", one: { uk: "комерційне відео",  en: "commercial" } },
    dance:      { uk: "танцювальні", en: "dance",      one: { uk: "танцювальне відео", en: "dance video" } },
    product:    { uk: "предметка",   en: "product",    one: { uk: "предметна зйомка",  en: "product video" } },
    event:      { uk: "івенти",      en: "events",     one: { uk: "зйомка івенту",     en: "event video" } },
    personal:   { uk: "індивідуальні", en: "personal", one: { uk: "індивідуальне відео", en: "personal video" } }
  },

  /* --- РОБОТИ ---------------------------------------------------------
     Відео:  { cat: "жанр", vimeo: "посилання на Vimeo" }
             Обкладинка й формат (вертикальне чи горизонтальне) підтягнуться
             з Vimeo самі. Відео на Vimeo має бути відкритим (Public або
             Unlisted) і з дозволеним вбудовуванням.
     Відео файлом, без Vimeo:  { cat: "жанр", file: "video/назва.mp4" }
             Файл лежить у теці video. Грає одразу, без логотипа Vimeo й без
             «більше відео» в кінці. Обкладинка: poster: "video/назва.jpg",
             а без неї сайт покаже кадр із самого відео.
     Фото:   { cat: "жанр", src: "assets/назва.jpg" }
     Своя назва роботи: додайте title: { uk: "назва", en: "title" }
     Своя обкладинка:   додайте cover: "assets/назва.jpg"
     Порядок у списку = порядок на сайті.
     ------------------------------------------------------------------ */
  works: [
    /* експертні */
    { cat: "expert", file: "video/top-20-vuhlevodiv.mp4", poster: "video/top-20-vuhlevodiv.jpg",
      title: { uk: "експерт обирає", en: "expert's pick" } },
    { cat: "expert", file: "video/target.mp4", poster: "video/target.jpg",
      title: { uk: "відео для таргету", en: "video for targeted ads" } },
    { cat: "expert", file: "video/ravlyky-feta.mp4", poster: "video/ravlyky-feta.jpg",
      title: { uk: "рецепт", en: "recipe" } },
    { cat: "expert", file: "video/shcho-naihirshe.mp4", poster: "video/shcho-naihirshe.jpg",
      title: { uk: "експерт обирає", en: "expert's pick" } },
    { cat: "expert", file: "video/vita-ispanskoiu.mp4", poster: "video/vita-ispanskoiu.jpg",
      title: { uk: "розіграш", en: "giveaway" } },

    /* комерція */
    { cat: "commercial", file: "video/pepita.mp4", poster: "video/pepita.jpg",
      title: { uk: "тортики для домашніх улюбленців", en: "cakes for pets" } },
    { cat: "commercial", file: "video/amazon.mp4", poster: "video/amazon.jpg",
      title: { uk: "відео для амазону", en: "video for amazon" } },
    { cat: "commercial", file: "video/eltres.mp4", poster: "video/eltres.jpg",
      title: { uk: "відео для кондитерської", en: "video for a pastry shop" } },

    /* танцювальні */
    { cat: "dance", file: "video/vita-1.mp4", poster: "video/vita-1.jpg",
      title: { uk: "танцювальне відео", en: "dance video" } },
    { cat: "dance", file: "video/vita-2.mp4", poster: "video/vita-2.jpg",
      title: { uk: "танці на заході сонця", en: "dancing at sunset" } },
    { cat: "dance", file: "video/vita.mp4", poster: "video/vita.jpg",
      title: { uk: "тренд", en: "trend" } },

    /* предметка */
    { cat: "product", file: "video/predmetka.mp4", poster: "video/predmetka.jpg",
      title: { uk: "предметна зйомка олійок", en: "product shoot: oils" } },

    /* зйомка івентів */
    { cat: "event", file: "video/1337.mp4", poster: "video/1337.jpg",
      title: { uk: "зйомка івенту", en: "event coverage" } },
    { cat: "event", file: "video/vita-event.mp4", poster: "video/vita-event.jpg",
      title: { uk: "зйомка івенту 02", en: "event coverage 02" } },

    /* індивідуальні */
    { cat: "personal", file: "video/ira.mp4", poster: "video/ira.jpg",
      title: { uk: "іра", en: "ira" } },
    { cat: "personal", file: "video/timeline-1.mp4", poster: "video/timeline-1.jpg",
      title: { uk: "анічка", en: "anichka" } }
  ]
};

/* =====================================================================
   АНГЛІЙСЬКА ВЕРСІЯ ТЕКСТІВ
   Українські тексти написані просто в index.html.
   Тут їхній переклад: якщо змінили текст там, змініть і тут.
   ===================================================================== */

const I18N_EN = {
  "nav.works": "video",
  "nav.photos": "photo",
  "nav.services": "services",
  "nav.about": "about",
  "nav.contact": "contact",

  "hero.role": "videographer / photographer",
  "hero.lead": "i shoot video and photo for experts and brands in alicante and all along the costa blanca.",
  "hero.f1k": "format",
  "hero.f1v": "video + photo",
  "hero.f2k": "location",
  "hero.cta": "book a shoot",
  "ph.hero": "your photo or a video still",
  "ph.portrait": "your portrait",
  "tape": "expert videos ✦ commercials ✦ dance ✦ product ✦ events ✦ personal ✦",

  "works.title": "video",
  "photos.title": "photo",
  "reviews.title": "reviews",
  "reviews.note": "client messages after shoots — original screenshots with a translation below",

  "about.hello": "hello",
  "about.p1": "my name is <b data-site=\"name\">Alina</b>. i'm a videographer and photographer.",
  "about.p2": "i shoot in alicante and all along the costa blanca: expert videos, commercials for brands, dance videos, product shoots and events. i take a project from the idea to the finished piece: shooting, editing, color.",
  "about.note": "usually i'm behind the camera",
  "about.do": "what i do",
  "about.do1": "video shooting",
  "about.do2": "editing",
  "about.do3": "color grading",
  "about.do4": "photography",
  "about.tools": "tools",

  "svc.title": "services",
  "tag.video": "video",
  "tag.photo": "photo",
  "tag.both": "video + photo",
  "svc.1t": "expert videos",
  "svc.2t": "commercials & ads",
  "svc.3t": "dance videos",
  "svc.4t": "product shoots",
  "svc.5t": "event coverage",
  "svc.6t": "ad creatives",
  "svc.7t": "photography",

  "svc.1l": "come with an idea or just a topic — i take care of the rest. i'll help shape the script, show you how to feel at ease on camera and film you so people want to listen. never been filmed before? that's fine: the set is calm and we do as many takes as it needs.",
  "svc.1r": "a video where you look and sound like an expert people trust.",
  "svc.1a": "talking-head videos, interviews and reels for a personal brand",
  "svc.1b": "we work out the script structure and your delivery together",
  "svc.1c": "editing with subtitles, ready to publish",
  "svc.2l": "tell me about the product and the people who need it — i'll figure out how to show it so they want to buy. idea, script, location, shooting and editing are in one pair of hands: no need to find and coordinate separate people.",
  "svc.2r": "a video you can put straight into ads, on your site or on social media.",
  "svc.2a": "videos for brands, venues and services",
  "svc.2b": "idea, script and shooting on location or in a studio",
  "svc.2c": "editing, color and cuts for every platform",
  "svc.3l": "you dance — i take care of everything else: location, light, angles and camera movement that amplifies the choreography. we shoot several takes so only the strongest moments make the cut.",
  "svc.3r": "a video that carries the energy of the dance instead of just recording it.",
  "svc.3a": "choreography, performances and dance studios",
  "svc.3b": "camera movement that amplifies the dance",
  "svc.3c": "editing cut to the music",
  "svc.4l": "you hand me the product and tell me about the brand — i choose the style, light, background and composition myself. you don't have to prepare or invent anything.",
  "svc.4r": "photos and videos that make people want to pick the product up.",
  "svc.4a": "products, food, cosmetics, accessories",
  "svc.4b": "light and composition that fit the brand",
  "svc.4c": "photos and short videos for web and social media",
  "svc.5l": "you look after the guests and the programme, i make sure nothing important is left off camera. we agree on the key moments in advance, and at the event i work quietly and stay out of everyone's way.",
  "svc.5r": "the atmosphere of the event, worth rewatching and showing to others.",
  "svc.5a": "concerts, conferences, parties, openings, private events",
  "svc.5b": "reportage and a punchy aftermovie",
  "svc.5c": "short videos for social media",
  "svc.6l": "tell me what you advertise and to whom — i'll suggest ideas that stop the scroll, then shoot and edit them. no complicated brief needed: a product and a goal are enough.",
  "svc.6r": "several versions of the video, so you can see which one works best.",
  "svc.6a": "an idea and a script built for your audience",
  "svc.6b": "shooting and editing for reels, tiktok and stories",
  "svc.6c": "several versions to test in ads",
  "svc.7l": "don't know how to pose? that's normal, almost nobody does. i'll guide your pose, your gaze and what to do with your hands, and help with the location and the look. your job is to show up and be yourself.",
  "svc.7r": "photos you actually like yourself in.",
  "svc.7a": "portraits, love story, personal brand",
  "svc.7b": "weddings and events",
  "svc.7c": "retouching of the selected frames",
  "svc.res": "the result:",
  "proc.3p": "i work to the plan but leave room for live moments. i keep an eye on light, sound and details.",
  "proc.4p": "editing, color, sound and retouching.",
  "faq.1q": "how much does a shoot cost?",
  "faq.1a": "the price depends on the format, the length of the shoot and the amount of editing. tell me what you're planning and i'll give you an exact figure before the shoot, with no surprise extras.",
  "faq.2q": "i've never been in front of a camera. is that a problem?",
  "faq.2a": "no. many people come with no experience. i'll show you where to stand, where to look and what to do with your hands, and we simply reshoot the takes that don't work.",
  "faq.3q": "do i need a finished idea or a script?",
  "faq.3a": "it's enough to know why you need the video or the photos. i'll help with the idea, the structure and the script before the shoot.",
  "faq.4q": "where does the shoot take place?",
  "faq.4a": "in alicante and all along the costa blanca: outdoors, at your venue, at home or in a studio. i'll help you choose the location.",
  "faq.5q": "when will i get the finished material?",
  "faq.5a": "the timing depends on the amount of work. i give you an exact date before the shoot.",
  "faq.6q": "what format will the video be in?",
  "faq.6a": "in the format your platform needs: vertical for reels, tiktok and stories, horizontal for youtube or a website.",
  "faq.7q": "how do i book a date?",
  "faq.7a": "message me on instagram, telegram or by email: tell me the idea, the date you'd like and the city. i'll reply and suggest a format.",
  "faq.title": "faq",
  "proc.title": "how it works",
  "proc.1t": "intro",
  "proc.1p": "you tell me the idea, the date and the budget. i suggest a format.",
  "proc.2t": "prep",
  "proc.2p": "references, locations, timing and a shot plan.",
  "proc.3t": "shoot",
  "proc.4t": "edit & delivery",

  "contact.title": "let's shoot <span class=\"hl sel sel--tight\">something</span> together",
  "contact.sub": "tell me what you're planning: the date, the place and the idea. i'll reply and suggest a format.",
  "foot.top": "back to top ↑"
};

/* короткі підписи, які сайт підставляє сам */
const UI = {
  uk: {
    all: "усі", typeAll: "усе", video: "відео", photo: "фото",
    phVideo: "ваше відео", phPhoto: "ваше фото",
    phLocked: "відео закрите на vimeo", phMissing: "файл відео не знайдено",
    emptyTitle: "тут буде ваша робота",
    emptyText: "додайте посилання vimeo або шлях до фото у файлі js/content.js",
    close: "закрити ✕", stop: "зупинити відео",
    photoMore: "показати ще", photoOpen: "відкрити фото",
    handle: "додайте нік", mail: "додайте пошту",
    title: "відеограф і фотограф в Аліканте"
  },
  en: {
    all: "all", typeAll: "all", video: "video", photo: "photo",
    phVideo: "your video", phPhoto: "your photo",
    phLocked: "video is private on vimeo", phMissing: "video file not found",
    emptyTitle: "your work goes here",
    emptyText: "add a vimeo link or a photo path in js/content.js",
    close: "close ✕", stop: "stop video",
    photoMore: "show more", photoOpen: "open photo",
    handle: "add your handle", mail: "add your email",
    title: "videographer & photographer in Alicante"
  }
};

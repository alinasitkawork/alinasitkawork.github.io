/* =====================================================================
   ВМІСТ САЙТУ
   Усе, що ви міняєте, лежить у цьому файлі. Код сайту чіпати не треба.
   Кожен текст має три варіанти: uk (українська), en (англійська) та es (іспанська).
   ===================================================================== */

const SITE = {

  /* --- хто ви --- */
  name: { uk: "Аліна Сітка", en: "Alina Sitka", es: "Alina Sitka" },
  city: { uk: "Аліканте · Коста-Бланка", en: "Alicante · Costa Blanca", es: "Alicante · Costa Blanca" },

  /* --- контакти: нік або повне посилання --- */
  contacts: {
    whatsapp: "+34 665 69 49 59",   // номер у міжнародному форматі, напр. "+34 600 000 000"; порожньо = кнопки немає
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
    { n: "3",   uk: "роки досвіду",         en: "years of experience", es: "años de experiencia" },
    { n: "50+", uk: "задоволених клієнтів", en: "happy clients", es: "clientes satisfechos" },
    { n: "120+", uk: "знятих проєктів",     en: "projects shot", es: "proyectos grabados" }
  ],

  /* Відгуки: вирізані скріншоти повідомлень із теки reviews.
     Один відгук: файл, ширина, висота, text — текст українською (для пошуковиків і екранних читалок),
     en — переклад, який показується під скріншотом в англійській версії сайту.
     Щоб додати відгук, покладіть картинку в теку reviews і додайте рядок. */
  reviews: [
    { img: "reviews/03.jpg", w: 1070, h: 757, text: "Привіт)) Відео просто нереальне. Зараз викладу. Мільйон разів дякую. Я навіть не уявляла що настільки круте відео буде",
      en: "Hi)) The video is just unreal 😍😍 Posting it right now. A million thanks. I couldn't even imagine the video would turn out this cool 🥹",
      es: "Hola)) El vídeo es simplemente irreal 😍😍 Ahora mismo lo publico. Un millón de gracias. Ni me imaginaba que el vídeo quedaría tan genial 🥹" },
    { img: "reviews/01.jpg", w: 700,  h: 519, text: "Вауууууу. Всі дуууже",
      en: "Wowwwww 😍😍😍😍 They're all sooo good",
      es: "Guauuuuu 😍😍😍😍 Todas quedaron geniaaales" },
    { img: "reviews/04.jpg", w: 778,  h: 152, text: "Дуже гарні фото і відео подивлюсь як буду вдома",
      en: "Really beautiful photos, and I'll watch the video once I'm home ❤️",
      es: "Fotos muy bonitas, y el vídeo lo veré cuando esté en casa ❤️" },
    { img: "reviews/05.jpg", w: 852,  h: 195, text: "Ну яка красааа, вау вау. Щиро дякууууую",
      en: "What a beauty, wow wow. Thank you sooo much 🥹😍☺️",
      es: "Qué bellezaaa, guau guau. Muchííísimas gracias 🥹😍☺️" },
    { img: "reviews/02.jpg", w: 700,  h: 120, text: "Привііт дякую, дуже гарні фото",
      en: "Hiii, thank you, the photos are really beautiful 🥰",
      es: "Holaaa, gracias, las fotos son muy bonitas 🥰" }
  ],

  /* --- жанри: це фільтри над роботами й теки в шапці ---
     uk / en — назва на кнопці, one — як підписати одну роботу цього жанру */
  cats: {
    commercial: { uk: "комерція",    en: "commercial", es: "comercial", one: { uk: "комерційне відео", en: "commercial", es: "vídeo comercial" } },
    product:    { uk: "предметка",   en: "product", es: "producto", one: { uk: "предметна зйомка", en: "product video", es: "vídeo de producto" } },
    expert:     { uk: "експертні",   en: "expert", es: "expertos", one: { uk: "експертне відео", en: "expert video", es: "vídeo para expertos" } },
    dance:      { uk: "танцювальні", en: "dance", es: "baile", one: { uk: "танцювальне відео", en: "dance video", es: "vídeo de baile" } },
    event:      { uk: "івенти",      en: "events", es: "eventos", one: { uk: "зйомка івенту", en: "event video", es: "vídeo de evento" } },
    personal:   { uk: "індивідуальні", en: "personal", es: "personales", one: { uk: "індивідуальне відео", en: "personal video", es: "vídeo personal" } }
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
     Своя назва роботи: додайте title: { uk: "назва", en: "title", es: "título" }
     Своя обкладинка:   додайте cover: "assets/назва.jpg"
     Порядок у списку = порядок на сайті.
     ------------------------------------------------------------------ */
  works: [
    /* комерція */
    { cat: "commercial", file: "video/pepita.mp4", poster: "video/pepita.jpg",
      title: { uk: "тортики для домашніх улюбленців", en: "cakes for pets", es: "tartas para mascotas" } },
    { cat: "commercial", file: "video/amazon.mp4", poster: "video/amazon.jpg",
      title: { uk: "відео для амазону", en: "video for amazon", es: "vídeo para amazon" } },
    { cat: "commercial", file: "video/eltres.mp4", poster: "video/eltres.jpg",
      title: { uk: "відео для кондитерської", en: "video for a pastry shop", es: "vídeo para una pastelería" } },

    /* предметка */
    { cat: "product", file: "video/predmetka.mp4", poster: "video/predmetka.jpg",
      title: { uk: "предметна зйомка олійок", en: "product shoot: oils", es: "producto: aceites" } },

    /* експертні */
    { cat: "expert", file: "video/top-20-vuhlevodiv.mp4", poster: "video/top-20-vuhlevodiv.jpg",
      title: { uk: "експерт обирає", en: "expert's pick", es: "el experto elige" } },
    { cat: "expert", file: "video/target.mp4", poster: "video/target.jpg",
      title: { uk: "відео для таргету", en: "video for targeted ads", es: "vídeo para anuncios" } },
    { cat: "expert", file: "video/ravlyky-feta.mp4", poster: "video/ravlyky-feta.jpg",
      title: { uk: "рецепт", en: "recipe", es: "receta" } },
    { cat: "expert", file: "video/shcho-naihirshe.mp4", poster: "video/shcho-naihirshe.jpg",
      title: { uk: "експерт обирає", en: "expert's pick", es: "el experto elige" } },
    { cat: "expert", file: "video/vita-ispanskoiu.mp4", poster: "video/vita-ispanskoiu.jpg",
      title: { uk: "розіграш", en: "giveaway", es: "sorteo" } },

    /* танцювальні */
    { cat: "dance", file: "video/vita-1.mp4", poster: "video/vita-1.jpg",
      title: { uk: "танцювальне відео", en: "dance video", es: "vídeo de baile" } },
    { cat: "dance", file: "video/vita-2.mp4", poster: "video/vita-2.jpg",
      title: { uk: "танці на заході сонця", en: "dancing at sunset", es: "baile al atardecer" } },
    { cat: "dance", file: "video/vita.mp4", poster: "video/vita.jpg",
      title: { uk: "тренд", en: "trend", es: "tendencia" } },

    /* зйомка івентів */
    { cat: "event", file: "video/1337.mp4", poster: "video/1337.jpg",
      title: { uk: "зйомка івенту", en: "event coverage", es: "cobertura de evento" } },
    { cat: "event", file: "video/vita-event.mp4", poster: "video/vita-event.jpg",
      title: { uk: "зйомка івенту 02", en: "event coverage 02", es: "cobertura de evento 02" } },

    /* індивідуальні */
    { cat: "personal", file: "video/ira.mp4", poster: "video/ira.jpg",
      title: { uk: "ірина", en: "iryna", es: "iryna" } },
    { cat: "personal", file: "video/timeline-1.mp4", poster: "video/timeline-1.jpg",
      title: { uk: "анічка", en: "anichka", es: "anichka" } }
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
  "hero.lead": "i shoot video and photo for brands and experts in alicante and all along the costa blanca.",
  "hero.f1k": "format",
  "hero.f1v": "video + photo",
  "hero.f2k": "location",
  "hero.cta": "book a shoot",
  "ph.hero": "your photo or a video still",
  "ph.portrait": "your portrait",
  "tape": "commercials ✦ product ✦ expert videos ✦ dance ✦ events ✦ personal ✦",

  "works.title": "video",
  "photos.title": "photo",
  "reviews.title": "reviews",
  "reviews.note": "client messages after shoots — original screenshots with a translation below",

  "about.hello": "hello",
  "about.p1": "my name is <b data-site=\"name\">Alina Sitka</b>. i'm a videographer and photographer.",
  "about.p2": "i shoot in alicante and all along the costa blanca: commercials for brands, product shoots, expert videos, dance videos and events. i take a project from the idea to the finished piece: shooting, editing, color.",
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

/* =====================================================================
   ІСПАНСЬКА ВЕРСІЯ ТЕКСТІВ
   Ті самі ключі, що й в англійській. Якщо якогось ключа тут немає,
   сайт покаже англійський текст.
   ===================================================================== */

const I18N_ES = {
  "nav.works": "vídeo",
  "nav.photos": "foto",
  "nav.services": "servicios",
  "nav.about": "sobre mí",
  "nav.contact": "contacto",
  "hero.role": "videógrafa / fotógrafa",
  "hero.lead": "grabo vídeo y hago fotos para marcas y expertos en alicante y en toda la costa blanca.",
  "hero.f1k": "formato",
  "hero.f1v": "vídeo + foto",
  "hero.f2k": "ubicación",
  "hero.cta": "reservar sesión",
  "ph.hero": "tu foto o un fotograma del vídeo",
  "ph.portrait": "tu retrato",
  "tape": "comerciales ✦ producto ✦ vídeos para expertos ✦ baile ✦ eventos ✦ personales ✦",
  "works.title": "vídeo",
  "photos.title": "foto",
  "reviews.title": "reseñas",
  "reviews.note": "mensajes de clientes después de las sesiones — capturas originales con la traducción debajo",
  "about.hello": "hola",
  "about.p1": "me llamo <b data-site=\"name\">Alina Sitka</b>. soy videógrafa y fotógrafa.",
  "about.p2": "trabajo en alicante y en toda la costa blanca: publicidad para marcas, vídeo y foto de producto, vídeos para expertos, vídeos de baile y eventos. llevo el proyecto desde la idea hasta el resultado final: grabación, edición y color.",
  "about.note": "normalmente estoy detrás de la cámara",
  "about.do": "qué hago",
  "about.do1": "grabación de vídeo",
  "about.do2": "edición",
  "about.do3": "corrección de color",
  "about.do4": "fotografía",
  "about.tools": "herramientas",
  "svc.title": "servicios",
  "tag.video": "vídeo",
  "tag.photo": "foto",
  "tag.both": "vídeo + foto",
  "svc.1t": "vídeos para expertos",
  "svc.2t": "comerciales y publicidad",
  "svc.3t": "vídeos de baile",
  "svc.4t": "vídeo y foto de producto",
  "svc.5t": "cobertura de eventos",
  "svc.6t": "creatividades publicitarias",
  "svc.7t": "fotografía",
  "svc.1l": "ven con una idea o simplemente con un tema — del resto me encargo yo. te ayudo a dar forma al guion, te enseño a sentirte a gusto delante de la cámara y te grabo de manera que den ganas de escucharte. ¿nunca te han grabado? no pasa nada: el ambiente es tranquilo y repetimos las tomas que hagan falta.",
  "svc.1r": "un vídeo en el que te ves y suenas como un experto en quien se confía.",
  "svc.1a": "vídeos hablando a cámara, entrevistas y reels para tu marca personal",
  "svc.1b": "trabajamos juntos la estructura del guion y tu forma de comunicar",
  "svc.1c": "edición con subtítulos, lista para publicar",
  "svc.2l": "cuéntame sobre el producto y las personas que lo necesitan — yo pienso cómo mostrarlo para que den ganas de comprarlo. idea, guion, localización, grabación y edición están en las mismas manos: no tienes que buscar ni coordinar a varias personas.",
  "svc.2r": "un vídeo que puedes poner directamente en anuncios, en tu web o en redes sociales.",
  "svc.2a": "vídeos para marcas, locales y servicios",
  "svc.2b": "idea, guion y grabación en localización o en estudio",
  "svc.2c": "edición, color y versiones para cada plataforma",
  "svc.3l": "tú bailas — yo me ocupo de todo lo demás: localización, luz, ángulos y un movimiento de cámara que potencia la coreografía. grabamos varias tomas para que en el montaje queden solo los mejores momentos.",
  "svc.3r": "un vídeo que transmite la energía del baile en lugar de solo registrarlo.",
  "svc.3a": "coreografías, actuaciones y escuelas de baile",
  "svc.3b": "movimiento de cámara que potencia el baile",
  "svc.3c": "edición al ritmo de la música",
  "svc.4l": "me entregas el producto y me hablas de la marca — yo elijo el estilo, la luz, el fondo y la composición. no tienes que preparar ni inventar nada.",
  "svc.4r": "fotos y vídeos que dan ganas de tener el producto en las manos.",
  "svc.4a": "productos, comida, cosmética, accesorios",
  "svc.4b": "luz y composición acordes con la marca",
  "svc.4c": "fotos y vídeos cortos para web y redes sociales",
  "svc.5l": "tú te ocupas de los invitados y del programa, yo me aseguro de que nada importante quede fuera de cámara. acordamos los momentos clave con antelación y durante el evento trabajo con discreción, sin molestar a nadie.",
  "svc.5r": "el ambiente del evento, para volver a verlo y enseñarlo a los demás.",
  "svc.5a": "conciertos, conferencias, fiestas, inauguraciones, eventos privados",
  "svc.5b": "reportaje y un aftermovie dinámico",
  "svc.5c": "vídeos cortos para redes sociales",
  "svc.6l": "cuéntame qué anuncias y a quién — te propongo ideas que frenan el scroll, las grabo y las edito. no hace falta un briefing complicado: basta con un producto y un objetivo.",
  "svc.6r": "varias versiones del vídeo, para ver cuál funciona mejor.",
  "svc.6a": "una idea y un guion pensados para tu público",
  "svc.6b": "grabación y edición para reels, tiktok y stories",
  "svc.6c": "varias versiones para probar en anuncios",
  "svc.7l": "¿no sabes posar? es normal, casi nadie sabe. te guío con la pose, la mirada y qué hacer con las manos, y te ayudo con la localización y el look. tu tarea es venir y ser tú.",
  "svc.7r": "fotos en las que de verdad te gustas.",
  "svc.7a": "retratos, love story, marca personal",
  "svc.7b": "bodas y eventos",
  "svc.7c": "retoque de las fotos seleccionadas",
  "svc.res": "el resultado:",
  "proc.3p": "trabajo según el plan, pero dejo espacio para los momentos espontáneos. cuido la luz, el sonido y los detalles.",
  "proc.4p": "edición, color, sonido y retoque.",
  "faq.1q": "¿cuánto cuesta una sesión?",
  "faq.1a": "el precio depende del formato, de la duración de la sesión y del volumen de edición. cuéntame qué tienes en mente y te doy la cifra exacta antes de la sesión, sin extras sorpresa.",
  "faq.2q": "nunca he estado delante de una cámara. ¿es un problema?",
  "faq.2a": "no. mucha gente viene sin experiencia. te indico dónde ponerte, hacia dónde mirar y qué hacer con las manos, y las tomas que no salgan simplemente las repetimos.",
  "faq.3q": "¿necesito una idea o un guion ya hechos?",
  "faq.3a": "basta con saber para qué necesitas el vídeo o las fotos. te ayudo con la idea, la estructura y el guion antes de la sesión.",
  "faq.4q": "¿dónde se hace la sesión?",
  "faq.4a": "en alicante y en toda la costa blanca: al aire libre, en tu local, en casa o en un estudio. te ayudo a elegir el lugar.",
  "faq.5q": "¿cuándo recibiré el material terminado?",
  "faq.5a": "el plazo depende del volumen de trabajo. te digo la fecha exacta antes de la sesión.",
  "faq.6q": "¿en qué formato será el vídeo?",
  "faq.6a": "en el formato que necesite tu plataforma: vertical para reels, tiktok y stories, horizontal para youtube o una web.",
  "faq.7q": "¿cómo reservo una fecha?",
  "faq.7a": "escríbeme por instagram, telegram o correo: cuéntame la idea, la fecha que te gustaría y la ciudad. te respondo y te propongo un formato.",
  "faq.title": "preguntas frecuentes",
  "proc.title": "cómo funciona",
  "proc.1t": "primer contacto",
  "proc.1p": "me cuentas la idea, la fecha y el presupuesto. te propongo un formato.",
  "proc.2t": "preparación",
  "proc.2p": "referencias, localizaciones, horarios y plan de rodaje.",
  "proc.3t": "sesión",
  "proc.4t": "edición y entrega",
  "contact.title": "¿grabamos <span class=\"hl sel sel--tight\">algo</span> juntos?",
  "contact.sub": "cuéntame qué tienes en mente: la fecha, el lugar y la idea. te respondo y te propongo un formato.",
  "foot.top": "volver arriba ↑"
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
  },
  es: {
    all: "todos", typeAll: "todo", video: "vídeo", photo: "foto",
    phVideo: "tu vídeo", phPhoto: "tu foto",
    phLocked: "el vídeo es privado en vimeo", phMissing: "no se encuentra el archivo de vídeo",
    emptyTitle: "aquí irá tu trabajo",
    emptyText: "añade un enlace de vimeo o la ruta de una foto en js/content.js",
    close: "cerrar ✕", stop: "detener el vídeo",
    photoMore: "ver más", photoOpen: "abrir foto",
    handle: "añade tu usuario", mail: "añade tu correo",
    title: "videógrafa y fotógrafa en Alicante"
  }
};

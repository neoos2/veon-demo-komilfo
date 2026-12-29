// Факти салону з поточного сайту клієнта (перевірено 29.12.2026). Нічого не додавати без джерела.

const ALTEGIO = "https://n45395.alteg.io/company/38965/personal";

export const links = {
  book: `${ALTEGIO}/select-services?o=`,
  chooseStylist: `${ALTEGIO}/select-master?o=`,
  gift: "https://o2754.alteg.io/loyalty",
  phone: "tel:+380976403050",
  viber: "viber://chat?number=%2B380976403050",
  instagram: "https://www.instagram.com/salon_komilfo/",
  instagramDirect: "https://ig.me/m/salon_komilfo",
  telegram: "https://t.me/salon_komilfo_lviv",
  facebook: "https://www.facebook.com/salon.komilfo.lviv",
  maps: "https://maps.google.com/?cid=1839845691355306484",
} as const;

export const contact = {
  phoneText: "+380 97 640 30 50",
  address: "вул. Академіка В. Гнатюка, 18, Львів",
  addressShort: "Гнатюка, 18",
  hours: [
    { days: "Пн–Сб", time: "10:00–19:00" },
    { days: "Нд", time: "10:00–16:00" },
  ],
  hoursNote: "У період дії воєнного стану працюємо до 18:00",
  rating: "4,6",
  reviewsCount: "544",
} as const;

export interface Strand { file: string; name: string; }

export const heroStrands: Strand[] = [
  { file: "color-midnyi-shokolad", name: "Мідний шоколад" },
  { file: "complex-perlynnyi-blond-khvyli", name: "Перлинний блонд, хвилі" },
  { file: "color-medovyi-kashtan", name: "Медовий каштан" },
  { file: "complex-airtouch-zolotystyi", name: "AirTouch, золотистий блонд" },
  { file: "cut-chorne-kare-hlianets", name: "Чорне каре, глянцевий зріз" },
];

export interface Work { file: string; name: string; kind: string; }

export const works: Work[] = [
  { file: "recon-midnyi-blysk", name: "Мідний блиск", kind: "Відновлення" },
  { file: "cut-yaponskyi-kaskad", name: "Японський каскад", kind: "Стрижка" },
  { file: "style-medovi-kucheri", name: "Медові кучері", kind: "Зачіска" },
  { file: "complex-airtouch-mjaki-khvyli", name: "AirTouch, м’які хвилі", kind: "Фарбування" },
  { file: "color-nizhno-rudyi", name: "Ніжно-рудий", kind: "Фарбування" },
  { file: "complex-brazylske-farbuvannia", name: "Бразильське фарбування", kind: "Фарбування" },
];

export interface PriceLine { title: string; price: string; text: string; thumb?: string; tone?: "copper" | "cherry"; }

export const prices: PriceLine[] = [
  { title: "Фарбування й тонування", price: "від 2 300 грн", text: "Від делікатного тонування до тотал блонду й виходу з чорного.", thumb: "color-medovyi-kashtan" },
  { title: "AirTouch і балаяж", price: "від 4 500 грн", text: "Шатуш, омбре, балаяж, AirTouch; Brazilian Blonde — авторська техніка Romeu Felipe, лише в ТОП-стилістів.", thumb: "complex-airtouch-zolotystyi" },
  { title: "Стрижки й укладки", price: "від 400 грн", text: "Жіноча стрижка від 800 грн. Миття й укладка на L’Oréal Professionnel або Kérastase, на ваш вибір.", thumb: "cut-yaponskyi-kaskad" },
  { title: "Догляд і ритуали", price: "від 800 грн", text: "Kérastase, L’Oréal Professionnel, Lebel, K18 — за станом волосся, а не за популярністю.", thumb: "color-nizhno-rudyi" },
  { title: "Відновлення волосся", price: "від 2 500 грн", text: "Холодні техніки: Lebel, Tokio Inkarami, ADORN Collagen; для блонду — Atanelle Rejiblonde.", thumb: "recon-midnyi-blysk" },
  { title: "Ботокс і вирівнювання", price: "ботокс від 2 400 грн", text: "Кератинове, колагенове вирівнювання й нанопластика — ціну назве стиліст на консультації.", thumb: "cut-chorne-kare-hlianets" },
  { title: "Зачіски й локони", price: "від 400 грн", text: "Для свята, весілля чи просто для себе. Зачіска від 1 200 грн.", thumb: "style-medovi-kucheri" },
  { title: "Макіяж, брови й вії", price: "від 300 грн", text: "Денний макіяж 1 300 грн, вечірній 1 800 грн, весільний 2 000 грн.", tone: "copper" },
  { title: "Для чоловіків", price: "800 грн", text: "Чоловіча стрижка з миттям.", tone: "cherry" },
];

export interface Stylist { name: string; to: string; role: string; top: boolean; photo: string; id: string; }

// Відповідність id Altegio — за поточною головною (розділ «Наші стилісти»).
export const stylists: Stylist[] = [
  { name: "Ілона К.", to: "Ілони", role: "перукар-стиліст, візажист, стиліст брів", top: true, photo: "ilona-k", id: "m723375" },
  { name: "Світлана О.", to: "Світлани О.", role: "стиліст по волоссю", top: true, photo: "svitlana-o", id: "m337291" },
  { name: "Леся Ш.", to: "Лесі", role: "стиліст-колорист, топ із фарбувань у техніках", top: false, photo: "lesia-sh", id: "m2505745" },
  { name: "Інна Л.", to: "Інни", role: "стиліст-колорист, 12 років досвіду: стрижки, фарбування, ботокс, колаген, кератин", top: true, photo: "inna-l", id: "m2107294" },
  { name: "Світлана М.", to: "Світлани М.", role: "care coach Kérastase, топ-стиліст із зачісок, реконструкції й відновлення волосся", top: false, photo: "svitlana-m", id: "m2179441" },
  { name: "Юлія Ф.", to: "Юлії", role: "стиліст зі стажем понад 10 років: складні техніки фарбування й відновлення волосся", top: false, photo: "yulia-f", id: "m2475763" },
  { name: "Люба К.", to: "Люби", role: "стиліст-колорист", top: false, photo: "liuba-k", id: "m2641432" },
];

export const stylistLink = (id: string) => `${ALTEGIO}/menu?o=${id}`;

export interface Review { text: string; author: string; stylist?: string; }

// Дослівно з розділу «Відгуки» поточної головної (джерело — Google).
export const reviews: Review[] = [
  { text: "Уважні та привітні дівчата з адміністрації, та чарівниця Ілона… зробить можливе та неможливе, виправить саму жахливу ситуацію з волоссям", author: "T. F.", stylist: "Ілона" },
  { text: "Робила стрижку у стиліста Інни, дуже задоволена результатом! Комфортна атмосфера, стилістка дуже приємна і зробила все швидко і дуже гарно!", author: "Valeria", stylist: "Інна" },
  { text: "Дуже сподобалась стиліст Світлана: уважна, компетентна, обговорила зі мною і пояснила всі деталі процедури, а також допомогла підібрати догляд. Буду приходити ще!", author: "Olena T.", stylist: "Світлана" },
  { text: "Марія запропонувала на вибір шампуні, дала рекомендації по домашньому догляду, узгодила довжину стрижки. Залишилася задоволена та з гарним настроєм", author: "Irina H.", stylist: "Марія" },
  { text: "Дуже задоволена процедурою колагенового вирівнювання волосся… результат чудовий. Мені також одразу підібрали необхідний догляд", author: "Olya L.", stylist: "Марія" },
  { text: "Стилісти вищий клас!! Було дуже приємно опинитися в надійних руках професіоналів", author: "Mariya L." },
];

export const story = [
  { year: "1996", date: "29 березня", text: "Відкрилися на Ломоносова (нині вулиця Кирила і Мефодія)" },
  { year: "2001", date: "7 червня", text: "Переїхали на Гнатюка, 15" },
  { year: "2016", date: "10 січня", text: "Гнатюка, 16" },
  { year: "2026", date: "23 січня", text: "Тепер ми на Гнатюка, 18" },
];

export const brands = [
  { file: "kerastase", name: "Kérastase", w: 332 },
  { file: "loreal-professionnel", name: "L’Oréal Professionnel", w: 248 },
  { file: "lebel", name: "Lebel", w: 497 },
  { file: "tokio-inkarami", name: "Tokio Inkarami", w: 253 },
  { file: "", name: "ADORN", w: 0 },
  { file: "brae", name: "Brae", w: 456 },
  { file: "atanelle", name: "Atanelle", w: 133 },
  { file: "k18", name: "K18", w: 157 },
];

export const faq = [
  {
    q: "Чи потрібен завдаток?",
    a: "Під час онлайн-запису просимо 1 000 грн на фарбування й відновлення волосся (колаген, кератин, ADORN, Lebel, Tokio Inkarami) і 500 грн на ритуали догляду й тонування. Оплата карткою у вікні запису, ці гроші ми зарахуємо в оплату послуги. На інші послуги завдаток не потрібен.",
  },
  {
    q: "Як перенести запис або що робити, якщо запізнююся?",
    a: "Змініть час у підтвердженні онлайн-запису або подзвоніть: +380 97 640 30 50. Скасувати чи перенести запис можна не пізніше ніж за 24 години до візиту. Можна запізнитися до 15 хвилин. Якщо затримуєтеся довше, попередьте нас, і ми підберемо новий час.",
  },
  {
    q: "Скільки коштує фарбування?",
    a: "Базове фарбування коштує 2 500–5 200 грн, складні техніки (шатуш, балаяж, AirTouch) від 4 500 грн. Фарба, час і робота стиліста вже в ціні. Точну суму стиліст назве на безкоштовній консультації.",
  },
  {
    q: "Що таке Atanelle і скільки це коштує?",
    a: "Перманентне біовирівнювання з Ізраїлю: гладкість, блиск і дисципліна волосся. Результат по довжині лишається назавжди, від коренів відростає ваше природне волосся, різницю помітно через 2–6 місяців. Коштує від 5 000 до 10 000 грн. Точну ціну стиліст назве на безкоштовній консультації, а зорієнтуватися наперед можна за фото в Instagram Direct.",
  },
];

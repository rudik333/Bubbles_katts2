import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ArrowUp,
  Menu,
  X,
  Copy,
  Check,
  Send,
  MessageCircle,
} from "lucide-react";

const categories = [
  {
    name: "Латексные шары",
    pic: "latex",
    rows: [
      ["Металлик / пастель", "150"],
      ["С рисунком", "170"],
      ["С конфетти", "200"],
      ["Хром", "230"],
    ],
  },
  {
    name: "Фольгированные шары",
    pic: "foil",
    rows: [
      ["Сердце / звезда / круг", "370"],
      ["Фигуры", "от 900"],
      ["Цифра", "1100"],
    ],
  },
  {
    name: "Bubbles",
    pic: "bubble",
    rows: [
      ["Бабл с надписью", "1700"],
      ["Бабл с надписью и перьями / конфетти", "1900"],
      ["Стеклянный шар", "2400"],
      ["Гендерный шар", "2700"],
    ],
  },
];
const links = [
  ["home", "Главная"],
  ["catalog", "Каталог и цены"],
  ["order", "Как заказать"],
  ["contacts", "Контакты"],
];
const pictures = [
  ["hero", "Розовое сердце и прозрачный шар с конфетти"],
  ["second", "Шар в форме цифры и золотистые шары"],
  ["third", "Бабл с нежными перьями"],
];
function Logo() {
  return (
    <a href="#home" className="logo flex items-center">
      <svg
        viewBox="0 0 44 54"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M19 32C9 31 1 20 4 11 7 1 20 1 24 10c4 9-1 19-5 22Zm0 0-2 4 5-1-3-3Zm1 4c4 7-9 9-3 16M9 15q-1-5 4-7" />
        <path d="M26 15C31 3 45 12 40 23q-4 9-14 10l1-12M26 33l-2 3 4 1-2-4Zm0 4c-3 6 5 7 3 12" />
      </svg>
      Bubbles_katts
    </a>
  );
}
function Stars() {
  return (
    <svg className="stars" viewBox="0 0 60 58" fill="currentColor" aria-hidden>
      <path d="M22 9Q24 31 43 33Q24 35 22 57Q20 35 1 33Q20 31 22 9M46 0Q47 13 59 14Q47 15 46 29Q45 15 33 14Q45 13 46 0" />
    </svg>
  );
}
function Contacts() {
  const [status, set] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText("+79139822134");
      set("Номер скопирован. Найдите меня в MAX по номеру телефона.");
    } catch {
      set("Добавьте номер +7 913 982 21 34 в контакты и откройте MAX.");
    }
  }
  return (
    <div className="networks">
      <a href="https://t.me/katyakat_ss" target="_blank" rel="noreferrer">
        <Send />
        Telegram <small>@katyakat_ss</small>
        <ArrowUpRight />
      </a>
      <button onClick={copy} title="Скопировать номер для MAX">
        <MessageCircle />
        MAX <small>+7 913 982 21 34</small>
        {status.startsWith("Номер") ? <Check /> : <Copy />}
      </button>
      {status && <p role="status">{status}</p>}
      <a
        href="https://www.instagram.com/katyakat_ss?igsh=em16N2l5NnAyN29t"
        target="_blank"
        rel="noreferrer"
      >
        <svg
          width="24"
          height="24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17" cy="7" r=".5" />
        </svg>
        Instagram <small>@katyakat_ss</small>
        <ArrowUpRight />
      </a>
    </div>
  );
}
export default function App() {
  const [menu, toggle] = useState(false),
    [slide, go] = useState(0),
    [topic, choose] = useState("");
  const dialog = useRef<HTMLDialogElement>(null),
    touch = useRef(0);
  function open(label = "") {
    choose(label);
    toggle(false);
    dialog.current?.showModal();
  }
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.06 },
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return (
    <>
      <header id="home">
        <div className="wrap flex items-center justify-between">
          <Logo />
          <nav className={menu ? "shown" : ""}>
            {links.map(([id, title]) => (
              <a key={id} href={"#" + id} onClick={() => toggle(false)}>
                {title}
              </a>
            ))}
          </nav>
          <button className="pill dark" onClick={() => open()}>
            Связаться <ArrowUpRight />
          </button>
          <button
            className="burger"
            aria-label="Меню"
            aria-expanded={menu}
            onClick={() => toggle(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main>
        <section
          className="hero"
          onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            const dx = touch.current - e.changedTouches[0].clientX;
            if (Math.abs(dx) > 60) go((slide + (dx > 0 ? 1 : 2)) % 3);
          }}
        >
          <div className="photos">
            {pictures.map(([pic, alt], i) => (
              <img
                key={pic}
                src={`${import.meta.env.DEV ? "/" : "./public/"}${pic}.jpg`}
                alt={alt}
                aria-hidden={slide !== i}
                className={slide === i ? "active" : ""}
              />
            ))}
          </div>
          <div className="wrap stage">
            <div className="intro">
              <h1>
                Воздушные
                <br />
                шары{" "}
                <span>
                  с любовью
                  <svg
                    viewBox="0 0 270 85"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    aria-hidden
                  >
                    <path d="M5 80Q103 61 205 76M220 32C198 4 182 31 233 59C272 12 243 -3 220 32Z" />
                  </svg>
                </span>
              </h1>
              <p>
                Соберу для вас композицию из шаров
                <br />
                на день рождения, выписку или просто так.
              </p>
              <div className="actions flex">
                <button
                  className="dark pill"
                  onClick={() => open("Заказать шары")}
                >
                  Заказать шары <ArrowUpRight />
                </button>
                <a className="pill outlineBtn" href="#catalog">
                  Смотреть прайс <ArrowDown />
                </a>
              </div>
            </div>
            <div className="controls flex items-center">
              <button
                aria-label="Предыдущая композиция"
                onClick={() => go((slide + 2) % 3)}
              >
                <ArrowLeft />
              </button>
              <span aria-live="polite">0{slide + 1}</span>
              <div className="line">
                <div style={{ transform: `translateX(${100 * slide}%)` }} />
              </div>
              <span>03</span>
              <button
                aria-label="Следующая композиция"
                onClick={() => go((slide + 1) % 3)}
              >
                <ArrowRight />
              </button>
            </div>
          </div>
        </section>
        <section className="wrap blockSpace" id="catalog">
          <h2>
            Каталог и цены <Stars />
          </h2>
          <div className="grid gap-6 lg:grid-cols-3">
            {categories.map(({ name, pic, rows }, i) => (
              <article
                className="reveal flex flex-col"
                style={{ transitionDelay: i * 0.08 + "s" }}
                key={pic}
              >
                <div className="picture">
                  <img loading="lazy" src={`${import.meta.env.DEV ? "/" : "./public/"}${pic}.jpg`} alt={name} />
                </div>
                <h3>{name}</h3>
                <div className="grow">
                  {rows.map(([item, value]) => (
                    <div className="price" key={item}>
                      <span>{item}</span>
                      <b>{value} ₽</b>
                    </div>
                  ))}
                </div>
                <button className="pill outlineBtn" onClick={() => open(name)}>
                  Заказать <ArrowUpRight />
                </button>
              </article>
            ))}
          </div>
        </section>
        <section id="order">
          <div className="wrap blockSpace reveal">
            <h2>
              Как заказать <Stars />
            </h2>
            <div className="grid gap-9 md:grid-cols-3">
              {[
                [
                  "Напишите мне",
                  "Выберите Telegram, MAX или Instagram. Укажите дату праздника и повод.",
                ],
                [
                  "Обсудим детали",
                  "Пришлите идею или фото для примера. Я помогу подобрать шары по цвету и бюджету.",
                ],
                [
                  "Подтвердите заказ",
                  "Я уточню состав композиции и итоговую цену. Договоримся, когда и где забрать шары.",
                ],
              ].map(([title, text], i) => (
                <div key={title}>
                  <em>0{i + 1}</em>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer id="contacts">
        <div className="wrap">
          <div className="blockSpace grid gap-10 lg:grid-cols-2 reveal">
            <div>
              <h2>
                Контакты <Stars />
              </h2>
              <p>
                Я Катя, сама собираю каждую композицию.
                <br />
                Напишите мне, чтобы обсудить ваш праздник.
              </p>
            </div>
            <Contacts />
          </div>
          <div className="base flex justify-between items-center">
            <Logo />
            <a className="flex gap-2" href="#home">
              Наверх <ArrowUp />
            </a>
          </div>
        </div>
      </footer>
      <dialog
        ref={dialog}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
        aria-labelledby="modalTitle"
      >
        <div>
          <button
            aria-label="Закрыть"
            className="close"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
          <h3 id="modalTitle">{topic || "Связаться со мной"}</h3>
          <p>
            Напишите мне в удобном мессенджере. Для связи в MAX скопируйте номер
            телефона.
          </p>
          <Contacts />
        </div>
      </dialog>
    </>
  );
}

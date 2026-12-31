import { useState } from "react";

/* ---------- Photo: uses your real image file if present, otherwise the drawn fallback ---------- */
function Photo({ src, alt, fallback, className }) {
  const [failed, setFailed] = useState(false);
  if (failed) return fallback;
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
      loading="lazy"
    />
  );
}

/* ---------- Drawn fallbacks (shown only until real photos are added) ---------- */
function Dish({ tone }) {
  const { food, sauce, herb, spice, plate = "#f1ead9" } = tone;
  const garnish = [
    [92, 112, herb],
    [124, 104, spice],
    [150, 118, herb],
    [108, 126, spice],
    [138, 130, herb],
  ];
  return (
    <svg viewBox="0 0 240 180" className="dish-svg" aria-hidden="true">
      <ellipse
        cx="120"
        cy="152"
        rx="104"
        ry="20"
        fill="#0f0d0b"
        opacity="0.5"
      />
      <ellipse cx="120" cy="130" rx="102" ry="36" fill={plate} />
      <ellipse cx="120" cy="124" rx="78" ry="26" fill="#e3d6bb" />
      <path d="M50 124 Q120 80 190 124 Q120 148 50 124Z" fill={food} />
      <path
        d="M70 116 Q120 96 170 116"
        stroke={sauce}
        strokeWidth="6"
        fill="none"
        strokeLinecap="round"
      />
      {garnish.map(([x, y, c], i) => (
        <circle key={i} cx={x} cy={y} r={i % 2 ? 4 : 5.5} fill={c} />
      ))}
    </svg>
  );
}

function FireArt() {
  return (
    <svg
      viewBox="0 0 420 420"
      className="fire-art"
      role="img"
      aria-label="Wood fire burning under a grill"
    >
      <defs>
        <radialGradient id="glow" cx="50%" cy="78%" r="60%">
          <stop offset="0" stopColor="#ffb347" stopOpacity="0.6" />
          <stop offset="1" stopColor="#1b1714" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="flame" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#e8643a" />
          <stop offset="0.6" stopColor="#ffa24c" />
          <stop offset="1" stopColor="#ffe3a0" />
        </linearGradient>
      </defs>
      <rect width="420" height="420" fill="#241e1a" />
      <circle cx="210" cy="300" r="220" fill="url(#glow)" />
      {[120, 160, 200, 240, 280, 320].map((x) => (
        <line
          key={x}
          x1={x}
          y1="250"
          x2={x}
          y2="330"
          stroke="#5a4c42"
          strokeWidth="5"
          strokeLinecap="round"
        />
      ))}
      <line
        x1="90"
        y1="252"
        x2="330"
        y2="252"
        stroke="#7a6657"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <path
        d="M150 250 C128 210 170 188 162 140 C200 176 196 214 186 250Z"
        fill="url(#flame)"
      />
      <path
        d="M205 250 C190 200 232 176 224 112 C262 160 258 210 246 250Z"
        fill="url(#flame)"
      />
      <path
        d="M262 250 C250 220 276 204 270 172 C296 200 292 230 284 250Z"
        fill="url(#flame)"
        opacity="0.85"
      />
    </svg>
  );
}

function TableArt() {
  return (
    <svg
      viewBox="0 0 480 260"
      className="table-art"
      role="img"
      aria-label="Set table with plates, glasses and a candle"
    >
      <rect width="480" height="260" fill="#1f1a16" />
      <rect x="0" y="190" width="480" height="70" fill="#2b231d" />
      <ellipse cx="120" cy="160" rx="62" ry="22" fill="#efe5d2" />
      <ellipse cx="360" cy="160" rx="62" ry="22" fill="#efe5d2" />
      <path
        d="M236 118 L244 150 L252 150 L260 118 Z"
        fill="#c9d6d0"
        opacity="0.8"
      />
      <rect x="232" y="60" width="16" height="50" rx="4" fill="#f2d7a8" />
      <path d="M240 58 Q234 40 242 30 Q248 40 240 58Z" fill="#ffb347" />
    </svg>
  );
}

/* ---------- Content. Each dish has a photo path: public/images/dishes/<photo>.jpg ---------- */
const MENU = {
  Fire: [
    {
      name: "Wood-fired lamb shoulder",
      note: "Smoked yoghurt, pickled chili, warm flatbread",
      price: 34,
      photo: "lamb",
      tone: {
        food: "#7a3f22",
        sauce: "#f2e4c8",
        herb: "#6f9a3d",
        spice: "#d24c2b",
      },
    },
    {
      name: "Charred octopus",
      note: "Romesco, smoked paprika, lemon oil",
      price: 27,
      photo: "octopus",
      tone: {
        food: "#a4442a",
        sauce: "#e88a4c",
        herb: "#2f6b4f",
        spice: "#f2c46d",
      },
    },
    {
      name: "Ember-roasted cauliflower",
      note: "Tahini, pomegranate, toasted seeds",
      price: 18,
      photo: "cauliflower",
      tone: {
        food: "#c9a25c",
        sauce: "#f4efe0",
        herb: "#b3263a",
        spice: "#8a4b2a",
      },
    },
  ],
  Garden: [
    {
      name: "Burrata & blood orange",
      note: "Fennel pollen, sourdough, good olive oil",
      price: 16,
      photo: "burrata",
      tone: {
        food: "#f4efe0",
        sauce: "#e0662f",
        herb: "#6f9a3d",
        spice: "#d9a441",
      },
    },
    {
      name: "Charred leeks",
      note: "Brown butter, hazelnut, sage",
      price: 13,
      photo: "leeks",
      tone: {
        food: "#b58a4a",
        sauce: "#e9c77e",
        herb: "#7fa35b",
        spice: "#5a3b22",
      },
    },
  ],
  Sweet: [
    {
      name: "Olive oil cake",
      note: "Whipped vanilla cream, candied citrus",
      price: 10,
      photo: "cake",
      tone: {
        food: "#c98a4b",
        sauce: "#fff4dc",
        herb: "#e8903d",
        spice: "#f0c75e",
      },
    },
    {
      name: "Dark chocolate tart",
      note: "Sea salt, crème fraîche",
      price: 11,
      photo: "tart",
      tone: {
        food: "#3a2219",
        sauce: "#f4efe0",
        herb: "#d4a24a",
        spice: "#8c5a36",
      },
    },
  ],
  Drinks: [
    {
      name: "Thyme lemonade",
      note: "Lightly sparkling, served over ice",
      price: 6,
      photo: "lemonade",
      tone: {
        food: "#f4d35e",
        sauce: "#fff8d6",
        herb: "#6f9a3d",
        spice: "#f08c3a",
        plate: "#dcefe4",
      },
    },
    {
      name: "Cellar red, by the glass",
      note: "Ask about this week\u2019s pour",
      price: 13,
      photo: "wine",
      tone: {
        food: "#6b1f2e",
        sauce: "#8f3a48",
        herb: "#d9a441",
        spice: "#c9b89a",
        plate: "#e9dfe0",
      },
    },
  ],
};

const QUOTES = [
  {
    text: "Tastes like someone stood at the fire all afternoon, because they did.",
    who: "Sana M., regular since opening",
  },
  {
    text: "The lamb alone is worth the drive. Service was warm and never rushed.",
    who: "Ahmed R., anniversary dinner",
  },
];

export default function App() {
  const [course, setCourse] = useState("Fire");
  const [form, setForm] = useState({ name: "", date: "", guests: "2" });
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);

  const check = (f) => {
    const e = {};
    if (!f.name.trim()) e.name = "We need a name for the booking.";
    if (!f.date) e.date = "Pick a date.";
    else if (new Date(f.date) < new Date(new Date().toDateString()))
      e.date = "That date has passed. Choose today or later.";
    return e;
  };

  const change = (e) => {
    const next = { ...form, [e.target.name]: e.target.value };
    setForm(next);
    if (Object.keys(errors).length) setErrors(check(next));
  };

  const submit = (e) => {
    e.preventDefault();
    const found = check(form);
    setErrors(found);
    if (!Object.keys(found).length) setDone(true);
  };

  return (
    <div className="house">
      <header className="bar">
        <a href="#top" className="mark">
          Hearth
        </a>
        <nav>
          <a href="#menu">Menu</a>
          <a href="#kitchen">Kitchen</a>
          <a href="#book" className="book">
            Book a table
          </a>
        </nav>
      </header>

      <section id="top" className="opening">
        <div className="opening-copy">
          <h1>
            Fire first.
            <br />
            Then everything else.
          </h1>
          <p>
            Lina Haas cooks over an open wood fire in a converted tram depot.
            The menu changes with the week's deliveries from the farm.
          </p>
          <a href="#book" className="cta">
            Book a table
          </a>
        </div>
        <div className="opening-art">
          <Photo
            src="/images/hero.jpg"
            alt="Wood fire burning under a grill in a restaurant kitchen"
            className="fire-art"
            fallback={<FireArt />}
          />
          <dl>
            <div>
              <dt>Dinner</dt>
              <dd>Wed to Sun, 6 to 11 pm</dd>
            </div>
            <div>
              <dt>Lunch</dt>
              <dd>Sat and Sun, 12 to 3 pm</dd>
            </div>
            <div>
              <dt>Find us</dt>
              <dd>14 Station Road, Old Tram Depot</dd>
            </div>
          </dl>
        </div>
      </section>

      <section id="menu" className="menu">
        <div className="menu-head">
          <h2>The menu</h2>
          <div className="courses" role="tablist" aria-label="Menu courses">
            {Object.keys(MENU).map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={course === c}
                className={course === c ? "on" : ""}
                onClick={() => setCourse(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
        <ol className="dishes">
          {MENU[course].map((d) => (
            <li key={d.name}>
              <div className="dish-art">
                <Photo
                  src={`/images/dishes/${d.photo}.jpg`}
                  alt={d.name}
                  className="dish-photo"
                  fallback={<Dish tone={d.tone} />}
                />
              </div>
              <div className="dish-text">
                <h3>{d.name}</h3>
                <p>{d.note}</p>
              </div>
              <span className="price">${d.price}</span>
            </li>
          ))}
        </ol>
      </section>

      <section id="kitchen" className="kitchen">
        <div className="chef">
          <Photo
            src="/images/dining.jpg"
            alt="Table set for dinner with candlelight"
            className="table-art"
            fallback={<TableArt />}
          />
          <h2>Lina Haas</h2>
          <p>
            She learned to cook beside her grandmother's stove, then spent a
            decade in kitchens from Istanbul to London before lighting the first
            fire here. Every dish starts with what the farm brings in that
            morning.
          </p>
        </div>
        <div className="quotes">
          {QUOTES.map((q) => (
            <figure key={q.who}>
              <blockquote>{q.text}</blockquote>
              <figcaption>{q.who}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="book" className="book-sec">
        <h2>Book a table</h2>
        {done ? (
          <p className="thanks" role="status">
            Thank you, {form.name}. We are holding a table for {form.guests} on{" "}
            {form.date}. You will hear from us within the day.
          </p>
        ) : (
          <form onSubmit={submit} noValidate>
            <label>
              <span>Name</span>
              <input
                name="name"
                value={form.name}
                onChange={change}
                aria-invalid={Boolean(errors.name)}
              />
              {errors.name && <small role="alert">{errors.name}</small>}
            </label>
            <label>
              <span>Date</span>
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={change}
                aria-invalid={Boolean(errors.date)}
              />
              {errors.date && <small role="alert">{errors.date}</small>}
            </label>
            <label>
              <span>Guests</span>
              <select name="guests" value={form.guests} onChange={change}>
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </label>
            <button type="submit">Request table</button>
          </form>
        )}
      </section>

      <footer>
        <p>Hearth. 14 Station Road, Old Tram Depot. hello@hearth.example</p>
      </footer>
    </div>
  );
}

import type { CSSProperties, ReactNode } from "react";
import s from "./project-signature.module.css";

/** A custom property for the stylesheet, such as the order an element moves in. */
const order = (i: number) => ({ "--i": i }) as CSSProperties;

// Jobarx: its name is its six values, each one on guard while a patrol light passes.
const VALUES = [
  "Justice",
  "Obedience",
  "Bravery",
  "Accountability",
  "Reliability",
  "Excellence",
];

function Patrol() {
  return (
    <div>
      <p aria-hidden="true" className={s.patrol}>
        JOBARX
      </p>
      <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-1 text-sm sm:grid-cols-3 lg:grid-cols-6">
        {VALUES.map((value) => (
          <li key={value}>{value}</li>
        ))}
      </ul>
    </div>
  );
}

// Grxndeur: one member's referrals, ring by ring, with commission thinning as it travels.
const RINGS = [1, 3, 6, 12, 24];

function Referrals() {
  const at = (ring: number, i: number) => {
    const angle = ((i + 0.5) / RINGS[ring]) * 2 * Math.PI - Math.PI / 2;
    // Rounded so the server and the browser write the same numbers.
    return [Math.cos(angle), Math.sin(angle)].map(
      (n) => Math.round(n * ring * 46 * 10) / 10,
    );
  };
  return (
    <svg
      viewBox="-200 -200 400 400"
      role="img"
      aria-label="A referral network growing outward from one member, four levels deep"
      className="mx-auto w-full max-w-md"
    >
      {RINGS.slice(1).map((count, r) => {
        const ring = r + 1;
        return (
          <g key={ring} className={s.ring} style={order(ring)}>
            {Array.from({ length: count }, (_, i) => {
              const [x, y] = at(ring, i);
              const [px, py] =
                ring === 1
                  ? [0, 0]
                  : at(ring - 1, Math.floor((i * RINGS[ring - 1]) / count));
              return (
                <g key={i}>
                  <line
                    x1={px}
                    y1={py}
                    x2={x}
                    y2={y}
                    pathLength={1}
                    className={s.branch}
                    strokeWidth={5 - ring}
                  />
                  <circle
                    cx={x}
                    cy={y}
                    r={11 - ring * 2}
                    className={s.member}
                  />
                </g>
              );
            })}
          </g>
        );
      })}
      <circle r="16" className={s.root} />
    </svg>
  );
}

// BizSawa: a morning on the shelf. Units sell, and two items fall below the line.
const SHELF = [
  { name: "Maize flour", start: 20, left: 16 },
  { name: "Cooking oil", start: 20, left: 4 },
  { name: "Sugar", start: 20, left: 12 },
  { name: "Bar soap", start: 20, left: 3 },
  { name: "Milk", start: 20, left: 15 },
];

function Shelf() {
  return (
    <ul className="flex flex-col gap-5">
      {SHELF.map((item, row) => (
        <li key={item.name}>
          <div className="flex justify-between text-sm">
            <span>{item.name}</span>
            {item.left < 5 ? (
              <span className={s.restock}>Restock today</span>
            ) : null}
          </div>
          <div
            aria-hidden="true"
            className="mt-1.5 flex gap-1 border-b-2 border-current! pb-px"
          >
            {Array.from({ length: item.start }, (_, i) => (
              <span
                key={i}
                className={i < item.left ? s.unit : `${s.unit} ${s.sold}`}
                style={order(item.start - i + row * 2)}
              />
            ))}
          </div>
        </li>
      ))}
    </ul>
  );
}

// Saidia: the assistant's own character, which folds itself together and says hello.
const FACETS = [
  "22.6,24.6 53.72,24.6 22.6,55.72",
  "62.6,24.6 93.72,24.6 62.6,55.72",
  "26.28,59.4 57.4,28.28 57.4,59.4",
  "66.28,59.4 97.4,28.28 97.4,59.4",
  "22.6,64.6 53.72,64.6 22.6,95.72",
  "62.6,64.6 93.72,64.6 62.6,95.72",
  "26.28,99.4 57.4,68.28 57.4,99.4",
  "66.28,99.4 97.4,68.28 97.4,99.4",
];

function Pet() {
  return (
    <svg
      viewBox="10 12 100 100"
      role="img"
      aria-label="Saidia's character, a small face made of folded triangles, blinking"
      className="mx-auto w-full max-w-sm overflow-visible"
    >
      {FACETS.map((points, i) => (
        <polygon
          key={points}
          points={points}
          className={i === 5 ? `${s.facet} ${s.clay}` : s.facet}
          style={order(i)}
        />
      ))}
      <g className={s.eyes}>
        <circle cx="40" cy="53.5" r="4.8" />
        <circle cx="80" cy="53.5" r="4.8" />
      </g>
    </svg>
  );
}

// KuraHub: every ward in Kenya as one dot, stacked by county in code order (Mombasa to Nairobi).
const WARDS_PER_COUNTY = [
  30, 20, 35, 15, 10, 20, 30, 30, 30, 20, 10, 45, 15, 20, 40, 40, 30, 25, 30,
  20, 35, 60, 30, 20, 15, 25, 30, 20, 30, 30, 15, 55, 30, 25, 30, 25, 60, 25,
  45, 35, 30, 35, 40, 40, 45, 20, 85,
];

function Wards() {
  return (
    <figure>
      <div
        role="img"
        aria-label="1,450 dots, one for each ward in Kenya, stacked into 47 counties"
        className="flex flex-wrap items-end gap-x-1.5 gap-y-4"
      >
        {WARDS_PER_COUNTY.map((wards, county) => {
          const rows = Math.ceil(wards / 5);
          // Zero-length strokes with round ends draw as dots, so a county is one path.
          const dots = Array.from(
            { length: wards },
            (_, i) =>
              `M${(i % 5) * 4 + 2} ${(rows - Math.floor(i / 5)) * 4 - 2}h0`,
          ).join("");
          return (
            <svg
              key={county}
              viewBox={`0 0 20 ${rows * 4}`}
              width={18}
              height={rows * 3.6}
              className={s.county}
              style={order(county)}
            >
              <path d={dots} />
            </svg>
          );
        })}
      </div>
      <figcaption className="mt-4 text-sm">
        Every dot is a ward: 1,450 of them, stacked into 47 counties. Nairobi is
        the tall one at the end.
      </figcaption>
    </figure>
  );
}

// QRix: a working code for q-rix.vercel.app, printed corner to corner.
const QR = [
  "1111111010000110001111111",
  "1000001010001010001000001",
  "1011101011011110101011101",
  "1011101000000100001011101",
  "1011101011001010101011101",
  "1000001000111010001000001",
  "1111111010101010101111111",
  "0000000001100100100000000",
  "1001111110001011110010111",
  "1111110100111111000011110",
  "1010101011110001000111001",
  "0101100011110001001001111",
  "1100111000001011001000001",
  "1011100101000011110010010",
  "1111001110111011101011111",
  "1000100011110011000101101",
  "1001001100001100111110110",
  "0000000011011000100010110",
  "1111111010011110101010001",
  "1000001011101100100010001",
  "1011101011001011111110000",
  "1011101011101000111000011",
  "1011101000011011110011111",
  "1000001001111001010110111",
  "1111111010010000101001001",
];

function QrCode() {
  const size = QR.length;
  return (
    <figure className="mx-auto w-full max-w-sm">
      <svg
        viewBox={`-4 -4 ${size + 8} ${size + 8}`}
        role="img"
        aria-label="QR code that opens q-rix.vercel.app"
        shapeRendering="crispEdges"
        className="w-full bg-white"
      >
        {Array.from({ length: size * 2 - 1 }, (_, diagonal) => (
          <path
            key={diagonal}
            className={s.modules}
            style={order(diagonal)}
            d={QR.map((row, y) =>
              row[diagonal - y] === "1" ? `M${diagonal - y} ${y}h1v1h-1z` : "",
            ).join("")}
          />
        ))}
      </svg>
      <figcaption className="mt-3 text-sm">Scan it. It opens QRix.</figcaption>
    </figure>
  );
}

// Component Remix Engine: one button is picked off a page and comes back three ways.
function Remix() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto flex w-full max-w-md flex-col gap-10 text-lg"
    >
      <div className={s.picked}>
        <span className="bg-[#d8d8de] px-5 py-2 text-[#222]">Book a table</span>
      </div>
      <p className={`${s.prompt} font-mono text-base`}>
        make it feel like a night out
      </p>
      <div className="flex flex-wrap items-center gap-5">
        <span
          className={`${s.variant} rounded-full bg-[#ff5d73] px-6 py-3 text-[#210308]`}
          style={order(0)}
        >
          Book a table
        </span>
        <span
          className={`${s.variant} border-b-2 border-[#ffd166]! px-1 py-2 font-medium text-[#ffd166]`}
          style={order(1)}
        >
          Book a table
        </span>
        <span
          className={`${s.variant} rounded-md bg-[#7b8cff] px-5 py-3 font-semibold text-[#080b26] shadow-[5px_5px_0_#d9deff]`}
          style={order(2)}
        >
          Book a table
        </span>
      </div>
    </div>
  );
}

// Grace Life: the church's week from 6am to 9pm, lit when the doors are open. Hours are [start, end].
const WEEK: { day: string; open: [number, number][] }[] = [
  {
    day: "Sun",
    open: [
      [7, 9.5],
      [10, 13.5],
    ],
  },
  { day: "Mon", open: [[17, 19]] },
  { day: "Tue", open: [[17, 19]] },
  { day: "Wed", open: [[17, 19]] },
  { day: "Thu", open: [[17, 19]] },
  { day: "Fri", open: [[17, 20]] },
  { day: "Sat", open: [] },
];

function Week() {
  return (
    <div
      role="img"
      aria-label="The church's week: two Sunday services, evening fellowships from Monday to Thursday, and a Friday service"
      className="grid grid-cols-7 gap-2 sm:gap-3"
    >
      {WEEK.map(({ day, open }, column) => (
        <div key={day}>
          <div className={s.day}>
            {open.map(([start, end], i) => (
              <span
                key={start}
                className={s.open}
                style={{
                  ...order(column + i),
                  top: `${((start - 6) / 15) * 100}%`,
                  height: `${((end - start) / 15) * 100}%`,
                }}
              />
            ))}
          </div>
          <p className="mt-2 text-center text-xs sm:text-sm">{day}</p>
        </div>
      ))}
    </div>
  );
}

// Food POS: the sale in the screenshot below, coming out of the printer.
function Receipt() {
  const line = "flex justify-between";
  return (
    <div className={s.printer}>
      <div className={`${s.receipt} font-mono text-sm`}>
        <p className={line}>
          <span>Chilli Roll x1</span>
          <span>45</span>
        </p>
        <p className={line}>
          <span>Original Roll x1</span>
          <span>25</span>
        </p>
        <p
          className={`${line} mt-3 border-t border-dashed border-current! pt-3 text-xl font-semibold`}
        >
          <span>KSh</span>
          <span>70</span>
        </p>
        <p className="mt-3">Paid by M-Pesa. Asante!</p>
      </div>
    </div>
  );
}

// E-commerce: the four real tables, joined by their foreign keys.
const TABLES = [
  { name: "users", x: 0, y: 0 },
  { name: "orders", x: 210, y: 90 },
  { name: "order_items", x: 0, y: 180 },
  { name: "products", x: 210, y: 270 },
];
const KEYS = ["M75 60V120H210", "M285 150V210H150", "M75 240V300H210"];

function Tables() {
  return (
    <svg
      viewBox="-2 -2 364 334"
      role="img"
      aria-label="Four database tables: users have orders, orders have order items, and order items point to products"
      className="mx-auto w-full max-w-md"
    >
      {KEYS.map((d, i) => (
        <path key={d} d={d} pathLength={1} className={s.key} style={order(i)} />
      ))}
      {TABLES.map(({ name, x, y }, i) => (
        <g key={name} className={s.table} style={order(i)}>
          <rect x={x} y={y} width="150" height="60" rx="4" />
          <text x={x + 75} y={y + 36} textAnchor="middle">
            {name}
          </text>
        </g>
      ))}
    </svg>
  );
}

const signatures: Record<string, ReactNode> = {
  "jobarx-security": <Patrol />,
  grxndeur: <Referrals />,
  "bizsawa-finai": <Shelf />,
  saidia: <Pet />,
  kurahub: <Wards />,
  qrix: <QrCode />,
  "component-remix-engine": <Remix />,
  "grace-life-church": <Week />,
  "food-pos": <Receipt />,
  "full-stack-ecommerce-app": <Tables />,
};

/** Signatures that need the full page width instead of half of it. */
export const wideSignatures = new Set(["jobarx-security", "kurahub"]);

/** The one drawing that explains a project, built from how the product works. */
export function ProjectSignature({ slug }: { slug: string }) {
  return signatures[slug] ?? null;
}

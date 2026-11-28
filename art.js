// Card artwork (inline SVG strings) for Next Station Berlin. Pure functions of a card, no game logic.
// Cards are landscape (viewBox 280 x 200); phones held upright get a tall variant (200 x 280) via artFor(card, true).
// Purple (Crown) cards: a navy band with the symbol, a U-Bahn platform scene with a yellow train.
// Orange (Bear) cards: a line-art Berlin landmark, a symbol sign on a post, flat-vector people and props.
// The Branch Off card: cream, with the Victory Column and an orange and a purple branching sign.
(() => {
  const NAVY = '#2f2b55', PURPLE = '#8a4eba', PURPLE2 = '#6f2f9e', LILAC = '#a977d0', ORANGE = '#ee964f', OLINE = '#e0773a',
    YEL = '#f6de36', WHITE = '#fff', GREEN = '#4cae3a', DGREEN = '#2f8a3a', RED = '#e0383e', BLUE = '#2f8fe0', CREAM = '#fbf1d3',
    CLINE = '#e3a46a', GREY = '#dfe1ea', BROWN = '#8a5a3a';
  const SKIN = ['#f6d0ae', '#e3a678', '#9b6545'];
  const r = (v) => Math.round(v * 100) / 100;
  const range = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');

  // ---------- symbols, on a 100 x 100 grid as bold outlines (like the real cards) ----------
  const S = `fill="none" stroke="${NAVY}" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"`;
  const SHAPE = {
    circle: `<circle cx="50" cy="50" r="27" ${S}/>`,
    triangle: `<polygon points="50,21 80,76 20,76" ${S}/>`,
    square: `<rect x="25" y="25" width="50" height="50" rx="3" ${S}/>`,
    pentagon: `<polygon points="50,19 80,41 69,78 31,78 20,41" ${S}/>`,
  };
  const mini = (shape, x, y) => `<g transform="translate(${x - 15} ${y - 15}) scale(.3)">${SHAPE[shape].replace(/stroke-width="9"/, 'stroke-width="11"')}</g>`;
  // the four symbols on a small yellow square, joined by a cross: the wild card
  const JOKER4 = `<rect x="20" y="20" width="60" height="60" rx="8" fill="${YEL}" stroke="${NAVY}" stroke-width="3.4"/><path d="M26 26L74 74M74 26L26 74" stroke="${NAVY}" stroke-width="6" stroke-linecap="round"/>
    ${[[25, 25], [75, 25], [25, 75], [75, 75]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="18" fill="${WHITE}" stroke="${NAVY}" stroke-width="3.4"/>`).join('')}
    ${mini('square', 25, 25)}${mini('triangle', 75, 25)}${mini('pentagon', 25, 75)}${mini('circle', 75, 75)}`;
  // the sign that goes with it: a green square frame (see-through inside) with a smiley and a pencil, in a yellow disc
  const SMILEY = `<circle cx="50" cy="50" r="46" fill="${YEL}" stroke="${NAVY}" stroke-width="4"/><rect x="23" y="23" width="54" height="54" rx="6" fill="none" stroke="${NAVY}" stroke-width="13"/><rect x="23" y="23" width="54" height="54" rx="6" fill="none" stroke="${GREEN}" stroke-width="7.6"/><circle cx="50" cy="49" r="21" fill="${CREAM}" stroke="${NAVY}" stroke-width="3"/>
    <circle cx="43" cy="44" r="3" fill="${NAVY}"/><circle cx="57" cy="44" r="3" fill="${NAVY}"/><path d="M42 55Q50 63 58 55" fill="none" stroke="${NAVY}" stroke-width="3" stroke-linecap="round"/>
    <g transform="translate(73 68) rotate(40)"><rect x="-4.2" y="-16" width="8.4" height="26" rx="1.6" fill="${WHITE}" stroke="${NAVY}" stroke-width="2.4"/><path d="M-4.2 10L0 18L4.2 10Z" fill="${YEL}" stroke="${NAVY}" stroke-width="2"/></g>`;
  // the sign on its post: x, y = centre top of the tile, k = scale, ground = where the post ends
  const smileySign = (x, y, k, groundY) => `<rect x="${x - 2.2}" y="${y + 90 * k}" width="4.4" height="${groundY - y - 90 * k}" fill="${NAVY}"/><g transform="translate(${r(x - 50 * k)} ${y}) scale(${k})">${SMILEY}</g>`;
  // Branch Off: a tile with forking white tracks and a small "+" station, in orange or purple
  const BRANCH = (c, plus = YEL) => `<rect x="4" y="4" width="92" height="92" rx="20" fill="${c}" stroke="${NAVY}" stroke-width="5"/>
    <path d="M42 90V62Q42 52 34 46L24 38Q18 32 18 22M42 62Q42 52 52 46L66 36Q74 30 74 20M58 90V70" stroke="${WHITE}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="72" cy="72" r="14" fill="${plus}" stroke="${NAVY}" stroke-width="3.4"/><path d="M72 65v14M65 72h14" stroke="${NAVY}" stroke-width="3.4" stroke-linecap="round"/>`;
  const ICON = {
    circle: SHAPE.circle, triangle: SHAPE.triangle, square: SHAPE.square, pentagon: SHAPE.pentagon, joker: JOKER4,
    branch: BRANCH(ORANGE),
  };

  // ---------- corner badges ----------
  const crownBadge = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 16L-2 4L5 9L10 0L15 9L22 4L20 16Z" fill="${WHITE}" stroke="${NAVY}" stroke-width="1.8" stroke-linejoin="round"/><circle cx="-2" cy="3" r="1.6" fill="${WHITE}" stroke="${NAVY}" stroke-width="1"/><circle cx="10" cy="-1" r="1.6" fill="${WHITE}" stroke="${NAVY}" stroke-width="1"/><circle cx="22" cy="3" r="1.6" fill="${WHITE}" stroke="${NAVY}" stroke-width="1"/></g>`;
  const bearBadge = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><circle r="12" fill="${WHITE}" stroke="${NAVY}" stroke-width="1.6"/><circle cx="-6.4" cy="-6.6" r="3.4" fill="${BROWN}"/><circle cx="6.4" cy="-6.6" r="3.4" fill="${BROWN}"/><circle cy="0" r="8" fill="${BROWN}"/><ellipse cy="3" rx="3.8" ry="2.8" fill="#e8c7a0"/><circle cx="-3" cy="-1.6" r="1.1" fill="${NAVY}"/><circle cx="3" cy="-1.6" r="1.1" fill="${NAVY}"/><circle cy="1.8" r="1.1" fill="${NAVY}"/></g>`;
  const mrnd = (x, y, rad) => `<g transform="translate(${r(x - rad)} ${r(y - rad)}) scale(${r(rad / 10)})"><circle cx="10" cy="10" r="9.4" fill="${BLUE}" stroke="${WHITE}" stroke-width="1.2"/><path d="M6.4 13V8.2M6.4 9.4Q6.4 7.4 8.2 7.4T10 9.4V13M10 9.4Q10 7.4 11.8 7.4T13.6 9.4V13" fill="none" stroke="${WHITE}" stroke-width="1.8" stroke-linecap="round"/></g>`;

  // ---------- people ----------
  // A flat pictogram passenger standing on (x, y), about 37 units tall at s = 1.
  const person = (x, y, o = {}) => {
    const { c = RED, p = NAVY, k = 0, h = NAVY, s = 1, f = false, bag, hat, wave } = o;
    return `<g transform="translate(${x} ${y}) scale(${f ? -s : s} ${s})" stroke-linejoin="round" stroke-linecap="round">
      <path d="M-3.2 0V-13M3.2 0V-13" stroke="${p}" stroke-width="3.4" fill="none"/>
      <path d="M-6 -23L-8 -14M${wave ? '6 -24L10 -34' : '6 -23L8 -14'}" stroke="${c}" stroke-width="3.2" fill="none"/>
      <rect x="-6" y="-27" width="12" height="15" rx="4.6" fill="${c}" stroke="${NAVY}" stroke-width="1.2"/>
      ${bag ? `<rect x="6" y="-17" width="7" height="8" rx="1.4" fill="${bag}" stroke="${NAVY}" stroke-width="1"/>` : ''}
      <circle cy="-32" r="5.2" fill="${SKIN[k]}" stroke="${NAVY}" stroke-width="1.2"/>
      <path d="M-5.2 -33Q0 -40.4 5.2 -33Z" fill="${h}"/>
      ${hat ? `<path d="M-8 -35.5H8L0 -43Z" fill="${hat}" stroke="${NAVY}" stroke-width="1"/>` : ''}
    </g>`;
  };

  // ---------- shared props ----------
  const bush = (x, y, w, c = GREEN) => `<path d="M${x} ${y}a${w / 2} ${w * .45} 0 0 1 ${w} 0Z" fill="${c}" stroke="${NAVY}" stroke-width="1.2"/>`;
  const tree = (x, y, s = 1, c = GREEN) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-2" y="-30" width="4" height="30" fill="${NAVY}"/><circle cy="-38" r="15" fill="${c}" stroke="${NAVY}" stroke-width="1.4"/><circle cx="-9" cy="-28" r="9" fill="${c}" stroke="${NAVY}" stroke-width="1.4"/><circle cx="10" cy="-30" r="8" fill="${c}" stroke="${NAVY}" stroke-width="1.4"/></g>`;
  const cone = (x, y, s = 1, c = DGREEN) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0V-6" stroke="${NAVY}" stroke-width="3"/><path d="M-12 -6Q-12 -30 0 -44Q12 -30 12 -6Z" fill="${c}" stroke="${NAVY}" stroke-width="1.4" stroke-linejoin="round"/></g>`;
  const entrance = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-1.6" y="-44" width="3.2" height="22" fill="${NAVY}"/><rect x="-13" y="-58" width="26" height="16" rx="3.4" fill="${BLUE}" stroke="${WHITE}" stroke-width="1.4"/>
    <path d="M-8 -45V-53M-8 -48Q-8 -53 -4.6 -53T-1.4 -48V-45M-1.4 -48Q-1.4 -53 2 -53T5.4 -48V-45" fill="none" stroke="${WHITE}" stroke-width="1.8" stroke-linecap="round" transform="translate(2 0)"/>
    <rect x="-17" y="-22" width="34" height="22" fill="${NAVY}"/><rect x="-17" y="-22" width="34" height="4" fill="${YEL}"/><path d="M-9 0V-12H9V0" fill="${GREY}" stroke="${NAVY}" stroke-width="1"/></g>`;
  const tram = (x, y) => `<g transform="translate(${x} ${y})"><rect y="-34" width="58" height="30" rx="6" fill="${YEL}" stroke="${NAVY}" stroke-width="1.6"/><rect x="5" y="-29" width="48" height="12" rx="2" fill="${NAVY}"/>${range(4, i => `<path d="M${17 + i * 12} -29v12" stroke="${YEL}" stroke-width="1.6"/>`)}<rect y="-14" width="58" height="4" fill="${RED}"/><circle cx="13" cy="-3" r="4" fill="${NAVY}"/><circle cx="45" cy="-3" r="4" fill="${NAVY}"/><path d="M29 -34V-42M20 -42H38" stroke="${NAVY}" stroke-width="1.6"/></g>`;
  const bike = (x, y) => `<g transform="translate(${x} ${y})" stroke="${NAVY}" stroke-width="2" fill="none" stroke-linecap="round"><circle cx="-10" cy="-8" r="8"/><circle cx="12" cy="-8" r="8"/><path d="M-10 -8L-2 -20H8L12 -8M-2 -20L2 -8L-10 -8M8 -20L6 -24H10"/></g>`;
  const gnome = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="${NAVY}" stroke-width="1.3" stroke-linejoin="round"><rect x="-7" y="-14" width="14" height="14" rx="4" fill="${BLUE}"/><circle cy="-19" r="5.4" fill="${SKIN[0]}"/><path d="M-6 -17Q0 -4 6 -17Q0 -12 -6 -17Z" fill="${WHITE}"/><path d="M-6.4 -22L0 -42L6.4 -22Z" fill="${RED}"/></g>`;
  const cloud = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0H30Q34 0 33 -4Q32 -8 27 -7Q26 -14 19 -13Q15 -19 9 -15Q3 -16 3 -9Q-3 -9 -2 -4Q-2 0 0 0Z"/>`;
  const birds = (x, y) => `<path d="M${x} ${y}q2 -2.4 4 0q2 -2.4 4 0M${x + 12} ${y - 6}q1.6 -2 3.2 0q1.6 -2 3.2 0"/>`;

  // ---------- Orange (Bear) cards ----------
  const GY = 188;   // ground line of the street scenes
  const LA = (c) => `fill="none" stroke="${c}" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"`;
  const ticks = (x0, x1, y, h, step) => { let d = ''; for (let x = x0; x <= x1 + .01; x += step) d += `M${r(x)} ${y}v${h}`; return `<path d="${d}"/>`; };
  const city = (x0, x1, bg, seed = 3) => {
    let out = '', x = x0, n = seed;
    while (x < x1) {
      n = (n * 37 + 11) % 97; const w = 14 + (n % 4) * 5, h = 26 + (n % 6) * 8;
      out += `<rect x="${x}" y="${GY - 38 - h}" width="${w}" height="${h + 38}" fill="${bg}"/>` + ticks(x + 4, x + w - 3, GY - 32 - h, 4, 5) + ticks(x + 4, x + w - 3, GY - 22 - h, 4, 5);
      x += w + 2;
    }
    return out;
  };
  const dome = (cx, y, rad, bg) => `<path d="M${cx - rad} ${y}Q${cx - rad} ${y - rad * 1.5} ${cx} ${y - rad * 1.5}Q${cx + rad} ${y - rad * 1.5} ${cx + rad} ${y}Z" fill="${bg}"/><path d="M${cx} ${y - rad * 1.5}V${y}M${cx - rad * .5} ${y - rad * 1.3}V${y}M${cx + rad * .5} ${y - rad * 1.3}V${y}" /><path d="M${cx} ${y - rad * 1.5}V${y - rad * 1.5 - 10}M${cx - 3} ${y - rad * 1.5 - 6}H${cx + 3}"/>`;
  // the card colour is passed in as F and used as an opaque fill, so a landmark hides the lines behind it
  const MON = {
    // TV tower
    circle: (F) => `${city(28, 100, F, 5)}${city(196, 270, F, 9)}<path d="M140 150L146 92L150 78L154 92L160 150" fill="${F}"/><path d="M150 78V30L150 12" /><circle cx="150" cy="80" r="14" fill="${F}"/><path d="M137 80H163M139 73Q150 80 161 73M139 87Q150 80 161 87"/><path d="M146 40H154M147 52H153"/>`,
    // Berliner Dom: a big dome and two small ones
    triangle: (F) => `${city(24, 84, F, 2)}${city(214, 270, F, 6)}<path d="M96 150V112H224V150" fill="${F}"/><path d="M92 112H228"/>${ticks(104, 216, 114, 36, 11)}${dome(160, 112, 28, F)}${dome(104, 112, 13, F)}${dome(216, 112, 13, F)}`,
    // Brandenburg Gate: twelve columns, five passages, and Victoria in her chariot with four horses on top
    square: (F) => `${city(24, 76, F, 4)}${city(236, 272, F, 8)}<rect x="92" y="96" width="136" height="12" fill="${F}"/><rect x="100" y="86" width="120" height="10" fill="${F}"/><path d="M96 108V150H224V108" fill="${F}"/>${[98, 112, 126, 140, 154, 166, 180, 194, 208, 220].map(x => `<rect x="${x}" y="108" width="5" height="42" fill="${F}"/>`).join('')}<path d="M92 150H228M104 96V86M216 96V86"/>
      <path d="M116 86V80H204V86" fill="${F}"/>${[128, 144, 160, 176].map(x => `<path d="M${x} 80V70Q${x} 62 ${x + 5} 64L${x + 8} 72V80" fill="${F}"/>`).join('')}<path d="M122 80L126 72H194L198 80"/><path d="M160 72V56M154 60L160 52L166 60M160 52Q160 46 164 44" /><circle cx="160" cy="50" r="3.4" fill="${F}"/>`,
    // Reichstag with its glass dome
    pentagon: (F) => `${city(24, 66, F, 7)}${city(250, 276, F, 3)}<rect x="70" y="112" width="180" height="38" fill="${F}"/><rect x="104" y="104" width="112" height="8" fill="${F}"/><path d="M104 104L160 90L216 104"/>${[110, 128, 146, 164, 182, 200].map(x => `<path d="M${x} 112V150"/>`).join('')}<path d="M130 88Q130 60 160 56Q190 60 190 88Z" fill="${F}"/><path d="M160 56V88M146 62V88M174 62V88M133 78H187"/>${[78, 238].map(x => `<rect x="${x - 7}" y="96" width="14" height="16" fill="${F}"/>`).join('')}`,
    // wild card: TV tower with the cathedral behind it
    joker: (F) => `${city(22, 76, F, 3)}${dome(130, 150, 22, F)}${dome(92, 150, 10, F)}<path d="M215 150L220 96L224 82L228 96L233 150" fill="${F}"/><path d="M224 82V34L224 16"/><circle cx="224" cy="84" r="12" fill="${F}"/><path d="M213 84H235M215 78Q224 84 233 78"/>`,
  };
  const lineArt = (c) => `<g ${LA(OLINE)}>${cloud(20, 40, .8)}${cloud(206, 36, .9)}${birds(120, 36)}${MON[c.shape](ORANGE)}</g>`;
  const person2 = (x, o) => person(x, GY, { s: 1.22, ...o });
  const CAST = {
    circle: () => `${bush(40, GY, 56, GREEN)}${person2(94, { c: BLUE, k: 0, bag: YEL })}${person2(116, { c: PURPLE, k: 1 })}${entrance(212, GY)}${tree(246, GY, 1.05, GREEN)}${bush(168, GY, 46, DGREEN)}`,
    triangle: () => `${bush(36, GY, 56, DGREEN)}${gnome(98, GY, 1.1)}${person2(126, { c: YEL, k: 2, bag: NAVY })}${person2(150, { c: BLUE, k: 0 })}${tram(176, GY)}${tree(256, GY, 1)}`,
    square: () => `${bush(40, GY, 56, GREEN)}${person2(100, { c: BLUE, k: 0, bag: YEL, wave: true })}${person2(128, { c: RED, k: 1 })}${cone(160, GY, 1.1, GREEN)}${entrance(226, GY)}${bush(188, GY, 40, YEL)}`,
    pentagon: () => `${bush(40, GY, 56, GREEN)}${bike(110, GY)}${person(110, GY - 7, { c: PURPLE, s: 1.15 })}${tram(150, GY)}${gnome(236, GY, 1.2)}${tree(262, GY, .9, YEL)}`,
    joker: () => `${bush(36, GY, 60, GREEN)}${bike(112, GY)}${person(112, GY - 7, { c: BLUE, s: 1.15 })}${person2(158, { c: RED, bag: YEL, k: 1 })}${smileySign(212, 98, .66, GY)}${bush(236, GY, 40, DGREEN)}${tree(264, GY, .9, GREEN)}`,
  };
  // the symbol sign on a post
  const signFace = (c, x, y, rad) => {
    const k = rad / 34;
    return `<circle cx="${x}" cy="${y}" r="${rad}" fill="${WHITE}" stroke="${NAVY}" stroke-width="${r(5.4 * k)}"/><g transform="translate(${r(x - 26 * k)} ${r(y - 26 * k)}) scale(${r(.52 * k)})">${ICON[c.shape]}</g>`;
  };
  const signPost = (c, x, y, rad, groundY) => `<rect x="${x - 2.2}" y="${y}" width="4.4" height="${groundY - y}" fill="${NAVY}"/>${signFace(c, x, y, rad)}`;
  const ground = (w, y, h) => `<rect y="${y}" width="${w}" height="2" fill="${NAVY}"/><rect y="${y + 2}" width="${w}" height="${h}" fill="${YEL}"/>`;

  // the wild card on an orange card: the four-symbol clover on a post, and the smiley sign
  const jokerBear = (portrait) => {
    const scene = `${lineArt({ shape: 'joker' })}${CAST.joker()}`;
    // the cluster sits high on a post, on the left
    const cluster = (x, y, k, groundY) => `<rect x="${x - 2.2}" y="${y + 74 * k}" width="4.4" height="${groundY - y - 74 * k}" fill="${NAVY}"/><g transform="translate(${r(x - 50 * k)} ${y - 6 * k}) scale(${k})">${JOKER4}</g>`;
    if (portrait) {
      return `<rect width="200" height="280" fill="${ORANGE}"/><g transform="translate(-44 93) scale(.92)">${scene}</g>
        ${cluster(46, 34, .84, 266)}${ground(200, 266, 14)}${bearBadge(176, 22)}`;
    }
    return `<rect width="280" height="200" fill="${ORANGE}"/>${scene}${cluster(50, 44, .86, GY)}${ground(280, GY, 10)}${bearBadge(258, 22)}`;
  };
  const bearArt = (c, portrait) => {
    if (c.shape === 'joker') return jokerBear(portrait);
    const scene = `${lineArt(c)}${CAST[c.shape]()}`;
    if (portrait) {   // 200 x 280: the sign up in the sky on a tall post
      return `<rect width="200" height="280" fill="${ORANGE}"/><g ${LA(OLINE)}>${cloud(70, 28, .7)}${cloud(120, 56, .9)}</g>
        <g transform="translate(-44 93) scale(.92)">${scene}</g>
        ${ground(200, 266, 14)}${signPost(c, 34, 58, 29, 266)}${bearBadge(176, 22)}`;
    }
    return `<rect width="280" height="200" fill="${ORANGE}"/>${scene}${signPost(c, 44, 84, 34, GY)}${ground(280, GY, 10)}${bearBadge(258, 22)}`;
  };

  // ---------- Purple (Crown) cards ----------
  const FY = 182;   // feet line on the platform
  const mapBoard = (x, y, w = 96) => `<g transform="translate(${x} ${y})"><rect width="${w}" height="26" rx="2.4" fill="${WHITE}" stroke="${NAVY}" stroke-width="1.6"/>${mrnd(14, 13, 8)}<rect x="28" y="6" width="16" height="3" fill="${NAVY}"/><rect x="28" y="12" width="12" height="3" fill="${GREY}"/><rect x="28" y="18" width="14" height="3" fill="${GREY}"/>
    <path d="M${w - 6} 20L${w - 20} 14L${w - 32} 8H54M${w - 20} 14L${w - 28} 21H58" stroke="${RED}" stroke-width="1.6" fill="none"/><circle cx="${w - 20}" cy="14" r="2.2" fill="${WHITE}" stroke="${NAVY}" stroke-width="1"/></g>`;
  const door = (x, y = 108) => `<g transform="translate(${x} ${y})"><rect width="22" height="${FY - y}" rx="2" fill="${YEL}" stroke="${NAVY}" stroke-width="1.6"/><rect x="4" y="6" width="14" height="${FY - y - 28}" rx="2" fill="${NAVY}"/><rect x="4" y="${FY - y - 18}" width="14" height="4" fill="${GREY}"/></g>`;
  const escalator = (x, flip) => `<g transform="translate(${x} 0) scale(${flip ? -1 : 1} 1)"><path d="M0 ${FY}L56 104H70L16 ${FY}Z" fill="${GREY}" stroke="${NAVY}" stroke-width="1.8" stroke-linejoin="round"/><path d="M6 ${FY - 8}L60 100" stroke="${PURPLE2}" stroke-width="4" stroke-linecap="round"/>${range(5, i => `<path d="M${6 + i * 10} ${FY - 8 - i * 15}L${10 + i * 10} ${FY - 4 - i * 15}" stroke="${NAVY}" stroke-width="1"/>`)}</g>`;
  const bench = (x, w = 38) => `<g transform="translate(${x} ${FY})"><path d="M3 0V-8M${w - 3} 0V-8" stroke="${NAVY}" stroke-width="1.6"/><rect y="-12" width="${w}" height="4.4" rx="1.6" fill="${YEL}" stroke="${NAVY}" stroke-width="1"/></g>`;
  const bin = (x) => `<g transform="translate(${x} ${FY})"><rect x="-5" y="-15" width="10" height="15" rx="1.6" fill="${YEL}" stroke="${NAVY}" stroke-width="1.2"/><path d="M-5 -10H5" stroke="${NAVY}" stroke-width="1"/></g>`;
  const suitcase = (x) => `<g transform="translate(${x} ${FY})"><rect x="-6" y="-14" width="12" height="14" rx="2" fill="${GREEN}" stroke="${NAVY}" stroke-width="1.2"/><path d="M-3 -14V-18H3V-14" stroke="${NAVY}" stroke-width="1.2" fill="none"/></g>`;
  const graffiti = (x, y) => `<g transform="translate(${x} ${y})" fill="none" stroke="${YEL}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M0 14L4 2L10 10L16 0L20 14"/><path d="M-2 18Q10 22 22 18"/><circle cx="26" cy="6" r="3"/></g>`;
  // a yellow U-Bahn train, driving off the left edge of the card
  const train = (x0, w = 238) => `<g><rect x="${x0}" y="104" width="${w}" height="78" rx="14" fill="${YEL}" stroke="${NAVY}" stroke-width="3"/>
    <rect x="${x0}" y="150" width="${w}" height="8" fill="${GREY}"/><rect x="${x0}" y="164" width="${w}" height="4" fill="${NAVY}"/>
    ${range(2, i => `<rect x="${x0 + 20 + i * 70}" y="112" width="52" height="38" rx="5" fill="${NAVY}"/><rect x="${x0 + 28 + i * 70}" y="118" width="22" height="12" rx="2" fill="${GREY}"/>`)}
    <rect x="${x0 + w - 88}" y="112" width="70" height="40" rx="9" fill="${NAVY}"/><rect x="${x0 + w - 78}" y="118" width="22" height="12" rx="2" fill="${GREY}"/>
    <circle cx="${x0 + w - 12}" cy="162" r="4" fill="${RED}"/><circle cx="${x0 + 24}" cy="186" r="9" fill="${NAVY}"/><circle cx="${x0 + w - 36}" cy="186" r="9" fill="${NAVY}"/></g>`;

  const SCENE = {
    circle: () => `${mapBoard(30, 98)}${escalator(150)}${door(232)}${person(48, FY, { c: BLUE, bag: YEL, s: 1.15 })}${person(74, FY, { c: RED, k: 1, s: 1.15 })}${bench(92, 36)}${person(106, FY - 4, { c: YEL, p: NAVY, s: 1.05 })}${person(176, FY - 30, { c: WHITE, s: .9, bag: RED })}${person(208, FY, { c: GREEN, k: 2, s: 1.15 })}${bin(258)}`,
    triangle: () => `${mapBoard(24, 98)}${escalator(188)}${person(40, FY, { c: PURPLE2, s: 1.15, bag: YEL })}${person(66, FY, { c: BLUE, k: 1, s: 1.15 })}${suitcase(84)}${bench(108, 40)}${person(124, FY - 4, { c: RED, s: 1.05 })}${person(160, FY, { c: GREEN, k: 0, s: 1.15, f: true })}${person(244, FY - 26, { c: YEL, k: 1, s: .9 })}${bin(266)}`,
    square: () => `${train(-70, 230)}${graffiti(196, 124)}${person(228, FY, { c: RED, k: 1, s: 1.15, bag: YEL })}${person(256, FY, { c: BLUE, s: 1.15 })}${bin(272)}`,
    pentagon: () => `${train(-60, 232)}${person(214, FY, { c: PURPLE2, s: 1.15, h: '#d9a441' })}${person(240, FY, { c: GREEN, k: 1, s: 1.15, bag: NAVY })}${bin(266)}`,
    joker: () => `${mapBoard(14, 98, 90)}${person(34, FY, { c: BLUE, s: 1.15, bag: YEL })}${person(58, FY, { c: RED, k: 1, s: 1.15 })}${suitcase(78)}${smileySign(146, 104, .7, FY)}${person(184, FY, { c: GREEN, k: 2, s: 1.15, f: true })}${person(204, FY - 4, { c: YEL, s: 1.05 })}${door(226, 108)}${bin(268)}`,
  };
  // portrait: [first x shown]; the scene is drawn at full size and cropped to 200 wide
  const PORTRAIT = { circle: 30, triangle: 12, square: 34, pentagon: 30, joker: 20 };
  const floor = (x0, w, top) => `<rect x="${x0}" y="${top}" width="${w}" height="70" fill="${LILAC}"/><rect x="${x0}" y="${top + 5}" width="${w}" height="2" fill="${WHITE}"/><rect x="${x0}" y="${top + 13}" width="${w}" height="1.4" fill="${WHITE}" opacity=".8"/>
    <path d="${range(Math.ceil(w / 40) + 2, i => `M${x0 + i * 40} ${top + 14}l-18 ${FY + 20 - top - 14}`)}" stroke="${WHITE}" stroke-width="1" opacity=".35"/><rect x="${x0}" y="${FY + 10}" width="${w}" height="3.4" fill="${YEL}"/>`;
  const purpleArt = (c, portrait) => {
    const joker = c.shape === 'joker';
    if (portrait) {   // 200 x 280: bands and sign on top, the platform scene below
      const ox = PORTRAIT[c.shape], ty = 252 - FY;
      const top = joker
        ? `<g transform="translate(62 31) scale(.76)">${JOKER4}</g>`
        : `<circle cx="100" cy="66" r="42" fill="${WHITE}" stroke="${NAVY}" stroke-width="6"/><g transform="translate(66 32) scale(.68)">${ICON[c.shape]}</g>`;
      return `<rect width="200" height="280" fill="${PURPLE}"/><rect y="50" width="200" height="34" fill="${NAVY}"/><rect y="104" width="200" height="4" fill="${PURPLE2}"/>
        <g transform="translate(${-ox} ${ty})">${floor(ox - 20, 240, 140)}${SCENE[c.shape]()}</g>
        <rect y="270" width="200" height="10" fill="${LILAC}"/>${top}${crownBadge(12, 12)}`;
    }
    const sign = joker
      ? `<g transform="translate(104 4) scale(.72)">${JOKER4}</g>`
      : `<circle cx="120" cy="40" r="31" fill="${WHITE}" stroke="${NAVY}" stroke-width="5"/><g transform="translate(96 16) scale(.48)">${ICON[c.shape]}</g>`;
    return `<rect width="280" height="200" fill="${PURPLE}"/><rect y="28" width="280" height="24" fill="${NAVY}"/><rect y="64" width="280" height="4" fill="${PURPLE2}"/>
      ${floor(0, 280, 140)}${SCENE[c.shape]()}${sign}${crownBadge(10, 8)}`;
  };

  // ---------- the Branch Off card ----------
  const branchArt = (portrait) => {
    const LC = CLINE;
    const column = (cx, base) => `<g ${LA(LC)}><path d="M${cx - 18} ${base}V${base - 16}H${cx + 18}V${base}Z" fill="${CREAM}"/><path d="M${cx - 12} ${base - 16}V${base - 78}H${cx + 12}V${base - 16}" fill="${CREAM}"/>${[28, 44, 60].map(d => `<path d="M${cx - 12} ${base - d}H${cx + 12}"/>`).join('')}
      <path d="M${cx - 16} ${base - 78}H${cx + 16}L${cx + 12} ${base - 90}H${cx - 12}Z" fill="${CREAM}"/><path d="M${cx} ${base - 90}V${base - 100}M${cx - 8} ${base - 104}L${cx} ${base - 112}L${cx + 8} ${base - 104}L${cx + 4} ${base - 98}H${cx - 4}Z" fill="${CREAM}"/><path d="M${cx - 8} ${base - 104}L${cx - 18} ${base - 110}M${cx + 8} ${base - 104}L${cx + 18} ${base - 110}"/></g>`;
    const skyline = `<g ${LA(LC)}>${city(24, 94, CREAM, 4)}${city(188, 262, CREAM, 7)}${cloud(30, 40, .8)}${cloud(200, 34, .9)}${birds(120, 30)}</g>`;
    const post = (x, y, size, c) => `<rect x="${x - 2.2}" y="${y + size / 2}" width="4.4" height="${GY - y - size / 2}" fill="${NAVY}"/><g transform="translate(${x - size / 2} ${y - size / 2}) scale(${size / 100})">${BRANCH(c)}</g>`;
    const fg = `${bush(60, GY, 46, GREEN)}${tram(104, GY)}${person(178, GY, { c: BLUE, s: 1.22, bag: YEL })}${person(198, GY, { c: RED, k: 1, s: 1.22 })}${cone(252, GY, 1, GREEN)}${bush(222, GY, 40, YEL)}`;
    if (portrait) {
      return `<rect width="200" height="280" fill="${CREAM}"/><g transform="translate(-44 93) scale(.92)">${skyline}${column(150, 150)}${fg}</g>
        ${ground(200, 266, 14)}${post(40, 62, 62, ORANGE)}${post(160, 62, 62, PURPLE)}`;
    }
    return `<rect width="280" height="200" fill="${CREAM}"/>${skyline}${column(140, 150)}${fg}${post(44, 82, 66, ORANGE)}${post(238, 82, 66, PURPLE)}${ground(280, GY, 10)}`;
  };

  const artCache = new Map();
  const drawCard = (c, portrait) => `<svg aria-hidden="true" viewBox="0 0 ${portrait ? '200 280' : '280 200'}" preserveAspectRatio="xMidYMid slice">${c.kind === 'bear' ? bearArt(c, portrait) : c.kind === 'crown' ? purpleArt(c, portrait) : branchArt(portrait)}</svg>`;
  // portrait: the tall layout used on phones held upright
  const artFor = (c, portrait = false) => {
    const key = `${c.kind}:${c.shape}:${portrait ? 'p' : 'l'}`;
    if (!artCache.has(key)) artCache.set(key, drawCard(c, portrait));
    return artCache.get(key);
  };

  window.NSBArt = { ICON, artFor };
})();

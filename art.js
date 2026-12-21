// Hand-drawn zoo animals, one flat portrait each in a 100 x 100 box.
// Same family as the Pinky animals: ink #4a1030 for eyes, noses and lines,
// pink cheeks, round glossy eyes. art(a) returns the <svg> for an animal.
(function () {
  const INK = '#4a1030';
  let uid = 0;

  // shared bits
  const eye = (x, y, r = 3.6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/><circle cx="${(x + r * .36).toFixed(2)}" cy="${(y - r * .4).toFixed(2)}" r="${(r * .38).toFixed(2)}" fill="#fff"/>`;
  const eyes = (cx, y, gap, r) => eye(cx - gap, y, r) + eye(cx + gap, y, r);
  const cheek = (x, y, rx = 4.6, ry = 3) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#ff6f91" opacity=".45"/>`;
  const cheeks = (cx, y, gap, rx, ry) => cheek(cx - gap, y, rx, ry) + cheek(cx + gap, y, rx, ry);
  const nose = (x, y, w = 7, c = INK) => { const h = w / 2; return `<path d="M${x - h} ${y} h${w} q${w * .17} 0 ${w * .05} ${w * .22} l-${w * .3} ${w * .36} q-${w * .2} ${w * .2} -${w * .4} 0 l-${w * .3} -${w * .36} q-${w * .12} -${w * .22} ${w * .05} -${w * .22}Z" fill="${c}"/>`; };
  const smile = (x, y, w = 5, sw = 1.8) => `<path d="M${x} ${y - 2} v2 M${x - w} ${y} Q${x - w * .6} ${y + w * .8} ${x} ${y + .4} Q${x + w * .6} ${y + w * .8} ${x + w} ${y}" fill="none" stroke="${INK}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const grin = (x, y, w = 5, sw = 1.8) => `<path d="M${x - w} ${y} Q${x} ${y + w * .9} ${x + w} ${y}" fill="none" stroke="${INK}" stroke-width="${sw}" stroke-linecap="round"/>`;
  const mirror = s => s + `<g transform="translate(100 0) scale(-1 1)">${s}</g>`;

  const D = {
    Lion() {
      let m = '';
      for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; m += `<circle cx="${(50 + 31 * Math.cos(a)).toFixed(1)}" cy="${(52 + 30 * Math.sin(a)).toFixed(1)}" r="11.5" fill="${i % 2 ? '#e07a2c' : '#c75d20'}"/>`; }
      return m + `<circle cx="50" cy="52" r="29" fill="#d96c26"/>` +
        mirror(`<circle cx="30" cy="31" r="8" fill="#ffc94d"/><circle cx="30" cy="31" r="4" fill="#e9a43a"/>`) +
        `<ellipse cx="50" cy="54" rx="25" ry="22.5" fill="#ffc94d"/>` +
        `<ellipse cx="50" cy="64" rx="11" ry="7.5" fill="#fff6dc"/>` +
        eyes(50, 50, 9.5) + cheeks(50, 59, 15) + nose(50, 57.5, 7.5) + smile(50, 64.5, 5);
    },
    Tiger() {
      return mirror(`<circle cx="28" cy="31" r="9" fill="#f59a3c"/><circle cx="28" cy="32" r="4.6" fill="#fff3e0"/>`) +
        `<ellipse cx="50" cy="54" rx="29" ry="26" fill="#f59a3c"/>` +
        mirror(`<path d="M21.5 49 L31 51 L22 54Z M22.5 58 L32 58.5 L24 62.5Z" fill="${INK}"/><path d="M36 30 Q38 36 42 38" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`) +
        `<path d="M50 28.5 v8" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>` +
        mirror(`<ellipse cx="42" cy="66" rx="10" ry="8" fill="#fff3e0"/><ellipse cx="38.5" cy="44" rx="4" ry="2.4" fill="#fff3e0"/>`) +
        eyes(50, 50, 10) + cheeks(50, 59.5, 17) + nose(50, 58, 7.5, '#f0607d') + smile(50, 65.5, 5);
    },
    Elephant() {
      return mirror(`<path d="M36 42 C22 22 4 32 6 52 C8 70 24 76 36 64Z" fill="#7da5cf"/><path d="M33 46 C23 34 12 40 13 53 C14 64 25 67 33 60Z" fill="#f7b3c4"/>`) +
        `<ellipse cx="50" cy="48" rx="22" ry="21" fill="#8fb4d9"/>` +
        `<path d="M44 55 C43 70 44 82 52 88 C58 92 66 88 64 82 C62 77 57 81 56 76 C55 69 56 61 56 55Z" fill="#8fb4d9"/>` +
        `<path d="M45.5 67 h10 M46 74.5 h9.5" stroke="#6f96c0" stroke-width="1.8" stroke-linecap="round"/>` +
        mirror(`<path d="M41 62 Q37 68 39 73 Q42 69 44 64Z" fill="#fffaf2"/>`) +
        eyes(50, 46, 9.5) + cheeks(50, 55, 14.5);
    },
    Giraffe() {
      const id = 'g' + (++uid);
      return `<defs><clipPath id="${id}"><path d="M40 52 L36 100 H64 L60 52Z"/></clipPath></defs>` +
        `<path d="M40 52 L36 100 H64 L60 52Z" fill="#f6c64e"/>` +
        `<g clip-path="url(#${id})" fill="#c97b2e"><path d="M36 64 l7 -3 4 5 -3 6 -7 -1Z M52 60 l7 1 1 7 -6 3 -4 -5Z M44 78 l7 -2 4 6 -4 6 -7 -2Z M59 80 l6 2 -1 7 -6 1Z M34 90 l5 -1 3 6 -6 3Z M50 94 l7 -1 2 6 h-9Z"/></g>` +
        `<path d="M60 52 Q66 60 64 74" fill="none" stroke="#a35f22" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="2.5 3.5"/>` +
        mirror(`<path d="M41 18 L39 8" stroke="#e2a83a" stroke-width="4" stroke-linecap="round"/><circle cx="38.8" cy="7" r="3.6" fill="#a35f22"/>` +
          `<path d="M33 27 C24 22 16 25 15 29 C20 33 28 32 34 31Z" fill="#f6c64e"/><path d="M30 28 C24 26 20 27 19 29 C23 30.5 27 30.5 31 30Z" fill="#f7b3c4"/>`) +
        `<ellipse cx="50" cy="36" rx="17.5" ry="20" fill="#f6c64e"/>` +
        `<path d="M41 22 l4 -2 3 3 -2 4 -5 -1Z M54 21 l5 1 0 5 -5 1Z" fill="#c97b2e"/>` +
        `<ellipse cx="50" cy="51" rx="13" ry="9.5" fill="#f9dc94"/>` +
        `<ellipse cx="45.5" cy="49" rx="1.6" ry="1.2" fill="${INK}"/><ellipse cx="54.5" cy="49" rx="1.6" ry="1.2" fill="${INK}"/>` +
        eyes(50, 34, 8.5, 3.4) + cheeks(50, 42, 12.5, 3.8, 2.6) + grin(50, 54.5, 4);
    },
    Zebra() {
      const id = 'z' + (++uid);
      const head = 'M50 22 C66 22 72 36 70 50 C68 62 64 70 62 78 L38 78 C36 70 32 62 30 50 C28 36 34 22 50 22Z';
      return mirror(`<path d="M37 28 L29 8 Q28 5 31 6 L44 23Z" fill="#fff"/><path d="M35.5 22 L31 10 L39.5 21Z" fill="${INK}"/>`) +
        `<path d="M42 22 Q44 10 50 9 Q56 10 58 22Z" fill="${INK}"/>` +
        `<defs><clipPath id="${id}"><path d="${head}"/></clipPath></defs>` +
        `<path d="${head}" fill="#fff"/>` +
        `<g clip-path="url(#${id})" fill="${INK}">` +
        mirror(`<path d="M28 40 Q40 42 45 47 Q38 46 28 46Z M28 54 Q38 54 44 58 Q36 59 28 60Z M30 30 Q40 32 44 37 Q36 36 29 35Z"/>`) +
        `<path d="M47 22 Q50 30 49 34 Q46 30 44 23Z M53 22 Q50 30 51 34 Q54 30 56 23Z"/></g>` +
        `<ellipse cx="50" cy="74" rx="15" ry="11" fill="#5d4a5a"/>` +
        `<ellipse cx="44.5" cy="71" rx="2" ry="2.6" fill="${INK}"/><ellipse cx="55.5" cy="71" rx="2" ry="2.6" fill="${INK}"/>` +
        `<path d="M44 79 Q50 82.5 56 79" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>` +
        eyes(50, 50, 9.5) + cheeks(50, 60, 13, 4, 2.6);
    },
    Monkey() {
      return mirror(`<circle cx="21" cy="52" r="11" fill="#a8683a"/><circle cx="21" cy="52" r="6.5" fill="#f2c69b"/>`) +
        `<circle cx="50" cy="50" r="28" fill="#a8683a"/><path d="M42 24 Q47 16 50 22 Q53 15 58 24" fill="#a8683a"/>` +
        `<path d="M50 38 C44 31 30 33 31 45 C31 51 34 54 36 56 C30 62 34 76 50 76 C66 76 70 62 64 56 C66 54 69 51 69 45 C70 33 56 31 50 38Z" fill="#f2c69b"/>` +
        eyes(50, 46, 8.5) + cheeks(50, 60, 13.5) +
        `<ellipse cx="47.5" cy="58" rx="1.5" ry="1.1" fill="${INK}"/><ellipse cx="52.5" cy="58" rx="1.5" ry="1.1" fill="${INK}"/>` + grin(50, 64.5, 7, 2);
    },
    Gorilla() {
      return `<path d="M12 100 C12 80 26 72 50 72 C74 72 88 80 88 100Z" fill="#4f4a57"/>` +
        mirror(`<circle cx="24" cy="50" r="6.5" fill="#4f4a57"/><circle cx="24" cy="50" r="3.2" fill="#8d8496"/>`) +
        `<path d="M50 14 C68 14 76 30 76 48 C76 70 66 82 50 82 C34 82 24 70 24 48 C24 30 32 14 50 14Z" fill="#4f4a57"/>` +
        `<path d="M50 40 C42 35 30 37 31 47 C31 54 33 58 34 62 C34 74 42 80 50 80 C58 80 66 74 66 62 C67 58 69 54 69 47 C70 37 58 35 50 40Z" fill="#a69cb0"/>` +
        `<path d="M32 43 Q41 36 50 42 Q59 36 68 43" fill="none" stroke="#4f4a57" stroke-width="4" stroke-linecap="round"/>` +
        eyes(50, 48, 8.5) + cheeks(50, 57, 13) +
        `<path d="M43 61 Q50 55 57 61 Q57 66 50 66 Q43 66 43 61Z" fill="#857a90"/><ellipse cx="46.5" cy="62" rx="2" ry="1.5" fill="${INK}"/><ellipse cx="53.5" cy="62" rx="2" ry="1.5" fill="${INK}"/>` +
        grin(50, 71, 6.5, 2);
    },
    Bear() {
      return mirror(`<circle cx="27" cy="30" r="10" fill="#a8683a"/><circle cx="27" cy="31" r="5.5" fill="#7d4a28"/>`) +
        `<ellipse cx="50" cy="54" rx="28" ry="26" fill="#a8683a"/>` +
        `<ellipse cx="50" cy="64" rx="13" ry="10" fill="#e8c49a"/>` +
        eyes(50, 49, 10) + cheeks(50, 58, 17) + nose(50, 58.5, 8) + smile(50, 66, 5);
    },
    Panda() {
      return mirror(`<circle cx="27" cy="30" r="10" fill="${INK}"/>`) +
        `<ellipse cx="50" cy="54" rx="28" ry="26" fill="#fffaf2"/>` +
        mirror(`<ellipse cx="39.5" cy="50" rx="7" ry="8.5" transform="rotate(26 39.5 50)" fill="${INK}"/><circle cx="40" cy="49.5" r="4" fill="#fff"/>`) +
        eyes(50, 49.5, 10, 2.6) + cheeks(50, 59, 17) +
        `<ellipse cx="50" cy="64" rx="11" ry="7.5" fill="#fff" opacity=".9"/>` + nose(50, 58.5, 7.5) + smile(50, 65.5, 5);
    },
    Koala() {
      return mirror(`<circle cx="22" cy="38" r="15" fill="#a3a5b5"/><circle cx="23" cy="40" r="9" fill="#f4f0f6"/>`) +
        `<ellipse cx="50" cy="54" rx="27" ry="25" fill="#a3a5b5"/>` +
        `<ellipse cx="50" cy="69" rx="12" ry="7" fill="#e7e3ec"/>` +
        eyes(50, 50, 13, 3.3) + cheeks(50, 62, 18) +
        `<ellipse cx="50" cy="59" rx="7.5" ry="10" fill="${INK}"/><ellipse cx="47.5" cy="54.5" rx="2" ry="3" fill="#fff" opacity=".35"/>` +
        grin(50, 71.5, 4);
    },
    Kangaroo() {
      return `<path d="M22 100 C20 80 32 66 50 66 C68 66 80 80 78 100Z" fill="#d6894a"/>` +
        `<path d="M32 100 C32 86 40 82 50 82 C60 82 68 86 68 100Z" fill="#f2c69b"/>` +
        `<path d="M34 86 Q50 92 66 86" fill="none" stroke="#c27a40" stroke-width="2.4" stroke-linecap="round"/>` +
        `<circle cx="50" cy="83" r="7" fill="#d6894a"/><path d="M45 79 L43 72 L48 77Z M55 79 L57 72 L52 77Z" fill="#d6894a"/>` + eye(47.6, 82.5, 1.5) + eye(52.4, 82.5, 1.5) + `<circle cx="50" cy="86" r="1.3" fill="${INK}"/>` +
        `<path d="M34 86 Q50 92 66 86 L66 90 Q50 96 34 90Z" fill="#f2c69b"/>` +
        mirror(`<path d="M40 30 C30 20 28 6 33 3 C38 2 44 14 45 27Z" fill="#d6894a"/><path d="M40 26 C34 18 33 9 35 7 C38 8 42 16 42.5 25Z" fill="#f7b3c4"/>`) +
        `<path d="M40 50 L36 72 H64 L60 50Z" fill="#d6894a"/><ellipse cx="50" cy="38" rx="17" ry="15" fill="#d6894a"/>` +
        `<path d="M38 42 C38 54 44 62 50 62 C56 62 62 54 62 42Z" fill="#d6894a"/>` +
        `<ellipse cx="50" cy="55" rx="8.5" ry="7" fill="#f2c69b"/>` +
        eyes(50, 36, 7, 3.2) + cheeks(50, 44, 10.5, 3.4, 2.3) + nose(50, 51.5, 6) + grin(50, 57.5, 3.2, 1.6);
    },
    Crocodile() {
      return `<path d="M4 78 C4 56 20 44 38 44 L84 50 C94 51 96 58 94 62 L60 66 L94 70 C96 76 92 80 84 80 L30 84 C14 85 4 84 4 78Z" fill="#6fb35a"/>` +
        `<path d="M40 66 L94 70 C96 76 92 80 84 80 L30 84 C24 84 20 82 18 78 C26 74 32 68 40 66Z" fill="#c8e6a0"/>` +
        `<path d="M40 66 L60 66 L94 62" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` +
        `<path d="M50 66 l2.5 4.5 2.5 -4.5Z M60 65.8 l2.5 4.5 2.5 -4.7Z M70 64.6 l2.5 4.5 2.5 -4.8Z M80 63.5 l2.5 4.5 2.5 -4.8Z M56 66 l2.5 -4.2 2.5 4Z M66 65 l2.5 -4.2 2.5 3.9Z M76 63.8 l2.5 -4.2 2.5 3.8Z" fill="#fff"/>` +
        `<circle cx="88" cy="51" r="3.5" fill="#5a9a48"/><circle cx="88.5" cy="51.5" r="1.3" fill="${INK}"/>` +
        `<path d="M24 46 C24 34 42 32 44 44Z" fill="#6fb35a"/><path d="M40 47 C40 38 54 36 56 47Z" fill="#6fb35a"/>` +
        `<circle cx="33" cy="42" r="6" fill="#fff"/><circle cx="48" cy="44" r="5.5" fill="#fff"/>` + eye(34, 42.5, 3.4) + eye(48.6, 44.4, 3.2) +
        `<path d="M10 58 l5 -5 4 5 M18 52 l4 -5 4 5" fill="none" stroke="#5a9a48" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>` +
        cheek(42, 58, 4, 2.6);
    },
    Hippo() {
      return mirror(`<ellipse cx="31" cy="26" rx="6" ry="7" fill="#9d89b5"/><ellipse cx="31" cy="27" rx="3" ry="3.8" fill="#f7b3c4"/>`) +
        `<ellipse cx="50" cy="42" rx="22" ry="19" fill="#b6a3c9"/>` +
        `<path d="M18 68 C18 52 30 48 50 48 C70 48 82 52 82 68 C82 84 68 90 50 90 C32 90 18 84 18 68Z" fill="#b6a3c9"/>` +
        mirror(`<ellipse cx="38" cy="59" rx="4.2" ry="3" fill="#7e6a96"/>`) +
        `<path d="M32 76 Q50 86 68 76" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>` +
        `<path d="M40 78.5 v4.5 q0 1.5 1.5 1.5 h2 q1.5 0 1.5 -1.5 v-3 Z M60 78.5 v4.5 q0 1.5 -1.5 1.5 h-2 q-1.5 0 -1.5 -1.5 v-3 Z" fill="#fff"/>` +
        eyes(50, 38, 9.5) + cheeks(50, 68, 22, 5, 3.2);
    },
    Rhino() {
      return mirror(`<path d="M33 32 L26 14 Q26 10 30 12 L41 27Z" fill="#9b9daa"/><path d="M32 27 L28.5 17 L36 25Z" fill="#f7b3c4"/>`) +
        `<path d="M50 24 C68 24 74 38 72 52 C70 66 66 80 50 82 C34 80 30 66 28 52 C26 38 32 24 50 24Z" fill="#aaabb8"/>` +
        `<ellipse cx="50" cy="71" rx="16" ry="11" fill="#9b9daa"/>` +
        `<path d="M42 66 C43 54 47 42 54 34 C55 44 57 56 58 66Z" fill="#efe4d2"/><path d="M50 40 C52 38 53 36 54 34 C54.5 38 55 41 55.3 44Z" fill="#fffaf0" opacity=".7"/>` +
        `<ellipse cx="43.5" cy="73" rx="1.8" ry="1.3" fill="${INK}"/><ellipse cx="56.5" cy="73" rx="1.8" ry="1.3" fill="${INK}"/>` + grin(50, 77, 5) +
        eyes(50, 48, 13.5, 3.4) + cheeks(50, 58, 16, 4, 2.6);
    },
    Snake() {
      return `<ellipse cx="50" cy="86" rx="34" ry="10" fill="#5ea24c"/>` +
        `<ellipse cx="50" cy="76" rx="27" ry="9" fill="#7cc46a"/>` +
        `<path d="M58 72 C70 66 72 56 62 50 L50 46 L42 52 C52 56 54 62 46 68Z" fill="#7cc46a"/>` +
        `<path d="M30 86 l4 -2 4 2 -4 2Z M46 87 l4 -2 4 2 -4 2Z M62 86 l4 -2 4 2 -4 2Z M34 76 l4 -2 4 2 -4 2Z M50 77 l4 -2 4 2 -4 2Z M64 75 l4 -2 4 2 -4 2Z" fill="#3f7d33"/>` +
        `<path d="M48 56 q4 2 6 6" fill="none" stroke="#3f7d33" stroke-width="2" stroke-linecap="round"/>` +
        `<ellipse cx="50" cy="36" rx="22" ry="17" fill="#7cc46a"/>` +
        `<path d="M48 52 v7 l-3 4 M48 59 l3 4" fill="none" stroke="#f0385b" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>` +
        `<ellipse cx="50" cy="44" rx="12" ry="6" fill="#a8dc8e"/>` +
        `<circle cx="46" cy="42" r="1.1" fill="${INK}"/><circle cx="54" cy="42" r="1.1" fill="${INK}"/>` +
        eyes(50, 32, 9, 3.6) + cheeks(50, 40, 15, 3.8, 2.5) + grin(50, 46.5, 6);
    },
    Lizard() {
      const spots = '<g fill="#f58a3c"><circle cx="40" cy="24" r="2.6"/><circle cx="60" cy="25" r="2.4"/><circle cx="31" cy="38" r="2.2"/><circle cx="69" cy="37" r="2.4"/><circle cx="50" cy="20" r="2"/><circle cx="36" cy="76" r="2.6"/><circle cx="64" cy="78" r="2.4"/><circle cx="50" cy="86" r="2.6"/></g>';
      return `<path d="M30 100 C30 78 38 66 50 66 C62 66 70 78 70 100Z" fill="#7fa8d6"/>` +
        mirror(`<path d="M32 70 C24 74 18 80 14 86" fill="none" stroke="#7fa8d6" stroke-width="7" stroke-linecap="round"/><circle cx="10" cy="84" r="3" fill="#a9c6ea"/><circle cx="12" cy="91" r="3" fill="#a9c6ea"/><circle cx="17" cy="93" r="3" fill="#a9c6ea"/>`) +
        `<path d="M50 14 C74 14 86 30 84 44 C82 58 68 66 50 66 C32 66 18 58 16 44 C14 30 26 14 50 14Z" fill="#7fa8d6"/>` +
        mirror(`<circle cx="28" cy="34" r="10" fill="#7fa8d6"/><circle cx="28" cy="34" r="7" fill="#ffd166"/>`) +
        spots + eye(28, 34, 4.4) + eye(72, 34, 4.4) +
        `<ellipse cx="45" cy="44" rx="1.2" ry="1" fill="${INK}"/><ellipse cx="55" cy="44" rx="1.2" ry="1" fill="${INK}"/>` +
        `<path d="M24 50 Q50 64 76 50" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>` + cheeks(50, 51, 24, 4, 2.6);
    },
    Turtle() {
      return `<path d="M6 76 C6 46 24 32 44 32 C64 32 76 46 76 76Z" fill="#4f9450"/>` +
        `<path d="M44 40 l9 5 v10 l-9 5 -9 -5 v-10Z M26 52 l8 4 v9 l-8 4 -8 -4 v-9Z M62 52 l8 4 v9 l-8 4 -8 -4 v-9Z" fill="#7cbf6a"/>` +
        `<path d="M4 74 H78 Q80 80 74 80 H8 Q2 80 4 74Z" fill="#e9d48a"/>` +
        `<path d="M14 80 q0 10 6 10 h4 q5 0 5 -10Z M54 80 q0 10 6 10 h4 q5 0 5 -10Z" fill="#9ccf7a"/>` +
        `<path d="M68 66 C70 52 76 42 86 42 C96 42 98 54 96 62 C94 70 86 72 78 72 L72 74Z" fill="#9ccf7a"/>` +
        `<path d="M4 70 Q0 70 2 74" fill="none" stroke="#9ccf7a" stroke-width="4" stroke-linecap="round"/>` +
        eye(86, 52, 3.8) + cheek(88, 60, 3.8, 2.4) + `<path d="M84 64 Q90 68 95 63" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>`;
    },
    Flamingo() {
      return `<ellipse cx="44" cy="86" rx="30" ry="16" fill="#f78fb3"/>` +
        `<path d="M22 82 C30 72 48 72 60 82 C50 90 32 92 22 82Z" fill="#f06a98"/>` +
        `<path d="M56 78 C70 64 66 52 52 46 C40 40 42 24 54 20" fill="none" stroke="#f78fb3" stroke-width="9" stroke-linecap="round"/>` +
        `<circle cx="58" cy="22" r="12" fill="#f78fb3"/>` +
        `<path d="M66 18 C76 16 84 22 84 30 C84 36 80 42 76 44 C77 38 74 32 66 28Z" fill="#fff6e6"/>` +
        `<path d="M78 33 C82 34 84 32 84 30 C84 36 80 42 76 44 C77 40 77 36 78 33Z" fill="${INK}"/>` +
        eye(58, 19, 3.6) + cheek(56, 27, 3.8, 2.4);
    },
    Duck() {
      return `<path d="M18 100 C18 82 30 72 50 72 C70 72 82 82 82 100Z" fill="#9a5b3c"/>` +
        `<path d="M30 76 Q50 84 70 76 L72 72 Q50 80 28 72Z" fill="#fff"/>` +
        `<circle cx="50" cy="46" r="27" fill="#3f9c5a"/><path d="M36 26 Q46 18 60 22" fill="none" stroke="#5bbf78" stroke-width="3" stroke-linecap="round" opacity=".7"/>` +
        eyes(50, 40, 11) + cheeks(50, 50, 17) +
        `<path d="M34 54 C34 48 42 47 50 47 C58 47 66 48 66 54 C66 60 58 63 50 63 C42 63 34 60 34 54Z" fill="#ffc93c"/>` +
        `<path d="M37 56 Q50 61 63 56" fill="none" stroke="#e8a21a" stroke-width="2" stroke-linecap="round"/>` +
        `<ellipse cx="46" cy="51" rx="1.3" ry="1" fill="${INK}"/><ellipse cx="54" cy="51" rx="1.3" ry="1" fill="${INK}"/>`;
    },
    Parrot() {
      return `<path d="M20 100 C18 78 30 66 50 66 C70 66 82 78 80 100Z" fill="#e8473b"/>` +
        mirror(`<path d="M22 100 C18 86 22 72 32 68 C34 80 32 92 30 100Z" fill="#3b7dd8"/><path d="M26 80 C26 74 28 70 32 68 C33 74 33 78 32 82Z" fill="#ffc93c"/>`) +
        `<path d="M50 16 C70 16 78 30 76 46 C74 60 64 70 50 70 C36 70 26 60 24 46 C22 30 30 16 50 16Z" fill="#e8473b"/>` +
        `<path d="M44 16 Q48 6 54 10 Q52 14 50 16Z" fill="#e8473b"/>` +
        mirror(`<ellipse cx="37" cy="43" rx="9" ry="10" fill="#fff"/><path d="M31 48 q3 1 5 0 M32 52 q3 1 5 0" fill="none" stroke="#f0a0a0" stroke-width="1.2" stroke-linecap="round"/>`) +
        eyes(50, 42, 12.5, 3.4) +
        `<path d="M42 50 C42 44 58 44 58 50 C58 60 54 68 49 70 C51 64 48 60 42 58Z" fill="#fff6e6"/>` +
        `<path d="M44 58 C46 64 50 66 52 64 C50 70 46 70 44 66Z" fill="${INK}"/>`;
    },
    Peacock() {
      let fan = '';
      for (let i = 0; i < 9; i++) {
        const a = Math.PI * (0.98 + i * 0.13), x = 50 + 40 * Math.cos(a), y = 70 + 40 * Math.sin(a), deg = a * 180 / Math.PI + 90;
        fan += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${deg.toFixed(1)})"><ellipse cx="0" cy="2" rx="9" ry="13" fill="#2f9e6e"/><ellipse cx="0" cy="0" rx="5.5" ry="7" fill="#ffc93c"/><ellipse cx="0" cy="0" rx="3.8" ry="5" fill="#2bb3a3"/><ellipse cx="0" cy="-0.5" rx="2.2" ry="2.8" fill="#2c3f9e"/></g>`;
      }
      return `<path d="M8 76 A42 42 0 0 1 92 76Z" fill="#46b07c"/>` + fan +
        `<path d="M50 74 L22 76 M50 74 L28 50 M50 74 L50 40 M50 74 L72 50 M50 74 L78 76" stroke="#2f8a5c" stroke-width="1.5" opacity=".5"/>` +
        `<path d="M34 100 C34 80 40 70 50 70 C60 70 66 80 66 100Z" fill="#2c64c8"/>` +
        `<path d="M44 74 C44 62 42 56 42 50 L58 50 C58 56 56 62 56 74Z" fill="#2f6fd0"/>` +
        `<path d="M50 30 L44 14 M50 30 L50 12 M50 30 L56 14" stroke="#2c64c8" stroke-width="1.6" stroke-linecap="round"/><circle cx="44" cy="13" r="2.6" fill="#2f6fd0"/><circle cx="50" cy="11" r="2.6" fill="#2f6fd0"/><circle cx="56" cy="13" r="2.6" fill="#2f6fd0"/>` +
        `<circle cx="50" cy="40" r="13" fill="#2f6fd0"/>` +
        mirror(`<path d="M37.5 38 Q42 34 46 38 Q42 41 37.5 38Z" fill="#fff"/>`) +
        eyes(50, 39, 5.2, 2.6) +
        `<path d="M47 45 L53 45 L50 50Z" fill="#e8a21a"/>` + cheeks(50, 46, 8, 2.6, 1.8);
    },
    Owl() {
      return `<path d="M18 100 C14 70 22 30 50 30 C78 30 86 70 82 100Z" fill="#a8784a"/>` +
        mirror(`<path d="M24 34 L20 12 L38 26Z" fill="#a8784a"/><path d="M16 66 C10 80 14 94 22 100 C24 86 24 74 22 64Z" fill="#8a5f38"/>`) +
        `<path d="M50 30 C70 30 80 42 80 52 C80 58 74 62 66 62 C58 62 52 58 50 56 C48 58 42 62 34 62 C26 62 20 58 20 52 C20 42 30 30 50 30Z" fill="#a8784a"/>` +
        `<ellipse cx="50" cy="84" rx="20" ry="18" fill="#f2dcb8"/>` +
        `<path d="M42 78 q3 3 6 0 M52 78 q3 3 6 0 M37 87 q3 3 6 0 M47 87 q3 3 6 0 M57 87 q3 3 6 0" fill="none" stroke="#c99a6a" stroke-width="1.8" stroke-linecap="round"/>` +
        mirror(`<circle cx="37" cy="49" r="12" fill="#f2dcb8"/><circle cx="37" cy="49" r="7.5" fill="#ffc93c"/>`) +
        eye(37, 49, 5) + eye(63, 49, 5) +
        `<path d="M46 56 L54 56 L50 64Z" fill="#e8a21a"/>` + cheeks(50, 64, 16, 3.8, 2.4);
    },
    Eagle() {
      return `<path d="M10 100 C10 80 26 66 50 66 C74 66 90 80 90 100Z" fill="#7a4a2c"/>` +
        `<path d="M50 14 C70 14 78 28 76 44 C74 58 66 70 50 72 C34 70 26 58 24 44 C22 28 30 14 50 14Z" fill="#fffaf2"/>` +
        `<path d="M32 66 L28 74 L38 70 L40 76 L46 70 L50 76 L54 70 L60 76 L62 70 L72 74 L68 66Z" fill="#fffaf2"/>` +
        `<path d="M31 37 Q38 33 45 37 M55 37 Q62 33 69 37" fill="none" stroke="#e8a21a" stroke-width="2.6" stroke-linecap="round"/>` +
        eyes(50, 42, 11.5, 3.6) +
        `<path d="M40 50 C40 44 60 44 60 50 C60 58 56 64 50 66 C51 60 48 56 40 55Z" fill="#ffc93c"/><path d="M44 49 h3" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>` +
        `<path d="M44 57 C46 61 49 62 51 61" fill="none" stroke="#d48a10" stroke-width="1.6" stroke-linecap="round"/>` + cheeks(50, 51, 18, 4, 2.6);
    },
    Penguin() {
      return `<path d="M16 100 C14 74 26 58 50 58 C74 58 86 74 84 100Z" fill="#33304a"/>` +
        mirror(`<path d="M20 70 C10 78 8 90 12 98 C18 92 22 84 24 76Z" fill="#33304a"/>`) +
        `<path d="M30 100 C30 82 38 72 50 72 C62 72 70 82 70 100Z" fill="#fffaf2"/>` +
        `<circle cx="50" cy="42" r="28" fill="#33304a"/>` +
        `<path d="M50 32 C44 24 30 26 30 40 C30 54 40 64 50 66 C60 64 70 54 70 40 C70 26 56 24 50 32Z" fill="#fffaf2"/>` +
        eyes(50, 42, 9, 3.6) + cheeks(50, 51, 13, 4, 2.6) +
        `<path d="M44 50 C44 47 56 47 56 50 L50 57Z" fill="#ffa23c"/>` ;
    },
    Otter() {
      return mirror(`<circle cx="26" cy="38" r="6" fill="#8b5a3c"/><circle cx="26" cy="38" r="3" fill="#5e3a26"/>`) +
        `<path d="M14 100 C12 82 26 72 50 72 C74 72 88 82 86 100Z" fill="#9a6a44"/>` +
        `<path d="M50 28 C72 28 80 42 78 56 C76 68 66 76 50 76 C34 76 24 68 22 56 C20 42 28 28 50 28Z" fill="#9a6a44"/>` +
        `<path d="M50 52 C38 50 28 56 30 64 C32 72 42 76 50 76 C58 76 68 72 70 64 C72 56 62 50 50 52Z" fill="#ead4b4"/>` +
        mirror(`<path d="M38 60 L22 57 M38 63 L23 64" stroke="${INK}" stroke-width="1.2" stroke-linecap="round" opacity=".5"/>`) +
        eyes(50, 47, 10.5) + cheeks(50, 56, 18, 4, 2.6) + nose(50, 55, 8) + smile(50, 63, 4.5) +
        `<circle cx="50" cy="88" r="7" fill="#f7b3c4"/><path d="M45 85 Q50 82 55 85 M44.5 89 Q50 86 55.5 89" fill="none" stroke="#e88aa6" stroke-width="1.3" stroke-linecap="round"/>` +
        mirror(`<ellipse cx="40" cy="88" rx="6" ry="5" fill="#7d5232"/>`);
    },
    Beaver() {
      return `<g transform="rotate(-24 74 82)"><ellipse cx="80" cy="82" rx="12" ry="20" fill="#5e3a26"/><path d="M71 72 l18 0 M69 80 l22 0 M69 88 l22 0 M73 96 l15 0 M74 66 l-2 32 M80 63 v38 M86 66 l2 32" stroke="#7a5038" stroke-width="1.4"/></g>` +
        `<path d="M16 100 C14 82 28 72 50 72 C72 72 86 82 84 100Z" fill="#8b5a3c"/>` +
        mirror(`<circle cx="28" cy="34" r="7" fill="#8b5a3c"/><circle cx="28" cy="34" r="3.5" fill="#5e3a26"/>`) +
        `<ellipse cx="50" cy="50" rx="25" ry="24" fill="#8b5a3c"/>` +
        `<ellipse cx="50" cy="60" rx="14" ry="10" fill="#c99872"/>` +
        eyes(50, 45, 10) + cheeks(50, 55, 17) + nose(50, 53, 8) +
        `<path d="M45 61 v7 q0 2 2 2 h6 q2 0 2 -2 v-7Z" fill="#fff6e6" stroke="${INK}" stroke-width="1.2"/><path d="M50 61 v9" stroke="${INK}" stroke-width="1.2"/>` +
        `<path d="M42 60 Q50 63 58 60" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>`;
    },
    Fox() {
      return mirror(`<path d="M27 46 L24 12 Q25 8 28 10 L48 30Z" fill="#ee6b3b"/><path d="M26 26 L24 12 Q25 8 28 10 L36 18Z" fill="${INK}"/>`) +
        `<ellipse cx="50" cy="52" rx="27" ry="24" fill="#ee6b3b"/>` +
        mirror(`<path d="M23 54 C28 55 40 58 51 64 L51 76 C38 76 24 68 23 54Z" fill="#fff1e0"/>`) +
        eyes(50, 48, 9.5) + cheeks(50, 58, 17) + nose(50, 59, 7) + smile(50, 66, 4.5);
    },
    Wolf() {
      return mirror(`<path d="M30 40 L26 10 Q27 6 30 8 L46 28Z" fill="#7d8498"/><path d="M30 30 L28 14 L39 26Z" fill="#c9cede"/>`) +
        mirror(`<path d="M24 50 L14 62 L22 62 L18 72 L30 68Z" fill="#8e95a8"/>`) +
        `<ellipse cx="50" cy="52" rx="26" ry="25" fill="#8e95a8"/>` +
        `<path d="M50 42 C46 48 38 50 36 58 C34 70 42 78 50 78 C58 78 66 70 64 58 C62 50 54 48 50 42Z" fill="#e4e7ef"/>` +
        mirror(`<path d="M34 44 L44 46" stroke="#5f6578" stroke-width="2" stroke-linecap="round"/>`) +
        eyes(50, 49, 10, 3.4) + cheeks(50, 61, 15, 3.8, 2.5) + nose(50, 61, 8) + smile(50, 69, 4.5);
    },
    Deer() {
      const ant = `<path d="M40 30 C36 22 34 14 36 6 M37 18 C32 16 29 12 28 8 M36 12 C38 8 40 6 42 4" fill="none" stroke="#8b5a3c" stroke-width="3.6" stroke-linecap="round"/>`;
      return mirror(ant) +
        mirror(`<path d="M34 38 C24 32 14 34 12 40 C18 46 28 44 36 42Z" fill="#c98a52"/><path d="M30 39 C24 36 18 37 17 40 C21 42 26 42 31 41Z" fill="#f7b3c4"/>`) +
        `<path d="M50 26 C66 26 72 38 70 50 C68 62 62 74 50 78 C38 74 32 62 30 50 C28 38 34 26 50 26Z" fill="#c98a52"/>` +
        `<path d="M50 58 C42 58 38 64 40 70 C42 76 46 78 50 78 C54 78 58 76 60 70 C62 64 58 58 50 58Z" fill="#fff1e0"/>` +
        `<circle cx="46" cy="34" r="1.6" fill="#fff1e0"/><circle cx="54" cy="34" r="1.6" fill="#fff1e0"/><circle cx="50" cy="31" r="1.6" fill="#fff1e0"/>` +
        eyes(50, 46, 9.5) + cheeks(50, 56, 14, 4, 2.6) + nose(50, 63, 7) + grin(50, 70.5, 3.5);
    },
    Camel() {
      const lash = `<path d="M37.4 29.6 L34.8 27.4 M39.2 28.7 L37.9 25.7 M41.3 28.4 L41.1 25.2" stroke="${INK}" stroke-width="1.5" stroke-linecap="round"/>`;
      return `<path d="M4 100 C2 66 16 42 34 42 C50 42 58 60 60 80 L60 100Z" fill="#c99650"/>` +
        `<path d="M12 70 C14 56 24 48 32 48" fill="none" stroke="#e0b46c" stroke-width="3" stroke-linecap="round"/>` +
        `<path d="M14 100 C14 86 28 78 50 78 C72 78 86 86 86 100Z" fill="#d9a95e"/>` +
        `<path d="M39 50 L38 86 H62 L61 50Z" fill="#d9a95e"/>` +
        mirror(`<ellipse cx="26" cy="27" rx="7.5" ry="4.2" transform="rotate(-28 26 27)" fill="#d9a95e"/><ellipse cx="26.5" cy="27" rx="3.8" ry="2" transform="rotate(-28 26.5 27)" fill="#f7b3c4"/>`) +
        `<ellipse cx="50" cy="34" rx="20" ry="17" fill="#d9a95e"/>` +
        `<circle cx="43.5" cy="18.5" r="4.6" fill="#c4914a"/><circle cx="50" cy="16.5" r="5.2" fill="#c4914a"/><circle cx="56.5" cy="18.5" r="4.6" fill="#c4914a"/>` +
        `<path d="M33 44 C33 38 67 38 67 44 C67 58 60 65 50 65 C40 65 33 58 33 44Z" fill="#f0cf96"/>` +
        `<ellipse cx="50" cy="64" rx="8" ry="4" fill="#e3b06c"/>` +
        `<path d="M43.5 48 q1.6 -1.6 3.2 0 M53.3 48 q1.6 -1.6 3.2 0" fill="none" stroke="${INK}" stroke-width="1.7" stroke-linecap="round"/>` +
        `<path d="M50 52.5 v4 M42.5 56.5 Q46.3 60 50 56.5 Q53.7 60 57.5 56.5" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>` +
        mirror(lash) + eyes(50, 32, 9.5, 3.6) +
        cheeks(50, 40, 16.5, 3.6, 2.4);
    },
    Hedgehog() {
      let sp = '';
      for (let i = 0; i < 20; i++) {
        const a = Math.PI * (0.92 + i * 1.16 / 19), r1 = 26, r2 = 42;
        const ax = 50 + r1 * Math.cos(a - .12), ay = 60 + r1 * Math.sin(a - .12), bx = 50 + r2 * Math.cos(a), by = 60 + r2 * Math.sin(a), cx = 50 + r1 * Math.cos(a + .12), cy = 60 + r1 * Math.sin(a + .12);
        sp += `M${ax.toFixed(1)} ${ay.toFixed(1)} L${bx.toFixed(1)} ${by.toFixed(1)} L${cx.toFixed(1)} ${cy.toFixed(1)}Z `;
      }
      return `<path d="${sp}" fill="#7a5236"/><path d="M12 64 C12 40 28 26 50 26 C72 26 88 40 88 64Z" fill="#7a5236"/>` +
        `<path d="M22 48 l4 -4 M30 38 l4 -4 M44 32 l3 -5 M58 32 l3 -5 M70 38 l4 -4 M76 48 l4 -4" stroke="#9c7050" stroke-width="2" stroke-linecap="round"/>` +
        mirror(`<circle cx="31" cy="48" r="6" fill="#e8c49a"/><circle cx="31" cy="48" r="3" fill="#f7b3c4"/>`) +
        `<path d="M50 42 C66 42 72 54 70 66 C68 78 58 86 50 88 C42 86 32 78 30 66 C28 54 34 42 50 42Z" fill="#f2d6b0"/>` +
        eyes(50, 60, 8.5, 3.4) + cheeks(50, 69, 13, 3.8, 2.4) +
        `<circle cx="50" cy="80" r="4" fill="${INK}"/><circle cx="48.8" cy="78.8" r="1.2" fill="#fff" opacity=".6"/>` + grin(50, 73, 3, 1.6);
    },
  };

  window.ART = D;
  window.art = (a, cls = 'art') => `<svg class="${cls}" viewBox="0 0 100 100" aria-hidden="true" focusable="false">${(D[a.en] || D.Lion)()}</svg>`;
})();

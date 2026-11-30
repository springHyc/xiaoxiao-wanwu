import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const DATA = join(ROOT, 'data', 'courses.ts');
const OUT = join(ROOT, 'assets', 'images', 'covers');

// 由课程浅色背景推导种不同深度的装饰色
function shade(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.min(255, Math.round(((n >> 16) & 255) * f));
  const g = Math.min(255, Math.round(((n >> 8) & 255) * f));
  const b = Math.min(255, Math.round((n & 255) * f));
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`;
}

// 每门课的封面主角 emoji 与装饰 emoji
const EMOJI = {
  seed:'🌱',moon:'🌙',time:'☀️',emotion:'🧸',water:'💧',patterns:'🔵',air:'🫧',balance:'🌉',
  change:'🦋',bee:'🐝',fish:'🐟',bird:'🐦',winter:'🐻',ant:'🐜',root:'🌳',leaf:'🍂',
  planet:'🪐',star:'⭐',daynight:'☀️',season:'🌸',map:'🗺️',sea:'🌊',rainbow:'🌈',magnet:'🧲',
  sound:'🔔',float:'🎈',mirror:'🪞',hanzi:'✍️',barter:'💰',paper:'📄',spring:'🏮',share:'🤝',
  sorry:'💬',brave:'🦁',sort:'🧦',measure:'📏',order:'🐥',plane:'✈️',tower:'🗼',
  hands:'🧼',sleep:'😴',veggie:'🥦',color:'🎨',rhythm:'🥁',poem:'📜',
  rhyme:'🐞',picture:'🖼️',measureword:'⚖️',direction:'🧭',compare:'📊',count:'🔢',
  clay:'🫙',tear:'🧩',exercise:'🏃',eyes:'👀',
};
const DEFAULT_DECOR = ['⭐','✨','🌱'];
const DECOR = {
  seed:['🌰','💧','☁️'],moon:['⭐','✨','🌫️'],time:['📏','🌤️','⏳'],
  emotion:['😊','❤️','🎈'],water:['💦','❄️','☁️'],patterns:['🔴','🟡','🟢'],
  air:['💨','🌬️','🫁'],balance:['📦','🧱','🟦'],change:['🐛','🌸','🌿'],
  bee:['🍯','🌸','🪻'],fish:['🫧','🦪','🌿'],bird:['🪶','🕊️','☁️'],
  winter:['❄️','🦌','🌲'],ant:['🍞','🕳️','🍬'],root:['🍃','💧','🌾'],
  leaf:['🍁','🌰','🍂'],planet:['🪐','☄️','🚀'],star:['✨','🌙','🔭'],
  daynight:['🌙','⭐','🛌'],season:['☀️','🍂','❄️'],map:['🧭','📍','🏞️'],
  sea:['🐚','🦀','⛵'],rainbow:['☁️','💦','🌥️'],magnet:['🔩','🪙','🧷'],
  sound:['🎶','👂','💬'],float:['🛟','🛶','🍂'],mirror:['🪄','✨','💃'],
  hanzi:['📜','🖌️','🀄'],barter:['🪙','🐏','🧂'],paper:['🪵','🧴','📜'],
  spring:['🧧','🧨','🥟'],share:['🧸','🎁','🍎'],sorry:['🫶','🤗','🐥'],
  brave:['💪','🐉','🌟'],sort:['🧵','🧸','🍊'],measure:['📐','🚶','🦶'],
  order:['🐤','🐤','🐤'],plane:['🚀','☁️','🪂'],tower:['🏗️','🧱','🏢'],
  hands:['💦','🧽','🦠'],sleep:['🌙','🛏️','🌛'],veggie:['🥕','🍅','🥦'],
  color:['🌈','🖌️','🎨'],rhythm:['🎵','🎶','🎤'],poem:['🖊️','🌙','🌸'],
  rhyme:['🎵','🌸','🪁'],picture:['✏️','📖','🌳'],measureword:['🐟','🌱','🥛'],
  direction:['⬅️','➡️','🪀'],compare:['📏','🍎','🥕'],count:['1️⃣','2️⃣','3️⃣'],
  clay:['🟠','🟡','🟢'],tear:['✂️','🎨','🖍️'],exercise:['⚽','🤸','🦵'],eyes:['😌','🌳','📖'],
};

const W = 960, H = 960;

function svgFor(color, emoji, decor) {
  const deep = shade(color, 0.55);
  const mid  = shade(color, 0.78);
  const c = (cx,cy,r,fill,opacity='1') => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" opacity="${opacity}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="${color}"/>
  ${c(180,820,240,deep,0.16)}${c(810,150,300,deep,0.14)}${c(820,830,170,mid,0.35)}${c(120,150,150,mid,0.3)}
  <circle cx="${W/2}" cy="${H/2}" r="326" fill="#FFFFFF" opacity="0.25"/>
  <circle cx="${W/2}" cy="${H/2}" r="300" fill="none" stroke="${deep}" stroke-width="10" opacity="0.28"/>
  <circle cx="${W/2}" cy="${H/2}" r="292" fill="#FFFFFF" opacity="0.94"/>
  <rect x="60" y="60" width="${W-120}" height="${H-120}" rx="200" fill="none" stroke="#FFFFFF" stroke-width="26" opacity="0.5"/>
  <text x="${W/2}" y="${H/2+80}" font-size="430" text-anchor="middle">${emoji}</text>
  <text x="${W-200}" y="170" font-size="120" text-anchor="middle" opacity="0.85">${decor[0]}</text>
  <text x="105" y="${H-130}" font-size="120" text-anchor="middle" opacity="0.85">${decor[1]}</text>
  <text x="${W-150}" y="${H-120}" font-size="90" text-anchor="middle" opacity="0.6">${decor[2]}</text>
</svg>`;
}

// 解析 courses.ts → 每门课的 id / color
const src = readFileSync(DATA, 'utf8');
const chunks = src.split(/\n  \{\n    id: '/).slice(1);
const courses = chunks.map((c) => ({
  id: c.slice(0, c.indexOf(`'`)),
  color: c.match(/color: '([^']+)'/)?.[1],
})).filter((c) => c.id && c.color);

if (existsSync(OUT)) rmSync(OUT, { recursive: true });
mkdirSync(OUT, { recursive: true });

const missingEmoji = [], missingColor = [];
for (const { id, color } of courses) {
  const emoji = EMOJI[id];
  if (!emoji) { missingEmoji.push(id); continue; }
  if (!color) { missingColor.push(id); continue; }
  const svgPath = join(OUT, `${id}.svg`);
  writeFileSync(svgPath, svgFor(color, emoji, DECOR[id] ?? DEFAULT_DECOR));
  execSync(`qlmanage -t -s ${W} -o ${OUT} "${svgPath}" >/dev/null 2>&1`);
  rmSync(svgPath);
}
console.log('课程总数:', courses.length, '| 已生成封面:', courses.length - missingEmoji.length - missingColor.length);
if (missingEmoji.length) console.log('缺 emoji 映射:', missingEmoji.join(','));
if (missingColor.length) console.log('缺颜色:', missingColor.join(','));

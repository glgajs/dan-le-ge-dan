"use strict";

const silk = typeof module !== "undefined" ? require("./brocade.js") : Brocade;
const foods = [
  { icon: "egg", name: "荷包蛋" }, { icon: "marinated", name: "切半卤蛋" },
  { icon: "tea", name: "茶叶蛋" }, { icon: "century", name: "皮蛋" },
  { icon: "tart", name: "蛋挞" }, { icon: "roll", name: "玉子烧" },
  { icon: "berry", name: "草莓" }, { icon: "milk", name: "牛奶" },
  { icon: "avocado", name: "牛油果" }, { icon: "bacon", name: "培根" },
  { icon: "coffee", name: "咖啡" }, { icon: "toast", name: "黄油吐司" },
  { icon: "grapes", name: "葡萄" }, { icon: "broccoli", name: "西兰花" },
];
const household = [
  { icon: "home-roll", name: "海苔卷" }, { icon: "home-oil", name: "食用油" },
  { icon: "home-bowl", name: "汤碗" }, { icon: "home-skewer", name: "鸡蛋串" },
  { icon: "home-towel", name: "毛巾" }, { icon: "home-spice", name: "八角" },
  { icon: "home-coconut", name: "椰青" }, { icon: "home-washer", name: "洗衣机" },
  { icon: "home-thimble", name: "顶针" }, { icon: "home-bag", name: "垃圾袋" },
  { icon: "home-sausage", name: "烤肠" }, { icon: "home-detergent", name: "洗衣液" },
  { icon: "home-basket", name: "洗衣篮" }, { icon: "home-soap", name: "香皂" },
];
const layouts = [
  { name: "早餐牌桌", faces: foods },
  { name: "家务日常", faces: household },
];
const levelNames = ["早餐入门", "满桌大考验"];
const trayLimit = 7;
const tileWidth = 64;
const tileHeight = 66;
const boardHeights = [285, 648];

// Half steps straddle two neighbours, so the bridges lock adjacent stacks.
function grid(columns, rows) {
  return rows.flatMap(row => columns.map(column => [14 + column * 68, 12 + row * 69]));
}

function finishLayout(layers, hard) {
  if (hard) {
    // 32 extra tiles under the centre, plus five more in each fan.
    layers.unshift(
      grid([2, 3, 4], [2, 3, 4]),
      grid([2.5, 3.5], [2.5, 3.5]),
      grid([2, 3, 4], [2, 3]),
      grid([2.5, 3.5], [2.5, 3.5]),
      grid([2, 3, 4], [2, 3, 4]),
    );
  }
  const count = hard ? 16 : 11;
  const spacing = 90 / (count - 1);
  for (let i = 0; i < count; i++) {
    layers[i].push([14 + i * spacing, 570], [422 - i * spacing, 570]);
  }
  return layers;
}

function householdPositions(hard) {
  const layers = [];
  // The upper block alternates full and half steps beneath the seven exposed caps.
  for (let tier = 0; tier < 7; tier++) {
    layers.push(
      grid([1, 2, 3, 4, 5], [1, 2, 3]),
      grid([1.5, 2.5, 3.5, 4.5], [1.5, 2.5]),
    );
  }
  layers.push(
    grid([0, 1, 2, 3, 4, 5, 6], [0, 4]),
    grid([0.5, 1.5, 2.5, 3.5, 4.5, 5.5], [0.5, 1.5, 2.5, 3.5]),
    grid([1.5, 4.5], [2.5]),
    [...grid([1, 5], [1, 3]), ...grid([2, 4], [2]), ...grid([3], [3])],
  );
  // Two lower wings meet at a stepped point between the fans.
  const sides = [0, 1, 2, 4, 5, 6];
  layers[0].push(...grid([0.5, 5.5], [5.5]));
  for (const i of [1, 7, 13]) {
    layers[i].push(...grid(sides, [5]));
    const bridge = i === 13 ? [0, 1, 2.5, 3.5, 5, 6] : [0, 2.5, 3.5, 6];
    layers[i + 1].push(...grid(bridge, [5.5]));
    layers[i + 2].push(...grid(sides, [6]));
    layers[i + 3].push(...grid([2.5, 3.5], [6.5]));
    layers[i + 4].push(...grid([3], [7]));
    const tip = layers[i + 5] ??= [];
    tip.push(...grid([3], [7.5]));
  }
  return finishLayout(layers, hard);
}

function positions(level, variant, hard) {
  if (level === 0) return [
    [[84, 34], [152, 34], [220, 34], [288, 34], [84, 102], [152, 102], [220, 102], [288, 102], [356, 102], [152, 170], [220, 170], [288, 170]],
    [[118, 55], [254, 55], [186, 123], [322, 123], [118, 191], [254, 191]],
  ];
  if (variant === 1) return householdPositions(hard);

  const layers = [grid([3], [3.5])];
  const wings = [0, 1, 5, 6];
  const rows = [0, 1, 2, 3, 4, 5, 6, 7];
  // A deep centre with offset rows spanning both wings above it.
  for (let tier = 0; tier < 6; tier++) {
    layers.push(
      grid([2.5, 3.5], [2.5, 3.5, 4.5]),
      grid([2, 3, 4], [2, 3, 4, 5]),
    );
  }
  for (let pair = 0; pair < 2; pair++) {
    layers.push(
      grid([0.5, 1.5, 2.5, 3.5, 4.5, 5.5], [2.5, 3.5, 4.5]),
      grid([0, 1, 2, 3, 4, 5, 6], [2, 3, 4, 5]),
    );
  }
  layers.push(
    [...grid(wings, rows), ...grid([2.5, 3.5], [0, 1, 2.5, 3.5, 4.5, 6, 7])],
    [
      ...grid([0.5, 5.5], [0.5, 2.5, 4.5, 6.5]),
      ...grid([1.5, 4.5], [0.5, 6.5]),
      ...grid([3], [0.5, 3.5, 6.5]),
      ...grid([2, 3, 4], [2, 5]),
    ],
    grid([0, 6], [0, 7]),
  );
  return finishLayout(layers, hard);
}

function randomFrom(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function challengeDeal(size, random, faceCount = foods.length) {
  if (size % (faceCount * 3) !== 0) throw new Error("Each face needs complete triples");
  const deck = Array.from({ length: size }, (_, i) => i % faceCount);
  const counts = Array(faceCount).fill(0);
  const deal = [];
  let used = 0;
  while (deck.length) {
    // With five singletons, make a pair. With six occupied slots, complete one.
    const needPair = used === trayLimit - 2 && !counts.includes(2);
    const candidates = deck.filter(kind => {
      if (used === trayLimit - 1) return counts[kind] === 2;
      if (needPair) return counts[kind] === 1;
      return true;
    });
    const kind = candidates[Math.floor(random() * candidates.length)];
    deck.splice(deck.indexOf(kind), 1);
    deal.push(kind);
    counts[kind] = (counts[kind] + 1) % 3;
    used += counts[kind] === 0 ? -2 : 1;
  }
  return deal;
}

function overlaps(a, b) {
  return Math.abs(a.x - b.x) < tileWidth && Math.abs(a.y - b.y) < tileHeight;
}

function isOpen(tile, remaining) {
  return remaining.has(tile.id) && tile.blockedBy.every((id) => !remaining.has(id));
}

function createLevel(level, variant = 0, hard = false, stage = null) {
  const faces = stage === null ? layouts[variant].faces : layouts[variant].faces.slice(0, silk.spec(stage).kinds);
  const layers = stage === null ? positions(level, variant, hard) : silk.positions(stage);
  const tiles = [];
  for (const [layer, coords] of layers.entries()) {
    for (const [x, y] of coords) tiles.push({ id: tiles.length, x, y, layer, kind: -1, blockedBy: [] });
  }
  for (const tile of tiles) {
    tile.blockedBy = tiles.filter((above) => above.layer > tile.layer && overlaps(tile, above)).map((above) => above.id);
  }

  // Only the tutorial repeats a deal.
  const random = level === 0 ? randomFrom(73) : Math.random;
  const remaining = new Set(tiles.map((tile) => tile.id));
  const solution = [];
  if (level === 0) {
    for (const id of [12, 14, 15]) {
      solution.push(id);
      remaining.delete(id);
    }
  }
  while (remaining.size > 0) {
    const available = tiles.filter((tile) => isOpen(tile, remaining));
    const { id } = available[Math.floor(random() * available.length)];
    solution.push(id);
    remaining.delete(id);
  }

  const deal = level === 0
    ? [0, 0, 0, 3, 4, 5, 3, 5, 4, 4, 3, 5, 1, 2, 1, 2, 1, 2]
    : challengeDeal(tiles.length, random, faces.length);
  solution.forEach((id, index) => { tiles[id].kind = deal[index]; });
  return { tiles, solution, faces };
}

function newGame(level, variant, hard = false, stage = null) {
  if (level === 0) hard = false;
  variant ??= level === 1 ? Math.floor(Math.random() * layouts.length) : 0;
  const { tiles, faces } = createLevel(level, variant, hard, stage);
  return {
    level, variant, hard, stage, faces, tiles, remaining: new Set(tiles.map(tile => tile.id)), tray: [], reserve: [],
    status: "playing", snapshot: null, undoUsed: false, shuffleUsed: false, reviveUsed: false,
  };
}

function canShuffle(state) {
  if (state.shuffleUsed || state.status !== "playing") return false;
  const first = state.tiles[state.remaining.values().next().value];
  return Boolean(first) && state.tiles.some(tile => tile.kind !== first.kind && state.remaining.has(tile.id));
}

function shuffleBoard(state, random = Math.random) {
  if (!canShuffle(state)) return false;
  const tiles = state.tiles.filter(tile => state.remaining.has(tile.id));
  const faces = tiles.map(tile => tile.kind);
  for (let i = faces.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [faces[i], faces[j]] = [faces[j], faces[i]];
  }
  // Even with only a few tiles left, make sure a visible face changes.
  const open = tiles.findIndex(tile => isOpen(tile, state.remaining));
  if (faces[open] === tiles[open].kind) {
    const other = faces.findIndex(kind => kind !== faces[open]);
    [faces[open], faces[other]] = [faces[other], faces[open]];
  }
  tiles.forEach((tile, i) => { tile.kind = faces[i]; });
  state.shuffleUsed = true;
  return true;
}

function takeTile(state, id) {
  const tile = state.tiles[id];
  const reserved = state.reserve.includes(tile);
  if (!tile || state.status !== "playing" || (!reserved && !isOpen(tile, state.remaining))) return null;

  if (!state.undoUsed) state.snapshot = { id, tray: [...state.tray], reserve: [...state.reserve] };
  if (reserved) state.reserve = state.reserve.filter(entry => entry !== tile);
  else state.remaining.delete(id);
  const same = state.tray.findLastIndex((entry) => entry.kind === tile.kind);
  const index = same < 0 ? state.tray.length : same + 1;
  state.tray.splice(index, 0, tile);

  const matched = state.tray.filter((entry) => entry.kind === tile.kind).length === 3;
  const landing = matched ? [...state.tray] : null;
  if (matched) state.tray = state.tray.filter((entry) => entry.kind !== tile.kind);
  const revived = state.tray.length === trayLimit && !state.reviveUsed;
  if (revived) {
    state.reserve = state.tray.splice(0, 3);
    state.reviveUsed = true;
    state.snapshot = null;
  } else if (state.tray.length === trayLimit) {
    state.status = "lost";
  } else if (!state.remaining.size && !state.reserve.length && !state.tray.length) {
    state.status = "won";
  }
  return { tile, matched, index, revived, landing };
}

function undoMove(state) {
  if (!state.snapshot || state.undoUsed || state.status === "won") return false;
  state.reserve = state.snapshot.reserve;
  if (!state.reserve.includes(state.tiles[state.snapshot.id])) state.remaining.add(state.snapshot.id);
  state.tray = state.snapshot.tray;
  state.status = "playing";
  state.snapshot = null;
  state.undoUsed = true;
  return true;
}

function localDay(date = new Date()) {
  const pad = value => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

// Each local date has a single slot, even when the game is open in two tabs.
const rewardPrefix = "eggs:daily:";
const stampPrefix = "eggs:brocade:";
const stamps = new Map();
let temporaryStamps = false;

function loadStamps() {
  if (temporaryStamps) return;
  try {
    for (const {id} of silk.entries) {
      const day = localStorage.getItem(stampPrefix + id);
      if (day && /^\d{4}-\d\d-\d\d$/.test(day)) stamps.set(id, day);
      else stamps.delete(id);
    }
  } catch { temporaryStamps = true; }
}

function addStamp(id, day) {
  if (stamps.has(id) || !silk.entries[id - 1] || !/^\d{4}-\d\d-\d\d$/.test(day)) return false;
  stamps.set(id, day);
  try { localStorage.setItem(stampPrefix + id, day); }
  catch { temporaryStamps = true; }
  return true;
}
const cloudTokenKey = "eggs-cloud-token";
const cloudGistKey = "eggs-cloud-gist";
const cloudFileName = "eggs-save.json";
const cloudDescription = "蛋了个蛋 · 云存档";
const eggCollection = [
  { id: "toast-egg", name: "黄油吐司蛋", src: "assets/toast-egg.svg" },
  { id: "strawberry-egg", name: "草莓奶油蛋", src: "assets/strawberry-egg.svg" },
  { id: "matcha-egg", name: "抹茶团子蛋", src: "assets/matcha-egg.svg" },
  { id: "captain-egg", name: "海盐船长蛋", src: "assets/captain-egg.svg" },
  { id: "balloon-egg", name: "彩虹气球蛋", src: "assets/balloon-egg.svg" },
  { id: "bee-egg", name: "蜂蜜蜜蜂蛋", src: "assets/bee-egg.svg" },
  { id: "panda-egg", name: "竹叶熊猫蛋", src: "assets/panda-egg.svg" },
  { id: "melon-egg", name: "冰镇西瓜蛋", src: "assets/melon-egg.svg" },
  { id: "space-egg", name: "星际探险蛋", src: "assets/space-egg.svg" },
  { id: "cat-egg", name: "橘猫布丁蛋", src: "assets/cat-egg.svg" },
  { id: "king-egg", name: "皇冠国王蛋", src: "assets/king-egg.svg" },
  { id: "croissant-egg", name: "黄油可颂蛋", src: "assets/croissant-egg.svg" },
  { id: "sundae-egg", name: "樱桃雪糕蛋", src: "assets/sundae-egg.svg" },
  { id: "sushi-egg", name: "鲜虾寿司蛋", src: "assets/sushi-egg.svg" },
  { id: "boba-egg", name: "珍珠奶茶蛋", src: "assets/boba-egg.svg" },
  { id: "dumpling-egg", name: "小笼包蛋", src: "assets/dumpling-egg.svg" },
  { id: "bunny-egg", name: "桃桃兔耳蛋", src: "assets/bunny-egg.svg" },
  { id: "dino-egg", name: "薄荷恐龙蛋", src: "assets/dino-egg.svg" },
  { id: "lion-egg", name: "奶糖狮子蛋", src: "assets/lion-egg.svg" },
  { id: "shark-egg", name: "浪花鲨鱼蛋", src: "assets/shark-egg.svg" },
  { id: "mushroom-egg", name: "红伞蘑菇蛋", src: "assets/mushroom-egg.svg" },
  { id: "frog-egg", name: "雨天青蛙蛋", src: "assets/frog-egg.svg" },
  { id: "sunflower-egg", name: "向日葵蛋", src: "assets/sunflower-egg.svg" },
  { id: "rainbow-egg", name: "彩虹云朵蛋", src: "assets/rainbow-egg.svg" },
  { id: "snowman-egg", name: "围巾雪人蛋", src: "assets/snowman-egg.svg" },
  { id: "moon-egg", name: "月亮晚安蛋", src: "assets/moon-egg.svg" },
  { id: "liondance-egg", name: "醒狮贺岁蛋", src: "assets/liondance-egg.svg" },
  { id: "fox-egg", name: "赤狐忍者蛋", src: "assets/fox-egg.svg" },
  { id: "aviator-egg", name: "飞行员蛋", src: "assets/aviator-egg.svg" },
  { id: "pirate-egg", name: "独眼海盗蛋", src: "assets/pirate-egg.svg" },
  { id: "mermaid-egg", name: "珍珠人鱼蛋", src: "assets/mermaid-egg.svg" },
  { id: "pancake-egg", name: "蓝莓松饼蛋", src: "assets/pancake-egg.svg" },
  { id: "popcorn-egg", name: "爆米花蛋", src: "assets/popcorn-egg.svg" },
  { id: "donut-egg", name: "巧克力甜甜圈蛋", src: "assets/donut-egg.svg" },
  { id: "pizza-egg", name: "芝士披萨蛋", src: "assets/pizza-egg.svg" },
  { id: "ramen-egg", name: "豚骨拉面蛋", src: "assets/ramen-egg.svg" },
  { id: "pineapple-egg", name: "菠萝摇滚蛋", src: "assets/pineapple-egg.svg" },
  { id: "grape-egg", name: "葡萄气泡蛋", src: "assets/grape-egg.svg" },
  { id: "avocado-egg", name: "牛油果蛋", src: "assets/avocado-egg.svg" },
  { id: "peach-egg", name: "蜜桃花瓣蛋", src: "assets/peach-egg.svg" },
  { id: "soda-egg", name: "柠檬苏打蛋", src: "assets/soda-egg.svg" },
  { id: "crab-egg", name: "横行螃蟹蛋", src: "assets/crab-egg.svg" },
  { id: "whale-egg", name: "喷水鲸鱼蛋", src: "assets/whale-egg.svg" },
  { id: "octopus-egg", name: "章鱼丸子蛋", src: "assets/octopus-egg.svg" },
  { id: "clownfish-egg", name: "小丑鱼蛋", src: "assets/clownfish-egg.svg" },
  { id: "turtle-egg", name: "海龟潜水蛋", src: "assets/turtle-egg.svg" },
  { id: "koala-egg", name: "桉叶考拉蛋", src: "assets/koala-egg.svg" },
  { id: "deer-egg", name: "森林小鹿蛋", src: "assets/deer-egg.svg" },
  { id: "penguin-egg", name: "极地企鹅蛋", src: "assets/penguin-egg.svg" },
  { id: "ladybug-egg", name: "瓢虫小飞蛋", src: "assets/ladybug-egg.svg" },
  { id: "duck-egg", name: "泡泡小鸭蛋", src: "assets/duck-egg.svg" },
  { id: "detective-egg", name: "格纹侦探蛋", src: "assets/detective-egg.svg" },
  { id: "chef-egg", name: "星级大厨蛋", src: "assets/chef-egg.svg" },
  { id: "painter-egg", name: "贝雷画家蛋", src: "assets/painter-egg.svg" },
  { id: "gardener-egg", name: "花园园丁蛋", src: "assets/gardener-egg.svg" },
  { id: "music-egg", name: "耳机乐手蛋", src: "assets/music-egg.svg" },
  { id: "dragon-egg", name: "祥龙腾云蛋", src: "assets/dragon-egg.svg" },
  { id: "ingot-egg", name: "招财元宝蛋", src: "assets/ingot-egg.svg" },
  { id: "zongzi-egg", name: "端午粽子蛋", src: "assets/zongzi-egg.svg" },
  { id: "mooncake-egg", name: "桂花月饼蛋", src: "assets/mooncake-egg.svg" },
  { id: "lantern-egg", name: "团圆灯笼蛋", src: "assets/lantern-egg.svg" },
  { id: "hotpot-egg", name: "火锅社长蛋", src: "assets/hotpot-egg.svg", motto: "微辣？那就先放九颗辣椒！" },
  { id: "robot-egg", name: "心跳机器蛋", src: "assets/robot-egg.svg", motto: "电量只剩一格，也要给你比个心。" },
  { id: "rockstar-egg", name: "摇滚主唱蛋", src: "assets/rockstar-egg.svg", motto: "麦克风给我，副歌交给你！" },
  { id: "library-egg", name: "图书管理员蛋", src: "assets/library-egg.svg", motto: "嘘，我把春天夹在第七页了。" },
  { id: "chefboss-egg", name: "翻锅小厨神蛋", src: "assets/chefboss-egg.svg", motto: "接住！这是今天第一个完美翻面。" },
  { id: "knight-egg", name: "橡果骑士蛋", src: "assets/knight-egg.svg", motto: "小小的橡果，也值得我守护。" },
  { id: "plant-egg", name: "多肉园长蛋", src: "assets/plant-egg.svg", motto: "今天不浇水，陪它晒会儿太阳。" },
  { id: "detective2-egg", name: "追踪猎手蛋", src: "assets/detective2-egg.svg", motto: "这串爪印，果然通往饼干罐。" },
  { id: "moonbaker-egg", name: "月光烘焙蛋", src: "assets/moonbaker-egg.svg", motto: "等月亮烤得金黄，就可以出炉啦。" },
];

function drawEggs(days, count) {
  const owned = new Set(days.values());
  const pool = eggCollection.filter(egg => !owned.has(egg));
  const result = [];
  while (pool.length && result.length < count) {
    result.push(...pool.splice(Math.floor(Math.random() * pool.length), 1));
  }
  return result;
}

function readBasket() {
  const days = new Map();
  const owned = new Set();
  for (const key of Object.keys(localStorage).sort()) {
    if (!key.startsWith(rewardPrefix)) continue;
    const day = key.slice(rewardPrefix.length);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) continue;
    const storedId = localStorage.getItem(key);
    // Migrate the former magician reward to its replacement.
    const id = storedId === "pumpkin-egg" ? "balloon-egg" : storedId;
    const egg = eggCollection.find(item => item.id === id);
    if (!egg) continue;
    // Earlier builds recorded toast for every win. Credit those dates in
    // order without modifying the original saves.
    const prize = owned.has(egg) ? eggCollection.find(item => !owned.has(item)) : egg;
    if (!prize) break;
    days.set(day, prize);
    owned.add(prize);
  }
  return days;
}

function getCloudToken() {
  try { return localStorage.getItem(cloudTokenKey) || ""; } catch { return ""; }
}

function setCloudToken(token) {
  try {
    if (token) localStorage.setItem(cloudTokenKey, token);
    else localStorage.removeItem(cloudTokenKey);
    return true;
  } catch { return false; }
}

function getCloudGistId() {
  try { return localStorage.getItem(cloudGistKey) || ""; } catch { return ""; }
}

function setCloudGistId(id) {
  try {
    if (id) localStorage.setItem(cloudGistKey, id);
    else localStorage.removeItem(cloudGistKey);
  } catch {}
}

function readCloudSave() {
  const days = {};
  try {
    for (const key of Object.keys(localStorage).sort()) {
      if (!key.startsWith(rewardPrefix)) continue;
      const day = key.slice(rewardPrefix.length);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) continue;
      const id = localStorage.getItem(key);
      if (id) days[day] = id;
    }
  } catch {}
  loadStamps();
  return { app: "dan-le-ge-dan", version: 1, updatedAt: new Date().toISOString(), days, stamps: Object.fromEntries(stamps) };
}

function mergeCloudSave(days, remoteStamps = {}) {
  if (!days || typeof days !== "object") return false;
  let merged = false;
  loadStamps();
  for (const {id} of silk.entries) {
    const day = remoteStamps?.[id];
    if (typeof day === "string" && addStamp(id, day)) merged = true;
  }
  for (const [day, id] of Object.entries(days)) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || typeof id !== "string") continue;
    if (id !== "pumpkin-egg" && !eggCollection.some(egg => egg.id === id)) continue;
    const key = rewardPrefix + day;
    try {
      if (localStorage.getItem(key) !== null) continue;
      localStorage.setItem(key, id);
      merged = true;
    } catch { break; }
  }
  return merged;
}

function cloudErrorText(error) {
  if (error && error.status === 401) return "令牌无效或已过期，请重新生成后再试。";
  if (error && error.status === 403) return "令牌缺少 Gists 权限，或 GitHub 暂时限流。";
  if (error && error.status === 404) return "云端存档 Gist 找不到（可能已被删除）。";
  if (error && error.status === 422) return "GitHub 拒绝了存档格式，请稍后再试。";
  if (error instanceof TypeError) return "网络连接失败，请检查网络后重试。";
  return "同步失败：" + (error && error.message ? error.message : "未知错误");
}

async function githubRequest(path, options = {}, token) {
  const res = await fetch("https://api.github.com" + path, {
    method: options.method || "GET",
    headers: {
      "Accept": "application/vnd.github+json",
      "Authorization": "Bearer " + token,
      "X-GitHub-Api-Version": "2022-11-28",
      ...(options.body ? { "Content-Type": "application/json" } : {}),
    },
    body: options.body,
    cache: "no-store",
    credentials: "omit",
  });
  if (!res.ok) {
    let message = "";
    try { const data = await res.json(); message = data && data.message ? data.message : ""; } catch {}
    const error = new Error(message || `GitHub ${res.status}`);
    error.status = res.status;
    throw error;
  }
  if (res.status === 204) return null;
  return res.json();
}

async function findCloudGist(token) {
  const cached = getCloudGistId();
  if (cached) {
    try {
      const gist = await githubRequest(`/gists/${encodeURIComponent(cached)}`, {}, token);
      if (gist && gist.files && gist.files[cloudFileName]) return gist;
      setCloudGistId("");
    } catch (error) {
      if (error && error.status === 404) setCloudGistId("");
      else throw error;
    }
  }
  for (let page = 1; page <= 5; page++) {
    const gists = await githubRequest(`/gists?per_page=100&page=${page}`, {}, token);
    if (!Array.isArray(gists)) break;
    const found = gists.find(gist => gist.description === cloudDescription && gist.files && gist.files[cloudFileName]);
    if (found) {
      setCloudGistId(found.id);
      return found;
    }
    if (gists.length < 100) break;
  }
  return null;
}

function startApp() {
  const $ = (id) => document.getElementById(id);
  const board = $("board");
  const tray = $("tray");
  const reserve = $("removed-tiles");
  const shuffle = $("shuffle");
  const dialog = $("dialog");
  const reward = $("reward");
  const choice = $("egg-choice");
  const pickList = $("choice-list");
  const confirmChoice = $("choice-confirm");
  const choiceKey = day => "eggs:pending-choice:" + day;
  const collection = $("collection");
  const basketEggs = collection.querySelector(".basket-eggs");
  const syncDialog = $("sync-dialog");
  const syncTokenInput = $("sync-token");
  let days = new Map();
  let temporary = false;
  const levelButtons = [$("level-one"), $("level-two")];
  const levelStatuses = [$("level-one-status"), $("level-two-status")];
  const cleared = [false, false];
  const ns = "http://www.w3.org/2000/svg";
  const slots = [];
  let traySequence = 0;
  let pendingMatch = null;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let state;
  let buttons;
  let primaryAction;
  let secondaryAction;
  let audioContext;
  let sound = false;
  try { sound = localStorage.getItem("eggs-sound") === "on"; } catch {}
  let cloudBusy = false;
  let cloudQueued = false;
  let cloudError = "";
  let cloudLastSync = 0;
  let cloudTimer = 0;
  const homeView = $("home-view");
  const gameMenu = $("game-menu-dialog");
  const loom = $("loom");
  const stampView = $("stamp-view");
  const completed = $("completed");
  const totalEggs = eggCollection.length + silk.entries.length;
  let chapter = 0;
  let loomPage = "journey";
  let endingTimer;
  document.querySelectorAll("[data-silk-cover]").forEach((node,i) => {
    node.src = silk.portrait(i % 2 ? 35 : 9);
  });
  const homeMenuButton = homeView.querySelector(".hm-mobile .menu-btn");
  const homeMobileMenu = $("hm-mobile-menu");

  // 主页桌面稿以 1600×1000 为基准等比缩放；窄屏改走独立的竖排版式。
  function fitHomeStage() {
    const viewport = document.documentElement.clientWidth;
    const scale = Math.min(1.6, Math.max(.75, viewport / 1600));
    homeView.style.setProperty("--hm-scale", String(scale));
    if (viewport >= 1200) setMobileMenu(false);
  }

  function setMobileMenu(open) {
    if (!homeMobileMenu || !homeMenuButton) return;
    homeMobileMenu.hidden = !open;
    homeMenuButton.setAttribute("aria-expanded", String(open));
    homeMenuButton.setAttribute("aria-label", open ? "关闭菜单" : "打开菜单");
  }

  function paintHomeProgress() {
    const count = days.size + stamps.size;
    const total = totalEggs;
    const remaining = Math.max(0, total - count);
    document.querySelectorAll("[data-home-count]").forEach(node => { node.textContent = String(count); });
    document.querySelectorAll("[data-home-bar]").forEach(node => { node.style.width = `${count / total * 100}%`; });
    document.querySelectorAll("[data-home-left]").forEach(node => {
      node.textContent = count === total ? "全套到齐，满满一筐！" :
        count === 0 ? "第一枚新蛋，等你开饭" : `再收 ${remaining} 枚就集齐啦`;
    });
  }

  // 第一关可以续玩，离开第二关回主页后从第一关重新开始。
  function enterGame(level = null) {
    if (collection.open) collection.close();
    loom.hidden = true;
    setMobileMenu(false);
    if (level !== null) setLevel(level, false);
    else if (state.status !== "playing") setLevel(state.level, false, state.hard);
    document.body.classList.remove("home-mode");
    homeView.hidden = true;
    window.scrollTo(0, 0);
    requestAnimationFrame(() => {
      if (state.status === "playing") focusTile();
      else $("restart").focus({ preventScroll: true });
    });
  }

  function openHome() {
    if (collection.open) collection.close();
    loom.hidden = true;
    setMobileMenu(false);
    document.body.classList.add("home-mode");
    if (state.level === 1) setLevel(0);
    homeView.hidden = false;
    fitHomeStage();
    paintHomeProgress();
    window.scrollTo(0, 0);
  }

  function firstMissing() {
    return silk.entries.findIndex(entry => !stamps.has(entry.id));
  }

  function openLoom(page = "journey", at = firstMissing()) {
    clearTimeout(endingTimer);
    for (const modal of [gameMenu, stampView, collection]) if (modal.open) modal.close();
    setMobileMenu(false);
    document.body.classList.add("home-mode");
    homeView.hidden = true;
    loom.hidden = false;
    if (state.level === 1) setLevel(0);
    loadStamps();
    chapter = silk.chapterOf(at < 0 ? 55 : at);
    loomPage = page === "album" && stamps.size === 56 ? "cloth" : page;
    renderLoom();
    window.scrollTo(0,0);
  }

  function enterStage(index) {
    if (!silk.entries[index] || (!stamps.has(index+1) && index !== firstMissing())) return;
    clearTimeout(endingTimer);
    if (stampView.open) stampView.close();
    loom.hidden = true;
    homeView.hidden = true;
    document.body.classList.remove("home-mode");
    setLevel(1, true, false, index);
    window.scrollTo(0,0);
  }

  function loomButton(label, action, css = "quiet-button") {
    const button = document.createElement("button");
    button.type = "button";
    button.className = css;
    button.textContent = label;
    button.onclick = action;
    return button;
  }

  let textileUrl;
  function quilt() {
    const grid = document.createElement("div");
    grid.className = "silk-grid";
    textileUrl ??= silk.textile();
    grid.style.backgroundImage = 'url("' + textileUrl + '")';
    for (const [i, entry] of silk.entries.entries()) {
      const lit = stamps.has(entry.id);
      const patch = loomButton("", () => showStamp(i), lit ? "lit" : "unlit");
      patch.disabled = !lit;
      patch.setAttribute("aria-label", entry.name + (lit ? " · 查看服饰" : " · 未点亮"));
      if (lit) {
        const egg = new Image();
        egg.alt = "";
        egg.src = silk.portrait(i);
        patch.append(egg);
      }
      grid.append(patch);
    }
    return grid;
  }

  function renderLoom() {
    const body = $("loom-body");
    const nav = $("chapter-nav");
    const ending = loomPage === "ending";
    const cloth = loomPage === "cloth" || ending;
    const album = loomPage === "album";
    const complete = stamps.size === 56;
    const next = firstMissing();
    loom.classList.toggle("feast", ending);
    $("loom-title").textContent = ending ? "56 族团圆宴" : cloth ? "民族蛋锦" : album ? "我的邮册" : "一关一印，织成一幅锦";
    $("loom-count").textContent = stamps.size + " / 56";
    for (const tab of loom.querySelectorAll("[data-tab]")) {
      tab.setAttribute("aria-pressed",String(tab.dataset.tab === loomPage));
      if (tab.dataset.tab === "album") tab.textContent = complete ? "邮册 · 已集齐" : "我的邮册";
    }
    nav.hidden = cloth;
    nav.replaceChildren();
    body.replaceChildren();
    const note = document.createElement("p");
    note.className = "loom-intro";
    if (cloth) {
      note.textContent = ending ? "五十六枚邮票，五十六块拼花。今天，一起开饭啦！" :
        complete ? "邮册已织成完整的民族蛋锦，点选蛋仔查看服饰。" : "每枚首通邮票点亮一格。点亮的蛋仔可以查看服饰。";
      body.append(note,quilt());
      if (ending) {
        const table = document.createElement("div");
        table.className = "silk-table";
        table.innerHTML = ["grapes","tart","egg","home-bowl","roll","berry","broccoli"].map(icon =>
          '<svg viewBox="0 0 64 64"><use href="#'+icon+'"/></svg>').join("");
        body.append(table,loomButton("欣赏民族蛋锦",()=>openLoom("cloth"),"strong-button"));
      } else if (complete) body.append(loomButton("重温团圆宴",()=>openLoom("ending"),"strong-button"));
      else body.append(loomButton("继续挑战 · 第 "+(next+1)+" 关",()=>enterStage(next),"strong-button"));
      return;
    }
    silk.chapters.forEach((label, i) => {
      const button = loomButton(label, () => { chapter = i; renderLoom(); }, "chapter");
      button.setAttribute("aria-pressed", String(i === chapter));
      nav.append(button);
    });
    const start = chapter*8;
    const earned = silk.entries.slice(start,start+8).filter(entry => stamps.has(entry.id)).length;
    note.textContent = "第 "+(chapter+1)+" 章 · "+silk.chapters[chapter]+"　"+earned+" / 8 枚";
    const grid = document.createElement("div");
    grid.className = "stamp-grid";
    body.append(note,grid);
    for (let i=start; i<start+8; i++) {
      const entry = silk.entries[i];
      const {name, size} = silk.spec(i);
      const got = stamps.has(entry.id);
      const ready = i === next;
      const card = loomButton("", () => album && got ? showStamp(i) : enterStage(i), "stamp-card");
      card.dataset.stage = entry.id;
      card.disabled = !got && !ready;
      card.classList.toggle("earned",got);
      card.classList.toggle("ready",ready);
      card.style.setProperty("--thread",entry.colors[0]);
      const caption = album ? (got ? stamps.get(entry.id) : ready ? "去收集" : "未收集") :
        name + " · " + size + " 张";
      card.innerHTML = '<small>第 '+entry.id+' 关</small><img alt=""><strong>'+entry.name+'蛋</strong><span>'+caption+'</span>';
      card.querySelector("img").src = silk.portrait(i);
      if (got) card.insertAdjacentHTML("beforeend",'<i class="seal">首通</i>');
      grid.append(card);
    }
    if (!complete) {
      body.append(loomButton("挑战第 "+(next+1)+" 关 · "+silk.spec(next).name, ()=>enterStage(next), "strong-button"));
    } else {
      body.append(loomButton("欣赏民族蛋锦",()=>openLoom("cloth"),"strong-button"));
    }
    const hint = document.createElement("p");
    hint.className = "loom-hint";
    hint.textContent = album ? "点已盖章的邮票，查看服装细节与参考资料。" : "按顺序挑战，首通即得对应民族蛋。不限次数，不占每日奖励。";
    body.append(hint);
  }

  function showStamp(index, won = false, fresh = false) {
    const entry = silk.entries[index];
    if (!stamps.has(entry.id)) return;
    const complete = stamps.size === 56;
    const next = firstMissing();
    $("stamp-heading").textContent = (fresh ? "首通入册" : won ? "本关已盖章" : "服饰图鉴") + " · 第 " + entry.id + " 关";
    $("stamp-name").textContent = entry.name+"蛋";
    $("stamp-egg").src = silk.portrait(index);
    $("stamp-example").textContent = entry.example;
    $("stamp-story").textContent = entry.note;
    $("stamp-progress").textContent = temporaryStamps ? "浏览器无法保存，仅本次有效" :
      stamps.get(entry.id)+"　·　织锦已点亮 "+stamps.size+" / 56";
    const preview = $("stamp-weave");
    preview.hidden = !won;
    if (won) {
      const miniature = quilt();
      miniature.inert = true;
      miniature.children[index].classList.add("latest");
      preview.replaceChildren(miniature);
    }
    $("stamp-sources").replaceChildren(...entry.refs.map(key => {
      const [title,url] = silk.source(key);
      const a = document.createElement("a");
      a.href = url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = title;
      return a;
    }));
    stampView.classList.toggle("fresh",fresh);
    const nextButton = $("stamp-next");
    nextButton.hidden = !won;
    nextButton.textContent = complete ? "赴团圆宴" : "继续挑战 · 第 "+(next+1)+" 关";
    nextButton.onclick = () => complete ? openLoom("ending") : enterStage(next);
    $("stamp-album").textContent = complete ? "欣赏民族蛋锦" : won ? "查看邮册" : "查看织锦";
    $("stamp-album").onclick = () => openLoom(won ? "album" : "cloth",index);
    stampView.showModal();
    stampView.scrollTop = 0;
    if (complete && fresh) endingTimer = setTimeout(()=>openLoom("ending"),2800);
  }

  $("stamp-close").onclick = () => stampView.close();
  stampView.addEventListener("close", () => {
    clearTimeout(endingTimer);
    if (state.stage !== null && state.status === "won" && state.firstStamp && stamps.size === 56) openLoom("ending");
  });
  $("loom-back").onclick = openHome;
  $("loom-basket").onclick = openBasket;
  $("basket-stamps").onclick = () => openLoom("album");
  $("menu-loom").onclick = $("stage-back").onclick = () => openLoom("journey",state.stage);
  for (const tab of loom.querySelectorAll("[data-tab]")) {
    tab.onclick = () => openLoom(tab.dataset.tab, chapter*8);
  }

  function showHelpDialog() {
    showDialog({
      title: "怎么玩？",
      copy: "点选没被压住的牌，三张相同就消除。首次满槽自动移出左侧 3 张，可点回。再次满槽就失败。每局可洗牌、撤回各一次。第二关每日首通领一枚，普通随机，困难三选一。民族蛋锦单独闯关，每关首次通关可得一枚固定民族蛋。每天可连过多关。",
      primary: "知道了",
    });
  }

  function paintBasket() {
    const today = days.get(localDay());
    const complete = days.size === eggCollection.length;
    const entries = [...days].sort(([a], [b]) => b.localeCompare(a));
    $("basket-count").textContent = days.size + stamps.size;
    $("daily-status").textContent = complete ? "每日系列已集齐！" :
      today ? `今日已获得「${today.name}」` : "每日限领一枚 · 普通随机，困难三选一";
    $("basket-contents").textContent = `已收集 ${days.size + stamps.size} / ${totalEggs}`;
    $("basket-stamps").textContent = `民族蛋邮册 · ${stamps.size} / 56 →`;
    $("basket-status").textContent = complete ? "每日系列已集齐！" :
      today ? `今日获得「${today.name}」，明天再来吧！` : "每天首通第二关可领一枚新蛋。普通随机，困难三选一。";
    $("basket-warning").hidden = !temporary && !temporaryStamps;
    completed.querySelector("img").src = state?.stage != null ? silk.portrait(state.stage) : (today ?? entries[0]?.[1] ?? eggCollection[0]).src;
    basketEggs.replaceChildren();
    const gallery = $("basket-gallery");
    gallery.hidden = !days.size && !stamps.size;
    gallery.replaceChildren();
    for (const [id, day] of stamps) {
      entries.push([day,{ name: silk.entries[id-1].name+"蛋", src: silk.portrait(id-1), stamp:id }]);
    }
    entries.sort(([a, x], [b, y]) => b.localeCompare(a) || (y.stamp || 0) - (x.stamp || 0));
    entries.forEach(([day, egg], index) => {
      const image = new Image();
      image.alt = "";
      image.src = egg.src;
      if (index < 3) basketEggs.append(image.cloneNode());
      const card = document.createElement("li");
      const name = document.createElement("strong");
      name.textContent = egg.name;
      const date = document.createElement("time");
      date.dateTime = day;
      date.textContent = day;
      card.append(image, name, date);
      if (egg.stamp) {
        const link = document.createElement("button");
        link.className = "stamp-link";
        link.type = "button";
        link.append(image,name,date);
        link.onclick = () => showStamp(egg.stamp-1);
        card.append(link);
      }
      if (egg.motto) card.title = egg.motto;
      gallery.append(card);
    });
    paintHomeProgress();
  }

  function loadBasket() {
    if (!temporary) {
      try { days = readBasket(); } catch { temporary = true; }
    }
  }

  function syncBasket() {
    loadBasket();
    loadStamps();
    paintBasket();
    if (!loom.hidden) renderLoom();
  }

  function paintCloud() {
    const token = getCloudToken();
    const badge = $("sync-badge");
    const status = $("sync-status");
    let state = "off";
    let badgeText = "未开启";
    let statusText = cloudError || "未开启云同步";
    if (!token) {
      state = cloudError ? "error" : "off";
      badgeText = cloudError ? "失败" : badgeText;
    } else if (cloudBusy) {
      state = "busy";
      badgeText = "同步中";
      statusText = "正在同步…";
    } else if (cloudError) {
      state = "error";
      badgeText = "失败";
      statusText = cloudError;
    } else if (cloudLastSync) {
      state = "ok";
      badgeText = "已同步";
      statusText = `已同步 · ${new Date(cloudLastSync).toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" })}`;
    } else {
      state = "idle";
      badgeText = "已连接";
      statusText = "已连接，等待同步";
    }
    badge.dataset.state = state;
    badge.textContent = badgeText;
    status.dataset.state = state;
    status.textContent = statusText;
    $("sync-now").disabled = !token || cloudBusy;
    $("sync-save").disabled = cloudBusy;
    $("sync-clear").hidden = !token;
    syncTokenInput.placeholder = token ? "已保存，留空则使用现有令牌" : "github_pat_... 或 ghp_...";
  }

  async function cloudSyncNow() {
    const token = getCloudToken();
    if (!token) {
      cloudBusy = false;
      cloudQueued = false;
      paintCloud();
      return;
    }
    if (cloudBusy) {
      cloudQueued = true;
      return;
    }
    cloudBusy = true;
    cloudError = "";
    paintCloud();
    try {
      let gist = await findCloudGist(token);
      let remote = null;
      if (gist) {
        const file = gist.files[cloudFileName];
        if (file && file.content) {
          try { remote = JSON.parse(file.content); } catch {}
        }
      }
      if (remote && remote.days && mergeCloudSave(remote.days, remote.stamps)) syncBasket();
      const content = JSON.stringify(readCloudSave());
      if (!gist) {
        gist = await githubRequest("/gists", {
          method: "POST",
          body: JSON.stringify({
            description: cloudDescription,
            public: false,
            files: { [cloudFileName]: { content } },
          }),
        }, token);
        if (gist && gist.id) setCloudGistId(gist.id);
      } else {
        await githubRequest(`/gists/${encodeURIComponent(gist.id)}`, {
          method: "PATCH",
          body: JSON.stringify({
            description: cloudDescription,
            files: { [cloudFileName]: { content } },
          }),
        }, token);
      }
      cloudLastSync = Date.now();
    } catch (error) {
      cloudError = cloudErrorText(error);
    } finally {
      cloudBusy = false;
      paintCloud();
      if (cloudQueued) {
        cloudQueued = false;
        cloudSyncNow();
      }
    }
  }

  function queueCloudSync() {
    if (!getCloudToken()) return;
    clearTimeout(cloudTimer);
    cloudTimer = setTimeout(() => {
      cloudTimer = 0;
      if (getCloudToken()) cloudSyncNow();
    }, 900);
  }

  function openCloudDialog() {
    syncTokenInput.value = "";
    paintCloud();
    if (!syncDialog.open) syncDialog.showModal();
    syncDialog.scrollTop = 0;
    $("sync-save").focus({ preventScroll: true });
  }

  function saveCloudToken() {
    const typed = syncTokenInput.value.trim();
    const current = getCloudToken();
    if (!typed && !current) {
      cloudError = "请先粘贴 GitHub 令牌。";
      paintCloud();
      syncTokenInput.focus({ preventScroll: true });
      return;
    }
    if (typed) {
      if (!setCloudToken(typed)) {
        cloudError = "浏览器无法保存令牌（可能禁用了本地存储）。";
        paintCloud();
        return;
      }
      if (typed !== current) setCloudGistId("");
      syncTokenInput.value = "";
    }
    cloudError = "";
    cloudLastSync = 0;
    cloudSyncNow();
  }

  function clearCloudToken() {
    if (typeof window.confirm === "function" && !window.confirm("退出云同步？本机和云端的收藏都会保留。")) return;
    setCloudToken("");
    setCloudGistId("");
    cloudError = "";
    cloudLastSync = 0;
    syncTokenInput.value = "";
    paintCloud();
  }

  function awardDailyEgg(today, egg) {
    if (!temporary) {
      try { localStorage.setItem(rewardPrefix + today, egg.id); }
      catch { temporary = true; }
    }
    days.set(today, egg);
    paintBasket();
    reward.querySelector(".reward-egg").src = egg.src;
    $("reward-name").textContent = egg.name;
    $("reward-name").classList.toggle("long-name", egg.name.length > 6);
    $("reward-motto").textContent = egg.motto ?? "";
    reward.setAttribute("aria-label", `挑战成功！获得${egg.name}`);
    $("reward-note").textContent = temporary ? "已放入蛋筐，仅当前页面有效" :
      days.size === eggCollection.length ? "恭喜你，已集齐每日系列！" : `每日系列 · ${days.size} / ${eggCollection.length}`;
    if (!temporary) queueCloudSync();
    reward.showModal();
  }

  function pendingChoices(day) {
    try {
      const ids = JSON.parse(localStorage.getItem(choiceKey(day)));
      if (!Array.isArray(ids)) return [];
      const owned = new Set(days.values());
      return [...new Set(ids)].map(id => eggCollection.find(egg => egg.id === id))
        .filter(egg => egg && !owned.has(egg)).slice(0, 3);
    } catch { return []; }
  }

  function showChoices(day, eggs) {
    let selected = null;
    try { localStorage.setItem(choiceKey(day), JSON.stringify(eggs.map(egg => egg.id))); } catch {}
    confirmChoice.disabled = true;
    const last = days.size === eggCollection.length - 1;
    $("choice-title").textContent = last ? "最后一枚新蛋" : "选一枚带回家";
    $("choice-copy").textContent = last ? "收下它，就集齐每日系列啦！" :
      eggs.length === 3 ? "今日奖励三选一，选好后放入蛋筐。" : "选一枚新蛋放入蛋筐。";
    pickList.replaceChildren(...eggs.map(egg => {
      const card = document.createElement("button");
      card.type = "button";
      card.setAttribute("aria-pressed", "false");
      const image = new Image();
      image.alt = "";
      image.src = egg.src;
      card.append(image, egg.name);
      card.onclick = () => {
        selected = egg;
        for (const item of pickList.children) item.setAttribute("aria-pressed", String(item === card));
        confirmChoice.disabled = false;
      };
      return card;
    }));
    confirmChoice.onclick = () => {
      if (!selected || confirmChoice.disabled) return;
      confirmChoice.disabled = true;
      resolveReward(day, true, selected);
    };
    if (!choice.open) choice.showModal();
    if (eggs.length === 1) pickList.firstChild.click();
  }

  // Recheck ownership inside the lock both when offering and claiming an egg.
  function resolveReward(day, hard, selected = null) {
    const game = state;
    const resolve = () => {
      if (state !== game) return;
      syncBasket();
      const full = days.size === eggCollection.length;
      const choices = pendingChoices(day);
      const available = !full && !days.has(day);
      const choose = hard || choices.length > 0;
      const valid = selected && ![...days.values()].includes(selected) && (!choices.length || choices.includes(selected));
      if (available && choose && !valid) {
        showChoices(day, choices.length ? choices : drawEggs(days, 3));
        return;
      }
      if (choice.open) choice.close();
      if (available) {
        awardDailyEgg(day, selected ?? drawEggs(days, 1)[0]);
      } else {
        showDialog({
          title: hard ? "困难模式通关！" : "两关都通关了！",
          copy: full ? "每日系列已集齐，可以去蛋筐查看收藏。" : "今天已经领过一枚蛋了，明天再来吧！",
          icon: "tart", primary: "再挑战一次", onPrimary: replay,
          secondary: "查看蛋筐", onSecondary: openBasket,
        });
      }
      if (hard) {
        try { localStorage.removeItem(choiceKey(day)); } catch {}
      }
    };
    if (navigator.locks) return navigator.locks.request("eggs:draw", resolve);
    resolve();
  }

  function openBasket() {
    syncBasket();
    if (getCloudToken()) cloudSyncNow();
    const fromHome = document.body.classList.contains("home-mode");
    const completed = state.level === 1 && state.status === "won";
    $("basket-play").textContent = !loom.hidden ? "返回民族蛋锦" : fromHome ? "开饭啦！" : completed ? "再挑战一次" : "返回游戏";
    $("basket-home").hidden = fromHome || !completed;
    collection.showModal();
    collection.scrollTop = 0;
    $("basket-gallery").scrollTop = 0;
    $("basket-play").focus({ preventScroll: true });
  }

  function graphic(symbol, box) {
    const svg = document.createElementNS(ns, "svg");
    const use = document.createElementNS(ns, "use");
    svg.setAttribute("viewBox", box);
    svg.setAttribute("aria-hidden", "true");
    use.setAttribute("href", `#${symbol}`);
    svg.append(use);
    return svg;
  }

  function soundSetting() {
    $("sound").setAttribute("aria-pressed", String(sound));
    $("sound").setAttribute("aria-label", sound ? "关闭音效" : "开启音效");
    $("sound-icon").setAttribute("href", sound ? "#sound-on" : "#sound-off");
  }

  function playTone(kind) {
    if (!sound || !window.AudioContext) return;
    try {
      audioContext ??= new AudioContext();
      if (audioContext.state === "suspended") void audioContext.resume().catch(() => {});
      const notes = { pick: [390], match: [523, 659, 784], win: [523, 659, 784, 1047], lost: [280, 196], undo: [440, 330], shuffle: [330, 440, 390], revive: [392, 523, 784] }[kind];
      notes.forEach((note, i) => {
        const start = audioContext.currentTime + i * .085;
        const osc = audioContext.createOscillator();
        const gain = audioContext.createGain();
        osc.type = "sine";
        osc.frequency.value = note;
        gain.gain.setValueAtTime(.001, start);
        gain.gain.exponentialRampToValueAtTime(.12, start + .015);
        gain.gain.exponentialRampToValueAtTime(.001, start + .17);
        osc.connect(gain).connect(audioContext.destination);
        osc.start(start);
        osc.stop(start + .18);
      });
    } catch {}
  }

  function paintLevels() {
    levelButtons.forEach((button, level) => {
      if (state.level === level) button.setAttribute("aria-current", "step");
      else button.removeAttribute("aria-current");
      const status = levelStatuses[level];
      if (level === 1 && !cleared[0]) {
        button.disabled = true;
        status.setAttribute("aria-label", "未解锁");
        status.replaceChildren(graphic("lock", "0 0 24 24"));
      } else {
        button.disabled = false;
        status.removeAttribute("aria-label");
        status.textContent = state.level === level && state.status === "playing" ? "进行中" : cleared[level] ? "已通关" : "可挑战";
      }
    });
  }

  function setFace(button, tile) {
    const food = state.faces[tile.kind];
    button.setAttribute("aria-label", food.name);
    button.replaceChildren(graphic(food.icon, "0 0 64 64"));
  }

  function paintReserve() {
    $("revive-shelf").hidden = !state.reserve.length;
    $("revive-status").textContent = state.reviveUsed ? "复活已用" : "自动复活 ×1";
    $("revive-status").classList.toggle("spent", state.reviveUsed);
    const key = state.reserve.map(tile => tile.id).join(",");
    if (reserve.dataset.ids !== key) {
      reserve.dataset.ids = key;
      reserve.replaceChildren(...state.reserve.map(tile => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "tray-tile";
        button.dataset.id = tile.id;
        setFace(button, tile);
        return button;
      }));
    }
    for (const button of reserve.children) button.disabled = state.status !== "playing";
  }

  function refresh() {
    for (const tile of state.tiles) {
      const button = buttons[tile.id];
      button.hidden = !state.remaining.has(tile.id);
      button.disabled = state.status !== "playing" || !isOpen(tile, state.remaining);
    }
    paintReserve();
    shuffle.disabled = !canShuffle(state);
    shuffle.querySelector(".power-count").textContent = state.shuffleUsed ? "0" : "1";
    $("remaining").textContent = state.remaining.size + state.reserve.length;
    $("undo").disabled = !state.snapshot || state.undoUsed || state.status === "won";
    $("undo").textContent = state.undoUsed ? "撤回已用" : "撤回一步";
    $("undo").prepend(graphic("icon-undo", "0 0 24 24"));
    $("next").hidden = !(state.status === "won" && state.level === 0);
    completed.hidden = !(state.status === "won" && state.level === 1);
    paintLevels();
  }

  function paintTray(tiles) {
    slots.forEach((slot, i) => {
      const tile = tiles[i];
      const food = tile && state.faces[tile.kind];
      slot.setAttribute("aria-label", food ? food.name : "空格");
      if (slot.dataset.tile !== String(tile?.id ?? "")) {
        slot.replaceChildren();
        slot.dataset.tile = tile?.id ?? "";
        if (food) {
          const face = document.createElement("span");
          face.className = "tray-tile";
          face.append(graphic(food.icon, "0 0 64 64"));
          slot.append(face);
        }
      }
    });
    $("tray-count").textContent = `${tiles.length} / ${trayLimit}`;
    tray.dataset.pressure = tiles.length >= 6 ? "high" : "normal";
  }

  function resetTray() {
    traySequence++;
    pendingMatch = null;
    for (const animation of tray.getAnimations({ subtree: true })) animation.cancel();
    paintTray(state.tray);
  }

  window.render_game_to_text = () => JSON.stringify({
    view: !loom.hidden ? loomPage : document.body.classList.contains("home-mode") ? "home" : "game",
    stampCount: stamps.size, stage: state.stage === null ? null : state.stage+1,
    menuOpen: gameMenu.open,
    level: state.level + 1, format: layouts[state.variant].name, status: state.status, sound,
    hard: state.hard, choices: choice.open ? [...pickList.children].map(card => card.textContent) : [],
    tray: slots.map(slot => slot.getAttribute("aria-label")),
    matching: Boolean(pendingMatch), reserve: state.reserve.map(tile => state.faces[tile.kind].name),
    remaining: state.remaining.size, collected: days.size + stamps.size, total: totalEggs,
    coordinates: "board origin top left, x right, y down",
    available: state.tiles.filter(t => isOpen(t, state.remaining)).map(t => [t.id, state.faces[t.kind].name, t.x, t.y]),
  });

  // Keep accepting quick taps while a triple lands. Only its visual update
  // waits for the preceding triple, never the board or the game rules.
  async function presentMove(move, source) {
    const sequence = traySequence;
    const after = [...state.tray];
    const status = state.status;
    const soundOnPick = sound;
    const previous = pendingMatch;
    if (previous) await previous;
    if (sequence !== traySequence) return;
    paintTray(move.landing ?? after);
    const face = slots[move.index].firstElementChild;
    if (move.matched) {
      // Rapid picks may leave the first two tiles halfway through settling.
      for (const animation of tray.getAnimations({ subtree: true })) animation.finish();
      const dest = face.getBoundingClientRect();
      if (!reduceMotion.matches) {
        const dx = source.left + source.width / 2 - dest.left - dest.width / 2;
        const dy = source.top + source.height / 2 - dest.top - dest.height / 2;
        const flight = face.animate([
          { transform: `translate(${dx}px, ${dy}px) scale(1.12)` },
          { transform: "translate(0,0) scale(1)" },
        ], { duration: 175, easing: "ease-out" });
        await flight.finished.catch(() => {});
      }
      if (sequence !== traySequence) return;
      if (soundOnPick) playTone(status === "won" ? "win" : "match");
      if (!reduceMotion.matches) {
        const trio = slots.slice(move.index - 2, move.index + 1);
        const pop = trio.map(slot => slot.firstElementChild.animate([
          { transform: "scale(1)" }, { transform: "scale(1.12)", offset: .36, background: "#ffe28d" },
          { transform: "scale(.55)", opacity: 0 },
        ], { duration: 145, easing: "ease-in" }).finished);
        await Promise.allSettled(pop);
      }
      if (sequence !== traySequence) return;
      paintTray(after);
    } else if (move.revived) {
      if (soundOnPick) playTone("revive");
    } else if (status === "playing") {
      face.classList.add("new");
      const settle = face.getAnimations()[0];
      if (settle) await settle.finished.catch(() => {});
      if (sequence === traySequence && face.isConnected && soundOnPick && !pendingMatch) playTone("pick");
    }
    if (status !== "playing") {
      refresh();
      finish(move.day);
    }
  }

  let touchInput = false;
  document.addEventListener("pointerdown", event => { touchInput = event.pointerType === "touch"; });
  document.addEventListener("keydown", () => { touchInput = false; });

  function focusTile() {
    if (touchInput) return;
    const next = buttons.find(button => !button.hidden && !button.disabled) ?? reserve.firstElementChild;
    next?.focus({ preventScroll: true });
  }

  function replay() {
    setLevel(state.level, true, state.hard, state.stage);
  }

  function setLevel(level, moveFocus = false, hard = false, stage = null) {
    state = newGame(level, stage === null ? undefined : stage % 2, hard, stage);
    board.classList.remove("shuffled");
    const boardHeight = boardHeights[level];
    document.body.classList.toggle("challenge", level === 1);
    const layout = layouts[state.variant];
    $("level-two").querySelector("small").textContent = level === 1
      ? `${hard ? "困难模式" : "普通模式"} · ${state.tiles.length} 张`
      : "双棋盘随机挑战 · 294 张";
    $("layout-name").textContent = level === 1 ? `第二关 · ${layout.name}` : "本局菜单";
    board.setAttribute("aria-label", layout.name + "牌堆");
    board.style.aspectRatio = `500 / ${boardHeight}`;
    $("level-title").textContent = hard ? "困难模式" : levelNames[level];
    document.querySelector(".level-card").hidden = stage !== null;
    $("silk-target").hidden = stage === null;
    completed.querySelector("strong").textContent = stage === null ? "两关都通关了！" : "本关已盖章";
    $("view-basket").textContent = stage === null ? "查看蛋筐" : "查看邮册";
    if (stage !== null) {
      const entry = silk.entries[stage];
      $("layout-name").textContent = `民族蛋锦 · 第 ${entry.id} 关`;
      $("level-title").textContent = silk.spec(stage).name + " · " + entry.name;
      $("target-egg").src = silk.portrait(stage);
      $("target-name").textContent = entry.name + "蛋";
      $("target-note").textContent = stamps.has(entry.id) ? "邮册已盖章 · 可重玩" : "首通入册 · 拼亮一格";
    }
    buttons = state.tiles.map((tile) => {
      const button = document.createElement("button");
      button.className = "tile";
      button.type = "button";
      setFace(button, tile);
      button.dataset.id = tile.id;
      button.style.setProperty("--x", `${tile.x / 5}%`);
      button.style.setProperty("--y", `${tile.y / boardHeight * 100}%`);
      button.style.setProperty("--z", tile.layer + 1);
      return button;
    });
    board.replaceChildren(...buttons);
    resetTray();
    refresh();
    $("announcement").textContent = `${$("level-title").textContent}，${layout.name}，共 ${state.remaining.size} 张牌。`;
    if (moveFocus) focusTile();
  }

  function showDialog({ title, copy, icon = "egg", primary, onPrimary, secondary, onSecondary, modes = false }) {
    $("dialog-title").textContent = title;
    $("dialog-copy").textContent = copy;
    $("dialog-icon").setAttribute("href", `#${icon}`);
    $("dialog-primary").textContent = primary;
    $("dialog-hard").hidden = !modes;
    $("dialog-secondary").hidden = !secondary;
    $("dialog-secondary").textContent = secondary ?? "";
    primaryAction = onPrimary;
    secondaryAction = onSecondary;
    if (!dialog.open) dialog.showModal();
    $("dialog-primary").focus();
  }

  function undo() {
    const id = state.snapshot?.id;
    if (!undoMove(state)) return;
    resetTray();
    refresh();
    playTone("undo");
    $("announcement").textContent = "已撤回上一步。";
    const restored = state.remaining.has(id) ? buttons[id] : reserve.querySelector(`[data-id="${id}"]`);
    if (!touchInput) restored.focus({ preventScroll: true });
  }

  function chooseMode() {
    loadBasket();
    const copy = days.size === eggCollection.length ? "每日系列已集齐，两种模式都可以继续挑战。" :
      days.has(localDay()) ? "今日奖励已领取，两种模式都可以继续挑战。" :
      "每日首通只领一枚蛋。普通随机获得，困难可从三枚新蛋中挑一枚。";
    showDialog({ title: "第一关通关！", copy, modes: true, primary: "挑战第二关 →", onPrimary: () => setLevel(1, true), secondary: "再玩一次", onSecondary: () => setLevel(0, true) });
  }

  function finish(today) {
    if (state.status === "won") {
      if (state.stage !== null) showStamp(state.stage, true, state.firstStamp);
      else if (state.level === 0) chooseMode();
      else resolveReward(today, state.hard);
    } else {
      playTone("lost");
      const canUndo = Boolean(state.snapshot && !state.undoUsed);
      showDialog({ title: "暂存槽满啦", copy: `本局复活已用，还差 ${state.remaining.size + state.reserve.length + state.tray.length} 张牌清桌。`, icon: "tea", primary: "重开本关", onPrimary: replay, secondary: canUndo ? "撤回最后一步" : null, onSecondary: undo });
    }
  }

  for (let i = 0; i < trayLimit; i++) {
    const slot = document.createElement("div");
    slot.className = "tray-slot";
    slot.setAttribute("role", "img");
    slot.dataset.tile = "";
    slots.push(slot);
    tray.append(slot);
  }

  function pick(event) {
    const button = event.target.closest("button[data-id]");
    if (!button || button.disabled || button.hidden) return;
    const source = button.getBoundingClientRect();
    const move = takeTile(state, Number(button.dataset.id));
    if (!move) return;
    if (state.status === "won") {
      move.day = localDay();
      if (state.stage !== null) {
        loadStamps();
        state.firstStamp = addStamp(state.stage + 1, move.day);
        $("target-note").textContent = "邮册已盖章 · 可重玩";
        paintBasket();
        if (state.firstStamp && !temporaryStamps) queueCloudSync();
      } else cleared[state.level] = true;
    }
    if (state.status === "playing") refresh();
    else button.hidden = true;
    $("announcement").textContent = move.revived ? "已自动复活，左侧三张牌移到下方，暂存槽还剩三格。" :
      move.matched ? `消除了三张${state.faces[move.tile.kind].name}。` : `暂存槽已用 ${state.tray.length} 格。`;
    const shown = presentMove(move, source);
    if (move.matched) {
      pendingMatch = shown;
      shown.then(() => { if (pendingMatch === shown) pendingMatch = null; });
    }
    if (event.detail === 0 && state.status === "playing") focusTile();
  }

  board.addEventListener("click", pick);
  reserve.addEventListener("click", pick);
  shuffle.addEventListener("click", () => {
    if (!shuffleBoard(state)) return;
    for (const id of state.remaining) setFace(buttons[id], state.tiles[id]);
    board.classList.add("shuffled");
    refresh();
    playTone("shuffle");
    $("announcement").textContent = "已打乱剩余牌堆。";
    focusTile();
  });

  $("basket").addEventListener("click", openBasket);
  $("view-basket").addEventListener("click", () => state.stage === null ? openBasket() : openLoom("album",state.stage));
  $("basket-close").addEventListener("click", () => collection.close());
  $("basket-play").addEventListener("click", () => {
    collection.close();
    if (!loom.hidden) return;
    if (document.body.classList.contains("home-mode")) {
      enterGame();
      return;
    }
    if (state.level === 1 && state.status === "won") replay();
  });
  $("basket-home").addEventListener("click", () => {
    collection.close();
    setLevel(0, true);
  });
  $("reward-confirm").addEventListener("click", () => {
    reward.close();
    openBasket();
  });
  $("basket-sync").addEventListener("click", openCloudDialog);
  $("sync-close").addEventListener("click", () => syncDialog.close());
  $("sync-save").addEventListener("click", saveCloudToken);
  $("sync-now").addEventListener("click", () => {
    if (!getCloudToken()) {
      cloudError = "请先粘贴 GitHub 令牌并保存。";
      paintCloud();
      syncTokenInput.focus({ preventScroll: true });
      return;
    }
    cloudSyncNow();
  });
  $("sync-clear").addEventListener("click", clearCloudToken);
  syncTokenInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
      event.preventDefault();
      saveCloudToken();
    }
  });
  syncDialog.addEventListener("close", () => { syncTokenInput.value = ""; });
  window.addEventListener("online", () => { if (getCloudToken()) cloudSyncNow(); });
  window.addEventListener("storage", event => {
    if (!event.key || event.key.startsWith(rewardPrefix) || event.key.startsWith(stampPrefix)) syncBasket();
  });
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
      syncBasket();
      if (getCloudToken()) cloudSyncNow();
    }
  });
  function scheduleMidnight() {
    const midnight = new Date();
    midnight.setHours(24, 0, 0, 0);
    setTimeout(() => {
      syncBasket();
      scheduleMidnight();
    }, midnight.getTime() - Date.now());
  }
  syncBasket();
  scheduleMidnight();
  $("undo").addEventListener("click", undo);
  $("restart").addEventListener("click", replay);
  $("next").addEventListener("click", chooseMode);
  $("dialog-hard").addEventListener("click", () => { dialog.close(); setLevel(1, true, true); });
  choice.addEventListener("cancel", event => event.preventDefault());
  levelButtons.forEach((button, level) => button.addEventListener("click", () => { if (state.level !== level) setLevel(level, true); }));
  $("help").addEventListener("click", showHelpDialog);
  $("sound").addEventListener("click", () => {
    sound = !sound;
    try { localStorage.setItem("eggs-sound", sound ? "on" : "off"); } catch {}
    soundSetting();
    if (sound) playTone("pick");
  });
  $("dialog-close").addEventListener("click", () => dialog.close());
  $("dialog-primary").addEventListener("click", () => { dialog.close(); primaryAction?.(); });
  $("dialog-secondary").addEventListener("click", () => { dialog.close(); secondaryAction?.(); });
  dialog.addEventListener("close", () => {
    if (document.activeElement === document.body) (state.status === "won" && state.level === 0 ? $("next") : $("restart")).focus({ preventScroll: true });
  });

  // 主页：按钮全部用事件委托绑定，桌面版与手机版共用同一套动作。
  homeView.addEventListener("click", event => {
    const trigger = event.target.closest("[data-home-action]");
    if (!trigger || !homeView.contains(trigger)) return;
    if (trigger.tagName === "A") event.preventDefault();
    const action = trigger.dataset.homeAction;
    setMobileMenu(false);
    if (action === "home") {
      window.scrollTo(0, 0);
    } else if (action === "play") {
      enterGame();
    } else if (action === "first") {
      enterGame(0);
    } else if (action === "brocade") {
      openLoom();
    } else if (action === "basket") {
      openBasket();
    } else if (action === "help") {
      showHelpDialog();
    }
  });
  homeMenuButton.addEventListener("click", () => setMobileMenu(homeMobileMenu.hidden));
  document.addEventListener("click", event => {
    if (homeMobileMenu.hidden) return;
    if (homeMobileMenu.contains(event.target) || homeMenuButton.contains(event.target)) return;
    setMobileMenu(false);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !homeMobileMenu.hidden) {
      setMobileMenu(false);
      homeMenuButton.focus({ preventScroll: true });
    }
  });
  $("brand-home").addEventListener("click", openHome);
  $("game-menu").addEventListener("click", () => {
    const first = state.level === 0;
    $("game-menu-title").textContent = state.stage !== null ? "民族蛋锦" : first ? "第一关菜单" : "第二关菜单";
    $("menu-first").hidden = first || state.stage !== null;
    $("menu-loom").hidden = state.stage === null;
    $("menu-restart").textContent = first ? "重开第一关" : "重开";
    gameMenu.showModal();
  });
  $("menu-close").addEventListener("click", () => gameMenu.close());
  $("menu-home").addEventListener("click", () => { gameMenu.close(); openHome(); });
  $("menu-first").addEventListener("click", () => { gameMenu.close(); enterGame(0); });
  $("menu-restart").addEventListener("click", () => { gameMenu.close(); replay(); });
  window.addEventListener("resize", fitHomeStage);
  fitHomeStage();
  soundSetting();
  setLevel(0);
  const today = localDay();
  const pending = pendingChoices(today);
  if (!days.has(today) && pending.length) showChoices(today, pending);
  paintCloud();
  if (getCloudToken()) cloudSyncNow();
  window.setInterval(() => {
    if (!document.hidden && getCloudToken()) cloudSyncNow();
  }, 300000);
  if (/MicroMessenger|QQ\//i.test(navigator.userAgent)) $("browser-warning").hidden = false;
}

if (typeof document !== "undefined") startApp();
if (typeof module !== "undefined") module.exports = {
  createLevel, isOpen, newGame, takeTile, undoMove, shuffleBoard,
  readBasket, readCloudSave, mergeCloudSave, cloudErrorText,
  getCloudToken, setCloudToken, getCloudGistId, setCloudGistId,
  githubRequest, findCloudGist,
};

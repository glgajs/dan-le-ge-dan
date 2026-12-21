"use strict";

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
  { name: "早餐牌桌", faces: foods, seed: 2 },
  { name: "家务日常", faces: household, seed: 26 },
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

function addBottomFans(layers) {
  for (let i = 0; i < 11; i++) {
    layers[i].push([14 + i * 9, 570], [422 - i * 9, 570]);
  }
  return layers;
}

function householdPositions() {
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
  return addBottomFans(layers);
}

function positions(level, variant = 0) {
  if (level === 0) return [
    [[84, 34], [152, 34], [220, 34], [288, 34], [84, 102], [152, 102], [220, 102], [288, 102], [356, 102], [152, 170], [220, 170], [288, 170]],
    [[118, 55], [254, 55], [186, 123], [322, 123], [118, 191], [254, 191]],
  ];
  if (variant === 1) return householdPositions();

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
  return addBottomFans(layers);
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

function createLevel(level, variant = 0) {
  const tiles = [];
  for (const [layer, coords] of positions(level, variant).entries()) {
    for (const [x, y] of coords) tiles.push({ id: tiles.length, x, y, layer, kind: -1, blockedBy: [] });
  }
  for (const tile of tiles) {
    tile.blockedBy = tiles.filter((above) => above.layer > tile.layer && overlaps(tile, above)).map((above) => above.id);
  }

  // Deal the faces along a legal removal order, so each fixed board has a solution.
  const random = randomFrom(level === 0 ? 73 : layouts[variant].seed);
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
    : challengeDeal(tiles.length, random, layouts[variant].faces.length);
  solution.forEach((id, index) => { tiles[id].kind = deal[index]; });
  return { tiles, solution };
}

function newGame(level, variant = level === 1 ? Math.floor(Math.random() * layouts.length) : 0) {
  const { tiles } = createLevel(level, variant);
  return {
    level, variant, faces: layouts[variant].faces, tiles, remaining: new Set(tiles.map(tile => tile.id)), tray: [], reserve: [],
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

function drawDailyEgg(days, today) {
  if (days.has(today)) return null;
  const owned = new Set(days.values());
  const pool = eggCollection.filter(egg => !owned.has(egg));
  return pool.length ? pool[Math.floor(Math.random() * pool.length)] : null;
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
  return { app: "dan-le-ge-dan", version: 1, updatedAt: new Date().toISOString(), days };
}

function mergeCloudSave(days) {
  if (!days || typeof days !== "object") return false;
  let merged = false;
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

  function paintBasket() {
    const today = days.get(localDay());
    const complete = days.size === eggCollection.length;
    const entries = [...days].sort(([a], [b]) => b.localeCompare(a));
    $("basket-count").textContent = days.size;
    $("daily-status").textContent = complete ? "全套鸡蛋已集齐！" :
      today ? `今日已获得「${today.name}」` : "每日首通第二关，随机获得 1 枚新蛋";
    $("basket-contents").textContent = `${complete ? "已集齐" : "已收集"} ${days.size} / ${eggCollection.length}`;
    $("basket-status").textContent = complete ? "全套到齐，满满一筐！" :
      today ? `今日获得「${today.name}」，明天再来吧！` : "每天首次通关第二关，随机获得一枚未收集的蛋。";
    $("basket-warning").hidden = !temporary;
    $("completed").querySelector("img").src = (today ?? entries[0]?.[1] ?? eggCollection[0]).src;
    basketEggs.replaceChildren();
    const gallery = $("basket-gallery");
    gallery.hidden = !days.size;
    gallery.replaceChildren();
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
      if (egg.motto) card.title = egg.motto;
      gallery.append(card);
    });
  }

  function loadBasket() {
    if (!temporary) {
      try { days = readBasket(); } catch { temporary = true; }
    }
  }

  function syncBasket() {
    loadBasket();
    paintBasket();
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
      if (remote && remote.days && mergeCloudSave(remote.days)) syncBasket();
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

  function awardDailyEgg(today) {
    loadBasket();
    const egg = drawDailyEgg(days, today);
    if (!egg) {
      paintBasket();
      return false;
    }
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
      days.size === eggCollection.length ? "恭喜你，已集齐全套鸡蛋！" : `已放入蛋筐 · ${days.size} / ${eggCollection.length}`;
    if (!temporary) queueCloudSync();
    return true;
  }

  function openBasket() {
    syncBasket();
    if (getCloudToken()) cloudSyncNow();
    const completed = state.level === 1 && state.status === "won";
    $("basket-play").textContent = completed ? "再挑战一次" : "返回游戏";
    $("basket-home").hidden = !completed;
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
    $("completed").hidden = !(state.status === "won" && state.level === 1);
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
    level: state.level + 1, format: layouts[state.variant].name, status: state.status, sound,
    tray: slots.map(slot => slot.getAttribute("aria-label")),
    matching: Boolean(pendingMatch), reserve: state.reserve.map(tile => state.faces[tile.kind].name),
    remaining: state.remaining.size, collected: days.size, total: eggCollection.length,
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

  function focusTile() {
    const next = buttons.find(button => !button.hidden && !button.disabled) ?? reserve.firstElementChild;
    next?.focus({ preventScroll: true });
  }

  function setLevel(level, moveFocus = false) {
    state = newGame(level);
    board.classList.remove("shuffled");
    const boardHeight = boardHeights[level];
    document.body.classList.toggle("challenge", level === 1);
    const layout = layouts[state.variant];
    $("layout-name").textContent = level === 1 ? `第二关 · ${layout.name}` : "本局菜单";
    board.setAttribute("aria-label", layout.name + "牌堆");
    board.style.aspectRatio = `500 / ${boardHeight}`;
    $("level-title").textContent = levelNames[level];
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
    $("announcement").textContent = `${levelNames[level]}，${layout.name}，共 ${state.remaining.size} 张牌。`;
    if (moveFocus) focusTile();
  }

  function showDialog({ title, copy, icon = "egg", primary, onPrimary, secondary, onSecondary }) {
    $("dialog-title").textContent = title;
    $("dialog-copy").textContent = copy;
    $("dialog-icon").setAttribute("href", `#${icon}`);
    $("dialog-primary").textContent = primary;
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
    restored.focus({ preventScroll: true });
  }

  async function finish(today) {
    if (state.status === "won") {
      if (state.level === 0) {
        showDialog({ title: "第一关通关！", copy: "热身完毕，下一桌的牌叠得更高。", primary: "挑战第二关 →", onPrimary: () => setLevel(1, true), secondary: "再玩一次", onSecondary: () => setLevel(0, true) });
        return;
      }
      const wonGame = state;
      // Serialize draws from multiple tabs where Web Locks are supported.
      const awarded = navigator.locks
        ? await navigator.locks.request("eggs:draw", () => awardDailyEgg(today)).catch(() => awardDailyEgg(today))
        : awardDailyEgg(today);
      if (state !== wonGame) return;
      if (awarded) reward.showModal();
      else showDialog({
        title: "两关都通关了！",
        copy: days.size === eggCollection.length ? "全套鸡蛋已集齐，可以去蛋筐查看收藏。" : "今日首通奖励已放入蛋筐，明天再来领新蛋吧！",
        icon: "tart", primary: "再挑战一次", onPrimary: () => setLevel(1, true),
        secondary: "查看蛋筐", onSecondary: openBasket,
      });
    } else {
      playTone("lost");
      const canUndo = Boolean(state.snapshot && !state.undoUsed);
      showDialog({ title: "暂存槽满啦", copy: `本局复活已用，还差 ${state.remaining.size + state.reserve.length + state.tray.length} 张牌清桌。`, icon: "tea", primary: "重开本关", onPrimary: () => setLevel(state.level, true), secondary: canUndo ? "撤回最后一步" : null, onSecondary: undo });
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
      cleared[state.level] = true;
      move.day = localDay();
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
  $("view-basket").addEventListener("click", openBasket);
  $("basket-close").addEventListener("click", () => collection.close());
  $("basket-play").addEventListener("click", () => {
    collection.close();
    if (state.level === 1 && state.status === "won") setLevel(1, true);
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
    if (!event.key || event.key.startsWith(rewardPrefix)) syncBasket();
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
  $("restart").addEventListener("click", () => setLevel(state.level, true));
  $("next").addEventListener("click", () => setLevel(1, true));
  levelButtons.forEach((button, level) => button.addEventListener("click", () => { if (state.level !== level) setLevel(level, true); }));
  $("help").addEventListener("click", () => showDialog({ title: "怎么玩？", copy: "第二关每次开局随机抽取「早餐牌桌」或「家务日常」。点击没被压住的牌，凑齐 3 张相同牌自动消除。洗牌、撤回各一次。首次满槽自动移出左侧 3 张，可随时点回。再次满槽就失败，消完所有牌即可通关。", primary: "知道了" }));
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
  soundSetting();
  setLevel(0);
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

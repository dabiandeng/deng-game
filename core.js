const stages = [
  ['沉睡的便便', 750, '「……呼……」', '捏醒他，问问他去不去小卖部。'],
  ['大便邓', 26000, '「你大粪吧！」', '他睁开了眼睛，又把手机举了起来。'],
  ['邓帝', 880000, '「朕，不去。」', '他从床上坐了起来。床变成了王座。'],
  ['粑粑柑灵魂形态', 30000000, '「吃大便！」', '肉身已醒，灵魂还在赖床。']
];
const upgrades = [
  ['捏捏便', '最原始的生产方式。', 'hand', 0, 10, 1, 0],
  ['召唤高玉米', '可靠的革命战友。', 'corn', 0, 18, 0, 2],
  ['双手捏捏', '人类有两只手并非偶然。', 'double', 0, 150, 0, 0],
  ['阿森纳夺冠假新闻', '他似乎有些坐不住了。', 'cup', 1, 350, 7, 10],
  ['C罗集锦', '迫使他起身关闭视频。', 'play', 1, 480, 0, 40],
  ['大便战车', '三人搭肩，势不可挡。', 'cart', 2, 8500, 180, 400],
  ['全自动捏捏机', '工业革命终于有了意义。', 'gear', 2, 16000, 0, 1250],
  ['戴森球', '太阳的能量不再被浪费。', 'sun', 3, 270000, 0, 30000],
  ['因果律捏捏', '在他出生之前就已捏过。', 'time', 3, 410000, 7500, 16000]
];
const events = [
  ['你大粪吧！', '全部收益减半', 5], ['拉大便了。', '自动收益 ×3', 8],
  ['捏捏。', '点击收益 ×20', 4], ['我要减肥。', '减肥进度', 7], ['切尔西进球！', '恢复 2% 惰性', 4]
];
function fresh() {
  return {stage:0, hp:stages[0][1], coins:0, levels:upgrades.map(()=>0), elapsed:0,
    taps:0, effect:-1, remaining:0, next:25, ending:0};
}
function cost(state, index) {
  return Math.ceil(upgrades[index][4] * (index === 2 ? 35 : 1.74) ** state.levels[index]);
}
function buy(state, index) {
  const price = cost(state,index);
  if (state.ending || upgrades[index][3] > state.stage || state.coins < price) return;
  state.coins -= price;
  state.levels[index]++;
  return true;
}
function rates(state) {
  let click = 1, auto = 0;
  state.levels.forEach((level,index) => {
    click += level * upgrades[index][5];
    auto += level * upgrades[index][6];
  });
  const factor = state.effect === 0 ? 0.5 : 1;
  return [click * 2 ** state.levels[2] * factor * (state.effect === 2 ? 20 : 1),
    auto * factor * (state.effect === 1 ? 3 : 1)];
}
function produce(state, amount) {
  if (state.ending) return;
  state.coins += amount;
  state.hp -= amount;
  if (state.hp > 0) return;
  state.effect = -1;
  state.remaining = 0;
  state.next = 22;
  if (state.stage === 3) {
    state.ending = 1;
    state.hp = 0;
  } else state.hp = stages[++state.stage][1];
}
function tick(state, seconds, random = Math.random) {
  if (!state.taps || state.ending) return;
  state.elapsed += seconds;
  state.next -= seconds;
  state.remaining -= seconds;
  if (state.remaining <= 0) state.effect = -1;
  if (state.next <= 0) {
    state.effect = Math.floor(random()*events.length);
    state.next = 24 + 10*random();
    state.remaining = events[state.effect][2];
    const max = stages[state.stage][1];
    if (state.effect === 4) state.hp = Math.min(max,state.hp+max*.02);
  }
  produce(state,rates(state)[1]*seconds);
}

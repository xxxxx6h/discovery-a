'use strict';

const interests = ['休闲解压','烧脑解谜','动作冒险','模拟经营','音乐节奏','创意绘画'];
// 每项有一个主要兴趣，可以另外命中一个次要兴趣。
const catalog = [
  {name:'果冻弹弹岛', tier:0, tags:[0], time:'每局 2 分钟', preview:'蓄力跳到下一座岛', pitch:'松开手指，让软乎乎的果冻跳到下一座浮岛。',
   why:'一根手指就能玩', steps:['按住屏幕蓄力，松手让果冻起跳。','落在花朵上就能再跳一次，看看能越过几座岛。']},
  {name:'方块回廊', tier:1, tags:[1], time:'每关 5 分钟', preview:'转动方块，接通楼梯', pitch:'转动悬在空中的方块，把断开的楼梯拼成一条路。',
   why:'不限时的空间谜题', steps:['滑动方块，观察不同角度下的楼梯。','让相同颜色的台阶连起来，走到星星所在的出口。']},
  {name:'星轨骑士', tier:0, tags:[2,1], time:'每局 4 分钟', preview:'换轨道，挥剑击碎陨石', pitch:'挥剑穿过流星雨，在星球间找出安全的落脚点。',
   why:'短局闯关，节奏紧凑', steps:['左右滑动切换轨道，点按挥剑击碎陨石。','观察星门的颜色顺序，依次点亮三座星门。']},
  {name:'猫咪面包房', tier:1, tags:[3,0], time:'每天约 6 分钟', preview:'和小猫烤出第一炉面包', pitch:'和小橘猫一起开店，把第一炉面包卖给街坊。',
   why:'慢慢经营一家小店', steps:['按客人的口味揉面、放馅，等面包出炉。','用赚到的鱼干换新烤箱，慢慢扩大小店。']},
  {name:'节拍电台', tier:0, tags:[4,2], time:'每曲 3 分钟', preview:'踩准鼓点，点亮街灯', pitch:'跟着鼓点敲击唱片，让整座城市的灯光亮起来。',
   why:'漏拍也能继续玩', steps:['看准音符落到圆环的时机，轻点或长按。','连续命中就能点亮街灯，漏拍后也可以接着玩。']},
  {name:'涂鸦明信片', tier:1, tags:[5,0], time:'每张约 3 分钟', preview:'画下风景，贴上邮票', pitch:'用手绘线条和几枚小贴纸，拼出一张旅行明信片。',
   why:'有贴纸，零基础可画', steps:['选一张底纸，用手指画出沿途的风景。','拖动邮票和贴纸，写上一句想留下的话。'], tool:true}
];
const paths = {
  next:'M9 6l6 6-6 6', back:'M15 5l-7 7 7 7', arrow:'M4 12h16m-7-7 7 7-7 7',
  tick:'M5 12l4.5 4.5L19 7', close:'M6 6l12 12M6 18 18 6',
  adjust:'M3 7h3m4 0h11M3 17h10m4 0h4M10 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0ZM17 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z',
  hide:'M3 3l18 18M9 5.5Q16 3 22 12q-1 2-3 4M6 7Q3 9 2 12q6 10 15 6M9 10a3.5 3.5 0 0 0 5 5',
  info:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 11v5M12 8h.01',
  hot:'M12 2c1 5-4 5-4 10-2-1-2-3-2-3s-5 8 3 12q-1-4 4-7-1 3 2 7c8-4 5-13-3-19Z',
  gem:'M2 9l5-6h10l5 6-10 12Zm0 0h20M12 21 8 9l4-6 4 6-4 12',
  clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 7v5l3 2',
  spark:'M10 3Q9 12 2 13q7 1 8 9 2-8 9-9-7-1-9-10ZM19 2v6m-3-3h6',
  play:'M6 4v16l13-8Z'
};
const icon = name => `<svg aria-hidden="true" class="icon" viewBox="0 0 24 24" fill="${name==='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`;
const app = document.querySelector('#app');
const toast = document.querySelector('#toast');
const sheet = document.querySelector('dialog');
const statusBox = document.querySelector('#status');
document.querySelector('.scenery').innerHTML = art.star+art.spark+art.logo+art.spark;

let prefs = new Set(), draft = new Set(), hidden = new Map();
const fewer = new Set();
const reasons = ['不喜欢这款','已玩过','少看此类'];
const lowered = i => catalog[i].tags.find(t=>fewer.has(t));
const feedbackCount = () => hidden.size + fewer.size;
let page = 'welcome', current = 0, filter = -1, scrollYList = 0, returnFocus = '', afterBack;
const tiers = ['热门','小众'];
const typeOf = item => item.tool?'应用':'小游戏';
const backBtn = label => `<button class="round" data-act="back" aria-label="${label}">${icon('back')}</button>`;
const tierLabel = t => `<span class="badge tier${t}">${icon(t?'gem':'hot')}${tiers[t]}</span>`;
const brand = `<div class="brand">${art.logo}<b>玩点</b></div>`;
const announce = msg => { statusBox.textContent = msg; };
const primary = (act, label, glyph='arrow') => `<button class="primary" data-act="${act}"><span>${label}</span>${icon(glyph)}</button>`;

function choose(edit) {
  draft = new Set(prefs);
  return `<section class="page choose">
    <header>${edit ? backBtn('取消修改，返回发现') : brand}
      <button class="link" data-act="${edit?'clear':'skip'}">${edit?'清空选择':'跳过'+icon('next')}</button>
    </header>
    <div class="intro"><h1>${edit?'调整兴趣偏好':'想玩点什么？'}</h1>
      <p>${edit?'喜欢的类型会优先展示':'选出喜欢的类型，可多选'}</p>${art.mascot}</div>
    <div class="options" role="group" aria-label="兴趣类型，多选">
      ${interests.map((label,i)=>`<button class="option hue${i}" data-act="pick" data-id="${i}" aria-pressed="${draft.has(i)}">
        <span class="check">${icon('tick')}</span>${art.sticker(i)}<strong>${label}</strong></button>`).join('')}
    </div>
    <div class="choice-foot">${primary('apply',edit?'保存偏好':'去发现',edit?'tick':'arrow')}
      <p id="hint" aria-live="polite">${hint(edit)}</p></div>
  </section>`;
}
function hint(edit) {
  if (draft.size) return '已选 '+draft.size+' 项，'+(edit?'保存后更新排序':'之后可随时调整偏好');
  return edit?'清空兴趣不会清除「我的反馈」':'不选也能逛，热门和小众都会有';
}
function match(id) { return catalog[id].tags.filter(t=>prefs.has(t)); }
function reason(i) {
  const tag = lowered(i);
  if(tag!==undefined) return '少看'+interests[tag]+'，排在末组';
  const hit = match(i)[0];
  if(hit!==undefined) return (catalog[i].tags[0]===hit?'兴趣匹配':'相关玩法')+' · '+interests[hit];
  return (prefs.size?'换个口味':filter===-1?'默认推荐':'当前筛选')+' · '+tiers[catalog[i].tier];
}
// 主要玩法匹配、其他兴趣匹配、未匹配，各组内尽量交替取两种热度。
function ordered() {
  const visible = catalog.map((_,i)=>i).filter(i=>!hidden.has(i)&&(filter===-1||catalog[i].tier===filter));
  const result = [];
  const rank = i => (lowered(i)===undefined?0:3) + (prefs.has(catalog[i].tags[0]) ? 0 : match(i).length ? 1 : 2);
  for (const level of [0,1,2,3,4,5]) {
    const ids = visible.filter(i=>rank(i)===level);
    const queues = tiers.map((_,t)=>ids.filter(i=>catalog[i].tier===t));
    let t = result.length ? 1-catalog[result[result.length-1]].tier : 0;
    while (queues[0].length || queues[1].length) {
      if (queues[t].length) result.push(queues[t].shift());
      t = 1-t;
    }
  }
  return result;
}
function card(i,index) {
  const item = catalog[i], lead = index===0 && lowered(i)===undefined;
  return `<article class="card ${lead?'lead':''}">
    <button class="open" data-act="open" data-id="${i}" aria-describedby="reason-${i}">
      <span class="cover">${art.cover(i)}${lead?'<span class="pick">'+art.mascot+'先试这款</span>':''}</span>
      <span class="copy">
        <span class="headline"><strong>${item.name}</strong>${tierLabel(item.tier)}</span>
        <span class="preview">${item.preview}</span>
        <span class="meta">${typeOf(item)} · ${interests[item.tags[0]]} · ${item.time}</span>
      </span>
    </button>
    <div class="controls"><span id="reason-${i}" class="reason">${icon('spark')}${reason(i)}</span>
    <button class="feedback" data-act="ask" data-id="${i}" aria-label="不感兴趣，${item.name}">不感兴趣</button></div>
  </article>`;
}
function discover() {
  const ids = ordered();
  const allGone = hidden.size===catalog.length;
  return `<section class="page discover">
    <header>${backBtn('返回兴趣选择')}<h1>发现</h1>
      <button class="link managed" data-act="hidden">我的反馈 ${feedbackCount()}</button>
      <button class="outline" data-act="edit">${icon('adjust')}偏好${prefs.size?' '+prefs.size:''}</button>
    </header>
    <button class="sort" data-act="explain">虚构数据 · 本地排序演示 ${icon('info')} 查看规则</button>
    <p class="summary">${prefs.size?'兴趣优先':'未选兴趣'} · ${filter===-1?'穿插热门和小众':'只看'+tiers[filter]}${fewer.size?' · 少看项靠后':''}</p>
    <div class="tabs" role="group" aria-label="筛选内容">${['全部',...tiers].map((t,n)=>
      `<button data-act="filter" data-id="${n-1}" aria-pressed="${filter===n-1}">${n?icon(n===1?'hot':'gem'):''}${t}</button>`).join('')}</div>
    ${ids.length ? '<div class="grid">'+ids.map(card).join('')+'</div>' :
      `<div class="empty">${art.mascot}<h2>${allGone?'内容都隐藏啦':'这类内容都隐藏啦'}</h2>
      <p>${allGone?'恢复全部 6 款内容，保留你的兴趣偏好。':'其他分类还有内容，也可以找回隐藏的'+tiers[filter]+'内容。'}</p>
      ${allGone?primary('reset','恢复全部内容和排序') : primary('showAll','查看全部分类')}
      <button class="link" data-act="hidden">管理我的反馈</button></div>`}
    <p class="disclaimer">本地演示 · 内容与热度均为虚构</p>
  </section>`;
}
function detail(i) {
  const item = catalog[i];
  const why = reason(i)+'。'+item.why+'。'+(lowered(i)!==undefined?'可在「我的反馈」恢复排序。':'');
  return `<section class="page detail">
    <header>${backBtn('返回发现')}<h1>内容详情</h1>
      <button class="link managed" data-act="ask" data-id="${i}">不感兴趣</button>
    </header>
    <div class="hero">${art.cover(i)}</div>
    <div class="name"><h2>${item.name}</h2>${tierLabel(item.tier)}</div>
    <div class="facts">${typeOf(item)}<i></i>${interests[item.tags[0]]}<i></i>${icon('clock')}${item.time}</div>
    <p class="pitch">${item.pitch}</p>
    <div class="why">${icon('spark')}<div><strong>为什么推荐</strong><p>${why}</p></div></div>
    <h3>${item.tool?'怎么用':'怎么玩'}</h3>
    <ol>${item.steps.map(step=>'<li>'+step+'</li>').join('')}</ol>
    <div class="action-foot">${primary('start','模拟开始','play')}<p>数据均为虚构，模拟开始不会启动真实${typeOf(item)}。</p></div>
  </section>`;
}
function started(i) {
  const item = catalog[i];
  return `<section class="page started">
    <header>${backBtn('返回详情')}${brand}</header>
    <div class="success">
      <div class="party">${art.party}<div>${art.cover(i)}</div><span>${icon('tick')}</span></div>
      <h1>模拟开始成功</h1>
      <p>你选择了《${item.name}》</p>
      <p>演示到这里结束，未启动真实${typeOf(item)}。</p>
    </div>
    ${primary('home','继续发现')}<button class="link" data-act="back">返回详情</button>
  </section>`;
}


function ask(i) {
  const tag = catalog[i].tags[0], label = interests[tag];
  const notes = ['只隐藏这款，其他作品不受影响','标为已玩并隐藏，仅本次有效',
    fewer.has(tag)?label+'已移至末组，可在我的反馈中恢复':label+'相关内容排到后面，仍可查看'];
  showSheet('不感兴趣',`<p>《${catalog[i].name}》</p>`+reasons.map((r,k)=>
    `<button class="choice" data-act="respond" data-id="${i}" data-kind="${k}" ${k===2&&fewer.has(tag)?'disabled':''}>
      ${r}<small>${notes[k]}</small></button>`).join('')+'<button class="link cancel" data-act="close">取消</button>');
}
function manage() {
  const entries = [...hidden].map(([i,k])=>[i,catalog[i].name,reasons[k]+' · 已隐藏']);
  for(const t of fewer) entries.push([t+catalog.length,interests[t],'少看此类 · 相关作品排在末组']);
  const body = entries.length ? '<ul>'+entries.map(([key,name,info])=>
    `<li><div><b>${name}</b><small>${info}</small></div>
    <button class="link" data-act="restore" data-id="${key}" aria-label="恢复${name}">恢复</button></li>`).join('')+'</ul>'+primary('reset','恢复全部内容和排序')
    : '<p>暂无反馈。点「不感兴趣」后，可以在这里找回作品或恢复类型排序。</p>';
  showSheet('我的反馈',body);
}
function explain() {
  showSheet('排序与热度说明',`
    <p>6 款作品、时长和热度均为虚构。热门与小众各 3 款，标签预设，不代表真实人气。仅用当前页面的选择演示排序，刷新会重置。</p>
    <p>${prefs.size?'已选'+[...prefs].map(t=>interests[t]).join('、')+'。主类型匹配优先，其次是相关玩法，最后看其他类型。':'未选兴趣，默认从热门开始。'}筛选只保留对应热度。</p>
    <p>同组尽量轮换热门和小众，新组优先选与上一款不同的热度。一类用完就补另一类，同类按示例原序。首张大图取排序第一款。</p>
    <p>不喜欢或已玩过只隐藏单款。「少看此类」按主类型标记，含该标签的所有作品单独排在末尾，组内仍按上述规则排序，不做大图推荐。</p>`);
}
function showSheet(title, body) {
  sheet.innerHTML = `<header><h2 id="sheet-title">${title}</h2><button class="round" data-act="close" aria-label="关闭">${icon('close')}</button></header>${body}`;
  if (!sheet.open) sheet.showModal();
  sheet.querySelector('button').focus();
}
function focusOn(selector) {
  const node = selector && document.querySelector(selector);
  (node || app).focus({preventScroll:true});
  if (node && (node.getBoundingClientRect().bottom>app.getBoundingClientRect().bottom ||
      node.getBoundingClientRect().top<app.getBoundingClientRect().top)) node.scrollIntoView({block:'nearest'});
}
function render(where='',top=0) {
  if (sheet.open) sheet.close();
  toast.replaceChildren();
  const titles = {welcome:'选择兴趣',edit:'调整偏好',list:'发现',detail:catalog[current].name,started:'模拟开始'};
  document.title = '玩点 · '+titles[page];
  app.innerHTML = page==='list'?discover():page==='detail'?detail(current):page==='started'?started(current):choose(page==='edit');
  app.scrollTop = top;
  focusOn(where);
}
function go(next,id=0) {
  if (page==='list') {
    scrollYList = app.scrollTop;
    returnFocus = next==='edit'?'[data-act="edit"]':'[data-act="open"][data-id="'+id+'"]';
  }
  page = next;
  current = id;
  history.pushState({page,current},'');
  render();
}
function toList(callback,depth=1) {
  afterBack = callback;
  history.go(-depth);
}
history.replaceState({page,current},'');
window.addEventListener('popstate',event=>{
  const prev = page;
  ({page,current} = event.state || {page:'welcome', current:0});
  if (page==='detail'||page==='started') {
    if (hidden.has(current)) {
      history.back();
      return;
    }
  }
  const list = page==='list';
  render(list?returnFocus:prev==='started'?'[data-act="start"]':'',list?scrollYList:0);
  const done = afterBack;
  afterBack = null;
  if (done) done();
});
function respond(i,k,keyboard) {
  const item = catalog[i], tag = item.tags[0], less = k===2;
  if(less) fewer.add(tag); else hidden.set(i,k);
  const key = less ? catalog.length+tag : i;
  const msg = less ? interests[tag]+'相关作品移至末组' :
    '《'+item.name+'》'+(k?'已玩过':'不喜欢')+'，仅隐藏这款';
  sheet.close();
  function notice() {
    toast.innerHTML = `<div><span>${msg}</span><button data-act="undo" data-id="${key}">撤销</button><button class="round" data-act="dismiss" aria-label="关闭提示">${icon('close')}</button></div>`;
    announce(msg+'，可以撤销');
    if(keyboard) toast.querySelector('button').focus();
  }
  if(page==='detail') {
    returnFocus='';
    if(less) scrollYList=0;
    toList(notice);
  } else {
    render('',less?0:app.scrollTop);
    notice();
  }
}
document.addEventListener('click',event=>{
  const btn = event.target.closest('button');
  if (!btn) return;
  const act = btn.dataset.act, i = Number(btn.dataset.id);
  switch(act) {
    case 'back': history.back(); break;
    case 'skip': draft.clear(); // 同样进入发现，忽略未提交的勾选
    case 'apply':
      prefs = new Set(draft);
      if(page==='edit') {
        scrollYList = 0;
        toList(()=>announce('已保存偏好，排序已更新'));
      } else {
        filter = -1;
        go('list');
      }
      break;
    case 'pick':
      if (draft.has(i)) draft.delete(i); else draft.add(i);
      btn.setAttribute('aria-pressed',draft.has(i));
      document.querySelector('#hint').textContent = hint(page==='edit');
      break;
    case 'clear':
      draft.clear();
      document.querySelectorAll('.option').forEach(el=>el.setAttribute('aria-pressed','false'));
      document.querySelector('#hint').textContent = hint(true);
      break;
    case 'edit': go('edit'); break;
    case 'filter': case 'showAll':
      filter = act==='filter'?i:-1;
      render('[data-act="filter"][data-id="'+filter+'"]');
      announce('当前显示 '+ordered().length+' 款内容');
      break;
    case 'open': go('detail',i); break;
    case 'start': go('started',current); break;
    case 'home': toList(null,2); break;
    case 'ask': ask(i); break;
    case 'respond': respond(i,Number(btn.dataset.kind),event.detail===0); break;
    case 'hidden': manage(); break;
    case 'undo': case 'restore': {
      const less = i>=catalog.length;
      if(less) fewer.delete(i-catalog.length);
      else {
        hidden.delete(i);
        if(filter!==catalog[i].tier) filter=-1;
      }
      render(less?'[data-act="hidden"]':'[data-act="open"][data-id="'+i+'"]',less?0:app.scrollTop);
      announce(less?'已恢复'+interests[i-catalog.length]+'排序':'已恢复'+catalog[i].name);
      break;
    }
    case 'reset':
      hidden.clear();
      fewer.clear();
      filter = -1;
      render('[data-act="filter"][data-id="-1"]');
      announce('已恢复全部内容和排序');
      break;
    case 'dismiss': dismissNotice(event.detail===0); break;
    case 'explain': explain(); break;
    case 'close': sheet.close(); break;
  }
});
function dismissNotice(keyboard) {
  toast.replaceChildren();
  if(keyboard) {
    const top = app.getBoundingClientRect().top;
    const next = [...app.querySelectorAll('button')].find(el=>el.getBoundingClientRect().top>=top);
    (next || app).focus();
  }
}
document.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&!sheet.open) {
    if(toast.firstChild) dismissNotice(true);
    else if(page!=='welcome') history.back();
  }
});
render();

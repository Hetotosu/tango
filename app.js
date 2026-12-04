{
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.hidden=false;clearTimeout(tt);tt=setTimeout(()=>t.hidden=true,3200)}
const setSync=m=>{const s=$('#sync');if(s)s.textContent=m};

/* ---------- アイコン ---------- */
const ic=d=>`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${d}"/></svg>`;
const I={sort:'M3 18h6v-2H3v2zM3 6v2h18V6H3zm0 7h12v-2H3v2z',edit:'M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z',
 newf:'M20 6h-8l-2-2H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-1 8h-3v3h-2v-3h-3v-2h3V9h2v3h3v2z',check:'M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z',
 folder:'M10 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z',tag:'M17.63 5.84C17.27 5.33 16.67 5 16 5L5 5.01C3.9 5.01 3 5.9 3 7v10c0 1.1.9 1.99 2 1.99L16 19c.67 0 1.27-.33 1.63-.84L22 12l-4.37-6.16z',
 mark:'M17 3H7c-1.1 0-1.99.9-1.99 2L5 21l7-3 7 3V5c0-1.1-.9-2-2-2z',box:'M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm-9 14-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z',
 chev:'M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z',up:'M7.41 15.41 12 10.83l4.59 4.58L18 14l-6-6-6 6z',back:'M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z',
 close:'M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z',
 del:'M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zm3.46-7.12 1.41-1.41L12 11.59l1.12-1.12 1.41 1.41L13.41 13l1.12 1.12-1.41 1.41L12 14.41l-1.12 1.12-1.41-1.41L10.59 13l-1.13-1.12zM15.5 4l-1-1h-5l-1 1H5v2h14V4z',
 move:'M20 6h-8l-2-2H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-6 12v-3h-4v-4h4V8l5 5-5 5z',
 newc:'M15.6 3.6c-.4-.6-1-.9-1.7-.9L5 2.7C3.9 2.7 3 3.6 3 4.7v8c0 1.1.9 2 2 2h8.9c.7 0 1.3-.3 1.7-.9L19 8.7l-3.4-5.1zM19 15h-2v3h-3v2h3v3h2v-3h3v-2h-3v-3z'};
const LANGL=[['','未設定',''],['Japanese','日本語','日'],['English','英語','EN'],['German','ドイツ語','DE'],['French','フランス語','FR'],['Spanish','スペイン語','ES'],['Italian','イタリア語','IT'],['Korean','韓国語','KO'],['Chinese','中国語','ZH'],['Russian','ロシア語','RU']];
const LCOL={Japanese:'#e0566b',English:'#3d6fd6',German:'#d9a400',French:'#4f7be0',Spanish:'#e0763a',Italian:'#3aa86b',Korean:'#6a6fd6',Chinese:'#d94a3a',Russian:'#5a8fd6'};
const p2=x=>String(x).padStart(2,'0');
const fmt=t=>{const d=new Date(t||0);return `${d.getFullYear()}/${p2(d.getMonth()+1)}/${p2(d.getDate())} ${p2(d.getHours())}:${p2(d.getMinutes())}:${p2(d.getSeconds())}`};

/* ---------- 保存 ---------- */
let col=null,local=true;const APP=!(window.claude&&window.claude.use);const LS='tango:';
async function sget(k){
  if(col){const s=await col.doc(k).get();return s.exists?s.data():null}
  try{const v=localStorage.getItem(LS+k);return v?JSON.parse(v):null}catch(e){return null}
}
const pend={},busy={};
function save(k,v){pend[k]=v===null?null:JSON.parse(JSON.stringify(v));if(!busy[k])flush(k)}
async function flush(k){
  busy[k]=true;setSync('保存中…');let tries=0;
  while(k in pend){const v=pend[k];delete pend[k];
    try{
      if(col){v===null?await col.doc(k).delete():await col.doc(k).set(v)}
      else{try{v===null?localStorage.removeItem(LS+k):localStorage.setItem(LS+k,JSON.stringify(v))}catch(e){}}
      tries=0;
    }catch(e){
      if(e&&e.code==='unavailable'&&tries<3){tries++;await sleep(700+Math.random()*900);if(!(k in pend))pend[k]=v;continue}
      toast(e&&e.code==='quota_exceeded'?'容量の上限です。古いフォルダを削除してください':'保存できませんでした（'+(e&&e.code||'error')+'）');
    }
  }
  busy[k]=false;if(!Object.values(busy).some(Boolean))setSync('');
}

/* ---------- データ（フォルダは入れ子。どのフォルダにもカードを入れられる） ---------- */
let lib={nodes:[],prefs:{fsort:'custom',range:'all',dir:'fb',mode:'flip',shuffle:true},v:2},sessions={};const cards={};
const node=id=>lib.nodes.find(n=>n.id===id);
const SORTS=[['custom','カスタム順'],['cdesc','作成日降順'],['casc','作成日昇順'],['tdesc','タイトル降順'],['tasc','タイトル昇順']];
const sortKey=pid=>pid?(node(pid)?.sort||'custom'):(lib.prefs.fsort||'custom');
function kids(pid){const k=sortKey(pid);const a=lib.nodes.filter(n=>(n.parent||null)===(pid||null));const t=(x,y)=>x.name.localeCompare(y.name,'ja',{numeric:true,sensitivity:'base'});
  if(k==='cdesc')a.sort((x,y)=>(y.created||0)-(x.created||0));if(k==='casc')a.sort((x,y)=>(x.created||0)-(y.created||0));
  if(k==='tasc')a.sort(t);if(k==='tdesc')a.sort((x,y)=>t(y,x));return a}
function desc(id){const out=[];const walk=p=>lib.nodes.forEach(n=>{if(n.parent===p){out.push(n);walk(n.id)}});walk(id);return out}
function pathOf(id){const a=[];let n=node(id);while(n){a.unshift(n.name);n=node(n.parent)}return a}
function stats(id){const all=[node(id),...desc(id)];const n=all.reduce((a,x)=>a+(x.n||0),0),todo=all.reduce((a,x)=>a+(x.todo||0),0),star=all.reduce((a,x)=>a+(x.star||0),0);
  return {sub:all.length-1,n,star,pct:n?Math.round((n-todo)/n*100):0}}
function newNode(name,parent){const p=node(parent)||{};const n={id:uid(),name:name||'新しいフォルダ',parent:parent||null,created:Date.now(),fl:p.fl||'',bl:p.bl||'',n:0,todo:0,star:0};lib.nodes.push(n);cards[n.id]=[];return n}
async function loadCards(id){if(!cards[id]){const d=await sget('d-'+id);cards[id]=(d&&d.cards)||[];const b=(node(id)?.created)||Date.now();let fx=false;const now=Date.now();cards[id].forEach((c,i)=>{if(!c.t)c.t=b+i;if(c.m&&!(c.h&&c.h.length)){c.h=[now];fx=true}});if(applyDue(cards[id])||fx)saveCards(id)}return cards[id]}
function saveCards(id){
  const cs=cards[id]||[],n=node(id);
  if(n){n.n=cs.length;n.todo=cs.filter(c=>!isMemStd(c)).length;n.star=cs.filter(c=>c.s).length}
  const body={cards:cs};if(JSON.stringify(body).length>240000)toast('このフォルダのカードが多すぎて保存できない可能性があります。サブフォルダーに分けてください');
  save('d-'+id,body);save('lib',lib);
}
function openCedit(cid){const f=node(view.id),c=cards[f.id].find(x=>x.id===cid);go({name:'cedit',id:f.id,cid,from:view.name==='list'?'list':'folder',d:{f:c.f,b:c.b,c:c.c||'',fl:c.fl||'',bl:c.bl||''}})}
function migrate(l){ // 旧形式（フォルダ＋単語帳）を入れ子に変換
  if(l.nodes)return l;const nodes=[];
  (l.folders||[]).forEach((f,i)=>nodes.push({id:f.id,name:f.name,parent:null,created:f.created||Date.now()-(99-i)*1000,fl:f.fl||'',bl:f.bl||'',n:0,todo:0,star:0}));
  (l.decks||[]).forEach(d=>nodes.push({id:d.id,name:d.name,parent:d.folder||null,created:d.created||Date.now(),fl:d.fl||'',bl:d.bl||'',n:d.n||0,todo:d.todo||0,star:d.star||0}));
  return {nodes,prefs:l.prefs||{},v:2};
}

/* ---------- 読み上げ ---------- */
function langOf(s,text){s=String(s||'').toLowerCase();
  const m=[[/^de|german|deutsch|ドイツ/,'de-DE'],[/^en|english|英/,'en-US'],[/^ja|japan|日本/,'ja-JP'],[/^fr|french|フランス/,'fr-FR'],[/^es|spanish|スペイン/,'es-ES'],[/^it|italian|イタリア/,'it-IT'],[/^ko|korean|韓国/,'ko-KR'],[/^zh|chinese|中国/,'zh-CN'],[/^ru|russian|ロシア/,'ru-RU']];
  if(s)for(const[r,l]of m)if(r.test(s))return l;
  return /[\u3040-\u30ff\u4e00-\u9fff]/.test(text||'')?'ja-JP':'';
}
const NATIVE=!!(window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform());
const plug=n=>NATIVE?((window.Capacitor.Plugins&&window.Capacitor.Plugins[n])||window.Capacitor.registerPlugin(n)):null;
const canSpeak=NATIVE||'speechSynthesis' in window;
function ttsStop(){try{if(NATIVE)plug('TextToSpeech').stop().catch(()=>{});else speechSynthesis.cancel()}catch(e){}}
function ttsSpeak(text,lang,rate){const l=langOf(lang,text);
  if(NATIVE)return plug('TextToSpeech').speak({text,lang:l||'ja-JP',rate:rate||1,pitch:1,volume:1,category:'playback'});
  return new Promise((res,rej)=>{try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);if(l)u.lang=l;u.rate=rate||1;u.onend=res;u.onerror=res;speechSynthesis.speak(u)}catch(e){rej(e)}})}
function speak(text,lang){if(!canSpeak)return;ttsStop();setTimeout(()=>ttsSpeak(text,lang,1).catch(()=>toast('読み上げできませんでした')),NATIVE?60:0)}

/* ---------- CSV ---------- */
function parseCSV(t){
  t=String(t).replace(/^\uFEFF/,'');const first=t.split(/\r?\n/)[0]||'';const d=first.includes('\t')&&!first.includes(',')?'\t':',';
  const rows=[];let row=[],f='',q=false;
  for(let i=0;i<t.length;i++){const c=t[i];
    if(q){if(c==='"'){if(t[i+1]==='"'){f+='"';i++}else q=false}else f+=c}
    else if(c==='"'&&f==='')q=true;
    else if(c===d){row.push(f);f=''}
    else if(c==='\n'||c==='\r'){if(c==='\r'&&t[i+1]==='\n')i++;row.push(f);f='';rows.push(row);row=[]}
    else f+=c}
  if(f!==''||row.length){row.push(f);rows.push(row)}
  return rows.filter(r=>r.some(x=>x.trim()!==''));
}
const cell=v=>{v=String(v??'');return /[",\n\r]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v};
const SEP=' / ';const splitPath=s=>String(s).split('/').map(x=>x.trim()).filter(Boolean);
const HDR={path:/^(path|パス)$/,folder:/^(folder|フォルダ)/,deck:/^(deck|wordbook|book|単語帳)/,f:/^(fronttext|front|表)$/,b:/^(backtext|back|裏)$/,c:/^(comment|コメント)/,fl:/^(fronttextlanguage|表の言語)/,bl:/^(backtextlanguage|裏の言語)/,m:/^(memorized|暗記)/,s:/^(bookmark|★)/};
function sourceToGroups(text,name,groups){
  const rows=parseCSV(text);if(!rows.length)return;
  const h=rows[0].map(x=>x.trim().toLowerCase());let idx;
  if(h.some(x=>HDR.f.test(x))){idx={};for(const k in HDR)idx[k]=h.findIndex(x=>HDR[k].test(x));rows.shift()}
  else idx={f:0,b:1,c:2,fl:3,bl:4,path:-1,folder:-1,deck:-1,m:-1,s:-1};
  const g=(r,k)=>idx[k]>=0?(r[idx[k]]??'').trim():'';
  const hasFlags=idx.m>=0||idx.s>=0;
  for(const r of rows){
    const segs=idx.path>=0?splitPath(g(r,'path')):[...splitPath(g(r,'folder')),...splitPath(g(r,'deck'))];
    if(!segs.length)segs.push(name);const key=segs.join(SEP);
    let gr=groups.find(x=>x.key===key);
    if(!gr){gr={key,segs,rows:[],inc:true,flags:hasFlags};groups.push(gr)}
    const fv=idx.f>=0?(r[idx.f]??''):'',bv=idx.b>=0?(r[idx.b]??''):'';if(!fv.trim()&&!bv.trim())continue;
    gr.rows.push({f:fv,b:bv,c:g(r,'c'),fl:g(r,'fl'),bl:g(r,'bl'),m:/^(1|true|yes|済)/i.test(g(r,'m'))?1:0,s:/^(1|true|yes|★)/i.test(g(r,'s'))?1:0});
  }
}
function findPath(segs){let p=null,n=null;for(const s of segs){n=lib.nodes.find(x=>(x.parent||null)===p&&x.name===s);if(!n)return null;p=n.id}return n}

/* ---------- 画面 ---------- */
let view={name:'home'};const app=$('#app');const open={};
function depth(v){if(!v)return 0;const fd=id=>node(id)?pathOf(id).length:1;
  switch(v.name){case 'home':return 0;case 'folder':return fd(v.id);case 'menu':case 'rhome':return depth(v.from)+1;
    case 'memset':case 'rcset':case 'ntset':case 'review':return depth(v.from)+2;case 'hist':case 'thist':case 'study':case 'result':return fd(v.id)+2;default:return fd(v.id)+1}}
function go(v){stopSS();const d0=depth(view),d1=depth(v);view=v;render();scrollTo(0,0);
  const dir=['vset','cedit','select'].includes(v.name)?'pg-fade':d1>d0?'pg-fwd':d1<d0?'pg-back':'pg-fade';app.classList.remove('pg-fwd','pg-back','pg-fade');void app.offsetWidth;app.classList.add(dir)}
let carAnim='';const carMove=a=>{carAnim=a};
function render(){renderTop();document.body.classList.toggle('hasbar',['vset','cedit','select'].includes(view.name));({home:renderHome,folder:renderFolder,study:renderStudy,result:renderResult,full:renderFull,menu:renderMenu,rhome:renderReview,memset:renderMemSet,rcset:renderRcSet,ntset:renderNtSet,tset:renderTset,thist:renderThist,review:renderReviewCards,list:renderList,vset:renderVset,cedit:renderCedit,hist:renderHist,select:renderSelect})[view.name]()}
function renderTop(){const t=$('#top');const ham=`<button class="ham" data-act="menu" aria-label="メニュー">${ic('M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z')}</button>`;
  if(view.name==='home')t.innerHTML=`<span id="sync"></span><div class="logo"><i></i>単語帳</div>${ham}`;
  else if(['vset','cedit','select'].includes(view.name)){const n=node(view.id);const tl={vset:'カード表示設定',cedit:view.cid?'カード編集':'カード作成',select:n?.name||''}[view.name];
    t.innerHTML=`<div class="ttl" style="margin-left:4px">${esc(tl)}</div><span id="sync"></span><button class="ghost" style="color:var(--acc);font-size:16px" data-act="openFolder" data-id="${view.id}">キャンセル</button>`}
  else if(['menu','rhome','tset'].includes(view.name)){const tl={menu:'メニュー',rhome:'継続復習',tset:'テスト設定'}[view.name];
    t.innerHTML=`<div class="ttl" style="margin-left:4px">${tl}</div><span id="sync"></span>${view.name==='tset'?'<button class="ghost" style="color:var(--acc);font-size:16px" data-act="thist">履歴</button>':''}<button class="ham" data-act="xClose" aria-label="閉じる">${ic(I.close)}</button>`}
  else if(['memset','rcset','ntset','thist','review'].includes(view.name)){const tl={memset:'暗記設定',rcset:'復習サイクル',ntset:'復習通知',thist:'テスト履歴',review:'復習'}[view.name];
    t.innerHTML=`<button class="back" data-act="${view.name==='thist'?'tset':'reviewHome'}" ${view.name==='thist'?`data-id="${view.id}"`:''} aria-label="戻る">${ic(I.back)}</button><div class="ttl">${tl}</div><span id="sync"></span>`}
  else if(view.name==='result')t.innerHTML=`<div class="ttl" style="margin-left:4px">${esc(node(view.id)?.name||'')}</div><span id="sync"></span><button class="ham" data-act="openFolder" data-id="${view.id}" aria-label="閉じる">${ic(I.close)}</button>`;
  else if(view.name==='hist')t.innerHTML=`<button class="back" data-act="backEdit" aria-label="戻る">${ic(I.back)}</button><div class="ttl">カード暗記履歴</div><span id="sync"></span><button class="ghost" style="color:var(--acc);font-size:16px" data-act="histEdit">${view.edit?'完了':'編集'}</button>`;
  else{const n=node(view.id);const back=view.name==='folder'?(n&&n.parent?`data-act="openFolder" data-id="${n.parent}"`:'data-act="home"'):`data-act="openFolder" data-id="${view.id}"`;
    t.innerHTML=`<button class="back" ${back} aria-label="戻る">${ic(I.back)}</button><div class="ttl">${esc(n?.name||'')}</div><span id="sync"></span>${view.name==='folder'?ham:''}`}}

function folderCards(pid,ed){
  return kids(pid).map(f=>{const s=stats(f.id);
    const body=`<div>${ed?`<input class="nameIn" data-rename="${f.id}" value="${esc(f.name)}" aria-label="フォルダ名">`:`<div class="fname">${esc(f.name)}</div>`}
      <div class="stats"><span title="サブフォルダー">${ic(I.folder)}${s.sub}</span><span title="カード">${ic(I.tag)}${s.n}</span><span title="ブックマーク"><i style="color:var(--gold);display:flex">${ic(I.mark)}</i>${s.star}</span><span title="暗記済み"><i style="color:var(--acc);display:flex">${ic(I.box)}</i>${s.pct}%</span></div>
      <div class="date">${fmt(f.created)}</div></div>`;
    return ed?`<div class="fcard" style="cursor:default"><button class="rbtn mv" data-act="moveF" data-id="${f.id}" aria-label="移動">${ic(I.move)}</button>${body}<button class="rbtn del" data-act="askDelF" data-id="${f.id}" aria-label="削除">${ic(I.del)}</button></div>`
      :`<div class="fcard" role="button" tabindex="0" data-act="openFolder" data-id="${f.id}"><span class="fico">${ic(I.folder)}</span>${body}<span class="chev">${ic(I.chev)}</span></div>`}).join('');
}
function fabRow(pid){const ed=!!view.edit;const sl=(SORTS.find(s=>s[0]===sortKey(pid))||SORTS[0])[1];
  return `<div class="fabs"><button class="fab" data-act="sortDlg"><span class="c">${ic(I.sort)}</span>${sl}</button>
   <div class="r"><button class="fab" data-act="toggleEdit"><span class="c">${ic(ed?I.check:I.edit)}</span>${ed?'編集完了':'編集'}</button><button class="fab" data-act="newFolderDlg"><span class="c">${ic(I.newf)}</span>新規作成</button></div></div>`}
const bindRename=()=>app.querySelectorAll('[data-rename]').forEach(i=>i.onchange=()=>{const f=node(i.dataset.rename);const v=i.value.trim();if(v){f.name=v;save('lib',lib)}else i.value=f.name});
const resumeBox=id=>{const s=sessions[id];return s&&node(id)?`<div class="resume row" style="justify-content:space-between;margin:0 0 14px"><div><b style="font-weight:500">中断中のテスト</b><div class="mut">${esc(node(id).name)} ・ ${s.i} / ${s.ids.length}問まで</div></div><button class="pri" data-act="resume" data-id="${esc(id)}">続きから</button></div>`:''};

function renderHome(){
  const list=folderCards(null,!!view.edit);const dueB=dueCount?`<button class="resume row" data-act="reviewHome" style="width:100%;justify-content:space-between;margin:0 0 14px;text-align:left;flex-wrap:nowrap"><span>復習するカードが <b style="font-weight:500">${dueCount}枚</b> あります</span><span class="chev">${ic(I.chev)}</span></button>`:'';
  app.innerHTML=`${local&&!APP?'<div class="note" style="margin:0 0 12px">クラウドに接続できないため、この端末のブラウザ内に保存しています。</div>':''}${fabRow(null)}
  ${updBanner()}${dueB}${Object.keys(sessions).map(resumeBox).join('')}${list||'<div class="empty"><p>フォルダがありません。「新規作成」から作るか、右上のメニューから CSV を読み込んでください。</p></div>'}`;
  bindRename();
}
const ILL=`<svg viewBox="0 0 140 110" aria-hidden="true"><path d="M8 18a8 8 0 0 1 8-8h40l8 10h60a8 8 0 0 1 8 8v66a8 8 0 0 1-8 8H16a8 8 0 0 1-8-8z" fill="#d8d8d8" stroke="#b9b9b9" stroke-width="5"/><g transform="rotate(28 70 58)"><rect x="44" y="36" width="54" height="40" rx="6" fill="#4a4a4a"/><circle cx="54" cy="46" r="5" fill="#d8d8d8"/><text x="74" y="68" font-size="28" font-weight="700" fill="#fff" text-anchor="middle" font-family="sans-serif">?</text></g></svg>`;
const J={full:'M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z',list:'M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z',
 test:'M20 2H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-7.53 12L9 10.5l1.4-1.41 2.07 2.08L17.6 6 19 7.41 12.47 14zM4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6z',
 play:'M3 3h18v18H3V3zm2 2v14h14V5H5zm4 2.5 7 4.5-7 4.5v-9z',pause:'M3 3h18v18H3V3zm2 2v14h14V5H5zm3 3h3v8H8V8zm5 0h3v8h-3V8z',
 rep:'M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z',vol:'M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z',
 hist:'M13 3a9 9 0 0 0-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42A8.954 8.954 0 0 0 13 21a9 9 0 0 0 0-18zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z',
 globe:'M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm6.93 6h-2.95a15.65 15.65 0 0 0-1.38-3.56A8.03 8.03 0 0 1 18.92 8zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96zM4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2s.06 1.34.14 2H4.26zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56A7.987 7.987 0 0 1 5.08 16zm2.95-8H5.08a7.987 7.987 0 0 1 4.33-3.56A15.65 15.65 0 0 0 8.03 8zM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96zM14.34 14H9.66c-.09-.66-.16-1.32-.16-2s.07-1.35.16-2h4.68c.09.65.16 1.32.16 2s-.07 1.34-.16 2zm.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95a8.03 8.03 0 0 1-4.33 3.56zM16.36 14c.08-.66.14-1.32.14-2s-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2h-3.38z',
 left:'M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z',chk:'M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z'};
const RIB=`<svg viewBox="0 0 28 36" aria-hidden="true"><path d="M0 0h28v36l-14-7-14 7z" fill="currentColor"/></svg>`;
const SPD=[0.6,0.8,1,1.3,1.6];
const ssP=()=>Object.assign({rs:'both',w1:0,w2:0,spd:2,rep:false,rd:true},lib.prefs.ss||{});
const pos={},flip={},shufOrder={};let ss={on:false,tok:0};
function stopSS(){ss.on=false;ss.tok++;if(canSpeak)ttsStop()}
function dispList(f){const cs=cards[f.id]||[];let l=cs.filter(c=>(f.fb==='only'?c.s:f.fb==='except'?!c.s:true)&&(f.fm==='mem'?c.m:f.fm==='todo'?!c.m:true));
  const k=f.csort||'custom';const t=(a,b)=>a.f.localeCompare(b.f,'ja',{numeric:true,sensitivity:'base'});
  if(k==='shuffle'){const o=shufOrder[f.id]||(shufOrder[f.id]=shuf(cs.map(c=>c.id)));l=l.slice().sort((a,b)=>o.indexOf(a.id)-o.indexOf(b.id))}
  if(k==='cdesc')l=l.slice().sort((a,b)=>(b.t||0)-(a.t||0));if(k==='casc')l=l.slice().sort((a,b)=>(a.t||0)-(b.t||0));
  if(k==='tasc')l=l.slice().sort(t);if(k==='tdesc')l=l.slice().sort((a,b)=>t(b,a));return l}
function setMem(c,v){if(v&&(!c.m||!(c.h&&c.h.length))){c.h=(c.h||[]).concat(Date.now());if(c.r)c.rt=Date.now()}c.m=v?1:0}
const ob=(act,icon,label)=>`<button class="ob" data-act="${act}">${ic(icon)}${label}</button>`;

async function renderFolder(){
  const f=node(view.id);if(!f)return go({name:'home'});
  const cs=await loadCards(f.id);if(view.name!=='folder'||view.id!==f.id)return;
  const opened=open[f.id]!==false,ed=!!view.edit,sub=kids(f.id);
  const subH=sub.length?fabRow(f.id)+folderCards(f.id,ed):`<div class="fabs" style="justify-content:flex-end"><button class="fab" data-act="newFolderDlg"><span class="c">${ic(I.newf)}</span>新規作成</button></div><p class="mut" style="text-align:center;margin:0 0 20px">サブフォルダーがありません</p>`;
  app.innerHTML=`<button class="sec ${opened?'':'closed'}" data-act="toggleSub" aria-expanded="${opened}">サブフォルダー${ic(I.up)}</button>
  ${opened?subH:''}
  <div class="sec csec" style="margin-top:${opened?'4px':'0'}"><span>カード</span><span class="obs">${ob('fullView',J.full,'全画面')}${ob('listView',J.list,'一覧')}${ob('tset',J.test,'テスト')}</span></div>
  <div class="fabs"><button class="fab" data-act="vset"><span class="c">${ic(I.sort)}</span>表示設定</button><div class="r">${cs.length?`<button class="fab" data-act="editType"><span class="c">${ic(I.edit)}</span>編集</button>`:''}<button class="fab" data-act="newCard"><span class="c">${ic(I.newc)}</span>新規作成</button></div></div>
  ${resumeBox(f.id)}
  ${cs.length?`<div id="carWrap"></div>`:`<div class="ill">${ILL}<b>単語カードを作成しましょう！</b><span class="mut">右上の新規作成ボタンを押すと単語カードを作成できます。</span></div>`}`;
  bindRename();if(cs.length)drawCar();
}
function drawCar(){
  const w=$('#carWrap');if(!w)return;const X=carCtx(),list=X.list,N=list.length;
  if(!N){w.innerHTML='<p class="mut" style="text-align:center;padding:30px 0">表示できるカードがありません</p>';return}
  let i=Math.min(pos[X.key]||0,N-1);pos[X.key]=i;const c=list[i];const back=!!flip[X.key]!==!!X.backFirst;
  const txt=back?c.b:c.f,P=ssP();
  const an=carAnim;carAnim='';
  w.innerHTML=`<div class="car${view.name==='full'?' big':''}"><div class="ccard${an?' a-'+an:''}" data-act="cflip"><span class="side">${back?'裏面':'表面'}</span>
   <button class="rib ${c.s?'on':''}" data-act="cstar" aria-label="ブックマーク" aria-pressed="${!!c.s}">${RIB}</button>
   <div class="ctext">${esc(txt)}${back&&c.c?`<div class="ccom">${esc(c.c)}</div>`:''}</div>
   <button class="cchk ${c.m?'on':''}" data-act="cmem" aria-label="暗記済み" aria-pressed="${!!c.m}">${ic(J.chk)}${badge(c)}</button></div>${N>1?'<div class="peek"></div>':''}</div>
  <div class="nav"><button class="circ" data-act="cprev" ${i?'':'disabled'} aria-label="前へ">${ic(J.left)}</button><div><input type="range" class="sl" id="cr" min="1" max="${N}" value="${i+1}" aria-label="カードの位置"><div class="cnt">${i+1} / ${N}</div></div><button class="circ" data-act="cnext" ${i<N-1?'':'disabled'} aria-label="次へ">${ic(I.chev)}</button></div>
  <div class="ssm"><div class="mut" style="font-size:13px">スライドショー・メニュー</div><div class="grid">
   <button class="ssb" data-act="ssPlay">${ic(ss.on?J.pause:J.play)}${ss.on?'停止':'再生'}</button>
   <button class="ssb ${P.rep?'':'off'}" data-act="ssRep" aria-pressed="${P.rep}">${ic(J.rep)}リピート</button>
   <button class="ssb ${P.rd?'':'off'}" data-act="ssRd" aria-pressed="${P.rd}">${ic(J.vol)}読み上げ</button>
   <div class="ssb"><div class="gauge"><button class="gpm" data-act="spd" data-v="-1" aria-label="遅く">−</button>${gauge(P.spd)}<button class="gpm" data-act="spd" data-v="1" aria-label="速く">＋</button></div>スピード</div></div>
   <div class="ssfoot"><span>読み上げ： ${({both:'表面・裏面',front:'表面のみ',back:'裏面のみ'})[P.rs]} / 待ち時間 ${P.w1} &amp; ${P.w2}秒</span><button class="ghost" data-act="ssOpen" style="color:var(--mut)">開く</button></div></div>`;
  const r=$('#cr');r.oninput=()=>{pos[X.key]=r.value-1;flip[X.key]=false;stopSS();drawCar()};
}
function gauge(l){const cols=['#00a3a6','#58b368','#f2c230','#e3e7ea','#e3e7ea'];let s='';
  for(let k=0;k<5;k++){const a=-80+k*40;s+=`<rect x="27" y="3" width="8" height="12" rx="2" fill="${k<=l?cols[k]:'#e3e7ea'}" transform="rotate(${a} 31 32)"/>`}
  return `<svg class="gsv" viewBox="0 0 62 40" aria-hidden="true">${s}<g transform="rotate(${-80+l*40} 31 32)"><path d="M29.5 32 31 12l1.5 20z" fill="#222"/></g><circle cx="31" cy="32" r="4" fill="#222"/></svg>`}
function say(text,lang){return new Promise(res=>{if(!canSpeak||!text)return res();let done=false;const fin=()=>{if(!done){done=true;res()}};const r=SPD[ssP().spd];
  ttsStop();ttsSpeak(text,lang,r).then(fin,fin);setTimeout(fin,text.length*350/r+2500)})}
async function runSS(){const my=++ss.tok;ss.on=true;drawCar();const k0=carCtx().key,vn=view.name;
  const alive=()=>my===ss.tok&&view.name===vn&&carCtx().key===k0;
  while(alive()){const X=carCtx(),list=X.list;if(!list.length)break;const P=ssP(),r=SPD[P.spd];const c=list[pos[k0]||0];
    const sides2=X.backFirst?[[c.b,c.bl,'back'],[c.f,c.fl,'front']]:[[c.f,c.fl,'front'],[c.b,c.bl,'back']];
    for(let k=0;k<2&&alive();k++){flip[k0]=k===1;carMove(k?'flip':'next');drawCar();const [tx,lg,sd]=sides2[k];
      if(P.rd&&(P.rs==='both'||P.rs===sd))await say(tx,lg);else await sleep(1400/r);
      if(!alive())return;await sleep((k?P.w2:P.w1)*1000+250)}
    if(!alive())return;let n=(pos[k0]||0)+1;if(n>=list.length){if(P.rep)n=0;else{stopSS();flip[k0]=false;drawCar();return}}
    pos[k0]=n;flip[k0]=false}
}
function ssDlg(){const P=ssP();const opts=n=>[0,1,2,3,5].map(v=>[String(v),v+'秒']);
  openSheet('読み上げの設定',`<p class="mut" style="margin:0">読み上げる面</p>${radios('rs',[['both','表面・裏面'],['front','表面のみ'],['back','裏面のみ']],P.rs)}
  <div class="g2" style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:8px"><label class="field"><span>表面のあとの待ち時間</span><select id="w1">${opts().map(([v,l])=>`<option value="${v}" ${+v===P.w1?'selected':''}>${l}</option>`).join('')}</select></label>
  <label class="field"><span>裏面のあとの待ち時間</span><select id="w2">${opts().map(([v,l])=>`<option value="${v}" ${+v===P.w2?'selected':''}>${l}</option>`).join('')}</select></label></div>
  <div class="dfoot"><button class="cancel" data-act="close">キャンセル</button><button data-act="ssOK">完了</button></div>`,{},true)}
const setSS=o=>{lib.prefs.ss=Object.assign(ssP(),o);save('lib',lib)};

function renderReviewCards(){app.innerHTML=`<p class="mut" style="margin:0 0 10px">${esc(view.ttl)} ・ 覚えていたら右下のチェックを押しましょう</p><div id="carWrap"></div>`;drawCar()}
function renderFull(){app.innerHTML='<div id="carWrap"></div>';drawCar()}
function renderList(){const f=node(view.id),list=dispList(f);
  app.innerHTML=`<p class="mut" style="margin:4px 0 8px">${list.length}枚（表示設定の条件を反映）</p>${list.map(c=>`<div class="srow lrow" data-act="editCard" data-id="${c.id}"><div><div class="lab">表面</div>${esc(c.f)}</div><div><div class="lab">裏面</div><div class="ell">${esc(c.b)}</div></div><div class="mini">${miniMarks(c)}</div></div>`).join('')}`}
const miniMarks=c=>`<span style="color:${c.s?'var(--gold)':'#d4d4d4'};width:16px;display:block">${RIB}</span><span class="mchk ${c.m?'on':''}">${ic(J.chk)}${(c.h||[]).length?`<i>${c.h.length}</i>`:''}</span>`;

/* 表示設定 */
function renderVset(){const f=node(view.id),d=view.d;
  const opt=(k,v,l)=>`<button class="vs-o ${d[k]===v?'on':''}" data-act="vsSet" data-k="${k}" data-v="${v}">${l}${d[k]===v?ic(J.chk):''}</button>`;
  const head=(k,l,icon)=>`<button class="vs-h" data-act="vsGrp" data-k="${k}"><span class="vbox ${d[k]?'on':''}">${d[k]?ic(J.chk):''}</span>${l}</button>`;
  app.innerHTML=`<div class="vs">${head('fb','ブックマークで絞る')}${opt('fb','only','ブックマークのカードのみ')}${opt('fb','except','ブックマークのカードを除く')}
  ${head('fm','暗記・未暗記で絞る')}${opt('fm','mem','暗記済みのカードのみ')}${opt('fm','todo','未暗記のカードのみ')}
  <div class="vs-h" style="cursor:default"><span style="color:#5bc0eb;width:28px;display:flex">${ic(I.sort)}</span>並び替え</div>
  ${[['custom','カスタム順'],['shuffle','シャッフル（ランダムに並び替え）'],['cdesc','作成日降順'],['casc','作成日昇順'],['tdesc','タイトル降順'],['tasc','タイトル昇順']].map(([v,l])=>opt('csort',v,l)).join('')}
  <div class="vs-h" style="cursor:default"><span style="color:#f0477a;width:28px;display:flex">${ic(I.tag)}</span>表示オプション（表裏を逆にできます）</div>
  ${opt('side','front','カード表面を先に表示')}${opt('side','back','カード裏面を先に表示')}</div>
  <div class="bbar"><button class="gbtn" data-act="vsClear">全ての条件をクリア</button><button class="tbtn" data-act="vsApply">条件を適用</button></div>`}

/* 編集 */
function editTypeDlg(){openSheet('カード編集のタイプを選択してください。',radios('et',[['one','単体（このカード）'],['bulk','一括（このフォルダーのカード全て）']],'one')+`<div class="dfoot"><button class="cancel" data-act="close">キャンセル</button><button data-act="etOK">実行する</button></div>`,{},true)}
const BULK=[['unmem','暗記済みをすべて解除'],['unstar','ブックマークをすべて解除'],['fl','表面の音声言語を一律変更'],['bl','裏面の音声言語を一律変更'],['del','選択したカードをすべて削除'],['move','選択したカードをすべて移動'],['dup','選択したカードをすべて複製'],['rcdesc','カスタム並び順を作成日降順にリセット'],['rcasc','カスタム並び順を作成日昇順にリセット'],['rtdesc','カスタム並び順を表面テキスト降順にリセット'],['rtasc','カスタム並び順を表面テキスト昇順にリセット']];
function bulkDlg(){openSheet('このフォルダ内のすべての単語カードをどのように一括更新しますか？',radios('bk',BULK,'unmem')+`<div class="dfoot"><button class="cancel" data-act="close">キャンセル</button><button data-act="bulkOK">実行する</button></div>`,{},true)}
function langPick2(k,cur,onOK){sheetCtx={k,onOK};
  openSheet(k==='fl'?'表面の音声言語':'裏面の音声言語',LANGL.map(([v,l,s])=>`<label class="radio"><input type="radio" name="lp2" value="${v}" ${v===cur?'checked':''}><span class="dot" style="background:${LCOL[v]||'#d6d6d6'};width:32px;height:32px">${esc(s)}</span>${l}</label>`).join('')+`<div class="dfoot"><button class="cancel" data-act="close">キャンセル</button><button data-act="lp2OK">完了</button></div>`,sheetCtx,true)}
function renderCedit(){const d=view.d,isNew=!view.cid;
  const lname=v=>v?((LANGL.find(x=>x[0]===v)||[v,v])[1]):'音声言語を設定';
  app.innerHTML=`${isNew?'':`<div class="fabs" style="margin-top:8px"><button class="fab" data-act="ceDel"><span class="c">${ic(I.del)}</span>削除</button><button class="fab" data-act="histView"><span class="c">${ic(J.hist)}</span>暗記履歴</button><button class="fab" data-act="ceMove"><span class="c">${ic(I.move)}</span>移動</button></div>`}
  <div class="flab"><span>表面</span><button class="lang" data-act="ceLang" data-k="fl">${esc(lname(d.fl))}<span class="gl">${ic(J.globe)}</span></button></div><textarea class="ta" id="ceF" aria-label="表面">${esc(d.f)}</textarea>
  <div class="flab"><span>裏面</span><button class="lang" data-act="ceLang" data-k="bl">${esc(lname(d.bl))}<span class="gl">${ic(J.globe)}</span></button></div><textarea class="ta tb" id="ceB" aria-label="裏面">${esc(d.b)}</textarea>
  <div class="flab"><span>コメント</span></div><textarea class="ta tc" id="ceC" aria-label="コメント">${esc(d.c)}</textarea>
  <div style="height:90px"></div><div class="bbar ${isNew?'':'one'}">${isNew?'<button class="gbtn" data-act="ceSave" data-next="1">保存して次を作成</button>':''}<button class="tbtn" data-act="ceSave">保存</button></div>`;
  [['ceF','f'],['ceB','b'],['ceC','c']].forEach(([id,k])=>{const t=$('#'+id);t.oninput=()=>d[k]=t.value});if(isNew)$('#ceF').focus()}
function renderHist(){const c=(cards[view.id]||[]).find(x=>x.id===view.cid);if(!c)return go({name:'folder',id:view.id});const h=c.h||[];const f=node(view.id);
  const rows=h.map((t,i)=>[i+1,i?h[i-1]:(c.t||f.created),t]).reverse();
  app.innerHTML=`<p class="mut" style="margin:0 0 10px">「${esc(c.f)}」 ・ ${c.m?'暗記済み':'未暗記'}</p>${rows.length?rows.map(([n,s,e])=>`<div class="hrow"><div><div class="lab">サイクル</div><b>${n}</b></div><div><div class="lab">開始</div>${fmtH(s)}</div><div><div class="lab">暗記日</div>${fmtH(e)}</div>${view.edit?`<button class="tg" data-act="histDel" data-i="${n-1}" aria-label="削除" style="color:#e5484b">${ic(I.close)}</button>`:'<span></span>'}</div>`).join(''):'<p class="mut" style="text-align:center;padding:30px 0">まだ暗記の記録がありません。カードのチェックを付けると記録されます。</p>'}`}
const fmtH=t=>{const d=new Date(t||0);return `${d.getFullYear()}-${p2(d.getMonth()+1)}-${p2(d.getDate())} ${p2(d.getHours())}:${p2(d.getMinutes())}`};
function renderSelect(){const f=node(view.id),cs=cards[f.id]||[],sel=view.sel;
  app.innerHTML=`<div class="row" style="justify-content:space-between;margin:-4px 0 6px"><button class="ghost" style="color:var(--acc)" data-act="selAll" data-v="1">すべて選択</button><button class="ghost" style="color:var(--acc)" data-act="selAll" data-v="0">すべて解除</button></div>
  ${cs.map(c=>`<div class="srow" data-act="selTog" data-id="${c.id}"><span class="sc ${sel.has(c.id)?'on':''}">${ic(J.chk)}</span><div><div class="lab">表面</div>${esc(c.f)}</div><div><div class="lab">裏面</div><div class="ell">${esc(c.b)}</div></div><div class="mini">${miniMarks(c)}</div></div>`).join('')}
  <div style="height:90px"></div><div class="bbar one"><button class="tbtn pillb" data-act="selGo" ${sel.size?'':'disabled'}>${({move:'選択したカードをすべて移動',del:'選択したカードをすべて削除',dup:'選択したカードをすべて複製'})[view.mode]}${sel.size?`（${sel.size}枚）`:''}</button></div>`}
function pickFolderDlg(title,exclude,onOK){const rows=[];const walk=(p,d)=>kids(p).forEach(n=>{rows.push([n,d]);walk(n.id,d+1)});walk(null,0);
  sheetCtx={onOK};openSheet(title,`<div class="tree2">${rows.map(([n,d])=>`<label class="radio" style="--d:${d}"><input type="radio" name="pf" value="${n.id}" ${n.id===exclude?'disabled':''}>${ic(I.folder).replace('<svg','<svg style="width:22px;color:var(--fold);flex:none"')}${esc(n.name)}${n.id===exclude?'<span class="mut">（今のフォルダ）</span>':''}</label>`).join('')}</div>
  <div class="dfoot"><button class="cancel" data-act="close">キャンセル</button><button data-act="pfOK">移動</button></div>`,sheetCtx,true)}
async function moveCards(fromId,ids,toId){const src=cards[fromId],dst=await loadCards(toId);const set=new Set(ids);
  const mv=src.filter(c=>set.has(c.id));cards[fromId]=src.filter(c=>!set.has(c.id));cards[toId]=dst.concat(mv);saveCards(fromId);saveCards(toId);
  if(sessions[fromId]){delete sessions[fromId];save('sessions',sessions)}return mv.length}
function confirmDlg(title,msg,okLabel,onOK){sheetCtx={onOK};openSheet(title,`<p style="margin-top:0">${esc(msg)}</p><div class="dfoot"><button data-act="close">キャンセル</button><button class="cancel" data-act="cfOK">${esc(okLabel)}</button></div>`,sheetCtx,true)}

/* ---------- 暗記設定・継続復習 ---------- */
const nidOf=c=>Object.keys(cards).find(k=>cards[k].includes(c));
let dueCount=0;
const memP=()=>Object.assign({std:1,on:true},lib.prefs.mem||{});
const rcP=()=>Object.assign({start:'00:00',rep:false,t:[1,3,7,14,30]},lib.prefs.rc||{});
const DAY=86400000;
const isMemStd=c=>c.m&&(!memP().on||(c.h||[]).length>=memP().std);
function badge(c){const n=(c.h||[]).length;if(!memP().on||!n)return '';return `<span class="badge" style="background:${n>=memP().std?'#2fbf4f':'#9e9e9e'}">${n}</span>`}
function dayStart(ts){const [hh,mm]=rcP().start.split(':').map(Number);const d=new Date(ts);d.setHours(hh,mm,0,0);if(d.getTime()>ts)d.setDate(d.getDate()-1);return d.getTime()}
function dueInfo(c){const h=c.h||[],n=h.length;if(!n||!memP().on)return null;const T=rcP().t.slice().sort((a,b)=>a-b);if(!T.length)return null;let k=n-1;
  if(k>=T.length){if(!rcP().rep)return null;k=T.length-1}return {at:dayStart(h[n-1])+T[k]*DAY,days:T[k]}}
function applyDue(cs){const now=Date.now(),today=dayStart(now);let ch=false;
  for(const c of cs){if(c.r&&c.rt&&c.rt<today){delete c.r;delete c.rt;ch=true}
    if(c.m&&!c.r){const d=dueInfo(c);if(d&&now>=d.at){c.m=0;c.r=d.days;ch=true}}}
  return ch}
function carCtx(){if(view.name==='review'){const list=view.items.map(([n,id])=>(cards[n]||[]).find(c=>c.id===id)).filter(Boolean);return {key:'rv:'+view.key,list,backFirst:false}}
  const f=node(view.id);return {key:f.id,list:dispList(f),backFirst:!!f.backFirst}}
async function loadAll(){await Promise.all(lib.nodes.map(n=>loadCards(n.id)))}
function recount(){for(const n of lib.nodes)if(cards[n.id]){const cs=cards[n.id];n.n=cs.length;n.todo=cs.filter(c=>!isMemStd(c)).length;n.star=cs.filter(c=>c.s).length}save('lib',lib)}

const SW=(act,on)=>`<button class="sw ${on?'on':''}" data-act="${act}" role="switch" aria-checked="${on}"><i></i></button>`;
const mrow=(act,icon,color,label,right='')=>`<button class="mrow" data-act="${act}"><span class="mi" style="color:${color}">${icon}</span><span style="flex:1">${label}</span>${right}<span class="chev">${ic(I.chev)}</span></button>`;
const RCY='M12 4V1L8 5l4 4V6c3.31 0 6 2.69 6 6 0 1.01-.25 1.97-.7 2.8l1.46 1.46A7.93 7.93 0 0 0 20 12c0-4.42-3.58-8-8-8zm0 14c-3.31 0-6-2.69-6-6 0-1.01.25-1.97.7-2.8L5.24 7.74A7.93 7.93 0 0 0 4 12c0 4.42 3.58 8 8 8v3l4-4-4-4v3z';
const MAIL='M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z';

/* メニュー */
/* ---------- アプリの更新確認（Android版のみ） ---------- */
const REL_API='https://api.github.com/repos/Hetotosu/tango/releases/latest',APK_URL='https://github.com/Hetotosu/tango/releases/latest/download/tango.apk';
let appVer=null,newVer=null;
async function checkUpdate(force){if(!NATIVE)return;
  try{if(!appVer){const i=await plug('App').getInfo();appVer={name:i.version,build:+i.build||0}}}catch(e){return}
  let last=0;try{last=+localStorage.getItem(LS+'updChk')||0}catch(e){}
  if(!force&&Date.now()-last<3*3600000){try{const c=JSON.parse(localStorage.getItem(LS+'updNew')||'null');if(c&&c.build>appVer.build)newVer=c}catch(e){}return}
  try{const r=await fetch(REL_API,{headers:{Accept:'application/vnd.github+json'}});if(!r.ok)throw 0;const j=await r.json();
    const m=/(\d+)\D*$/.exec(j.tag_name||'');const b=m?+m[1]:0;newVer=b>appVer.build?{build:b,name:(j.tag_name||'').replace(/^v/,'')}:null;
    try{localStorage.setItem(LS+'updChk',String(Date.now()));localStorage.setItem(LS+'updNew',JSON.stringify(newVer))}catch(e){}
    if(force)toast(newVer?`新しいバージョン ${newVer.name} があります`:'最新のバージョンです');
  }catch(e){if(force)toast('確認できませんでした。ネット接続を確かめてください')}
  if(view.name==='home')renderHome();if(view.name==='menu')renderMenu()}
let updBusy=false;
async function doUpdate(){if(updBusy)return;const U=plug('Updater');
  let ok;try{ok=(await U.canInstall()).value}catch(e){toast('ブラウザでダウンロードします');setTimeout(()=>{location.href=APK_URL},300);return}
  if(!ok){openSheet('更新の準備',`<p style="margin-top:0">アプリの中から更新するには、最初の1回だけ「この提供元のアプリを許可」をオンにする必要があります。</p><p class="mut">設定画面が開いたらオンにして、戻ってからもう一度「新しいバージョン」を押してください。</p><div class="bfoot"><button class="gbtn" data-act="updBrowser">ブラウザで入れる</button><button class="tbtn" data-act="updPerm">設定を開く</button></div>`);return}
  updBusy=true;let h=null;try{h=await U.addListener('progress',e=>setSync(`ダウンロード中 ${e.percent}%`))}catch(e){}
  toast('新しいバージョンをダウンロードしています…');setSync('ダウンロード中…');
  try{await U.downloadAndInstall({url:APK_URL});setSync('')}catch(e){setSync('');toast('ダウンロードできませんでした。ネット接続を確かめてください')}
  finally{updBusy=false;try{h&&h.remove()}catch(e){}}}
const updBanner=()=>newVer?`<button class="resume row" data-act="getUpdate" style="width:100%;justify-content:space-between;margin:0 0 14px;text-align:left;flex-wrap:nowrap"><span>新しいバージョン <b style="font-weight:500">${esc(newVer.name)}</b> があります<br><span class="mut">押すとダウンロードして更新画面を開きます。データはそのままです</span></span><span class="chev">${ic(I.chev)}</span></button>`:'';
function renderMenu(){const inF=view.from&&view.from.name==='folder';
  app.innerHTML=`<div class="mlist">${inF?mrow('mFolderMove',ic(I.move),'#f0477a','フォルダ移動'):''}</div>
  <div class="mlist">${mrow('export',ic(I.tag),'#f2c230','バックアップ出力（CSV）')}${mrow('import',ic(I.tag),'#5bc0eb','単語データ取り込み（CSV）')}</div>
  <div class="mlist">${mrow('reviewHome',ic(RCY),'#f0477a','継続復習（忘却曲線対応）')}${inF?mrow('tset',ic(J.test),'var(--acc)','暗記テスト'):''}</div>
  ${NATIVE?`<div class="mlist">${mrow('chkUpdate',ic(RCY),'var(--acc)','アプリの更新を確認',`<span class="mut">${appVer?'v'+esc(appVer.name):''}</span>`)}</div>${updBanner()}`:''}
  <p class="mut" style="padding:0 6px">保存先：${APP?'このスマホのアプリの中（機種変更やアプリ削除の前に「バックアップ出力」でCSVを保存してください）':local?'この端末のブラウザ内':'あなたのアカウント（ほかの人には見えません）'}</p>`}

/* 継続復習 */
async function renderReview(){app.innerHTML='<p class="mut">読み込み中…</p>';await loadAll();if(view.name!=='rhome')return;
  let ch=false;for(const n of lib.nodes)if(applyDue(cards[n.id])){saveCards(n.id);ch=true}
  const all=[];for(const n of lib.nodes)for(const c of cards[n.id])if(c.r)all.push([n.id,c]);
  const by=view.by||'cycle';const groups=new Map();
  for(const [nid,c] of all){const k=by==='cycle'?c.r:nid;if(!groups.has(k))groups.set(k,[]);groups.get(k).push([nid,c])}
  const keys=[...groups.keys()].sort((a,b)=>by==='cycle'?b-a:0);
  const label=k=>by==='cycle'?`暗記${k}日後のカード`:`${esc(node(k).name)}${node(k).parent?` (${esc(pathOf(node(k).parent).join(' > '))})`:''}`;
  app.innerHTML=`<div class="slab"><span>設定</span><button class="ghost lk" data-act="rvHow">使い方</button></div>
  <div class="mlist" style="margin-top:0">${mrow('memSet',`<span class="vbox on" style="width:30px;height:30px">${ic(J.chk)}</span>`,'#fff','暗記設定')}${mrow('rcSet',ic(RCY),'#f0477a','復習サイクル')}${mrow('ntSet',ic(MAIL),'#5bc0eb','通知')}</div>
  <div class="slab" style="margin-top:28px"><span>復習対象</span>${all.length?'<button class="ghost lk" data-act="rvAll">全カードをまとめて復習</button>':''}</div>
  <div class="tabs"><button class="${by==='cycle'?'on':''}" data-act="rvBy" data-v="cycle">サイクルごと</button><button class="${by==='folder'?'on':''}" data-act="rvBy" data-v="folder">フォルダーごと</button></div>
  ${keys.map(k=>{const g=groups.get(k),mem=g.filter(([,c])=>c.m).length;return `<div class="fcard" style="grid-template-columns:minmax(0,1fr) auto" role="button" tabindex="0" data-act="rvOpen" data-k="${esc(String(k))}"><div><div class="fname">${label(k)}</div>
   <div class="stats"><span>${ic(I.tag)}${g.length}</span><span><i style="color:var(--gold);display:flex">${ic(I.mark)}</i>${g.filter(([,c])=>c.s).length}</span><span><i style="color:var(--acc);display:flex">${ic(I.box)}</i>${Math.round(mem/g.length*100)}% (復習)</span></div></div><span class="chev">${ic(I.chev)}</span></div>`}).join('')||'<p class="mut" style="text-align:center;padding:24px 0">今は復習するカードがありません。<br>暗記済みにしたカードが、復習サイクルの日数を過ぎるとここに出てきます。</p>'}`;
  view.groups=groups;dueCount=all.filter(([,c])=>!c.m).length;
}
function renderMemSet(){const m=memP();
  app.innerHTML=`<div class="mlist" style="margin-top:12px">${mrow('stdDlg',`<span class="vbox on" style="width:30px;height:30px">${ic(J.chk)}</span>`,'#fff','暗記基準回数',`<b style="font-weight:500;font-size:18px">${m.std}</b>`)}</div>
  <p class="desc">暗記ボタンを押して暗記済みにした回数がこの基準回数以上になると、暗記ボタンの回数表示が緑色になり、フォルダー上に表示される暗記率の計算にも考慮されます。</p>
  <div class="mlist" style="margin:0"><div class="mrow" style="cursor:default"><span class="mi" style="color:var(--mut)">${ic(RCY)}</span><span style="flex:1">暗記設定を有効化</span>${SW('memOn',m.on)}</div></div>
  <p class="desc">効果的に暗記するには、暗記設定や継続復習（忘却曲線対応）を使うのがおすすめです。カードの暗記回数を表示したくない場合などは、この設定を無効にできます。</p>`}
function renderRcSet(){const r=rcP();const T=r.t.slice().sort((a,b)=>a-b);
  app.innerHTML=`<p style="text-align:center;color:var(--mut);margin:18px 0 22px">復習サイクルを設定して、継続的に暗記しましょう。</p>
  <div class="mlist" style="margin:0"><label class="mrow"><span style="flex:1">復習サイクルの1日の開始時刻</span><input type="time" id="rcStart" value="${r.start}" style="width:auto;border:0;font-weight:500;font-size:18px;background:none"></label></div>
  <div class="mlist"><div class="mrow" style="cursor:default"><span style="flex:1">定期リピート</span>${SW('rcRep',r.rep)}</div></div>
  <p class="desc" style="margin-top:-14px">オンにすると、最後のタイミングの間隔で復習をくり返します。</p>
  <div class="slab"><span>暗記後の復習タイミング</span><button class="ghost lk" data-act="rcEdit">${view.edit?'完了':'編集'}</button></div>
  <div class="mlist" style="margin-top:0">${T.map((d,i)=>`<div class="mrow" style="cursor:default"><span style="flex:1">${d}日後</span>${view.edit?`<button class="tg" data-act="rcDel" data-v="${d}" aria-label="削除" style="color:#e5484b">${ic(I.close)}</button>`:''}</div>`).join('')||'<div class="mrow mut">タイミングがありません</div>'}</div>
  <div style="padding:6px 4px 30px"><button class="pill" data-act="rcAdd">復習タイミングを追加</button></div>`;
  const s=$('#rcStart');s.onchange=()=>{if(s.value){lib.prefs.rc=Object.assign(rcP(),{start:s.value});save('lib',lib)}}}
function renderNtSet(){app.innerHTML=`<p class="desc" style="text-align:center;margin-top:20px">このアプリはブラウザで動くため、スマホの通知は送れません。</p>
  <p class="desc">復習するカードがあるときは、メニューの「継続復習」を開くと一覧で確認できます。ホーム画面にもお知らせを表示します。</p>`}

/* テスト設定 */
const MF=[['all','すべて'],['mem','暗記済み'],['memstd','暗記済み（暗記基準以上）'],['todo','未暗記'],['todostd','未暗記（暗記基準未満）']];
const mfFilter=(c,k)=>k==='mem'?!!c.m:k==='memstd'?isMemStd(c):k==='todo'?!c.m:k==='todostd'?!isMemStd(c):true;
function renderTset(){const f=node(view.id),mf=view.mf||'all';const n=(cards[f.id]||[]).filter(c=>mfFilter(c,mf)).length;
  app.innerHTML=`<p class="h5">対象</p><div class="tbox"><div class="tfold">${ic(I.folder).replace('<svg','<svg style="width:44px;color:var(--fold);flex:none"')}<span>${esc(f.name)}</span></div>
   <div class="row" style="justify-content:space-between;margin-top:14px;flex-wrap:nowrap"><span>暗記フラグ</span><button class="obtn" data-act="mfDlg">${(MF.find(x=>x[0]===mf)||MF[0])[1]}</button></div>
   <p class="mut" style="margin:10px 0 0">対象のカード：${n}枚</p></div>
  <p class="h5">テストのモードを選択</p>
  <button class="mode" data-act="tStart" ${n?'':'disabled'}><span class="row" style="flex-wrap:nowrap;gap:14px"><svg viewBox="0 0 24 24" style="width:40px;color:var(--acc);flex:none" fill="currentColor"><circle cx="9" cy="7" r="4"/><path d="M9 13c-3 0-7 1.5-7 4v2h10.5l-3-3 1.4-1.4L13 16.2V13.4C11.6 13.1 10.2 13 9 13zm5.6 5.6 6-6 1.4 1.4-7.4 7.4-4.4-4.4 1.4-1.4z"/></svg><b>セルフレビュー</b></span><span class="mut" style="font-size:15px">カードを見直しながら、暗記に自信があるか確認してみましょう。</span></button>`}
function renderThist(){const th=(lib.th||[]).slice().reverse();
  app.innerHTML=th.length?th.map(r=>`<div class="hrow" style="grid-template-columns:minmax(0,1fr) auto"><div><div class="lab">${fmtH(r.t)}</div>${esc(node(r.nid)?.name||'（削除したフォルダ）')}</div><b style="font-weight:500">${r.ok} / ${r.n}</b></div>`).join(''):'<p class="mut" style="text-align:center;padding:30px 0">まだテストの履歴がありません</p>'}

/* ---------- テスト ---------- */
let st={};
async function startTest(id,ids){
  const cs=await loadCards(id),p=lib.prefs;
  let list=ids||cs.filter(c=>p.range==='all'||(p.range==='todo'?!c.m:c.s)).map(c=>c.id);
  if(!list.length)return toast('出題できるカードがありません');
  if(p.mode==='choice'&&cs.length<2)return toast('4択には2枚以上のカードが必要です');
  if(p.shuffle&&!ids)shuf(list);
  sessions[id]={ids:list,i:0,mode:p.mode,dir:p.dir,res:{},opts:{},at:Date.now()};
  save('sessions',sessions);st={};closeSheet();go({name:'study',id});
}
async function resume(id){const cs=await loadCards(id);const s=sessions[id];const have=new Set(cs.map(c=>c.id));
  const done=s.ids.slice(0,s.i),rest=s.ids.slice(s.i).filter(x=>have.has(x));s.ids=done.concat(rest);
  if(s.i>=s.ids.length)return finish(id);st={};go({name:'study',id})}
const sides=(c,s)=>s.dir==='fb'?{q:c.f,a:c.b,ql:c.fl,al:c.bl}:{q:c.b,a:c.f,ql:c.bl,al:c.fl};
const norm=x=>String(x).normalize('NFKC').toLowerCase().replace(/[。．.!！?？]/g,'').replace(/\s+/g,' ').trim();
const curCard=()=>{const s=sessions[view.id];return s&&cards[view.id].find(x=>x.id===s.ids[s.i])};
function renderStudy(){
  const id=view.id,s=sessions[id],cs=cards[id];if(!s||!cs)return go({name:'folder',id});
  const c=cs.find(x=>x.id===s.ids[s.i]);if(!c){s.i++;return s.i>=s.ids.length?finish(id):renderStudy()}
  const sd=sides(c,s);let body='';
  const show=st.revealed||st.picked!=null||st.judged!=null;
  const card=`<div class="icard" data-act="${s.mode==='flip'?'flip':''}">${canSpeak?`<button class="spk" data-act="speak">読み上げ</button>`:''}${s.mode==='flip'&&!show?'<span class="hint">タップでめくる</span>':''}
   <div class="q">${esc(sd.q)}</div>${show?`<div class="a">${esc(sd.a)}</div>${c.c?`<div class="c">${esc(c.c)}</div>`:''}`:''}</div>`;
  if(s.mode==='flip')body=show?`<div class="ans3"><button class="g0" data-act="judge" data-v="0">分からない</button><button class="g1" data-act="judge" data-v="1">自信なし</button><button class="g2" data-act="judge" data-v="2">完璧</button></div>`:`<div class="ans"><button style="grid-column:1/-1" data-act="flip">答えを見る</button></div>`;
  if(s.mode==='choice'){
    if(!s.opts[s.i]){const pool=[...new Set(cs.filter(x=>x.id!==c.id).map(x=>sides(x,s).a).filter(a=>a.trim()&&norm(a)!==norm(sd.a)))];s.opts[s.i]=shuf(shuf(pool).slice(0,3).concat(sd.a));save('sessions',sessions)}
    body=`<div class="opts">${s.opts[s.i].map((o,k)=>{let cl='';if(st.picked!=null){if(norm(o)===norm(sd.a))cl='right';else if(k===st.picked)cl='wrong'}return `<button class="${cl}" data-act="pick" data-k="${k}" ${st.picked!=null?'disabled':''}>${esc(o)}</button>`}).join('')}</div>
    ${st.picked!=null?`<div class="ans"><button class="pri" style="grid-column:1/-1" data-act="next">次へ</button></div>`:''}`;
  }
  if(s.mode==='type')body=st.judged==null?`<form id="tf" class="row" style="margin-top:14px"><input id="ti" autocomplete="off" autocapitalize="off" placeholder="答えを入力" style="flex:1"><button class="pri">答え合わせ</button></form>`
    :`<div class="verdict" style="color:${st.judged?'var(--ok)':'var(--red)'}">${st.judged?'正解':'不正解'}</div>${st.typed?`<p class="mut">あなたの答え：${esc(st.typed)}</p>`:''}<div class="ans">${st.judged?'':'<button data-act="override">正解にする</button>'}<button class="pri" style="${st.judged?'grid-column:1/-1':''}" data-act="next">次へ</button></div>`;
  app.innerHTML=`<div class="row" style="justify-content:space-between"><button data-act="pause">中断して戻る</button><span class="mut">${s.i+1} / ${s.ids.length}</span><span style="width:40px"></span></div>
   <div class="prog"><i style="width:${(s.i/s.ids.length*100).toFixed(1)}%"></i></div>${card}${body}
   <p class="mut" style="margin-top:16px">1問ごとに自動保存。中断してもいつでも続きから再開できます。</p>`;
  const tf=$('#tf');if(tf){const ti=$('#ti');ti.focus();tf.onsubmit=e=>{e.preventDefault();const v=ti.value;if(!v.trim())return;st.typed=v;
    st.judged=norm(sd.a).split(/\s*[,、;；/／]\s*/).concat(norm(sd.a)).includes(norm(v));renderStudy()}}
}
function answer(g){
  const id=view.id,s=sessions[id],c=curCard();
  if(c){if(s.mode==='flip')s.res[c.id]=+g;else{s.res[c.id]=g?2:0;setMem(c,!!g);saveCards(id)}}
  s.i++;st={};
  if(s.i>=s.ids.length)return finish(id);
  save('sessions',sessions);renderStudy();const ic2=app.querySelector('.icard');if(ic2)ic2.classList.add('a-next');
}
function finish(id){const s=sessions[id];const ok=Object.values(s.res).filter(v=>v===2).length;lib.th=(lib.th||[]).concat({t:Date.now(),nid:id,ok,n:Object.keys(s.res).length}).slice(-100);save('lib',lib);view={name:'result',id,res:s.res,ids:s.ids.filter(x=>x in s.res),dir:s.dir,tab:'all'};delete sessions[id];save('sessions',sessions);render()}
const GR=[[2,'完璧','#37c85a'],[1,'自信なし','#f5a623'],[0,'分からない','#ff2d55']];
function pie(cnt,n){const cx=100,cy=100,r=96;let a0=-Math.PI/2,out='',lab='';
  for(const [g,name,col] of GR){const v=cnt[g];if(!v)continue;const fr=v/n,a1=a0+fr*2*Math.PI;
    if(fr>=0.9999)out+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${col}"/>`;
    else{const x0=cx+r*Math.cos(a0),y0=cy+r*Math.sin(a0),x1=cx+r*Math.cos(a1),y1=cy+r*Math.sin(a1);out+=`<path d="M${cx} ${cy}L${x0.toFixed(2)} ${y0.toFixed(2)}A${r} ${r} 0 ${fr>0.5?1:0} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}Z" fill="${col}"/>`}
    const am=(a0+a1)/2,lr=fr>=0.9999?0:(fr>0.25?r*.45:r*.68),lx=cx+lr*Math.cos(am),ly=cy+lr*Math.sin(am)-(fr>=0.9999?20:0);
    lab+=`<text x="${lx.toFixed(1)}" y="${(ly-4).toFixed(1)}" text-anchor="middle" font-size="15" fill="#fff">${Math.round(fr*100)} %</text><text x="${lx.toFixed(1)}" y="${(ly+15).toFixed(1)}" text-anchor="middle" font-size="15" fill="#fff">${name}</text>`;a0=a1}
  return `<svg viewBox="0 0 200 200" class="pie" role="img" aria-label="結果の割合">${out}${lab}</svg>`}
function renderResult(){
  const {id,res}=view,cs=cards[id]||[],ids=view.ids||Object.keys(res),n=ids.length;const by=new Map(cs.map(c=>[c.id,c]));
  const cnt={0:0,1:0,2:0};ids.forEach(x=>cnt[res[x]]++);const tab=view.tab||'all';
  const shown=ids.filter(x=>by.has(x)&&(tab==='all'||res[x]===+tab)).map(x=>by.get(x));
  const s2=c=>view.dir==='bf'?{q:c.b,a:c.f,ql:c.bl}:{q:c.f,a:c.b,ql:c.fl};
  app.innerHTML=`<div class="rtop">${pie(cnt,n||1)}<p class="rmsg">完璧は${cnt[2]}問でした（${n}問中）</p>
   <div class="rbtns"><button class="tbtn" data-act="rRetry">再度セルフレビュー</button><button class="tbtn" data-act="rApply">結果を反映</button></div></div>
  <div class="tabs t4">${[['all','すべて'],['0','分からない'],['1','自信なし'],['2','完璧']].map(([k,l])=>`<button class="${tab===k?'on':''}" data-act="rTab" data-v="${k}">${l}</button>`).join('')}</div>
  <div class="rcar">${shown.map(c=>{const d=s2(c),g=GR.find(x=>x[0]===res[c.id]);return `<div class="rcard"><div class="rl">質問</div><div class="rbox">${esc(d.q)}${canSpeak?`<button class="rspk" data-act="rSpeak" data-id="${c.id}" aria-label="読み上げ">${ic(J.vol)}</button>`:''}</div>
    <div class="rl">正しい答え</div><div class="rbox a">${esc(d.a)}${c.c?`<div class="ccom">${esc(c.c)}</div>`:''}</div>
    <div class="rl">あなたの評価</div><div class="chip" style="background:${g[2]}">${g[1]}</div></div>`}).join('')||'<p class="mut" style="padding:30px 10px">この評価のカードはありません</p>'}</div>`;
}
function checkDlg(title,items,okAct){
  openSheet('',`<p class="cdt">${esc(title)}</p><div class="cbody"><div class="row" style="justify-content:space-between"><button class="ghost lk" data-act="ckAll" data-v="1">すべて選択</button><button class="ghost lk" data-act="ckAll" data-v="0">すべて解除</button></div>
   ${items.map(([k,l,on])=>`<label class="chk" style="min-height:52px;font-size:16px"><input type="checkbox" data-ck="${k}" ${on?'checked':''}>${l}</label>`).join('')}</div>
   <div class="bfoot"><button class="gbtn" data-act="close">キャンセル</button><button class="tbtn" data-act="${okAct}">実行</button></div>`)}

/* ---------- ダイアログ ---------- */
const sheet=$('#sheet'),panel=$('#panel');let sheetCtx={};
function openSheet(title,html,ctx,nox){sheetCtx=ctx||{};panel.innerHTML=`<div class="ph"><h2>${esc(title)}</h2>${nox?'':`<button class="xbtn" data-act="close" aria-label="閉じる">${ic(I.close)}</button>`}</div>${html}`;sheet.hidden=false}
const closeSheet=()=>{sheet.hidden=true;panel.innerHTML=''};
sheet.addEventListener('click',e=>{if(e.target===sheet)closeSheet()});
const curPid=()=>view.name==='folder'?view.id:null;
const radios=(name,opts,cur)=>opts.map(([k,l])=>`<label class="radio"><input type="radio" name="${name}" value="${k}" ${k===cur?'checked':''}>${l}</label>`).join('');
function sortDlg(){openSheet('並び替え順を選んでください。',radios('fs',SORTS,sortKey(curPid()))+`<div class="dfoot"><button class="cancel" data-act="close">キャンセル</button><button data-act="sortOK">完了</button></div>`,{},true)}
const lb=v=>{const L=LANGL.find(x=>x[0]===v)||[v,v,v.slice(0,2)];return `<span class="dot" style="background:${LCOL[v]||'#d6d6d6'}">${esc(L[2])}</span><span style="flex:1">${esc(L[1])}</span><span class="chev">${ic(I.chev)}</span>`};
function newFolderDlg(){const p=node(curPid())||{};sheetCtx={fl:p.fl||'',bl:p.bl||'',pid:curPid()};drawNewFolder()}
function drawNewFolder(){const c=sheetCtx;
  openSheet('新しいフォルダを作成',`<div class="box"><input id="nfName" placeholder="新規フォルダの名前を入力..." value="${esc(c.name||'')}"><button class="pill" data-act="nfCreate">この名前で作成</button></div>
  <div style="margin-top:16px"><button class="pill" data-act="nfQuick">とにかく作成（後で名前を編集）</button></div><hr>
  <div class="box"><div class="row" style="justify-content:space-between;flex-wrap:nowrap"><span style="font-size:15px">カード新規作成時の言語初期設定</span><button class="ibtn" data-act="nfInfo" aria-label="説明">i</button></div>
  ${c.info?'<p class="mut" style="margin:0">このフォルダでカードを作るときの、表面と裏面の言語の初期値です（読み上げに使います）。あとから変更できます。</p>':''}
  <div><div class="mut" style="margin:0 0 6px 8px">表面</div><button class="langbtn" data-act="nfLang" data-k="fl">${lb(c.fl)}</button></div>
  <div><div class="mut" style="margin:0 0 6px 8px">裏面</div><button class="langbtn" data-act="nfLang" data-k="bl">${lb(c.bl)}</button></div></div>`,c);
  const n=$('#nfName');n.oninput=()=>c.name=n.value}
function langPick(k){const c=sheetCtx;
  openSheet(k==='fl'?'表面の言語':'裏面の言語',LANGL.map(([v,l,s])=>`<label class="radio"><input type="radio" name="lp" value="${v}" ${v===c[k]?'checked':''}><span class="dot" style="background:${LCOL[v]||'#d6d6d6'};width:32px;height:32px">${esc(s)}</span>${l}</label>`).join('')+`<div class="dfoot"><button class="cancel" data-act="lpBack">キャンセル</button><button data-act="lpOK" data-k="${k}">完了</button></div>`,c)}
function createFolder(name){const n=newNode(name,sheetCtx.pid);n.fl=sheetCtx.fl||'';n.bl=sheetCtx.bl||'';open[sheetCtx.pid]=true;save('lib',lib);closeSheet();render();return n}
function moveDlg(fid){const f=node(fid);const bad=new Set([fid,...desc(fid).map(x=>x.id)]);
  const opts=[['','ホーム（いちばん上の階層）',0],...lib.nodes.filter(n=>!bad.has(n.id)).map(n=>[n.id,n.name,pathOf(n.id).length])];
  const sortTree=[];const walk=(p,d)=>kids(p).forEach(n=>{if(!bad.has(n.id)){sortTree.push([n.id,n.name,d]);walk(n.id,d+1)}});walk(null,1);
  openSheet(`「${f.name}」を移動`,`<p class="mut" style="margin-top:0">移動先のフォルダを選んでください。</p><div class="tree2">${[opts[0],...sortTree].map(([v,l,d])=>`<label class="radio" style="--d:${d}"><input type="radio" name="mv" value="${v}" ${(f.parent||'')===v?'checked':''}>${d?ic(I.folder).replace('<svg','<svg style="width:22px;color:var(--fold);flex:none"'):''}${esc(l)}</label>`).join('')}</div>
  <p class="mut" style="margin:14px 0 6px">同じ場所での並び順</p><div class="row"><button data-act="moveOrd" data-k="up">1つ上へ</button><button data-act="moveOrd" data-k="down">1つ下へ</button></div>
  <div class="dfoot"><button class="cancel" data-act="close">キャンセル</button><button data-act="moveOK">移動</button></div>`,{fid},true)}
function delDlg(fid){const f=node(fid),s=stats(fid);
  openSheet('フォルダを削除',`<p style="font-size:17px;margin-top:0">「${esc(f.name)}」を削除しますか？</p>${s.sub||s.n?`<p class="mut">中のサブフォルダー ${s.sub}個・カード ${s.n}枚もすべて削除されます。元に戻せません。</p>`:''}
  <div class="dfoot"><button data-act="close">キャンセル</button><button class="cancel" data-act="delFolderOK">削除</button></div>`,{fid},true)}
function exportDlg(){
  if(!lib.nodes.length)return toast('書き出すフォルダがありません');
  const rows=[];const walk=(p,d)=>kids(p).forEach(n=>{rows.push([n,d]);walk(n.id,d+1)});walk(null,0);
  openSheet('書き出し',`<p class="mut" style="margin-top:0">選んだフォルダのカードを1つのCSVにまとめます。各行にフォルダの場所（Path）が入るので、そのまま「読み込み」で元の場所に戻せます。親を選ぶと中のサブフォルダーも選ばれます。</p>
  <div class="row"><button class="tg" data-act="exAll" data-v="1">すべて選択</button><button class="tg" data-act="exAll" data-v="0">選択解除</button></div>
  <div class="tree2">${rows.map(([n,d])=>`<label class="chk" style="--d:${d}"><input type="checkbox" data-en="${n.id}">${esc(n.name)}<span class="mut">${n.n||0}枚</span></label>`).join('')}</div>
  <label class="chk"><input type="checkbox" id="exFlags">暗記・ブックマークの状態も含める</label>
  <label class="chk"><input type="checkbox" id="exWH">WordHolic用（1つだけ選んだとき。Path列なし）</label>
  <div class="bar"><button class="pri" data-act="doExport">CSVを作る</button></div><div id="exOut"></div>`)}
async function doExport(){
  const ids=[...panel.querySelectorAll('[data-en]:checked')].map(x=>x.dataset.en);if(!ids.length)return toast('フォルダを選んでください');
  const flags=$('#exFlags').checked,wh=$('#exWH').checked&&ids.length===1;if($('#exWH').checked&&ids.length>1)toast('WordHolic用は1つだけ選んだときのみ。通常形式で作ります');
  const head=(wh?[]:['Path']).concat(['FrontText','BackText','Comment','FrontTextLanguage','BackTextLanguage']).concat(flags?['Memorized','Bookmarked']:[]);
  const lines=[head.join(',')];let n=0,k=0;
  for(const id of ids){const cs=await loadCards(id);if(cs.length)k++;const path=pathOf(id).join(SEP);
    for(const c of cs){n++;lines.push((wh?[]:[path]).concat([c.f,c.b,c.c,c.fl,c.bl]).concat(flags?[c.m?1:0,c.s?1:0]:[]).map(cell).join(','))}}
  const t=new Date();sheetCtx.csv=lines.join('\n');
  sheetCtx.fname=(ids.length===1?node(ids[0]).name.replace(/[\\/:*?"<>|]/g,'_'):'単語帳')+`_${t.getFullYear()}${p2(t.getMonth()+1)}${p2(t.getDate())}.csv`;
  $('#exOut').innerHTML=`<p><b style="font-weight:500">${k}フォルダ・${n}枚</b>をまとめました。</p><div class="bar"><button class="pri" data-act="exCopy">コピー</button>${NATIVE?'<button data-act="exNative">保存・共有</button>':(dl||APP?'<button data-act="exSave">ファイルで保存</button>':'')+(APP&&navigator.canShare?'<button data-act="exShare">共有</button>':'')}</div><textarea id="exText" readonly rows="8"></textarea>`;
  $('#exText').value=sheetCtx.csv;
}

/* 読み込み */
let imp=[];
function importBase(){return view.name==='folder'?view.id:(view.name==='menu'&&view.from&&view.from.name==='folder'?view.from.id:'')}
function importDlg(){const base=importBase();
  openSheet('単語データ取り込み',`<label class="field"><span>CSVファイル（複数まとめて選べます）</span><input type="file" id="imFiles" accept=".csv,.txt,.tsv,text/csv,text/plain" multiple></label>
  <p class="mut" id="imCount" style="margin:-4px 0 6px"></p>
  <label class="field"><span>取り込み先のフォルダ</span><select id="imDest">${nodeOpts(base,true)}</select></label>
  <label class="chk"><input type="checkbox" id="imPer" checked>ファイルごとに1つのフォルダを作る（フォルダ名＝ファイル名）</label>
  <p class="mut" style="margin:2px 0 0">例：「ドイツ語」を選んで Part1.csv を取り込むと、ドイツ語の中に「Part1」フォルダができます。オフにすると、CSVの中の場所（Path列）どおりに振り分けます。</p>
  <details style="margin-top:14px"><summary class="mut" style="cursor:pointer">CSVの中身を貼り付けて取り込む</summary><label class="field"><span>貼り付け（場所はPath列どおり）</span><textarea id="imText" placeholder="Path,FrontText,BackText,Comment,FrontTextLanguage,BackTextLanguage"></textarea></label></details>
  <div class="bar"><button class="pri" data-act="imParse">内容を確認</button></div>`);
  const fi=$('#imFiles');fi.onchange=()=>{const n=fi.files.length;$('#imCount').textContent=n?`${n}個のファイルを選択中`:''}}
async function imParse(){
  const groups=[],base=$('#imDest').value,per=$('#imPer').checked;
  for(const f of [...$('#imFiles').files]){const name=f.name.replace(/\.[^.]+$/,'');
    if(per){const tmp=[];sourceToGroups(await f.text(),name,tmp);const g={key:'file:'+f.name,segs:[name],rows:tmp.flatMap(x=>x.rows),inc:true,flags:tmp.some(x=>x.flags),file:1};groups.push(g)}
    else sourceToGroups(await f.text(),name,groups)}
  const tx=$('#imText').value;if(tx.trim())sourceToGroups(tx,'貼り付け',groups);
  imp=groups.filter(g=>g.rows.length);if(!imp.length)return toast('読み込めるカードが見つかりませんでした');
  imp.sort((x,y)=>x.file&&y.file?x.segs[0].localeCompare(y.segs[0],'ja',{numeric:true,sensitivity:'base'}):0);
  for(const g of imp){
    if(g.file){const ex=lib.nodes.find(x=>(x.parent||'')===base&&x.name===g.segs[0]);
      if(ex){g.dest=ex.id;g.mode='replace'}else{g.dest='new';g.mode='add'}g.np=base;g.nn=g.segs[0];continue}
    const hit=findPath(g.segs);
    if(hit){g.dest=hit.id;g.mode='replace';g.np='';g.nn=g.segs.join(SEP)}
    else{let p=null,i=0;for(;i<g.segs.length;i++){const n=lib.nodes.find(x=>(x.parent||null)===p&&x.name===g.segs[i]);if(!n)break;p=n.id}
      g.dest='new';g.mode='add';g.np=p||(base&&i===0&&g.segs.length===1?base:'')||'';g.nn=g.segs.slice(i).join(SEP)}}
  drawImport();
}
function nodeOpts(sel,withHome){const rows=[];const walk=(p,d)=>kids(p).forEach(n=>{rows.push([n,d]);walk(n.id,d+1)});walk(null,0);
  return (withHome?`<option value="" ${sel===''?'selected':''}>ホーム（いちばん上）</option>`:'')+rows.map(([n,d])=>`<option value="${n.id}" ${sel===n.id?'selected':''}>${'\u3000'.repeat(d)}${esc(n.name)}</option>`).join('')}
function drawImport(){
  const tot=imp.filter(g=>g.inc).reduce((a,g)=>a+g.rows.length,0);
  openSheet('行き先を決める',`<div class="grp"><b style="font-weight:500">まとめて設定</b><div class="g2" style="margin-top:6px"><label class="field"><span>新しく作るものをすべてこの中へ</span><select id="bulkP"><option value="-">—</option>${nodeOpts('-',true)}</select></label>
   <label class="field"><span>既存のフォルダへの入れ方をすべて</span><select id="bulkM"><option value="">—</option><option value="add">追加</option><option value="replace">置き換え</option></select></label></div></div>
  ${imp.map((g,i)=>g.file&&!g.open?`<div class="grp" style="padding:4px 12px"><div class="row" style="flex-wrap:nowrap;justify-content:space-between"><label class="chk" style="flex:1"><input type="checkbox" data-gi="${i}" data-k="inc" ${g.inc?'checked':''}><span style="overflow-wrap:anywhere">${esc(g.segs[0])}</span><span class="mut">${g.rows.length}枚</span></label><button class="ghost" style="color:var(--acc);padding:0 4px" data-act="imOpen" data-i="${i}">変更</button></div>
   <div class="mut" style="margin:-4px 0 6px 32px">${g.dest==='new'?`→「${esc(g.np?pathOf(g.np).join(' > '):'ホーム')}」に新しいフォルダを作成`:`→ 既存の「${esc(node(g.dest).name)}」を${g.mode==='replace'?'置き換え':'に追加'}`}</div></div>`:`<div class="grp"><label class="chk"><input type="checkbox" data-gi="${i}" data-k="inc" ${g.inc?'checked':''}><span style="overflow-wrap:anywhere">${g.file?"":""}${esc(g.segs.join(SEP))}</span><span class="mut">${g.rows.length}枚</span></label>
   <div class="g2"><label class="field"><span>行き先</span><select data-gi="${i}" data-k="dest"><option value="new" ${g.dest==='new'?'selected':''}>新しいフォルダを作る</option>${nodeOpts(g.dest,false)}</select></label>
   ${g.dest==='new'?`<label class="field"><span>作る場所</span><select data-gi="${i}" data-k="np">${nodeOpts(g.np,true)}</select></label><label class="field" style="grid-column:1/-1"><span>名前（「 / 」で区切るとサブフォルダーも作ります）</span><input data-gi="${i}" data-k="nn" value="${esc(g.nn)}"></label>`
     :`<label class="field"><span>入れ方</span><select data-gi="${i}" data-k="mode"><option value="add" ${g.mode==='add'?'selected':''}>追加（今のカードの後ろに足す）</option><option value="replace" ${g.mode==='replace'?'selected':''}>置き換え（中身を入れ替える）</option></select></label>`}</div></div>`).join('')}
  <p class="mut">置き換えでも、表面が同じカードの暗記・ブックマークは引き継ぎます。</p>
  <div class="bar"><button class="pri" data-act="imApply">${tot}枚を読み込む</button><button data-act="import">戻る</button></div>`);
  $('#bulkP').onchange=e=>{const v=e.target.value;if(v!=='-'){imp.forEach(g=>{if(g.dest==='new')g.np=v});drawImport()}};
  $('#bulkM').onchange=e=>{if(e.target.value){imp.forEach(g=>{if(g.dest!=='new')g.mode=e.target.value});drawImport()}};
}
panel.addEventListener('change',e=>{const t=e.target;
  if(t.dataset.gi!=null){const g=imp[+t.dataset.gi],k=t.dataset.k;g[k]=t.type==='checkbox'?t.checked:t.value;if(k==='dest'||k==='inc'||k==='np')drawImport();return}
  if(t.dataset.en){const ids=new Set(desc(t.dataset.en).map(n=>n.id));panel.querySelectorAll('[data-en]').forEach(x=>{if(ids.has(x.dataset.en))x.checked=t.checked})}});
panel.addEventListener('input',e=>{const t=e.target;if(t.dataset.gi!=null&&t.dataset.k==='nn')imp[+t.dataset.gi].nn=t.value});
async function imApply(){
  let nd=0,nc=0;
  for(const g of imp.filter(x=>x.inc)){
    let d;
    if(g.dest==='new'){let p=g.np||null;const segs=splitPath(g.nn);if(!segs.length)segs.push(g.segs[g.segs.length-1]);
      for(const s of segs){d=lib.nodes.find(x=>(x.parent||null)===p&&x.name===s)||newNode(s,p);p=d.id}
      const r0=g.rows.find(r=>r.fl||r.bl);if(r0&&!d.n){d.fl=r0.fl;d.bl=r0.bl}}
    else d=node(g.dest);
    if(!d)continue;const cs=await loadCards(d.id);
    const now=Date.now();const rows=g.rows.map((r,k)=>({id:uid(),...r,t:now+k,h:r.m?[now]:[]}));
    if(g.dest!=='new'&&g.mode==='replace'){const old=new Map(cs.map(c=>[norm(c.f),c]));
      for(const r of rows){const o=old.get(norm(r.f));if(o){if(o.h&&o.h.length)r.h=o.h;r.t=o.t;if(!g.flags){r.m=o.m;r.s=o.s;r.h=o.h&&o.h.length?o.h:(o.m?[now]:[])}}}
      cards[d.id]=rows}
    else cards[d.id]=cs.concat(rows);
    saveCards(d.id);nd++;nc+=rows.length;
  }
  save('lib',lib);closeSheet();toast(`${nd}フォルダ・${nc}枚を読み込みました`);if(view.name==='menu')go(view.from||{name:'home'});else render();
}

/* ---------- 操作 ---------- */
let dl=null;
function removeNode(fid){for(const n of [node(fid),...desc(fid)]){save('d-'+n.id,null);delete sessions[n.id];delete cards[n.id]}
  const ids=new Set([fid,...desc(fid).map(n=>n.id)]);lib.nodes=lib.nodes.filter(n=>!ids.has(n.id));save('lib',lib);save('sessions',sessions)}
document.addEventListener('click',async e=>{
  const b=e.target.closest('[data-act]');if(!b||!b.dataset.act)return;const a=b.dataset.act,id=b.dataset.id;
  switch(a){
  case 'home':view.edit=false;go({name:'home'});break;
  case 'openFolder':go({name:'folder',id});break;
  case 'menu':go({name:'menu',from:view});break;
  case 'chkUpdate':toast('確認しています…');checkUpdate(true);break;
  case 'getUpdate':doUpdate();break;
  case 'updPerm':{closeSheet();try{await plug('Updater').openInstallSettings()}catch(e){}break}
  case 'updBrowser':closeSheet();location.href=APK_URL;break;
  case 'xClose':{const bk=view.name==='tset'?{name:'folder',id:view.id}:(view.from||{name:'home'});if(bk.name==='menu')go({name:'home'});else go(bk);break}
  case 'mFolderMove':{const fid=view.from.id;go(view.from);moveDlg(fid);break}
  case 'reviewHome':{const from=view.name==='menu'?view.from:view.from||{name:'home'};go({name:'rhome',from,by:view.by});break}
  case 'rvBy':view.by=b.dataset.v;renderReview();break;
  case 'rvHow':openSheet('継続復習の使い方','<p style="margin-top:0">カードを暗記済みにすると、「復習サイクル」の日数（初期設定は1・3・7・14・30日後）が過ぎた日に、そのカードは自動で未暗記に戻り、ここに「復習対象」として出てきます。</p><p>開いて見直し、覚えていたら暗記ボタンを押しましょう。暗記するたびに回数が増え、次の復習はもっと先になります。</p>');break;
  case 'rvOpen':case 'rvAll':{const g=a==='rvAll'?[...view.groups.values()].flat():view.groups.get(view.by==='folder'?b.dataset.k:+b.dataset.k);
    const ttl=a==='rvAll'?'すべての復習カード':(view.by==='folder'?node(b.dataset.k).name:`暗記${b.dataset.k}日後のカード`);
    go({name:'review',key:a==='rvAll'?'all':b.dataset.k,items:g.map(([n,c])=>[n,c.id]),ttl,from:view.from,by:view.by});break}
  case 'memSet':go({name:'memset',from:view.from,by:view.by});break;
  case 'rcSet':go({name:'rcset',from:view.from,by:view.by});break;
  case 'ntSet':go({name:'ntset',from:view.from,by:view.by});break;
  case 'stdDlg':openSheet('暗記基準回数',radios('std',[1,2,3,4,5,6,7,8,9,10].map(v=>[String(v),v+'回']),String(memP().std))+'<div class="dfoot"><button class="cancel" data-act="close">キャンセル</button><button data-act="stdOK">保存</button></div>',{},true);break;
  case 'stdOK':{lib.prefs.mem=Object.assign(memP(),{std:+panel.querySelector('[name=std]:checked').value});closeSheet();await loadAll();recount();renderMemSet();break}
  case 'memOn':{lib.prefs.mem=Object.assign(memP(),{on:!memP().on});await loadAll();recount();renderMemSet();break}
  case 'rcRep':lib.prefs.rc=Object.assign(rcP(),{rep:!rcP().rep});save('lib',lib);renderRcSet();break;
  case 'rcEdit':view.edit=!view.edit;renderRcSet();break;
  case 'rcDel':{lib.prefs.rc=Object.assign(rcP(),{t:rcP().t.filter(x=>x!==+b.dataset.v)});save('lib',lib);renderRcSet();break}
  case 'rcAdd':openSheet('復習タイミングを追加','<label class="field"><span>暗記してから何日後に復習するか</span><input type="number" id="rcN" min="1" max="999" inputmode="numeric" placeholder="例：60"></label><div class="dfoot"><button class="cancel" data-act="close">キャンセル</button><button data-act="rcAddOK">追加</button></div>',{},true);setTimeout(()=>$('#rcN')?.focus(),50);break;
  case 'rcAddOK':{const v=Math.round(+$('#rcN').value);if(!(v>=1)){toast('1以上の日数を入れてください');break}const t=rcP().t;if(!t.includes(v))t.push(v);lib.prefs.rc=Object.assign(rcP(),{t});save('lib',lib);closeSheet();renderRcSet();break}
  case 'tset':go({name:'tset',id:id||view.from?.id||view.id,mf:lib.prefs.mf||'all'});break;
  case 'thist':go({name:'thist',id:view.id});break;
  case 'mfDlg':openSheet('テスト対象のカードを絞るための暗記条件を選択してください。',radios('mf',MF,view.mf||'all')+'<div class="dfoot"><button class="cancel" data-act="close">キャンセル</button><button data-act="mfOK">保存</button></div>',{},true);break;
  case 'mfOK':view.mf=panel.querySelector('[name=mf]:checked').value;lib.prefs.mf=view.mf;save('lib',lib);closeSheet();renderTset();break;
  case 'tStart':{const f=node(view.id),ids=cards[f.id].filter(c=>mfFilter(c,view.mf||'all')).map(c=>c.id);lib.prefs.mode='flip';lib.prefs.dir=f.backFirst?'bf':'fb';startTest(f.id,shuf(ids));break}
  case 'toggleSub':open[view.id]=open[view.id]===false;renderFolder();break;
  case 'sortDlg':sortDlg();break;
  case 'sortOK':{const v=panel.querySelector('[name=fs]:checked');if(v){const p=curPid();if(p)node(p).sort=v.value;else lib.prefs.fsort=v.value;save('lib',lib)}closeSheet();render();break}
  case 'toggleEdit':view.edit=!view.edit;render();break;
  case 'newFolderDlg':newFolderDlg();break;
  case 'nfCreate':{const n=$('#nfName').value.trim();if(!n){toast('名前を入力してください');$('#nfName').focus();break}createFolder(n);break}
  case 'nfQuick':createFolder('新しいフォルダ');toast('作成しました。「編集」から名前を変えられます');break;
  case 'nfInfo':sheetCtx.info=!sheetCtx.info;drawNewFolder();break;
  case 'nfLang':langPick(b.dataset.k);break;
  case 'lpOK':{const v=panel.querySelector('[name=lp]:checked');if(v)sheetCtx[b.dataset.k]=v.value;drawNewFolder();break}
  case 'lpBack':drawNewFolder();break;
  case 'moveF':moveDlg(id);break;
  case 'moveOK':{const f=node(sheetCtx.fid),v=panel.querySelector('[name=mv]:checked');if(!v)break;const np=v.value||null;
    if((f.parent||null)!==np){f.parent=np;lib.nodes=lib.nodes.filter(n=>n!==f).concat(f);save('lib',lib);toast(`「${f.name}」を${np?'「'+node(np).name+'」の中':'ホーム'}へ移動しました`)}closeSheet();render();break}
  case 'moveOrd':{const f=node(sheetCtx.fid);const sib=kids(f.parent||null);const i=sib.indexOf(f),j=b.dataset.k==='up'?i-1:i+1;if(j<0||j>=sib.length)break;
    sib.splice(i,1);sib.splice(j,0,f);const set=new Set(sib);lib.nodes=lib.nodes.filter(n=>!set.has(n)).concat(sib);
    if(f.parent)node(f.parent).sort='custom';else lib.prefs.fsort='custom';save('lib',lib);render();toast(b.dataset.k==='up'?'1つ上へ移動しました':'1つ下へ移動しました');break}
  case 'askDelF':delDlg(id);break;
  case 'delFolderOK':removeNode(sheetCtx.fid);closeSheet();render();toast('削除しました');break;
  case 'fullView':go({name:'full',id:view.id});break;
  case 'listView':go({name:'list',id:view.id});break;
  case 'cflip':{if(swiped)break;const k=carCtx().key;flip[k]=!flip[k];stopSS();carMove('flip');drawCar();break}
  case 'cprev':case 'cnext':{const k=carCtx().key;pos[k]=Math.max(0,(pos[k]||0)+(a==='cnext'?1:-1));flip[k]=false;stopSS();carMove(a==='cnext'?'next':'prev');drawCar();break}
  case 'cstar':case 'cmem':{e.stopPropagation();const X=carCtx(),c=X.list[pos[X.key]||0];if(a==='cstar')c.s=c.s?0:1;else setMem(c,!c.m);saveCards(nidOf(c));drawCar();break}
  case 'ssPlay':if(ss.on){stopSS();drawCar()}else runSS();break;
  case 'ssRep':setSS({rep:!ssP().rep});drawCar();break;
  case 'ssRd':setSS({rd:!ssP().rd});drawCar();break;
  case 'spd':setSS({spd:Math.max(0,Math.min(4,ssP().spd+ +b.dataset.v))});drawCar();break;
  case 'ssOpen':ssDlg();break;
  case 'ssOK':setSS({rs:panel.querySelector('[name=rs]:checked').value,w1:+$('#w1').value,w2:+$('#w2').value});closeSheet();drawCar();break;
  case 'vset':{const f=node(view.id);go({name:'vset',id:f.id,d:{fb:f.fb||'',fm:f.fm||'',csort:f.csort||'custom',side:f.backFirst?'back':'front'}});break}
  case 'vsSet':{const d=view.d,k=b.dataset.k,v=b.dataset.v;d[k]=(k==='fb'||k==='fm')&&d[k]===v?'':v;renderVset();break}
  case 'vsGrp':{const d=view.d,k=b.dataset.k;d[k]=d[k]?'':(k==='fb'?'only':'todo');renderVset();break}
  case 'vsClear':view.d={fb:'',fm:'',csort:'custom',side:'front'};renderVset();break;
  case 'vsApply':{const f=node(view.id),d=view.d;f.fb=d.fb;f.fm=d.fm;f.csort=d.csort;f.backFirst=d.side==='back';if(d.csort==='shuffle')delete shufOrder[f.id];pos[f.id]=0;flip[f.id]=false;save('lib',lib);go({name:'folder',id:f.id});break}
  case 'editType':editTypeDlg();break;
  case 'etOK':{const v=panel.querySelector('[name=et]:checked').value;if(v==='bulk')bulkDlg();else{const X=carCtx(),c=X.list[pos[X.key]||0];closeSheet();if(c)openCedit(c.id);else toast('表示中のカードがありません')}break}
  case 'editCard':openCedit(id);break;
  case 'newCard':{const f=node(view.id);go({name:'cedit',id:f.id,cid:null,d:{f:'',b:'',c:'',fl:f.fl||'',bl:f.bl||''}});break}
  case 'ceLang':{const k=b.dataset.k;langPick2(k,view.d[k],v=>{view.d[k]=v;renderCedit()});break}
  case 'lp2OK':{const v=panel.querySelector('[name=lp2]:checked');const fn=sheetCtx.onOK;closeSheet();if(v)fn(v.value);break}
  case 'ceSave':{const f=node(view.id),d=view.d;if(!d.f.trim()){toast('表面を入力してください');break}
    if(view.cid)Object.assign(cards[f.id].find(x=>x.id===view.cid),{f:d.f,b:d.b,c:d.c,fl:d.fl,bl:d.bl});else cards[f.id].push({id:uid(),f:d.f,b:d.b,c:d.c,fl:d.fl,bl:d.bl,m:0,s:0,t:Date.now(),h:[]});
    f.fl=d.fl;f.bl=d.bl;saveCards(f.id);toast('保存しました');if(b.dataset.next){go({name:'cedit',id:f.id,cid:null,d:{f:'',b:'',c:'',fl:d.fl,bl:d.bl}})}else go({name:view.from||'folder',id:f.id});break}
  case 'ceDel':confirmDlg('カードを削除','このカードを削除しますか？元に戻せません。','削除',()=>{const f=node(view.id);cards[f.id]=cards[f.id].filter(c=>c.id!==view.cid);saveCards(f.id);go({name:'folder',id:f.id});toast('削除しました')});break;
  case 'ceMove':pickFolderDlg('移動先のフォルダを選んでください',view.id,async to=>{const n=await moveCards(view.id,[view.cid],to);go({name:'folder',id:view.id});toast(`「${node(to).name}」へ移動しました`)});break;
  case 'pfOK':{const v=panel.querySelector('[name=pf]:checked');if(!v){toast('移動先を選んでください');break}const fn=sheetCtx.onOK;closeSheet();fn(v.value);break}
  case 'cfOK':{const fn=sheetCtx.onOK;closeSheet();fn();break}
  case 'histView':go({name:'hist',id:view.id,cid:view.cid,back:view});break;
  case 'histEdit':view.edit=!view.edit;render();break;
  case 'histDel':{const c=cards[view.id].find(x=>x.id===view.cid);c.h.splice(+b.dataset.i,1);saveCards(view.id);renderHist();break}
  case 'backEdit':{const bk=view.back;go(bk||{name:'folder',id:view.id});break}
  case 'bulkOK':{const v=panel.querySelector('[name=bk]:checked').value,f=node(view.id),cs=cards[f.id];closeSheet();
    if(v==='unmem'){cs.forEach(c=>c.m=0);saveCards(f.id);drawCar();toast('暗記済みをすべて解除しました')}
    else if(v==='unstar'){cs.forEach(c=>c.s=0);saveCards(f.id);drawCar();toast('ブックマークをすべて解除しました')}
    else if(v==='fl'||v==='bl')langPick2(v,f[v]||'',l=>{cs.forEach(c=>c[v]=l);f[v]=l;saveCards(f.id);toast('音声言語を変更しました')});
    else if(['del','move','dup'].includes(v))go({name:'select',id:f.id,mode:v,sel:new Set()});
    else{const k=v.slice(1),t=(a,b)=>a.f.localeCompare(b.f,'ja',{numeric:true,sensitivity:'base'});cs.sort(k==='cdesc'?(a,b)=>(b.t||0)-(a.t||0):k==='casc'?(a,b)=>(a.t||0)-(b.t||0):k==='tasc'?t:(a,b)=>t(b,a));f.csort='custom';pos[f.id]=0;saveCards(f.id);render();toast('カスタム並び順をリセットしました')}
    break}
  case 'selTog':{const s=view.sel;s.has(id)?s.delete(id):s.add(id);renderSelect();break}
  case 'selAll':{view.sel=new Set(b.dataset.v==='1'?cards[view.id].map(c=>c.id):[]);renderSelect();break}
  case 'selGo':{const ids=[...view.sel],f=node(view.id);if(!ids.length)break;
    if(view.mode==='move')pickFolderDlg('移動先のフォルダを選んでください',f.id,async to=>{const n=await moveCards(f.id,ids,to);go({name:'folder',id:f.id});toast(`${n}枚を「${node(to).name}」へ移動しました`)});
    if(view.mode==='del')confirmDlg('カードを削除',`選択した${ids.length}枚を削除しますか？元に戻せません。`,'削除',()=>{const s=new Set(ids);cards[f.id]=cards[f.id].filter(c=>!s.has(c.id));saveCards(f.id);go({name:'folder',id:f.id});toast(`${ids.length}枚を削除しました`)});
    if(view.mode==='dup'){const s=new Set(ids),now=Date.now();cards[f.id]=cards[f.id].concat(cards[f.id].filter(c=>s.has(c.id)).map((c,k)=>({...c,id:uid(),t:now+k,h:[],m:0})));saveCards(f.id);go({name:'folder',id:f.id});toast(`${ids.length}枚を複製しました`)}
    break}
  case 'resume':resume(id);break;
  case 'pause':save('sessions',sessions);toast('中断しました。続きからいつでも再開できます');go({name:'folder',id:view.id});break;
  case 'flip':if(!st.revealed){st.revealed=true;renderStudy()}break;
  case 'speak':{e.stopPropagation();const s=sessions[view.id],sd=sides(curCard(),s);speak(sd.q,sd.ql);break}
  case 'judge':answer(+b.dataset.v);break;
  case 'rTab':view.tab=b.dataset.v;renderResult();break;
  case 'rSpeak':{const c=cards[view.id].find(x=>x.id===id);if(c){const d=view.dir==='bf'?[c.b,c.bl]:[c.f,c.fl];speak(d[0],d[1])}break}
  case 'rRetry':{const cnt={0:0,1:0,2:0};view.ids.forEach(x=>cnt[view.res[x]]++);const it=[[0,'分からないのみ'],[1,'自信なしのみ'],[2,'完璧のみ']].filter(([k])=>cnt[k]).map(([k,l])=>[k,l,k!==2]);
    checkDlg('もう一度セルフレビューしたいカードの種類を選択してください。（複数選択可）',it,'rRetryOK');break}
  case 'rRetryOK':{const sel=[...panel.querySelectorAll('[data-ck]:checked')].map(x=>+x.dataset.ck);if(!sel.length){toast('種類を選んでください');break}
    const ids=view.ids.filter(x=>sel.includes(view.res[x])&&cards[view.id].some(c=>c.id===x));closeSheet();lib.prefs.mode='flip';lib.prefs.dir=view.dir||'fb';startTest(view.id,shuf(ids));break}
  case 'rApply':{const cnt={0:0,1:0,2:0};view.ids.forEach(x=>cnt[view.res[x]]++);const pv=lib.prefs.rap||{};
    const it=[['2m','完璧のカードを暗記済みにする',2],['2s','完璧のカードのブックマークを外す',2],['1u','自信なしのカードを未暗記にする',1],['1b','自信なしのカードをブックマークする',1],['0u','分からなかったカードを未暗記にする',0],['0b','分からなかったカードをブックマークする',0]].filter(x=>cnt[x[2]]).map(([k,l])=>[k,l,!!pv[k]]);
    checkDlg('セルフレビュー結果をカードに反映する内容を選択してください。（複数選択可）',it,'rApplyOK');break}
  case 'rApplyOK':{const sel={};panel.querySelectorAll('[data-ck]').forEach(x=>sel[x.dataset.ck]=x.checked);lib.prefs.rap=Object.assign(lib.prefs.rap||{},sel);
    const by=new Map(cards[view.id].map(c=>[c.id,c]));let n=0;
    for(const x of view.ids){const c=by.get(x);if(!c)continue;const g=view.res[x];
      if(g===2){if(sel['2m']&&!c.m){setMem(c,true);n++}if(sel['2s']&&c.s){c.s=0;n++}}
      if(g===1){if(sel['1u']&&c.m){c.m=0;n++}if(sel['1b']&&!c.s){c.s=1;n++}}
      if(g===0){if(sel['0u']&&c.m){c.m=0;n++}if(sel['0b']&&!c.s){c.s=1;n++}}}
    saveCards(view.id);closeSheet();toast(n?'結果をカードに反映しました':'変更はありませんでした');break}
  case 'ckAll':panel.querySelectorAll('[data-ck]').forEach(x=>x.checked=b.dataset.v==='1');break;
  case 'pick':{const s=sessions[view.id];st.picked=+b.dataset.k;st.ok=norm(s.opts[s.i][st.picked])===norm(sides(curCard(),s).a);renderStudy();break}
  case 'override':st.judged=true;renderStudy();break;
  case 'next':answer(sessions[view.id].mode==='choice'?!!st.ok:!!st.judged);break;
  case 'export':exportDlg();break;
  case 'exAll':panel.querySelectorAll('[data-en]').forEach(x=>x.checked=b.dataset.v==='1');break;
  case 'doExport':doExport();break;
  case 'exCopy':{try{await navigator.clipboard.writeText(sheetCtx.csv);toast('コピーしました')}catch(err){const t=$('#exText');t.focus();t.select();toast('選択しました。長押しでコピーしてください')}break}
  case 'exNative':{try{const w=await plug('Filesystem').writeFile({path:sheetCtx.fname,data:'\uFEFF'+sheetCtx.csv,directory:'CACHE',encoding:'utf8'});await plug('Share').share({title:sheetCtx.fname,files:[w.uri],dialogTitle:'CSVの保存先・共有先を選択'})}catch(err){const m=String(err&&err.message||err);if(!/cancel/i.test(m))toast('保存・共有できませんでした')}break}
  case 'exShare':{try{const file=new File([sheetCtx.csv],sheetCtx.fname,{type:'text/csv'});if(navigator.canShare({files:[file]}))await navigator.share({files:[file],title:sheetCtx.fname});else toast('この端末ではファイルを共有できません')}catch(err){if(err&&err.name!=='AbortError')toast('共有できませんでした')}break}
  case 'exSave':{if(!dl){const u=URL.createObjectURL(new Blob(['\uFEFF'+sheetCtx.csv],{type:'text/csv'}));const a2=document.createElement('a');a2.href=u;a2.download=sheetCtx.fname;document.body.appendChild(a2);a2.click();a2.remove();setTimeout(()=>URL.revokeObjectURL(u),3000);toast('保存しました（ダウンロード）');break}
    try{await dl.save({filename:sheetCtx.fname,data:sheetCtx.csv})}catch(err){toast('保存できませんでした。コピーを使ってください')}break}
  case 'import':importDlg();break;
  case 'imParse':imParse();break;
  case 'imApply':imApply();break;
  case 'imOpen':imp[+b.dataset.i].open=true;drawImport();break;
  case 'close':closeSheet();break;
  }
});
// 戻る操作：ダイアログを閉じる→ひとつ前の画面へ→ホームならアプリを閉じる
function goBackApp(){
  if(!sheet.hidden){closeSheet();return true}
  if(view.name==='home'){if(view.edit){view.edit=false;renderHome();return true}return false}
  if(view.name==='study'){save('sessions',sessions);go({name:'folder',id:view.id});return true}
  const t=document.querySelector('#top .back')||document.querySelector('#top [data-act=xClose]')||document.querySelector('#top [data-act=openFolder]')||document.querySelector('#top [data-act=home]');
  if(t)t.click();else go({name:'home'});return true}
if(NATIVE){try{plug('App').addListener('backButton',()=>{if(!goBackApp())plug('App').exitApp()})}catch(e){}}
else if(APP){history.replaceState({r:1},'');history.pushState({a:1},'');
  addEventListener('popstate',()=>{if(goBackApp())history.pushState({a:1},'');else history.back()})}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!sheet.hidden)closeSheet();
  if(e.key==='Enter'&&e.target.matches('.fcard[role=button]'))e.target.click();
  if(view.name==='study'&&sheet.hidden&&!e.target.closest('input,textarea')){const s=sessions[view.id];if(!s)return;
    if(s.mode==='flip'&&e.key===' '){e.preventDefault();if(!st.revealed){st.revealed=true;renderStudy()}}
    if(s.mode==='flip'&&st.revealed&&(e.key==='ArrowRight'||e.key==='ArrowLeft'))answer(e.key==='ArrowRight')}});

let swiped=false,sx=null;
document.addEventListener('pointerdown',e=>{if(e.target.closest('.ccard')){sx=e.clientX;swiped=false}});
document.addEventListener('pointerup',e=>{if(sx==null)return;const dx=e.clientX-sx;sx=null;if(Math.abs(dx)>50){swiped=true;const X=carCtx(),N=X.list.length;pos[X.key]=Math.max(0,Math.min(N-1,(pos[X.key]||0)+(dx<0?1:-1)));flip[X.key]=false;stopSS();carMove(dx<0?'next':'prev');drawCar();setTimeout(()=>swiped=false,50)}});
/* ---------- 起動 ---------- */
async function init(){
  const cl=window.claude;
  if(cl&&cl.use){try{
    const [d,u]=await Promise.all([cl.use('db'),cl.use('user')]);
    const id=u&&await u.id();
    if(d&&id){col=d.collection('data/users/'+id);local=false}
    cl.use('downloads').then(x=>{dl=x}).catch(()=>{});
  }catch(e){}}
  const apply=(l,s)=>{if(l){const m=migrate(l);lib={nodes:m.nodes,prefs:Object.assign(lib.prefs,m.prefs||{}),v:2};if(!l.nodes)save('lib',lib)}if(s)sessions=s};
  try{
    const tm=new Promise((_,rej)=>setTimeout(()=>rej(new Error('timeout')),10000));
    const [l,s]=await Promise.race([Promise.all([sget('lib'),sget('sessions')]),tm]);apply(l,s);
  }catch(e){col=null;local=true;try{apply(JSON.parse(localStorage.getItem(LS+'lib')||'null'),JSON.parse(localStorage.getItem(LS+'sessions')||'null'))}catch(_){}}
  render();
  checkUpdate(false);
  loadAll().then(()=>{dueCount=lib.nodes.reduce((a,n)=>a+(cards[n.id]||[]).filter(c=>c.r&&!c.m).length,0);if(view.name==='home')renderHome()}).catch(()=>{});
}
if(APP&&!NATIVE){try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
  if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}))}
init();
}

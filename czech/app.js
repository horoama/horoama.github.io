{
const $=s=>document.querySelector(s), app=$('#app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const cz=(t,inner)=>`<button class="cz" lang="cs" data-say="${esc(t)}">${inner||esc(t)}</button>`;
// 単語ごとの意味を並べた行
const gl=(t,note)=>{const g=gloss(t);return g.length?`<span class="gl">${g.map(([w,m,n])=>`<span><b lang="cs">${esc(w)}</b> ${esc(m)}${note||g.length===1?`<i>${esc(n)}</i>`:''}</span>`).join('')}</span>`:''};
const inCz=s=>[...String(s).matchAll(/\{([^}]+)\}/g)].map(m=>m[1]).join(' '), kanaKanji=/[ぁ-んァ-ヶ一-龠]/;
const md=s=>s.replace(/\{([^}]+)\}/g,(_,t)=>cz(t));
const GN={m:'男性',f:'女性',n:'中性'};
const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};

// 画面の状態 (S)、解答中の問題 (A)、学習記録 (P: 問題id → [1正解/0不正解/null取消, 時刻])
let S={noun:'kava',cs:3,letter:0,si:0,sr:null,sg:0,verb:{},per:0,mode:0,adj:0,adjn:0,place:0,cnt:0,num:2,tv:'cekat',tp:0,tt:0,tg:0,lv:2,it:0,g:0,rev:null,rev2:0,pl:0,pa:0,co:0,cl:1,ow:7,od:0,mo:11,da:24,dk:'scene',dg:'rule',pc:'all',dc:'all',dr:'core',queue:null,flip:false,q:'',fav:false,frm:false,shown:40}, A={};
let P=store.get('cz-progress')||{}, F=store.get('cz-favs')||{};

/* 読み上げ */
const voice=()=>window.speechSynthesis?.getVoices().find(v=>/^cs/i.test(v.lang));
window.speechSynthesis?.getVoices();
const phraseWords=e=>(e.words||[]).map(w=>[w.cz,w.ja,[w.base&&w.base!==w.cz?'原形 '+w.base:'',w.form].filter(Boolean).join('・')]);
const info=t=>{const e=ENTRY_BY_CZ.get(plainCz(t));if(e?.words)return phraseWords(e);const g=gloss(t);return e&&g.every(x=>!x[1])?[[e.cs,e.ja,'']]:g};
function word(t){const g=info(t),b=$('#word');if(!g.length){b.hidden=true;return}
  b.innerHTML=`<button class="plain" data-act="shut" aria-label="閉じる">閉じる</button><p lang="cs">${esc(t)}</p><dl>${g.map(([w,m,n])=>`<div><dt lang="cs">${esc(w)}</dt><dd>${esc(m)}<i>${esc(n)}</i></dd></div>`).join('')}</dl>${voice()?'':'<p class="mute2">この端末にはチェコ語の音声がないため、読み上げは出ません。端末の設定で追加できます。</p>'}`;b.hidden=false}
function say(t,el){
  word(t);if(!window.speechSynthesis)return;
  const v=voice();
  if(!v)return;
  speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(t.replace(' / ',', '));u.voice=v;u.lang='cs-CZ';u.rate=.85;
  el?.classList.add('on');u.onend=u.onerror=()=>el?.classList.remove('on');speechSynthesis.speak(u);
}

/* 学習記録とお気に入り。このブラウザの中に保存する */
const mark=(id,v)=>{for(const k of [].concat(id))P[k]=[v,Date.now()];store.set('cz-progress',P)};
const ids=c=>CH[c].q.map((_,i)=>`${c+1}-${i+1}`), all=()=>CH.flatMap((_,c)=>ids(c)), right=l=>l.filter(i=>P[i]?.[0]===1).length, wrong=()=>all().filter(i=>P[i]?.[0]===0);

/* 部品 */
const chips=(k,items,cur,cs)=>`<div class="row">${items.map(([v,l,off])=>`<button class="chip" id="${k}-${v}" ${cs?'lang="cs"':''} data-set="${k}" data-v="${v}" aria-pressed="${String(v)===String(cur)}" ${off?'disabled':''}>${l}</button>`).join('')}</div>`;
const ctl=(l,h)=>`<div class="ctl"><span>${l}</span>${h}</div>`;
const cap=s=>s[0].toUpperCase()+s.slice(1);
const stem=f=>{let i=0;while(f.every(x=>x[i]&&x[i]===f[0][i]))i++;return i};
const frame=(n,c)=>{
  let s=FRAMES[n.k][c].replace('@',n.at||''),w=n.f[c];
  if(/ k ~/.test(s)&&/^k/.test(w))s=s.replace(' k ~',' ke ~');
  return s;
};
const W={
machine(){
  const n=NOUNS[S.noun];if(!FRAMES[n.k][S.cs])S.cs=3;
  const c=S.cs,f=n.f[c],s=frame(n,c),i=stem(n.f),up=s[0]==='~',w=up?cap(f):f,full=s.replace('~',w);
  const inner=esc(s).replace('~',esc(w.slice(0,i))+(w.length>i?`<mark>${esc(w.slice(i))}</mark>`:''));
  return `<div class="plates"><div class="sign"><div><button class="big" lang="cs" data-say="${esc(full)}" aria-label="${esc(full)} を読み上げる">${inner}</button><small>${FRAMES_JA[n.k][c].replace('~',n.ja)}</small></div></div>
  <div class="num"><div><b>${c+1}</b>${CASES[c].ja}</div></div></div>${gl(full,1)}
  ${ctl('格（文の中での役目）',chips('cs',CASES.map((x,j)=>[j,`${x.n}格 ${x.use}`,!FRAMES[n.k][j]]),c))}
  ${ctl('名詞',chips('noun',Object.entries(NOUNS).map(([k,x])=>[k,`<span lang="cs">${x.f[0]}</span> ${x.ja}`]),S.noun))}`;
},
letters(){const l=LETTERS[S.letter];return `<div class="grid">${LETTERS.map((x,i)=>`<button class="chip" lang="cs" id="letter-${i}" data-set="letter" data-v="${i}" aria-pressed="${i===S.letter}">${x[0]}</button>`).join('')}</div>
  <p class="res"><span lang="cs">${l[0]}</span>　${cz(l[2])}</p><p>${l[3]}（${l[4]}）</p><p>${l[1]}</p>`},
sort(){
  if(S.si>=SORT.length)return `<p class="res">${SORT.length}語中 ${S.sg}語 正解</p><button class="go" data-act="sort0">もう一度</button>`;
  const [w,g,ja,why]=SORT[S.si],r=S.sr;
  return `<p class="mute">${S.si+1} / ${SORT.length}</p><p class="res">${cz(w)}</p><p>${ja}</p><div class="row">${['m','f','n'].map(x=>`<button class="chip ${r?(x===g?'right':x===r?'wrong':''):''}" data-act="sort" data-v="${x}" ${r?'disabled':''}>${GN[x]}</button>`).join('')}</div>
  ${r?`<div class="fb ${r===g?'y':'x'}"><b>${r===g?'正解':'正解は'+GN[g]}</b><p>${why}です。</p></div><p><button class="go" data-act="sortn">次の語</button></p>`:''}`;
},
verb(b){
  const k=b.v.join(),id=S.verb[k]||b.v[0],v=VERBS[id],i=S.per,m=S.mode,form=m===1?(v.neg?v.neg[i]:'ne'+v.f[i]):v.f[i],t=cap(form)+' '+v.o+(m===2?'?':'.');
  return `${b.v.length>1?ctl('動詞',chips('verb:'+k,b.v.map(x=>[x,VERBS[x].inf]),id,1)):''}
  ${ctl('主語',chips('per',PERSONS.map((p,j)=>[j,`<span lang="cs">${p[0]}</span> ${p[1]}`]),i))}${ctl('文の種類',chips('mode',[[0,'肯定'],[1,'否定'],[2,'疑問']],m))}
  <p class="res">${cz(t)}</p><p>${PERSONS[i][1]}は${m===1?v.ja[1]:v.ja[0]+(m===2?'か？':'')}${m===2?'':'。'}</p>${gl(t,1)}
  <div class="scroll"><table><tbody>${[0,1,2].map(r=>`<tr>${[r,r+3].map(j=>`<td><span class="mute" lang="cs">${PERSONS[j][0]}</span></td><td>${cz(m===1?(v.neg?v.neg[j]:'ne'+v.f[j]):v.f[j])}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
},
adj(){
  const [a,aj]=ADJ[S.adj],[n,g,nj]=ADJN[S.adjn],hard=a.endsWith('ý'),f=hard?a.slice(0,-1)+{m:'ý',f:'á',n:'é'}[g]:a;
  return `${ctl('形容詞',chips('adj',ADJ.map((x,i)=>[i,`<span lang="cs">${x[0]}</span> ${x[1]}`]),S.adj))}${ctl('名詞',chips('adjn',ADJN.map((x,i)=>[i,`<span lang="cs">${x[0]}</span> ${x[2]}`]),S.adjn))}
  <p class="res">${cz(f+' '+n,`${f.slice(0,-1)}<span class="${g}">${f.slice(-1)}</span> ${n}`)}</p><p>${aj}${nj}。${n} は<b class="${g}">${GN[g]}</b>なので、${hard?`語尾は -${f.slice(-1)} です。`:'軟らかい型の形容詞は変わりません。'}</p>${gl(f+' '+n,1)}`;
},
count(){
  const [,g,ja,f]=COUNT[S.cnt],n=S.num,st=n===1?0:n<5?1:2,t=numText(n,g)+' '+f[st];
  return `${ctl('数えるもの',chips('cnt',COUNT.map((x,i)=>[i,`<span lang="cs">${x[0]}</span> ${x[2]}`]),S.cnt))}
  <div class="ctl"><label for="num">数：<b id="numv">${n}</b></label><input type="range" id="num" min="1" max="300" value="${n}"></div>${chips('num',[1,2,4,5,21,45,120,250].map(x=>[x,x]),n)}
  <div id="cout">${countOut(n,t,ja,f,st)}</div>`;
},
place(){
  const p=PLACES[S.place],v=p[2]?'Jedu':'Jdu';
  return `${chips('place',PLACES.map((x,i)=>[i,`<span lang="cs">${x[0]}</span> ${x[1]}`]),S.place)}
  <ul class="ex">${[['どこに','Jsem',3,'にいます。'],['どこへ',v,4,'へ行きます。'],['どこから',v,5,'から来るところです。']].map(([l,vb,i,j])=>`<li><b class="mute">${l}</b><span>${cz(`${vb} ${p[i]}.`)}</span><span>${p[1]}${j}</span>${gl(vb+' '+p[i],1)}</li>`).join('')}</ul>`;
},
tense(){
  const v=VERBS[S.tv],i=S.tp,o=v.to||v.o,fem=S.tg===1,aux=['jsem','jsi','','jsme','jste',''][i],l=v.l+(i<3?(fem?'la':'l'):(fem?'ly':'li'));
  const fut=v.fut?v.fut[i]:VERBS.byt.fut[i]+' '+v.inf;
  const t=S.tt===0?`Včera ${aux?aux+' ':''}${l} ${o}.`:S.tt===1?`Teď ${v.f[i]} ${o}.`:`Zítra ${fut} ${o}.`;
  const who=i===2?(fem?'彼女':'彼'):i===5?(fem?'彼女たち':'彼ら'):i===4?'あなたたち':PERSONS[i][1];
  return `${ctl('いつ',chips('tt',[[0,'昨日'],[1,'いま'],[2,'明日']],S.tt))}${ctl('動詞',chips('tv',['cekat','byt','mit','pit','jet'].map(x=>[x,VERBS[x].inf]),S.tv,1))}
  ${ctl('主語',chips('tp',PERSONS.map((p,j)=>[j,`<span lang="cs">${j===5&&fem?'ony':p[0]}</span>`]),i))}${ctl('主語の性',chips('tg',[[0,'男性'],[1,'女性']],S.tg))}
  <p class="res">${cz(t)}</p><p>${['昨日','','明日'][S.tt]}${who}は${v.t[S.tt]}。</p>${gl(t,1)}<p class="mute">${S.tt===0?'過去形だけ、主語の性で語尾が変わります。':'現在形と未来形は、主語の性では変わりません。'}</p>`;
},
plural(){
  const [sg,ja,g,pl,k]=PLUR[S.pl],[a,aj,an]=PLADJ[S.pa],hard=a.endsWith('ý'),st=a.slice(0,-1),one=`${{m:'ten',f:'ta',n:'to'}[g]} ${hard?st+{m:'ý',f:'á',n:'é'}[g]:a} ${sg}`,many=`${{p:'ti',x:'ty',n:'ta'}[k]} ${k==='p'?an:hard?st+(k==='x'?'é':'á'):a} ${pl}`;
  return `${ctl('名詞',chips('pl',PLUR.map((x,i)=>[i,`<span lang="cs">${x[0]}</span> ${x[1]}`]),S.pl))}${ctl('形容詞',chips('pa',PLADJ.map((x,i)=>[i,`<span lang="cs">${x[0]}</span> ${x[1]}`]),S.pa))}
  <ul class="ex">${[['1つ・一人',one],['複数',many]].map(([l,t])=>`<li><b class="mute">${l}</b><p class="res">${cz(t)}</p>${gl(t,1)}</li>`).join('')}</ul>`;
},
comp(){
  const [a,c,ja,n,nj]=COMP[S.co],l=S.cl,f=[a,c,'nej'+c][l],t=`Ten ${n} je ${f}${l===1?' než tamten':''}.`;
  return `${ctl('形容詞',chips('co',COMP.map((x,i)=>[i,`<span lang="cs">${x[0]}</span> ${x[2]}`]),S.co))}${ctl('比べ方',chips('cl',[[0,'もとの形'],[1,'より〜'],[2,'いちばん〜']],l))}
  <p class="res">${cz(t)}</p><p>その${nj}は${['','あの'+nj+'より','いちばん'][l]}${ja.endsWith('な')?ja.slice(0,-1)+'です':ja+'です'}。</p>${gl(t,1)}`;
},
poss(){
  const o=OWN[S.ow],[n,ja,i]=OWNED[S.od],t=`To je ${o[2+i]} ${n}.`;
  return `${ctl('持ち主',chips('ow',OWN.map((x,j)=>[j,`<span lang="cs">${x[0]}</span> ${x[1]}`]),S.ow))}${ctl('持ち物',chips('od',OWNED.map((x,j)=>[j,`<span lang="cs">${x[0]}</span> ${x[1]}`]),S.od))}
  <p class="res">${cz(t)}</p><p>これは${o[1]}の${ja}です。</p>${gl(t,1)}`;
},
date(){
  const max=[31,29,31,30,31,30,31,31,30,31,30,31][S.mo],d=S.da=Math.min(S.da,max),t=`Dnes je ${ordGen(d)} ${MONTH[S.mo]}.`;
  return `${ctl('月',chips('mo',MONTH.map((_,i)=>[i,i+1+'月']),S.mo))}<div class="ctl"><span>日</span><div class="grid days">${Array.from({length:max},(_,i)=>`<button class="chip" id="da-${i+1}" data-set="da" data-v="${i+1}" aria-pressed="${i+1===d}">${i+1}</button>`).join('')}</div></div>
  <p class="res">${cz(t)}</p><p>今日は${S.mo+1}月${d}日です。（${d}. ${S.mo+1}.）</p>${gl(t,1)}`;
},
polite(){
  const [w,ja]=ORDER[S.it],f=S.g===1,L=[`${cap(w)}, prosím.`,`Můžu dostat ${w}?`,`${f?'Chtěla':'Chtěl'} bych ${w}.`,`${f?'Mohla':'Mohl'} byste mi přinést ${w}?`];
  const J=[`${ja}をお願いします。`,`${ja}をもらえますか？`,`${ja}がほしいのですが。`,`${ja}を持ってきていただけますか？`];
  return `${ctl('ほしいもの（4格）',chips('it',ORDER.map((x,i)=>[i,`<span lang="cs">${x[0]}</span> ${x[1]}`]),S.it))}${ctl('言い方',chips('lv',[[0,'手短に'],[1,'ふつう'],[2,'ていねい'],[3,'とてもていねい']],S.lv))}
  ${S.lv>1?ctl(S.lv===2?'あなた（話し手）の性':'相手の性',chips('g',[[0,'男性'],[1,'女性']],S.g)):''}<p class="res">${cz(L[S.lv])}</p><p>${J[S.lv]}</p>${gl(L[S.lv],1)}`;
}};
// カード練習: 語彙 (ENTRIES) と文法の束 (DECKS) を同じ間隔で出す。記録は [段階0〜4, 時刻]
const DAY=[0,1,3,7,21], rec=keys=>keys.reduce((a,k)=>P[k]&&(!a||P[k][1]>a[1])?P[k]:a,null);
const level=keys=>rec(keys)?.[0]||0, due=keys=>{const l=level(keys);return !l||Date.now()-rec(keys)[1]>=DAY[l]*864e5};
const keysOf=c=>ENTRY.get(c)?.keys||[c];
const pool=()=>S.dk==='gram'?DECKS[S.dg][1].map((_,i)=>`k-${S.dg}-${i}`):ENTRIES.filter(e=>(S.dc==='all'||e.cat===S.dc)&&(S.dr==='all'||(S.dr==='fav'?F[e.id]:e.core))).map(e=>e.id);
const deal=every=>pool().filter(c=>every||due(keysOf(c))).map(c=>[level(keysOf(c))?0:1,Math.random(),c]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(x=>x[2]).slice(0,20);
const face=c=>{const e=ENTRY.get(c);if(e)return {q:esc(e.ja),a:e.show||e.cs,kana:e.kana,note:e.note,extra:words(e)+forms(e)};
  const [,d,i]=c.split('-'),[q,a,note,kana]=DECKS[d][1][i];return {q:md(q),a,kana,note,plain:d==='rule'||d==='prep',extra:d==='rule'||d==='prep'?'':gl(a,1)}};
W.deck=()=>{S.queue||=deal();const gram=S.dk==='gram',all=pool(),n=all.length,left=all.filter(c=>due(keysOf(c))).length,known=all.filter(c=>level(keysOf(c))>0).length;
  const pick=`<div class="pick">${ctl('種類',chips('dk',[['scene','単語・フレーズ'],['gram','文法']],S.dk))}${gram?ctl('文法の束',chips('dg',GRAM.map(k=>[k,DECKS[k][0]]),S.dg)):ctl('場面',chips('dc',[['all','すべて'],...PB_CATS.map(c=>[c.id,c.label])],S.dc))+ctl('範囲',chips('dr',[['core','まず覚える'],['all','全部'],['fav','お気に入り']],S.dr))+ctl('出し方',chips('rev2',[[0,'日本語 → チェコ語'],[1,'チェコ語 → 日本語']],S.rev2))}</div>`;
  let mid;
  if(!n)mid=`<div class="flash"><p>この範囲にはカードがありません。${S.dr==='fav'?'フレーズの ☆ を押すと、ここに入ります。':''}</p></div>`;
  else if(!S.queue.length)mid=`<div class="flash"><p class="res">${left?'ひと区切りです':'今日の分は終わりです'}</p><p>${n}枚中 ${known}枚を覚えました。</p></div><div class="row">${left?'<button class="go" data-act="more">続けて次の20枚へ</button>':''}<button class="chip" data-act="again">覚えたカードも、もう一度</button></div>`;
  else{const f=face(S.queue[0]),back=!gram&&S.rev2===1,A2=`<p class="res ans">${f.plain?esc(f.a):cz(f.a)}</p>`,kn=f.kana?`<p class="kana">${f.kana}</p>`:'',q=`<p class="res">${f.q}</p>`;
    mid=`<p class="mute">この回の残り ${S.queue.length}枚・覚えた ${known} / ${n}枚</p><div class="flash">${back?A2+(S.flip?q:''):q+(S.flip?A2:'')}${S.flip?`${kn}${f.note?`<p>${md(f.note)}</p>`:''}${f.extra}`:''}</div>
  <div class="row two">${S.flip?'<button class="chip" id="notyet" data-act="notyet">まだ</button><button class="go" id="known" data-act="known">覚えた</button>':'<button class="go" id="flip" data-act="flip">答えを見る</button>'}</div>`}
  const list=gram?`<details class="all"><summary>この束の一覧（${n}枚）</summary><div><table><tbody>${DECKS[S.dg][1].map(([q,a,,k])=>`<tr><td>${md(q)}</td><td>${S.dg==='rule'||S.dg==='prep'?a:cz(a)}${k?`<br><span class="mute">${k}</span>`:''}</td></tr>`).join('')}</tbody></table></div></details>`:`<p><a href="#phrases${S.dc==='all'?'':'/'+S.dc}">この場面のフレーズを一覧で見る</a></p>`;
  return `<div class="tool">${mid}</div>${pick}${list}`};

/* フレーズ帳 */
const words=e=>e.words?`<span class="gl">${phraseWords(e).map(([w,m,n])=>`<span><b lang="cs">${esc(w)}</b> ${esc(m)}${n?`<i>${esc(n)}</i>`:''}</span>`).join('')}</span>`:'';
const formTable=f=>{const cols=Object.keys(f).filter(k=>Array.isArray(f[k])),cell=v=>v?cz(v):'—';
  const row=(h,v)=>`<tr><th>${h}</th>${v.map(x=>`<td>${cell(x)}</td>`).join('')}</tr>`,head=h=>`<thead><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr></thead>`;
  if(f['単数']||f['複数'])return head(['格',...cols])+`<tbody>${CASES.map((c,i)=>row(`<a href="#ch${CASE_CH[i]+1}">${c.n}格</a> ${c.ja}`,cols.map(k=>f[k][i]))).join('')}</tbody>`;
  if(f['現在'])return head(['主語','<a href="#ch4">現在形</a>'])+`<tbody>${PERSONS.map((p,i)=>row(`<span lang="cs">${p[0]}</span>`,[f['現在'][i]])).join('')}${Object.keys(f).filter(k=>typeof f[k]==='string').map(k=>row(k==='過去'?'<a href="#ch10">過去</a>':k,[f[k]])).join('')}</tbody>`;
  return head(['<a href="#ch5">性</a>',...cols])+`<tbody>${Object.values(GN).map((g,i)=>row(g,cols.map(k=>f[k][i]))).join('')}</tbody>`};
const forms=e=>e.forms?`<details class="forms"><summary>変化形</summary><div><table>${formTable(e.forms)}</table></div></details>`:'';
const phrase=e=>`<li data-e="${esc(e.id)}"><div class="ph"><div>${cz(e.show||e.cs)}<span class="kana">${esc(e.kana)}</span><span>${esc(e.ja)}</span></div><button class="star" data-act="fav" aria-pressed="${!!F[e.id]}" aria-label="お気に入り">${F[e.id]?'★':'☆'}</button></div>${words(e)}${e.note?`<span class="mute">${md(e.note)}</span>`:''}${forms(e)}${level(e.keys)?`<span class="lv">カードで覚えた（${level(e.keys)} / 4）</span>`:''}</li>`;
const found=()=>{const q=S.q.trim().toLowerCase(),b=q.normalize('NFD').replace(/[\u0300-\u036f]/g,''),latin=/^[ -~]+$/.test(q);
  return ENTRIES.filter(e=>{if(S.pc!=='all'&&e.cat!==S.pc||S.fav&&!F[e.id]||S.frm&&!e.forms)return false;if(!q)return true;
    const h=(e.cs+' '+e.ja+' '+e.kana+' '+(e.note||'')+' '+(e.words||[]).map(w=>w.cz+' '+w.ja+' '+(w.base||'')).join(' ')).toLowerCase();
    return h.includes(q)||latin&&h.normalize('NFD').replace(/[\u0300-\u036f]/g,'').includes(b)})};
W.phrases=()=>{const l=found(),cut=l.slice(0,S.shown);let last='',h='';
  const start=(t,n)=>`<h3>${t} <small class="mute">${n}件</small></h3>`;
  for(const e of cut){const k=e.cat+(e.core?'1':'0');if(k!==last){if(last)h+='</ul>';const same=l.filter(x=>x.cat===e.cat&&x.core===e.core).length;h+=start((S.pc==='all'?CAT[e.cat]+'：':'')+(e.core?'まず覚える':'もっと使う'),same)+'<ul class="ex">';last=k}h+=phrase(e)}
  return `${h?h+'</ul>':'<p class="note">条件に合うフレーズがありません。検索の言葉か場面を変えてください。</p>'}${l.length>cut.length?`<p><button class="go" data-act="page">続きを見る（あと${l.length-cut.length}件）</button></p>`:''}`};
const U=['','jedna','dva','tři','čtyři','pět','šest','sedm','osm','devět','deset','jedenáct','dvanáct','třináct','čtrnáct','patnáct','šestnáct','sedmnáct','osmnáct','devatenáct'],T=['','','dvacet','třicet','čtyřicet','padesát','šedesát','sedmdesát','osmdesát','devadesát'];
function numText(n,g){
  if(n===1)return {m:'jeden',f:'jedna',n:'jedno'}[g]; if(n===2)return g==='m'?'dva':'dvě';
  const h=['','sto','dvě stě','tři sta'][Math.floor(n/100)],r=n%100;return [h,r<20?U[r]:T[Math.floor(r/10)]+(r%10?' '+U[r%10]:'')].filter(Boolean).join(' ');
}
const countOut=(n,t,ja,f,st)=>`<p class="res">${cz(t)}</p><p>${ja==='コルナ'?n+'コルナ':ja==='泊'?n+'泊':ja+' '+n}</p>${gl(t,1)}<div class="steps">${['1','2〜4','5以上'].map((l,i)=>`<div class="${i===st?'on':''}">${l}<br><span lang="cs">${f[i]}</span></div>`).join('')}</div>`;

/* 問題 */
const norm=s=>s.toLowerCase().replace(/[.,!?…]/g,'').replace(/\s+/g,' ').trim(), bare=s=>norm(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const getQ=id=>{const [c,i]=id.split('-');return CH[c-1].q[i-1]};
const shuffle=(n,id)=>{let h=[...id].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);const a=[...Array(n).keys()];for(let i=n-1;i>0;i--){h=(h*1103515245+12345)>>>0;const j=(h>>>8)%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const jaRe=kanaKanji;
function card(id){
  const q=getQ(id),a=A[id]||{},done='ok' in a,lang=t=>jaRe.test(t)?'':'lang="cs"';let body,ans;
  if(q[0]==='c'){ans=q[2][0];body=`<div class="row">${shuffle(q[2].length,id).map(i=>`<button class="chip ${done?(i===0?'right':i===a.v?'wrong':''):''}" ${lang(q[2][i])} data-act="pick" data-v="${i}" ${done?'disabled':''}>${esc(q[2][i])}</button>`).join('')}</div>`}
  if(q[0]==='t'){ans=q[2][0];body=`<form><input id="in-${id}" lang="cs" value="${esc(a.v||'')}" ${done?'readonly':''} aria-label="解答" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false">${done?'':`<div class="keys">${[...'áčďéěíňóřšťúůýž'].map(c=>`<button type="button" lang="cs" data-act="key" data-v="${c}">${c}</button>`).join('')}</div><button class="go">答え合わせ</button>`}</form>`}
  if(q[0]==='o'){const u=a.v||[],w=q[2];let sh=shuffle(w.length,id);if(sh.every((x,i)=>x===i))sh.reverse();ans=q[3][0]+(/？/.test(q[1])?'?':'.');
    body=`<div class="slot" aria-label="組み立てた文">${u.map((i,p)=>`<button class="chip" lang="cs" data-act="back" data-v="${p}" ${done?"disabled":""}>${i?w[i]:w[i].toLowerCase()}</button>`).join('')||'<span class="mute">下の語を順にタップ</span>'}</div>${done?'':`<div class="row">${sh.map(i=>`<button class="chip" lang="cs" data-act="put" data-v="${i}" ${u.includes(i)?"disabled":""}>${i?w[i]:w[i].toLowerCase()}</button>`).join('')}</div><p><button class="go" data-act="order" ${u.length<w.length?'disabled':''}>答え合わせ</button></p>`}`}
  const hole=q[1].split(/[：:]/).pop().replace(/[（(].*/,''),full=/___/.test(hole)?hole.replace('___',ans):lang(ans)?ans:inCz(q[1]);
  const why=q[0]==='c'?q[3]:q[0]==='t'?q[3]:q[4];
  return `<section class="q" data-q="${id}"><h4>${q[0]==='o'?'語を並べ替えて文に：'+esc(q[1]):md(q[1])}${P[id]?.[0]===1&&!done?' <span class="mute">（正解済み）</span>':''}</h4>${body}
  ${done?`<div class="fb ${a.ok?'y':'x'}" role="status"><b>${a.ok?'正解':'惜しい'}</b>${a.loose?'<p>綴りは合っていますが、記号が抜けています。</p>':''}<p>答え：${lang(ans)?cz(ans):esc(ans)}</p>${gl(full,1)}<p>${md(why)}</p></div><button class="plain" data-act="retry">もう一度解く</button>`:''}</section>`;
}
const redraw=id=>{const e=$(`[data-q="${id}"]`);if(e)e.outerHTML=card(id);stats()};
function finish(id,v,ok,loose){A[id]={v,ok,loose};mark(id,ok?1:0);redraw(id)}

/* 画面 */
const block=(b,i)=>b.h?`<h3>${b.h}</h3>`:b.p?`<p>${md(b.p)}</p>`:b.n?`<p class="note">${md(b.n)}</p>`:b.li?`<ul class="pts">${b.li.map(x=>`<li>${md(x)}</li>`).join('')}</ul>`
  :b.ex?`<ul class="ex">${b.ex.map(e=>`<li>${cz(e[0])}<span class="mute">${e[1]}</span><span>${md(e[2])}</span>${gl(e[0])}</li>`).join('')}</ul>`
  :b.tb?`<div class="scroll"><table><thead><tr>${b.tb[0].map(x=>`<th>${md(x)}</th>`).join('')}</tr></thead><tbody>${b.tb.slice(1).map(r=>`<tr>${r.map((x,j)=>`<td>${md(x)}${(/例/.test(b.tb[0][j])||!b.tb[0].some(h=>/意味|時刻/.test(h)))&&inCz(x)&&!kanaKanji.test(x.replace(/\{[^}]+\}/g,''))?gl(inCz(x)):''}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
  :`<div class="tool" data-w="${i}">${W[b.w](b)}</div>`;
const memo=m=>`<h3 id="memo">法則と覚え方</h3><dl class="memo">${m.map(([t,...x])=>`<div><dt>${md(t)}</dt><dd>${x.filter(Boolean).map(b=>typeof b==='string'?`<p>${md(b)}</p>`:block(b)).join('')}</dd></div>`).join('')}</dl>`;
const glt=()=>document.documentElement.classList.contains('nogl')?'例文の下に単語の意味を出す':'例文の下の単語の意味を隠す（腕試し用）';
if(store.get('cz-nogl'))document.documentElement.classList.add('nogl');
const same=(a,b)=>a.localeCompare(b,'cs');
const vocab=c=>{const t=[];const walk=o=>{if(typeof o==='string')t.push(inCz(o));else if(o&&typeof o==='object')Object.values(o).forEach(walk)};walk(c.b);walk(c.d);walk(c.m);[...c.b,...c.d.flatMap(x=>x[1])].forEach(b=>b.ex?.forEach(e=>t.push(e[0])));
  const m=new Map();t.join(' ').split(/[^A-Za-zÀ-ž]+/).forEach(w=>{const k=w.toLowerCase();if(LEX[k]&&!m.has(k))m.set(k,gloss(w)[0])});return [...m.values()].sort((a,b)=>same(a[0],b[0]))};
const vocabBox=c=>{const v=vocab(c);return `<details class="all"><summary>この章に出てくる単語（${v.length}語）</summary><div><table><thead><tr><th>語</th><th>意味</th><th>形・種類</th></tr></thead><tbody>${v.map(([w,m,n])=>`<tr><td>${cz(w)}</td><td>${esc(m)}</td><td class="mute">${esc(n)}</td></tr>`).join('')}</tbody></table></div></details>`};
let view='';
const chLink=i=>`<a href="#ch${i+1}">第${i+1}章 ${CH[i].t}</a>`;
const chList=(a,z)=>`<ol class="list">${CH.slice(a,z).map((c,j)=>{const i=a+j;return `<li><a href="#ch${i+1}"><i>${i+1}</i><span><b>${c.t}</b><small>${c.s}</small></span><small data-st="${i}"></small></a></li>`}).join('')}</ol>`;
const sub=k=>`<div class="sub" role="navigation" aria-label="文法の中">${[['grammar','章の一覧'],['table','早見表'],['memo','覚え方'],['sounds','発音']].map(([h,l])=>`<a href="#${h}" ${h===k?'aria-current="page"':''}>${l}</a>`).join('')}</div>`;
const search=`<form class="find" data-find><input type="search" id="q" aria-label="フレーズを検索" placeholder="日本語・チェコ語・カタカナで検索" autocomplete="off"><button class="go">検索</button></form>`;
const nextCh=()=>{const i=CH.findIndex((_,c)=>right(ids(c))<CH[c].q.length*.7);return i<0?CH.length-1:i};
const V={
home(){const n=nextCh(),began=Object.values(P).some(x=>x[0]!==null),core=ENTRIES.filter(e=>e.core),d=core.filter(e=>level(e.keys)&&due(e.keys)).length,k=core.filter(e=>level(e.keys)).length,w=wrong().length;
  return `<section class="photo"><div class="wrap"><div class="sign"><div><h1>旅のチェコ語</h1><small>使う場面からフレーズを引き、しくみは文法で確かめる</small></div></div></div></section>
  <div class="wrap chap">${search}
  <h2>${began?'続きから':'はじめる'}</h2><ul class="list today">
   <li><a href="#ch${n+1}"><i>${n+1}</i><span><b>${CH[n].t}</b><small>文法 第${n+1}章・${CH[n].s}</small></span><small data-st="${n}"></small></a></li>
   <li><a href="#cards"><i>${d||20}</i><span><b>${d?'今日おさらいするカード':'まず覚えるカード'}</b><small>${k?`${core.length}枚中 ${k}枚を覚えました`:`旅行でよく使う${core.length}枚から20枚ずつ`}</small></span></a></li>
   ${w?`<li><a href="#review"><i>${w}</i><span><b>間違えた問題</b><small>もう一度解いて直す</small></span></a></li>`:''}</ul>
  <h2>場面から探す</h2><ul class="list scenes">${SCENES.map(c=>`<li><a href="#phrases/${c.id}"><span><b>${c.label}</b><small>${ENTRIES.filter(e=>e.cat===c.id&&e.core).slice(0,2).map(e=>`<span lang="cs">${esc(e.show||e.cs)}</span>`).join('　')||ENTRIES.filter(e=>e.cat===c.id).slice(0,2).map(e=>`<span lang="cs">${esc(e.cs)}</span>`).join('　')}</small></span><small>${ENTRIES.filter(e=>e.cat===c.id).length}</small></a></li>`).join('')}</ul>
  <p>品詞から探す：${KINDS.map(c=>`<a href="#phrases/${c.id}">${c.label}</a>`).join('　')}</p>
  <h2>文法を学ぶ</h2><p>チェコ語は、名詞の語尾が「てにをは」の代わりをします。ここがわかると、フレーズの単語を入れ替えて使えます。</p><p><a class="go" href="#grammar">全${CH.length}章を見る</a></p></div>`},
phrases(){const c=S.pc,ch=c==='all'?[]:chaptersOf(c);
  return `<article class="wrap chap"><h1>${c==='all'?'フレーズ':CAT[c]}</h1><p>チェコ語をタップすると、読み上げと単語の意味が出ます。</p>${search}
  <div class="row scenes-row">${[['all','すべて'],...PB_CATS.map(x=>[x.id,x.label])].map(([k,l])=>`<a class="chip" href="#phrases${k==='all'?'':'/'+k}" ${k===c?'aria-current="page"':''}>${l}</a>`).join('')}</div>
  <div class="row tight"><button class="chip" data-act="onlyfav" aria-pressed="${S.fav}">★ お気に入りだけ</button><button class="chip" data-act="onlyfrm" aria-pressed="${S.frm}">変化形つきだけ</button>${c==='all'?'':`<a class="go" href="#cards/${c}">この場面をカードで練習</a>`}</div>
  ${ch.length?`<p class="note">この場面で役立つ文法：${ch.map(chLink).join('、')}</p>`:''}<div id="plist">${W.phrases()}</div></article>`},
grammar(){return `<section class="hero"><div class="wrap">${sub('grammar')}<h1>文法</h1><p>格と名詞を選んで、語尾が変わる様子を見てください。看板をタップすると読み上げます。</p><div data-w="home">${W.machine()}</div></div></section>
  <section class="wrap chap"><div id="prog"></div><h2>基礎編：旅行までにここだけ</h2>${chList(0,11)}<h2>発展編：文を長く、会話を広く</h2>${chList(11,CH.length)}<p class="mute">発展編の項目は、Duolingo チェコ語コースの Tips（<a href="https://duome.eu/tips/en/cs">duome.eu</a>）を参考に選びました。説明と例文はこの教材で書いたものです。</p></section>`},
sounds(){return `<article class="wrap chap">${sub('sounds')}<h1>発音</h1><p>アクセントは常に最初の音節にあります。長音符（á é í ó ú ů ý）は音を伸ばす合図です。くわしい説明と練習は${chLink(0)}にあります。</p><h3>文字を選んで聞く</h3><div class="tool" data-w="letters">${W.letters()}</div><h3>読みがなの約束</h3><p>フレーズの読みがなは、余分な母音を足さずに書いています。</p><div class="scroll"><table><tbody>${PB_SOUNDS.map(([c,t])=>`<tr><th lang="cs">${c}</th><td>${t}</td></tr>`).join('')}</tbody></table></div></article>`},
ch(c){const x=CH[c];if(S.on!==c){S.on=c;const m=x.b.find(b=>b.w==='machine');if(m)S.cs=m.c}
  return `<article class="wrap chap">${sub('')}<div class="strip">${CH.map((y,i)=>`<a href="#ch${i+1}" aria-label="第${i+1}章 ${y.t}" ${i===c?'aria-current="page"':''}>${i+1}</a>`).join('')}</div><header><div class="num"><div><b>${c+1}</b></div></div><div><h1>${x.t}</h1><p>${x.s}</p></div></header><div class="row">${[['tricky','ややこしいところ'],['memo','覚え方'],['vocab','単語の意味'],['use','使えるフレーズ'],['quiz','基本問題'],['quiz2','応用問題']].map(([i,l])=>`<button class="chip" data-act="jump" data-v="${i}">${l}</button>`).join('')}</div><p><button class="plain" data-act="gloss" id="glt">${glt()}</button></p>${x.b.map(block).join('')}
  <h3 id="tricky">ややこしいところ</h3><p>つまずきやすい点をまとめました。見出しをタップすると開きます。</p>${x.d.map(([t,b],i)=>`<details ${i?'':'open'}><summary>${t}</summary><div>${b.map(block).join('')}</div></details>`).join('')}
  ${memo(x.m)}
  <h3 id="vocab">単語の意味</h3><p>変化した形のまま引けます。チェコ語のアルファベット順です。</p>${vocabBox(x)}
  <h3 id="use">この文法が出てくるフレーズ</h3>${LINKS[c].length>1?`<ul class="ex">${LINKS[c].slice(1).map(t=>phrase(ENTRY_BY_CZ.get(plainCz(t)))).join('')}</ul>`:''}<p><a href="#phrases/${LINKS[c][0]}">「${CAT[LINKS[c][0]]}」のフレーズを見る</a></p>
  <h3 id="quiz">基本問題</h3><p class="mute" data-st="${c}"></p>${ids(c).slice(0,x.base).map(card).join('')}
  <h3 id="quiz2">応用問題</h3>${ids(c).slice(x.base).map(card).join('')}<div class="next">${c<CH.length-1?`<a class="go" href="#ch${c+2}">次は「${CH[c+1].t}」</a>`:'<a class="go" href="#review">復習へ</a>'}<a href="#grammar">章の一覧へ戻る</a></div></article>`},
cards(){return `<article class="wrap chap"><h1>カード</h1><p>答えを思い出してからめくってください。「覚えた」カードは1日、3日、7日、21日と間隔をあけて戻ってきます。「まだ」のカードは、この回にもう一度出ます。</p><div data-w="deck">${W.deck()}</div></article>`},
memo(){return `<article class="wrap chap">${sub('memo')}<h1>覚え方</h1><p>格の見分け方、忘れにくい練習の仕方をまとめました。章ごとの法則は、下の一覧から引けます。</p>
  <p><a class="go" href="#cards">暗記カードを開く</a></p>
  <h3>7つの格は「質問」で覚える</h3><p>チェコの学校では、格を番号と質問の組で習います。短い合いことばに名詞をつけると、正しい形を思い出しやすくなります。</p>
  ${block({tb:[['格','チェコ語の質問','合いことば','意味'],...CASEQ.map(c=>[c[0],`{${c[1]}}`,`<span lang="cs">${c[2]}</span>`,c[3]])]})}
  <p>例：${cz('káva')} なら ${cz('To je káva, bez kávy, ke kávě, vidím kávu, o kávě, s kávou')}。1つの名詞で全部を唱えると、同じ型の名詞にそのまま使えます。</p>
  <h3>見本の単語を1つずつ決める</h3><p>語尾の表を丸暗記するより、型ごとに見本を1語だけ完全に覚えるほうが楽です。新しい語は見本に合わせます。</p>
  ${block({tb:[['型','見本','同じ仲間'],['男性（物）','{hotel}','{vlak}、{autobus}、{lístek}'],['男性（人）','{kamarád}','{student}、{číšník}'],['女性 -a','{káva}','{voda}、{karta}、{mapa}'],['女性 -e','{restaurace}','{ulice}、{rezervace}'],['中性 -o','{pivo}','{město}、{víno}、{metro}'],['中性 -í','{nádraží}','{náměstí}']]})}
  <h3>忘れにくい練習の仕方</h3><ul class="pts"><li><b>読む前に思い出す。</b>見て確かめるより、答えを隠して思い出すほうが記憶に残ります。</li><li><b>間隔をあける。</b>1日に30分より、数日に分けて10分ずつ。暗記カードはこの間隔に合わせています。</li><li><b>単語ではなく、かたまりで。</b>${cz('hotel')} だけでなく ${cz('do hotelu')}、${cz('v hotelu')} と前置詞ごと覚えます。</li><li><b>声に出す。</b>語尾の違いは、目より耳と口のほうが早く慣れます。</li><li><b>旅行までに時間がないなら。</b>第3章、第6章、第7章と、カードの「旅の一言」を先にどうぞ。</li></ul>
  <h3>章ごとの法則</h3>${CH.map((c,i)=>`<details><summary>${i+1}. ${c.t}</summary><div><dl class="memo">${memo(c.m).split('<dl class="memo">')[1]}</div></details>`).join('')}</article>`},
table(){const keys=['hotel','kamarad','caj','kava','rest','pivo','letiste','nadr'];
  return `<article class="wrap chap">${sub('table')}<h1>早見表</h1><h3>7つの格と語尾（単数）</h3><p>複数の変化は、第12章の「複数の格の全体」にまとめています。</p><div class="scroll ref"><table><thead><tr><th>格</th>${keys.map(k=>`<th class="${NOUNS[k].g}">${GN[NOUNS[k].g]}<br>${NOUNS[k].ja}</th>`).join('')}</tr></thead><tbody>${CASES.map((c,i)=>`<tr><th>${c.n} ${c.ja}</th>${keys.map(k=>`<td>${cz(NOUNS[k].f[i])}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
  <h3>前置詞と格</h3><div class="scroll"><table><thead><tr><th>格</th><th>前置詞</th></tr></thead><tbody>${[['2格','{do} 〜へ、{z} 〜から、{od} 〜から、{bez} 〜なしで、{u} 〜のそばで、{vedle} 〜の隣に'],['3格','{k} 〜の方へ'],['4格','{na} 〜へ・〜を求めて、{pro} 〜のために、{za} 〜後に'],['6格','{v} 〜の中で、{na} 〜の上で・〜で、{o} 〜について'],['7格','{s} 〜と一緒に、{před} 〜の前で']].map(r=>`<tr><th>${r[0]}</th><td>${md(r[1])}</td></tr>`).join('')}</tbody></table></div>
  <h3>旅で使う動詞の現在形</h3><div class="scroll ref"><table><thead><tr><th>不定形</th>${PERSONS.map(p=>`<th lang="cs">${p[0]}</th>`).join('')}</tr></thead><tbody>${['byt','mit','chtit','moct','jit','jet','mluvit','cekat'].map(k=>`<tr><th>${cz(VERBS[k].inf)}</th>${VERBS[k].f.map(f=>`<td>${cz(f)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
  ${[['読みつきの動詞の表',PB_VERBS],['読みつきの名詞の表（単数 / 複数）',PB_NOUNS]].map(([t,l])=>`<h3>${t}</h3>${l.map(g=>`<details><summary><span lang="cs">${g.cz}</span> ${g.mean}</summary><div><table><tbody>${g.rows.map(([a,b,k])=>`<tr><th>${a}</th><td>${cz(b)}</td><td class="mute">${k}</td></tr>`).join('')}</tbody></table></div></details>`).join('')}`).join('')}
  <h3>数</h3><ul class="ex">${[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,30,40,50,60,70,80,90,100,200,300].map(n=>`<li><b>${n}</b>　${cz(n<3?['jeden / jedna / jedno','dva / dvě'][n-1]:numText(n,'f'))}</li>`).join('')}</ul></article>`},
review(){if(!S.rev)S.rev=wrong();
  return `<article class="wrap chap"><h1>復習</h1><p>間違えた問題がここに集まります。正解すると、次に開いたときには消えます。</p><div class="next" style="margin:16px 0"><button class="go" data-act="mix">全章から10問</button><button class="plain" data-act="wrongs">間違えた問題だけ</button></div>
  ${S.rev.length?S.rev.map(card).join(''):'<p class="note">いま、間違えたままの問題はありません。「全章から10問」で腕試しができます。</p>'}
  <h3>学習記録</h3><div id="prog"></div><p>記録とお気に入りは、このブラウザの中だけに保存されます。</p><div id="rst"><button class="plain" data-act="ask">記録を消す</button></div></article>`}
};
function stats(){
  document.querySelectorAll('[data-st]').forEach(e=>{const l=ids(+e.dataset.st);e.textContent=`${right(l)} / ${l.length}問`});
  const p=$('#prog'),a=all(),r=right(a);if(p)p.innerHTML=`<p>${r} / ${a.length}問に正解</p><div class="bar"><i style="width:${r/a.length*100}%"></i></div>`;
}
function draw(){
  app.innerHTML=/^ch\d/.test(view)?V.ch(+view.slice(2)-1):V[view]();
  const tab=/^ch\d|^(table|memo|sounds)$/.test(view)?'grammar':view;
  $('#nav').innerHTML=[['home','ホーム'],['phrases','フレーズ'],['grammar','文法'],['cards','カード'],['review','復習']].map(([h,l])=>`<a href="#${h}" ${h===tab?'aria-current="page"':''}>${l}</a>`).join('');
  document.body.dataset.view=view;
  document.title=(view==='home'?'':(/^ch/.test(view)?CH[view.slice(2)-1].t:view==='phrases'&&S.pc!=='all'?CAT[S.pc]:$('h1').textContent)+'｜')+'旅のチェコ語';
  document.querySelectorAll('.strip,.scenes-row').forEach(n=>{const c=n.querySelector('[aria-current]');if(c&&n.scrollWidth>n.clientWidth)n.scrollLeft=c.offsetLeft-n.offsetLeft-n.clientWidth/2+30});
  if($('#q'))$('#q').value=S.q;stats();
}
let at='';
function route(){let h=decodeURIComponent(location.hash.slice(1)),[p,arg]=h.split('/');const m=p.match(/^ch(\d+)$/);
  if(!(m&&CH[m[1]-1]||['phrases','grammar','sounds','cards','memo','table','review'].includes(p)))p='home',h='home';
  if(h===at)return;const first=!at,from=view;at=h;view=p;S.shown=40;
  if(p==='phrases'){S.pc=CAT[arg]?arg:'all';if(from!=='phrases'){S.fav=S.frm=false;if(from!=='home')S.q=''}}
  if(p==='cards'&&CAT[arg]){S.dk='scene';S.dc=arg;if(!ENTRIES.some(e=>e.cat===arg&&e.core))S.dr='all';S.queue=null}
  if(!first){if(p==='review')S.rev=null;else if(p==='cards'){S.queue=null;S.flip=false}else if(p==='home'){S.on=null;S.q=''}A={}}
  draw();if(!first&&!(p==='phrases'&&from==='phrases'))scrollTo(0,0)}
function widget(el){const w=el.closest('[data-w]');if(!w)return;const k=w.dataset.w,id=document.activeElement?.id;
  if(k==='home')w.innerHTML=W.machine();else if(k==='deck')w.innerHTML=W.deck();else if(k==='letters')w.innerHTML=W.letters();else{const b=CH[+view.slice(2)-1].b[k];w.innerHTML=W[b.w](b)}
  if(id)document.getElementById(id)?.focus({preventScroll:true})}

const list=()=>{S.shown=40;$('#plist').innerHTML=W.phrases()};
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.say)return say(d.say,b);
  if(d.set){const v=/^\d+$/.test(d.v)?+d.v:d.v;if(d.set.startsWith('verb:'))S.verb[d.set.slice(5)]=v;else S[d.set]=v;if(d.set==='rev2')S.flip=false;if(['dk','dc','dr','dg'].includes(d.set)){S.queue=null;S.flip=false}return widget(b)}
  if(!d.act)return;
  const id=b.closest('[data-q]')?.dataset.q,a=id&&(A[id]||={});
  ({shut(){$('#word').hidden=true},gloss(){store.set('cz-nogl',document.documentElement.classList.toggle('nogl'));b.textContent=glt()},
    flip(){S.flip=true;widget(b);$('#known').focus({preventScroll:true})},known(){const c=S.queue.shift(),k=keysOf(c);if(due(k))mark(k,Math.min(level(k)+1,4));S.flip=false;widget(b);$('#flip')?.focus({preventScroll:true})},
    notyet(){const c=S.queue.shift();S.queue.push(c);mark(keysOf(c),0);S.flip=false;widget(b);$('#flip')?.focus({preventScroll:true})},again(){S.queue=deal(true);S.flip=false;widget(b)},more(){S.queue=null;S.flip=false;widget(b)},
    fav(){const e=b.closest('[data-e]').dataset.e;if(F[e])delete F[e];else F[e]=1;store.set('cz-favs',F);b.setAttribute('aria-pressed',!!F[e]);b.textContent=F[e]?'★':'☆'},
    onlyfav(){S.fav=!S.fav;b.setAttribute('aria-pressed',S.fav);list()},onlyfrm(){S.frm=!S.frm;b.setAttribute('aria-pressed',S.frm);list()},page(){S.shown+=40;$('#plist').innerHTML=W.phrases()},
    jump(){document.getElementById(d.v).scrollIntoView()},sort(){S.sr=d.v;if(d.v===SORT[S.si][1])S.sg++;widget(b)},sortn(){S.si++;S.sr=null;widget(b)},sort0(){S.si=S.sg=0;S.sr=null;widget(b)},
    pick(){finish(id,+d.v,+d.v===0)},
    key(){const i=b.closest('form').querySelector('input'),s=i.selectionStart??i.value.length,n=i.selectionEnd??s;i.value=i.value.slice(0,s)+d.v+i.value.slice(n);i.focus();i.setSelectionRange(s+1,s+1);a.v=i.value},
    put(){a.v=[...(a.v||[]),+d.v];redraw(id)},back(){a.v=a.v.filter((_,i)=>i!==+d.v);redraw(id)},
    order(){const q=getQ(id),t=norm(a.v.map(i=>q[2][i]).join(' '));finish(id,a.v,q[3].some(x=>norm(x)===t))},
    retry(){A[id]={};redraw(id)},
    mix(){const l=all();for(let i=l.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[l[i],l[j]]=[l[j],l[i]]}S.rev=l.slice(0,10);A={};draw()},
    wrongs(){S.rev=null;A={};draw()},
    ask(){$('#rst').innerHTML='<p>解答と暗記カードの記録をすべて消しますか？元に戻せません。</p><button class="go" data-act="reset">消す</button><button class="plain" data-act="keep">やめる</button>'},
    keep(){draw()},
    reset(){const t=Date.now();for(const k in P)P[k]=[null,t];store.set('cz-progress',P);S.rev=null;A={};draw()}
  })[d.act]?.();
});
document.addEventListener('submit',e=>{e.preventDefault();if(e.target.matches('[data-find]')){S.q=$('#q').value;if(view==='phrases'){list();$('#q').blur()}else location.hash='#phrases';return}
  const id=e.target.closest('[data-q]')?.dataset.q;if(!id)return;const v=e.target.querySelector('input').value,q=getQ(id);if(!v.trim())return;
  const ok=q[2].some(x=>norm(x)===norm(v)),loose=!ok&&q[2].some(x=>bare(x)===bare(v));finish(id,v,ok||loose,loose)});
document.addEventListener('input',e=>{const i=e.target;
  if(i.id==='q'){S.q=i.value;if(view==='phrases')list();return}
  if(i.id==='num'){S.num=+i.value;const [,g,ja,f]=COUNT[S.cnt],n=S.num,st=n===1?0:n<5?1:2;$('#numv').textContent=n;$('#cout').innerHTML=countOut(n,numText(n,g)+' '+f[st],ja,f,st);document.querySelectorAll('[data-set=num]').forEach(c=>c.setAttribute('aria-pressed',+c.dataset.v===n))}
  else{const id=i.closest('[data-q]')?.dataset.q;if(id)(A[id]||={}).v=i.value}});
addEventListener('hashchange',()=>{$('#word').hidden=true;route()});
addEventListener('keydown',e=>{if(e.key==='Escape')$('#word').hidden=true});
route();
}

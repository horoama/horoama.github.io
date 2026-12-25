/* フレーズ帳と旅行会話カードを1つの語彙 (ENTRIES) にまとめる。
   旅行会話カード (data/cards.js) と同じ表現はフレーズ側に重ね、「まず覚える」の印にする。 */
const plainCz=s=>s.toLowerCase().replace(/[.,!?…()]/g,'').replace(/\s+/g,' ').trim();
const CAT=Object.fromEntries(PB_CATS.map(c=>[c.id,c.label]));
const ENTRIES=(()=>{
  const seen={},byCz=new Map(),list=PB_RAW.map(([cs,ja,kana,c,note,forms,words])=>{
    const n=seen[cs]=(seen[cs]||0)+1,e={cs,ja,kana,cat:PB_CATS[c].id,note,forms,words,core:false,keys:['p-'+cs+(n>1?'#'+n:'')]};
    const k=plainCz(cs);if(!byCz.has(k))byCz.set(k,e);return e});
  const home={talk:'food',greet:'greetings',food:'food',move:'transport',hotel:'hotel',shop:'shopping',city:'sightseeing',help:'trouble',num:'time',time:'time'};
  for(const d of TRIP)DECKS[d][1].forEach(([ja,cs,note,kana],i)=>{
    const key=`k-${d}-${i}`,k=plainCz(cs);let e=byCz.get(k);
    if(e){e.core=true;e.keys.push(key);if(!e.note)e.note=note;if(/[.?!]$/.test(cs)&&!/[.?!]$/.test(e.cs))e.show=cs}
    else{e={cs,ja,kana:(kana||'').replace(/ /g,'・'),cat:home[d],note,forms:null,words:null,core:true,keys:[key]};byCz.set(k,e);list.push(e)}
  });
  const order=PB_CATS.map(c=>c.id);
  // 場面ごとにまとめ、その中では「まず覚える」を先に出す
  list.forEach((e,i)=>{e.n=i;e.id=e.keys[0]});
  return list.sort((a,b)=>order.indexOf(a.cat)-order.indexOf(b.cat)||b.core-a.core||a.n-b.n);
})();
const ENTRY=new Map(ENTRIES.map(e=>[e.id,e])),ENTRY_BY_CZ=new Map();
ENTRIES.forEach(e=>{const k=plainCz(e.cs);if(!ENTRY_BY_CZ.has(k))ENTRY_BY_CZ.set(k,e)});
const SCENES=PB_CATS.filter(c=>!['nouns','verbs','adjectives'].includes(c.id)),KINDS=PB_CATS.filter(c=>['nouns','verbs','adjectives'].includes(c.id));

/* 章とフレーズ帳のつながり: [場面, その章の形が出るフレーズ] */
const LINKS=[
['greetings','Dobrý den','Děkuji','Promiňte'],
['nouns'],
['greetings','Jsem z Japonska','Jsem tu poprvé','Je to tu krásné'],
['verbs','Rozumím trochu','Mluvíte japonsky?','Chci vodu'],
['adjectives','Pivo malé nebo velké?','Je tento stůl volný?'],
['food','Dám si tohle','Máte volný stůl?','Chtěl bych rezervovat stůl'],
['shopping','Vodu bez ledu, prosím','Kolik stojí jízdenka do Prahy?','Jak se dostanu do centra?'],
['sightseeing','Jsem tu na dovolené','Kdy odjíždí vlak do Prahy?','Kde je autobusové nádraží?'],
['food','Kávu s mlékem','Čaj s citronem','Je to s přílohou?'],
['trouble','Ztratil jsem jízdenku','Vlak byl zrušen','Promiňte, tohle jsem si neobjednal'],
['hotel','Co byste doporučil?','Chtěl bych si půjčit auto','Doporučil byste něco pro děti?'],
['hotel','Kde jsou toalety?','Na tři dny','Sousedé jsou hluční'],
['shopping','To je moje chyba','Co je tohle?','Je tohle místo volné?'],
['verbs'],
['adjectives','Hledám něco levnějšího','Je lepší jít pěšky, nebo jet?'],
['communication','Je tam schodiště, nebo výtah?','Na křižovatce doleva, nebo doprava?'],
['time','první patro','druhá třída','Je půl druhé'],
['transport','Který autobus jede do centra?','Kde mám vystoupit?','Kdy odjíždí vlak do Prahy?'],
['health','Nevadilo by vám, kdybych …?','Chtěl bych rezervovat stůl'],
['communication']];
const chaptersOf=cat=>LINKS.flatMap((l,i)=>l[0]===cat?[i]:[]);
const CASE_CH=[1,6,8,5,8,7,8]; // 1〜7格を説明している章（0始まり）

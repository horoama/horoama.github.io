/* 単語の意味。1行1語で「語|意味|説明」。
   意味が空の行は、変化形。説明の「記号 もとの語」から、意味ともとの語を引く。
   記号: 1〜7=格（p が付くと複数） v1〜v6=わたし/きみ/彼・彼女/わたしたち/あなた/彼ら lm lf ln lp=過去形 !=命令形
         am af an ap=形容詞などの性（後ろの数字は格） m f n=名詞の性 i=動詞の不定形 a=形容詞 */
const WORDS = `
a|そして・〜と|接続詞
ahoj|やあ・じゃあね|親しい相手へのあいさつ
alergie|アレルギー|f
alergii||4 alergie
anglicky|英語で|副詞
ano|はい|返事
auto|自動車|n
autobus|バス|m
autobusem||7 autobus
banka|銀行|f
bance||6 banka
bankomat|ATM|m
berlín|ベルリン|m
berlína||2 berlín
bez|〜なしで|前置詞＋2格
bílý|白い|a
bílé||an bílý
blízko|近くに|副詞
bolet|痛む|i
bolí||v3 bolet
brno|ブルノ（町の名）|n
brna||2 brno
brně||6 brno
břicho|おなか|n
být|〜である・いる・ある|i
budu|〜だろう（未来）|v1 být
budeš|〜だろう（未来）|v2 být
bude|〜だろう（未来）|v3 být
budeme|〜だろう（未来）|v4 být
budete|〜だろう（未来）|v5 být
budou|〜だろう（未来）|v6 být
bych|（わたしが）〜したい・できれば|仮定を表す助動詞。「わたし」の形
byste|（あなたが）〜していただければ|仮定を表す助動詞。「あなた」の形
byl||lm být
byla||lf být
bylo||ln být
byli||lp být
byly|〜だった・いた|být の過去形（複数・女性など）
byt|アパート|m
cena|値段|f
centrum|中心部|n
centra||2 centrum
cestovat|旅行する|i
cestuju||v1 cestovat
citron|レモン|m
citronem||7 citron
co|何|疑問詞
cukr|砂糖|m
cukru||2 cukr
cukrem||7 cukr
čaj|お茶・紅茶|m
čas|時間|m
času||2 čas
čech|チェコ人（男性）|m
čekat|待つ|i
čekal||lm čekat
čekala||lf čekat
čekali||lp čekat
čekaly|待った|čekat の過去形（複数・女性など）
červený|赤い|a
červené||an červený
česko|チェコ|n
česku||6 česko
česky|チェコ語で|副詞
číšník|給仕係（男性）|m
číšnice|給仕係（女性）|f
člověk|人|m
lidé|人々|člověk の複数形
lidí||p2 lidé
čtvrt|4分の1・15分|時刻の言い方
čtvrtě|4分の1（15分）|čtvrt の、3のあとの形
čtvrtek|木曜日|m
ďábel|悪魔|m
dát|あげる・（si と）〜にする|i
dal||lm dát
dám||v1 dát
dál|もっと先へ|副詞
daleko|遠くに|副詞
další|次の|a
dáma|女性・ご婦人|f
dámy|女性用（表示）|dáma の複数形
dárek|贈り物・おみやげ|m
david|ダヴィド（男性の名）|m
davide||5 david
děkovat|感謝する|i
děkuji|ありがとう（感謝する）|děkovat の「わたし」の形。ていねい
děkuju|ありがとう（感謝する）|děkovat の「わたし」の形。話しことば
den|日|m
dny|日（2〜4日）|den の複数形
dní||p2 den
děti|子どもたち|dítě（子ども）の複数形
dívat|見る（se と使う）|i
dívám||v1 dívat
dnes|今日|副詞
do|〜の中へ・〜まで|前置詞＋2格
dobrý|よい・おいしい|a
dobrá||af dobrý
dobré||an dobrý
dobrou||af4 dobrý
dobře|よく・元気に|副詞
dohromady|合わせて・一緒に|副詞
doleva|左へ|副詞
doprava|右へ|副詞
doma|家に・家で|副詞（いる場所）
domů|家へ|副詞（行き先）
doporučovat|すすめる|i
doporučujete||v5 doporučovat
dostat|もらう|i
dostanu|もらう・（se と）たどり着く|v1 dostat
drahý|高価な|a
drahá||af drahý
drahé||an drahý
dům|家・建物|m
dveře|ドア|いつも複数の形で使う名詞
dvoulůžkový|2人部屋の|a
fotit|写真を撮る|i
heslo|パスワード・合いことば|n
hezký|きれいな・すてきな|a
hezká||af hezký
hezké||an hezký
hezky|きれいに・上手に|副詞
hlava|頭|f
hlavní|主な・中央の|a
hledat|探す|i
hledám||v1 hledat
ho|彼を・それを|代名詞 on の4格
hodina|1時間・〜時|f
hodinu||4 hodina
hodinou||7 hodina
hodiny|時間・〜時（2〜4）|hodina の複数形
hodin||p2 hodina
hodně|たくさん|副詞。量るものは2格
hora|山|f
hoře||6 hora
horko|暑い・熱い|副詞
hotovost|現金|f
hovězí|牛の|a
hrad|城|m
hradu||2 hrad
hradě||6 hrad
hřiště|運動場|n
chléb|パン|m
chleba|パン|chléb の話しことばの形
chodit|（いつも歩いて）行く・通う|i
chodím||v1 chodit
chtěl|ほしかった・〜したい（bych と）|lm chtít
chtěla|ほしかった・〜したい（bych と）|lf chtít
chuť|味・食欲|f
chutnat|（味が）口に合う|i
chutná||v3 chutnat
já|わたしは|代名詞1格
jak|どのように|疑問詞
jaký|どんな|a
jaká||af jaký
jaké||an jaký
japonec|日本人（男性）|m
japonka|日本人（女性）|f
japonsko|日本|n
japonska||2 japonsko
japonsku||6 japonsko
jeden|1・1つの|数詞（男性）
jedna|1・1つの|数詞（女性）
jedno|1・1つの|数詞（中性）
jednu|1つの|jedna の4格
jednolůžkový|1人部屋の|a
jeho|彼の|変化しない
její|彼女の|a
jel||lm jet
jela||lf jet
jeli||lp jet
jely|行った|jet の過去形（複数・女性など）
jen|〜だけ|副詞
ještě|まだ・さらに|副詞
jezdit|（いつも乗り物で）行く|i
jezdím||v1 jezdit
ji|彼女を・それを|代名詞 ona の4格
jí|彼女に|代名詞 ona の3格
ní|彼女（前置詞のあと）|代名詞 ona の7格など
ni|彼女を（前置詞のあと）|代名詞 ona の4格
jídelní|食事の|a
jídlo|食べ物・料理|n
jíst|食べる|i
jedl||lm jíst
jedla||lf jíst
nejím|食べない|jíst の「わたし」の否定
jízdenka|乗車券|f
jízdenku||4 jízdenka
jízdenky|乗車券（2〜4枚）|jízdenka の複数形
jízdenek||p2 jízdenka
jmenovat|名づける（se と「〜という名前だ」）|i
jmenujete|〜という名前だ（se と）|v5 jmenovat
jmenuju|〜という名前だ（se と）|v1 jmenovat
k|〜の方へ・〜に|前置詞＋3格
ke|〜の方へ・〜に|k と同じ。発音しやすい形
kam|どこへ|疑問詞
karta|カード|f
kartou||7 karta
kávy|コーヒー|káva の2格。2〜4杯のときも同じ形
káv||p2 káva
kde|どこに|疑問詞
kdo|誰が|疑問詞
kdy|いつ|疑問詞
klíč|鍵|m
kniha|本|f
knize||6 kniha
kolej|番線・線路|f
kolik|いくつ・いくら|疑問詞
koncert|コンサート|m
koncertě||6 koncert
koruna|コルナ（通貨）|f
koruny|コルナ（2〜4）|koruna の複数形
korun||p2 koruna
kostel|教会|m
kostela||2 kostel
koupelna|浴室|f
koupit|買う（1回で終わる）|i
koupil||lm koupit
koupím||v1 koupit
kupovat|買う（続く・くり返す）|i
kupoval||lm kupovat
kouřit|たばこを吸う|i
který|どの|a
která||af který
které||an který
kterého|どの|který の2格（男性・中性）
kůň|馬|m
kuřecí|鶏の|a
kus|一切れ・1個|m
láhev|びん|f
led|氷|m
lékárna|薬局|f
lékař|医者|m
lékaře||4 lékař
levný|安い|a
levnější|より安い|levný の比較級
levnějšího|より安い（もの）|levnější の2格。něco のあとの形
levně|安く|副詞
líbit|（se と）気に入る|i
líbí|（se と）気に入っている|v3 líbit
líbilo|（se と）気に入った|ln líbit
lístek|切符・紙片|m
lístky|切符（2〜4枚）|lístek の複数形
lístků||p2 lístek
lucie|ルツィエ（女性の名）|f
malý|小さい|a
malá||af malý
malé||an malý
menší|より小さい|malý の比較級
málo|少し・少ない|副詞。量るものは2格
mapa|地図|f
mapu||4 mapa
marek|マレク（男性の名）|m
marku||5 marek
maso|肉|n
mě|わたしを|代名詞 já の4格
mi|わたしに|代名詞 já の3格
mnou|わたし（s のあと）|代名詞 já の7格
měna|通貨|f
měl||lm mít
měla||lf mít
měli||lp mít
měly|持っていた|mít の過去形（複数・女性など）
město|町|n
metro|地下鉄|n
metra||2 metro
metrem||7 metro
metru||6 metro
minulý|この前の・先の|a
minuta|分|f
minuty|分（2〜4）|minuta の複数形
minut||p2 minuta
místnost|部屋・室|f
mléko|牛乳|n
mlékem||7 mléko
mluvte||! mluvit
nemluvím|話さない|mluvit の「わたし」の否定
moc|とても・たくさん|副詞
mohl|できた・〜していただける（byste と）|lm moct
mohla|できた・〜していただける（byste と）|lf moct
mohu||v1 moct
moderní|現代的な|a
morava|モラヴィア（チェコ東部）|f
moravě||6 morava
moře|海|n
most|橋|m
mu|彼に|代名詞 on の3格
můj|わたしの|a
moje|わたしの|můj の女性・中性形
muset|〜しなければならない|i
musím||v1 muset
musíte||v5 muset
nemusíte|〜しなくてよい|muset の「あなた」の否定
muzeum|博物館・美術館|n
muzeu||6 muzeum
muž|男性|m
muži|男性用（表示）・男性たち|muž の複数形
my|わたしたちは|代名詞1格
na|〜の上で・〜で／〜へ|前置詞＋6格（場所）／4格（行き先・目的）
nad|〜の上方に|前置詞＋7格（場所）
nahoru|上へ|副詞（行き先）
nahoře|上に|副詞（いる場所）
nám|わたしたちに|代名詞 my の3格
nás|わたしたちを|代名詞 my の4格
námi|わたしたち（s のあと）|代名詞 my の7格
náš|わたしたちの|a
naše|わたしたちの|náš の女性・中性形
náměstí|広場|n
napsat|書く（1回で終わる）|i
psát|書く（続く・くり返す）|i
píšu||v1 psát
nástupiště|ホーム|n
ne|いいえ|返事
nebudu|〜しないだろう（未来）|být の未来「わたし」の否定
nebyl|〜でなかった・いなかった|být の過去形（男性）の否定
něco|何か|代名詞
neděle|日曜日|f
nefunguje|動かない・故障している|fungovat（機能する）の否定
nechat|残す・置いておく|i
něj|彼を（前置詞のあと）|代名詞 on の4格
ním|彼（s のあと）|代名詞 on の7格
nejbližší|いちばん近い|blízký（近い）の最上級
německy|ドイツ語で|副詞
nemocnice|病院|f
neperlivý|炭酸の入っていない|a
neperlivá||af neperlivý
perlivý|炭酸入りの|a
perlivá||af perlivý
nepojedu|（乗り物で）行かないだろう|jet の未来「わたし」の否定
rozumět|理解する|i
rozumím||v1 rozumět
nerozumím|理解できない|rozumět の「わたし」の否定
smět|〜してよい|i
nesmíte|〜してはいけない|smět の「あなた」の否定
nevadí|かまわない・差し支えない|vadit（困らせる）の否定
vědět|（事実を）知っている|i
vím||v1 vědět
víte||v5 vědět
nevím|知らない|vědět の「わたし」の否定
nevíte|知らない・ご存じない|vědět の「あなた」の否定
než|〜より|比較の相手を示す
nic|何も（〜ない）|否定の代名詞
nikdo|誰も（〜ない）|否定の代名詞
nikdy|決して（〜ない）|否定の副詞
no|うん・まあ|話しことば
noc|夜・1泊|f
noci|夜・泊（2〜4）|noc の複数形
nocí||p2 noc
novák|ノヴァーク（姓・男性）|m
nováku||5 novák
nováková|ノヴァーコヴァー（姓・女性）|f
nový|新しい|a
nová||af nový
nové||an nový
nového|新しい|nový の4格（人・動物の男性）
novou||af4 nový
noviny|新聞|いつも複数の形で使う名詞
o|〜について／〜を求めて|前置詞＋6格／4格
oběd|昼食|m
obchod|店|m
od|〜から（人・そば）|前置詞＋2格
odjet|（乗り物が）出る|i
odjel||lm odjet
odjela||lf odjet
odjelo||ln odjet
odjezd|出発|m
odjíždět|（乗り物が）出る|i
odjíždí||v3 odjíždět
odkud|どこから|疑問詞
odpoledne|午後・午後に|名詞・副詞
on|彼は・それは|代名詞1格
ona|彼女は・それは|代名詞1格
oni|彼らは|代名詞1格
ony|彼女たちは|代名詞1格
opera|オペラ・歌劇場|f
opeře||6 opera
ořech|ナッツ|m
ořechy|ナッツ|ořech の複数4格
osmé|8時の（8番目の）|osmý（8番目の）の2格
osoba|人・〜名|f
osoby|〜名（2〜4）|osoba の複数形
osob||p2 osoba
otevřeno|営業中・開いている|表示で使う形
zavřeno|閉店・閉まっている|表示で使う形
pán|紳士・男性|m
páni|男性用（表示）・男性たち|pán の複数形
pan|〜さん（男性）|姓の前につける
pane|〜さん（男性への呼びかけ）|5 pan
paní|〜さん（女性）・ご婦人|女性名詞。変化しない
parkoviště|駐車場|n
pas|パスポート|m
pás|帯・ベルト|m
pátek|金曜日|m
patro|階|n
pěšky|歩いて|副詞
petr|ペトル（男性の名）|m
petře||5 petr
pil||lm pít
pila||lf pít
pili||lp pít
pily|飲んだ|pít の過去形（複数・女性など）
piv||p2 pivo
platit|払う（続く・くり返す）|i
platím||v1 platit
zaplatit|払う（1回で終わる）|i
zaplatím||v1 zaplatit
zaplatíme||v4 zaplatit
počkat|待つ（ひと区切り）|i
počkejte||! počkat
pod|〜の下に|前置詞＋7格（場所）
pohlednice|絵はがき|f
pojďte|来てください・行きましょう|! jít
pokladna|レジ|f
pokoj|部屋|m
pokoje||2 pokoj
polévka|スープ|f
policie|警察|f
policii||4 policie
pomalu|ゆっくり|副詞
pomoc|助け|f
pomoct|助ける・手伝う|i
pondělí|月曜日|n
pošta|郵便局|f
poštu||4 pošta
poště||6 pošta
pošty||2 pošta
potřebuji||v1 potřebovat
později|あとで|副詞
pozor|注意|表示・呼びかけ
práce|仕事・職場|f
pro|〜のために・〜用の|前置詞＋4格
promiňte|すみません|prominout（許す）の命令形
prosím|お願いします・どうぞ|v1 prosit
prosit|頼む|i
průvodkyně|ガイド（女性）|f
první|最初の・1番目の|a
před|〜の前で・〜前に|前置詞＋7格
přestoupit|乗り換える|i
přestup|乗り換え|m
příjezd|到着|m
příloha|付け合わせ|f
přinést|持ってくる|i
příští|次の・来〜|a
přízemí|1階（地上階）|n
rád|好んで・喜んで|男性が主語のとき
ráda|好んで・喜んで|女性が主語のとき
ráno|朝・朝に|名詞・副詞
recepce|受付|f
recepci||6 recepce
rezervace|予約|f
rezervaci||4 rezervace
rovně|まっすぐ|副詞
ručník|タオル|m
ryba|魚|f
řeka|川|f
řece||6 řeka
s|〜と一緒に・〜入りの|前置詞＋7格
sanitka|救急車|f
sanitku||4 sanitka
se|自分を・自分に（動詞と組む語）|再帰。se mnou のときは「〜と一緒に」
sebou|自分（s のあと）|再帰代名詞の7格。s sebou で「持ち帰りで」
sedět|座っている|i
sejít|（se と）会う・落ち合う|i
sejdeme|（se と）会う・落ち合う|v4 sejít
sem|ここへ・こちらへ|副詞（行き先）。会話では jsem（〜です・います）のこともある
si|自分に（動詞と組む語）|再帰。dát si で「〜を注文する」
shledanou|再会|na shledanou で「さようなら」
sklenice|コップ・グラス|f
sleva|割引|f
slovensko|スロバキア|n
slovensku||6 slovensko
slunce|太陽|n
snídaně|朝食|f
sobota|土曜日|f
správce|管理人|m
stanice|駅（地下鉄など）|f
stát|（値段が）〜する・立っている|i
stojí||v3 stát
středa|水曜日|f
střecha|屋根|f
střeše||6 střecha
student|学生|m
studený|冷たい|a
studené||an studený
studenou||af4 studený
stůl|テーブル|m
sůl|塩|f
světlý|明るい色の・淡色の|a
světlé||an světlý
sýr|チーズ|m
sýra||2 sýr
šálek|カップ1杯|m
jít|（歩いて）行く|i
šel||lm jít
šla||lf jít
jděte||! jít
půjdu|（歩いて）行くだろう|jít の未来「わたし」の形
špatně|悪く・具合が悪い|副詞
ten|その・あの|男性につく
ta|その・あの|女性につく。中性の複数にもつく
to|それ・これ・その|中性につく。「これは〜」のときは性に関係なく使う
toho|その・それを|ten の4格（人・動物）、または2格
tu|その・あの／ここに|ta の4格。または tady と同じ「ここに」
tady|ここに|副詞（いる場所）
tam|あそこに・あそこへ|副詞
taška|袋・かばん|f
tašku||4 taška
taxi|タクシー|n
taxík|タクシー|m
taxíky|タクシー|taxík の複数形
tě|きみを|代名詞 ty の4格
tebe|きみを（前置詞のあと）|代名詞 ty の4格
tebou|きみ（s のあと）|代名詞 ty の7格
ti|きみに・その（複数）|代名詞 ty の3格。名詞の前では ten の複数形（男性の人・動物）
teď|いま|副詞
tělo|体|n
těšit|喜ばせる・（se と）楽しみにする|i
těší|喜ばせる|v3 těšit
těším|（se と）楽しみにする|v1 těšit
tmavý|濃い色の・黒っぽい|a
tmavé||an tmavý
toaleta|お手洗い|f
tomáš|トマーシュ（男性の名）|m
tomáši||5 tomáš
topení|暖房|n
tramvaj|路面電車|f
tramvají||7 tramvaj
trochu|少し|副詞。量るものは2格
ty|きみは・その（複数）|代名詞1格。名詞の前では ten の複数形（男性の物・女性）
týden|週|m
u|〜のそばで|前置詞＋2格
účet|会計・伝票|m
účtenka|レシート|f
ukázat|見せる|i
ukažte||! ukázat
ulice|通り|f
ulici||4 ulice
umět|（習って）できる|i
umím||v1 umět
unavený|疲れている|a
unavená||af unavený
unavení||ap unavený
úterý|火曜日|n
v|〜の中で・〜に|前置詞＋6格。時刻は4格
ve|〜の中で・〜に|v と同じ。発音しやすい形
vám|あなたに|代名詞 vy の3格
vás|あなたを|代名詞 vy の4格
vámi|あなた（s のあと）|代名詞 vy の7格
váš|あなたの|a
vaše|あなたの|váš の女性・中性形
včera|昨日|副詞
věc|物・こと|f
večer|晩・晩に|名詞・副詞
vedle|〜の隣に|前置詞＋2格
vejce|卵|n
velikost|大きさ・サイズ|f
velký|大きい|a
velká||af velký
velké||an velký
větší|より大きい|velký の比較級
lepší|よりよい|dobrý の比較級
ven|外へ|副詞（行き先）
venku|外に|副詞（いる場所）
vepřový|豚の|a
vepřové||an vepřový
vzít|取る・（si と）これに決める|i
vezmu||v1 vzít
vchod|入口|m
vidět|見える|i
vidím||v1 vidět
víno|ワイン|n
vína||2 víno
vlak|列車・電車|m
vlaku||2,3,6 vlak
vlakem||7 vlak
vlevo|左に|副詞（いる場所）
volat|呼ぶ・電話する|i
volno|空いている|座席や表示で使う形
volný|空いている|a
vstup|入ること・入場|m
vstupné|入場料|n
vy|あなたは・あなたたちは|代名詞1格
výborný|とてもよい・とてもおいしい|a
výborné||an výborný
východ|出口|m
vypít|飲みほす（1回で終わる）|i
vystoupit|降りる|i
vystupte||! vystoupit
výtah|エレベーター|m
wifi|Wi-Fi|変化しない
z|〜の中から・〜出身の|前置詞＋2格
ze|〜の中から|z と同じ。発音しやすい形
za|〜の後ろに／〜後に|前置詞＋7格（場所）／4格（時間）
zač|何に対して|není zač で「どういたしまして」
zakázán|禁止された|表示で使う形
zámek|城館・宮殿、錠|m
zastávka|停留所|f
zastávku||4 zastávka
zastávce||6 zastávka
zastávky||2 zastávka
zastavit|止める・止まる|i
zastavte||! zastavit
zavazadlo|荷物|n
zavazadla|荷物|zavazadlo の複数形
zavírat|閉める・（se と）閉まる|i
zavírají|（se と）閉まる|v6 zavírat
zavolat|（電話で）呼ぶ|i
zavolejte||! zavolat
zdarma|無料で|副詞
zdraví|健康|n
zelenina|野菜|f
zima|冬・寒さ|f
zítra|明日|副詞
zkusit|試す|i
zmrzlina|アイスクリーム|f
znát|（人や場所を）知っている|i
znám||v1 znát
znamenat|意味する|i
znamená||v3 znamenat
známka|切手|f
zopakovat|くり返す|i
zpáteční|往復の・帰りの|a
zpoždění|遅れ|n
ztratit|なくす・（se と）道に迷う|i
ztratil||lm ztratit
ztratila||lf ztratit
zvlášť|別々に|副詞
žena|女性|f
ženy|女性用（表示）・女性たち|žena の複数形
koho|誰を・誰の|kdo の2格・4格
komu|誰に|kdo の3格
kom|誰（について）|kdo の6格
kým|誰（と）|kdo の7格
čeho|何の|co の2格
čemu|何に|co の3格
čem|何（について）|co の6格
čím|何（と）・何で|co の7格
oslovovat|呼びかける|i
oslovujeme||v4 oslovovat
voláme||v4 volat
mít|持っている|i
mluvit|話す|i
potřebovat|必要とする|i
chtít|ほしい・〜したい|i
moct|〜できる・〜してよい|i
jet|（乗り物で）行く|i
pít|飲む|i
nula|0|数詞
dva|2|数詞（男性）
dvě|2|数詞（女性・中性）
tři|3|数詞
čtyři|4|数詞
pět|5|数詞
šest|6|数詞
sedm|7|数詞
osm|8|数詞
devět|9|数詞
deset|10|数詞
jedenáct|11|数詞
dvanáct|12|数詞
třináct|13|数詞
čtrnáct|14|数詞
patnáct|15|数詞
šestnáct|16|数詞
sedmnáct|17|数詞
osmnáct|18|数詞
devatenáct|19|数詞
dvacet|20|数詞
třicet|30|数詞
čtyřicet|40|数詞
padesát|50|数詞
šedesát|60|数詞
sedmdesát|70|数詞
osmdesát|80|数詞
devadesát|90|数詞
sto|100|数詞
stě|100（200 のとき）|sto が dvě のあとで変わった形
sta|100（300・400 のとき）|sto の複数形
set|100（500 以上のとき）|sto の複数2格
tisíc|1000|数詞
půl|半分・30分|時刻では「次の時へ向かう半分」
hotel|ホテル|m
káva|コーヒー|f
pivo|ビール|n
voda|水|f
praha|プラハ|f
restaurace|レストラン|f
nádraží|駅|n
letiště|空港|n
kamarád|友だち（男性）|m
jana|ヤナ（女性の名）|f
průvodce|ガイド（男性）|m
aby|〜するために・〜するように|つなぐ語。人称で形が変わる
abych|（わたしが）〜するために|aby の「わたし」の形
abys|（きみが）〜するために|aby の「きみ」の形
abychom|（わたしたちが）〜するために|aby の「わたしたち」の形
abyste|（あなたが）〜するために|aby の「あなた」の形
kdyby|もし〜なら（実際とは違う）|つなぐ語。人称で形が変わる
kdybych|もし（わたしが）〜なら|kdyby の「わたし」の形
kdybys|もし（きみが）〜なら|kdyby の「きみ」の形
kdybychom|もし（わたしたちが）〜なら|kdyby の「わたしたち」の形
kdybyste|もし（あなたが）〜なら|kdyby の「あなた」の形
by|〜だろう・〜したい|仮定を表す助動詞。「彼・彼女」「彼ら」の形
bys|（きみが）〜だろう・〜したい|仮定を表す助動詞。「きみ」の形
bychom|（わたしたちが）〜だろう・〜したい|仮定を表す助動詞。「わたしたち」の形
bysme|（わたしたちが）〜だろう・〜したい|bychom の会話の形
ses|自分を（きみ）|se に jsi / bys の s がついた形
sis|自分に（きみ）|si に jsi / bys の s がついた形
ale|でも|接続詞
ani|〜も（〜ない）|否定の文で使う
i|〜も・そして|接続詞
že|〜ということ|接続詞。省けない
protože|〜だから|接続詞。後ろに理由
proto|だから|接続詞。後ろに結果
když|〜とき|接続詞
jestli|〜かどうか・もし|接続詞
pokud|もし・〜する限り|接続詞
zatímco|一方で・〜する間に|接続詞
nebo|または|接続詞
buď|〜かどちらか|buď … nebo … の組で使う
ať|〜しますように・〜させて|願いや指示を表す
kéž|〜だったらなあ|願いを表す
už|もう|副詞
barák|家|会話の語。教科書の形は dům
bejt|〜である・いる|být の会話の形
dobrej|よい|dobrý（男性形）の会話の形
du|（歩いて）行く|jdu の会話の形
furt|ずっと・いつも|会話の語
pořád|ずっと・いつも|副詞
brácha|兄弟|会話の語。教科書の形は bratr
ségra|姉妹|会話の語。教科書の形は sestra
prachy|お金|会話の語。教科書の形は peníze
maj|持っている|mají の会話の形
seš|いる・〜である|jsi の会話の形
von|彼は・それは|on の会話の形
voba|両方|oba の会話の形
vokno|窓|okno の会話の形
votevřený|開いている|otevřený の会話の形
zejtra|明日|zítra の会話の形
tenhleten|この|会話の語。tenhle と同じ
moh|できた|mohl の会話の形
řek|言った|řekl の会話の形
oba|両方|数詞のように使う語
okno|窓|n
brát|取る|i
beru||v1 brát
bere||v3 brát
blízký|近い|a
bližší|より近い|blízký の比較級
bát|（se と）怖がる|i
bojím|（se と）怖い|v1 bát
bratr|兄弟|m
bratra||2,4 bratr
bratrův|兄弟の|bratr から作った「〜の」。男性形
bratrova|兄弟の|bratr から作った「〜の」。女性形
bratrovo|兄弟の|bratr から作った「〜の」。中性形
sestra|姉妹|f
sestřin|姉妹の|sestra から作った「〜の」。男性形
sestřina|姉妹の|sestra から作った「〜の」。女性形
sestřino|姉妹の|sestra から作った「〜の」。中性形
janin|ヤナの|Jana から作った「〜の」。男性形
janina|ヤナの|Jana から作った「〜の」。女性形
janino|ヤナの|Jana から作った「〜の」。中性形
petrův|ペトルの|Petr から作った「〜の」。男性形
petrova|ペトルの|Petr から作った「〜の」。女性形
petrovo|ペトルの|Petr から作った「〜の」。中性形
karlův|カレルの|Karel から作った「〜の」。男性形
karlova|カレルの|Karel から作った「〜の」。女性形
brýle|眼鏡|いつも複数の形で使う名詞
kalhoty|ズボン|いつも複数の形で使う名詞
šaty|ワンピース・服|いつも複数の形で使う名詞
prázdniny|学校の休み|いつも複数の形で使う名詞
peníze|お金|いつも複数の形で使う名詞
oblečení|服|n
bůh|神|m
bydlet|住む・泊まる|i
bydlí||v3 bydlet
bydlím||v1 bydlet
leden|1月|m
ledna||2 leden
únor|2月|m
února||2 únor
březen|3月|m
března||2 březen
duben|4月|m
dubna||2 duben
květen|5月|m
května||2 květen
květnu||6 květen
červen|6月|m
června||2 červen
červenec|7月|m
července||2 červenec
červenci||6 červenec
srpen|8月|m
srpna||2 srpen
září|9月|n
říjen|10月|m
října||2 říjen
listopad|11月|m
listopadu||2 listopad
prosinec|12月|m
prosince||2 prosinec
list|葉・紙|m
češi||p1 čech
číst|読む|i
čtu||v1 číst
čteš||v2 číst
čte||v3 číst
často|よく・頻繁に|副詞
někdy|ときどき・いつか|副詞
málokdy|めったに〜ない|副詞
vždy|いつも|副詞
vždycky|いつも|副詞。vždy より話しことば寄り
druhý|2番目の|a
druhé||af2 druhý
druhého||am2 druhý
druhém||am6 druhý
prvního||am2 první
třetí|3番目の|a
třetího||am2 třetí
třetím||am6 třetí
čtvrtý|4番目の|a
čtvrtého||am2 čtvrtý
pátý|5番目の|a
pátého||am2 pátý
páté||af2 pátý
šestý|6番目の|a
šestého||am2 šestý
sedmý|7番目の|a
sedmého||am2 sedmý
osmý|8番目の|a
osmého||am2 osmý
devátý|9番目の|a
devátého||am2 devátý
desátý|10番目の|a
desátého||am2 desátý
jedenáctý|11番目の|a
jedenáctého||am2 jedenáctý
jedenácté||af2 jedenáctý
dvanáctého|12番目の|dvanáctý の男性・中性2格
třináctého|13番目の|třináctý の男性・中性2格
čtrnáctého|14番目の|čtrnáctý の男性・中性2格
patnáctého|15番目の|patnáctý の男性・中性2格
šestnáctého|16番目の|šestnáctý の男性・中性2格
sedmnáctého|17番目の|sedmnáctý の男性・中性2格
osmnáctého|18番目の|osmnáctý の男性・中性2格
devatenáctého|19番目の|devatenáctý の男性・中性2格
dvacátý|20番目の|a
dvacátého||am2 dvacátý
třicátý|30番目の|a
třicátého||am2 třicátý
jedné|1つの|jedna の2格・6格
jednou|1回・一度|副詞
dvakrát|2回|副詞
třikrát|3回|副詞
poprvé|初めて|副詞
kolikrát|何回|疑問詞
kolikátý|何番目の|a
kolikáté||an kolikátý
kolikátého||am2 kolikátý
svátek|祝日|m
dítě|子ども|n
dělat|する・作る|i
dělal||lm dělat
dlouhý|長い|a
delší|より長い|dlouhý の比較級
krátký|短い|a
kratší|より短い|krátký の比較級
dražší|より高価な|drahý の比較級
horší|より悪い|špatný の比較級
hezčí|よりきれいな|hezký の比較級
chytrý|賢い|a
chytřejší|より賢い|chytrý の比較級
lehký|軽い・簡単な|a
lehčí|より軽い・より簡単な|lehký の比較級
rychlý|速い|a
rychlejší|より速い|rychlý の比較級
rychle|速く|副詞
starý|古い・年をとった|a
starší|より古い・年上の|starý の比較級
vysoký|高い|a
vyšší|より高い|vysoký の比較級
špatný|悪い|a
pěkný|きれいな・よい|a
pěkně|きれいに・よく|副詞
pomalý|遅い|a
jiný|別の・違う|a
nejdelší|いちばん長い|dlouhý の最上級
nejdražší|いちばん高価な|drahý の最上級
nejhezčí|いちばんきれいな|hezký の最上級
nejhorší|いちばん悪い|špatný の最上級
nejkratší|いちばん短い|krátký の最上級
nejlepší|いちばんよい|dobrý の最上級
nejlevnější|いちばん安い|levný の最上級
nejmenší|いちばん小さい|malý の最上級
nejrychlejší|いちばん速い|rychlý の最上級
nejstarší|いちばん古い・最年長の|starý の最上級
největší|いちばん大きい|velký の最上級
nejlépe|いちばんよく|dobře の最上級
mnohem|ずっと（比較級を強める）|副詞
velmi|とても|副詞
dost|十分に・かなり|副詞。量るものは2格
příliš|〜すぎる|副詞。量るものは2格
vůbec|（否定で）まったく|副詞
všude|どこでも・どこも|副詞
někam|どこかへ|副詞
někde|どこかに|副詞
nikam|どこへも（〜ない）|副詞
nikde|どこにも（〜ない）|副詞
někdo|誰か|代名詞
dobří||ap dobrý
drazí||ap drahý
noví||ap nový
velcí||ap velký
doktor|医者・博士|m
doktoři||p1 doktor
domy||p1 dům
domu||2 dům
hosté|客たち|host の複数形
host|客|m
hlad|空腹|m
hledá||v3 hledat
hotely|ホテル|hotel の複数形
hotelů||p2 hotel
hotelům||p3 hotel
hotelech||p6 hotel
mapy|地図|mapa の複数形（または2格）
map||p2 mapa
mapám||p3 mapa
mapách||p6 mapa
mapami||p7 mapa
města|町|město の複数形（または2格）
měst||p2 město
městům||p3 město
městech||p6 město
městy||p7 město
restauracím||p3 restaurace
restauracích||p6 restaurace
restauracemi||p7 restaurace
kamarádi|友だち|kamarád の複数形
kamarády||p4 kamarád
kamarádů||p2 kamarád
kluk|男の子|m
kluci|男の子たち|kluk の複数形
místnosti|部屋・室|místnost の複数形
studenti|学生たち|student の複数形
studenty||p4 student
turista|観光客|m
turisti|観光客たち|turista の複数形
učitel|先生|m
učitelé|先生たち|učitel の複数形
přítel|親友・恋人|m
přátelé|親友たち|přítel の複数形
stoly|テーブル|stůl の複数形
dárky|贈り物・おみやげ|dárek の複数形
tramvaje|路面電車|tramvaj の複数形（または2格）
obchody|店|obchod の複数形
chtěli||lp chtít
rozuměl||lm rozumět
rozumí||v3 rozumět
rozumějí||v6 rozumět
jejich|彼らの|変化しない
jejím|彼女の|její の6格（男性・中性）
tvůj|きみの|a
tvoje|きみの|tvůj の女性・中性形
svůj|自分の|a
mého|わたしの|můj の2格（男性・中性）
moji|わたしの|můj の複数形（人・動物の男性）
jím|食べる|v1 jíst
kolo|自転車・車輪|n
kole||6 kolo
koni||6 kůň
motorka|バイク|f
motorce||6 motorka
loď|船|f
lodí||7 loď
lodi||6 loď
letadlo|飛行機|n
letadlem||7 letadlo
autem||7 auto
koláč|お菓子・コラーチ|m
koláče|お菓子・コラーチ|koláč の複数形
kterou|どの・（説明して）〜な|která の4格
kterém|どの・（説明して）〜な|který の6格
kufr|スーツケース|m
letět|（いま）飛ぶ|i
létat|（いつも）飛ぶ|i
nést|（いま）運ぶ|i
nesu||v1 nést
nosit|（いつも）運ぶ・身につけている|i
nosím||v1 nosit
vést|（いま）連れて行く|i
vodit|（いつも）連れて行く|i
nastoupit|乗る|i
odejít|立ち去る（歩いて）|i
odjede||v3 odjet
přijet|（乗り物で）着く・来る|i
přijede||v3 přijet
přijedu||v1 přijet
přijel||lm přijet
přijít|（歩いて）着く・来る|i
přijíždět|（乗り物で）着きつつある|i
přijíždí||v3 přijíždět
minutou||7 minuta
myslet|思う・考える|i
myslím||v1 myslet
noha|足|f
nohy|足|noha の複数形
nohama||p7 noha
ruka|手・腕|f
ruce|手・腕|ruka の複数形
rukama||p7 ruka
oko|目|n
oči|目|oko の複数形
očima||p7 oko
ucho|耳|n
uši|耳|ucho の複数形
ušima||p7 ucho
pršet|雨が降る|i
prší||v3 pršet
pršelo||ln pršet
nepršelo|雨が降らなかった|pršet の過去形の否定
slyšet|聞こえる|i
neslyším|聞こえない|slyšet の「わたし」の否定
patře||6 patro
píše||v3 psát
pokoji||6 pokoj
polévku||4 polévka
pomohl||lm pomoct
potřebujou|必要とする|potřebovat の「彼ら」の形（話しことば）
přát|（si と）望む|i
přál||lm přát
říct|言う（1回で終わる）|i
řekl||lm říct
řekla||lf říct
říkat|言う（続く・くり返す）|i
říká||v3 říkat
sám|一人で・自分で|男性が主語のとき
snažit|（se と）努力する|i
snažím||v1 snažit
sobě|自分（6格・3格）|再帰代名詞
spát|眠る|i
spím||v1 spát
spí||v3 spát
svetr|セーター|m
takový|こんな・そんな|a
takovou||af4 takový
takového||am2 takový
tamten|あの|男性につく
tamta|あの|女性につく
tamto|あの|中性につく
tamtu|あの|tamta の4格
tamhleten|あそこのあの|男性につく
tamhleta|あそこのあの|女性につく
tamhleto|あそこのあの|中性につく
tenhle|この|男性につく。話しことば
tahle|この|女性につく。話しことば
tohle|この・これ|中性につく。話しことば
tuhle|この|tahle の4格
tento|この|男性につく。改まった形
tato|この|女性につく。改まった形
toto|この・これ|中性につく。改まった形
tomu|それに|to の3格
učit|教える・（se と）学ぶ|i
učím||v1 učit
univerzita|大学|f
zapomenout|忘れる|i
zapomene||v3 zapomenout
začínat|始まる・始める|i
začíná||v3 začínat
zeptat|（se と）尋ねる|i
žít|生きる・暮らす|i
žiju||v1 žít
žije||v3 žít
ví||v3 vědět
levné||an levný
`;
const LEX={};
{
const GEN={m:'男性名詞',f:'女性名詞',n:'中性名詞',i:'動詞（辞書の形）',a:'形容詞'},WHO=['わたし','きみ','彼・彼女','わたしたち','あなた','彼ら'];
const PAST={lm:'過去形（男性）',lf:'過去形（女性）',ln:'過去形（中性）',lp:'過去形（複数）'},AG={am:'男性形',af:'女性形',an:'中性形',ap:'複数形'};
const raw={};WORDS.trim().split('\n').forEach(l=>{const [w,m,n]=l.split('|');raw[w]={m,n}});
const nm=w=>/^(praha|jana|brno|česko|japonsko|slovensko|morava|berlín|lucie|petr|marek|tomáš|david|novák)$/.test(w)?w[0].toUpperCase()+w.slice(1):w;
for(const w in raw){const {m,n}=raw[w],x=n.match(/^(p?[1-7](?:,[1-7])*|v[1-6]|l[mfnp]|a[mfnp][246]?|!) (\S+)$/);
  if(!x){LEX[w]={m,n:GEN[n]||n};continue}
  const c=x[1],b=nm(x[2]),e=LEX[w]={m:m||raw[x[2]]?.m};
  if(/^p/.test(c))e.n=`${b} の複数${c[1]}格`;else if(/^\d/.test(c)){e.b=b;e.c=c.split(',').map(Number)}
  else if(c[0]==='v')e.n=`${b} の「${WHO[c[1]-1]}」の形`;else if(c==='!')e.n=`${b} の命令形`;else if(c[0]==='l')e.n=`${b} の${PAST[c]}`;else e.n=`${b} の${AG[c.slice(0,2)]}${c[2]?`・${c[2]}格`:''}`}
// 名詞と動詞の表から、残りの変化形を作る
for(const n of Object.values(NOUNS)){const b=n.f[0],k=b.toLowerCase();n.f.forEach((f,i)=>{const w=f.toLowerCase();if(w===k)return;if(LEX[w]&&!LEX[w].c)return;const e=LEX[w]||={m:LEX[k].m,b,c:[]};if(!e.c.includes(i+1)){e.c.push(i+1);e.c.sort()}})}
for(const v of Object.values(VERBS)){const m=LEX[v.inf].m;v.f.forEach((f,i)=>{const both=v.f.indexOf(f)!==i;
  if(both)LEX[f].n=`${v.inf} の「${WHO[v.f.indexOf(f)]}」「${WHO[i]}」の形`;else LEX[f]||={m,n:`${v.inf} の「${WHO[i]}」の形`};
  const g=v.neg?v.neg[i]:'ne'+f;LEX[g]||={m:`${m}（否定）`,n:`${v.inf} の「${WHO[both?v.f.indexOf(f):i]}」の否定`}});
  if(v.inf==='jet')v.fut.forEach((f,i)=>LEX[f]||={m,n:`jet の未来「${WHO[i]}」の形`})}
}
const NEEDS={do:2,z:2,ze:2,bez:2,od:2,u:2,vedle:2,k:3,ke:3,pro:4,v:6,ve:6,s:7,před:7};
// 文を単語に分けて [表記, 意味, 説明] の列にする
const gloss=t=>{const ws=t.split(/[^A-Za-zÀ-ž]+/).filter(Boolean);return ws.map((w,i)=>{const e=LEX[w.toLowerCase()];if(!e)return [w,'',''];
  const need=NEEDS[ws[i-1]?.toLowerCase()];if(!e.c)return [w,e.m,need&&/^.性名詞$/.test(e.n)?`${e.n}・${need}格`:e.n];const c=e.c.includes(need)?[need]:e.c;return [w,e.m,`${e.b} の${c.join('・')}格`]}).filter(x=>x[1])};

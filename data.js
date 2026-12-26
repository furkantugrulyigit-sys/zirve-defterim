// Yemekler: ad|birim|kcal|protein|a=adet, p=porsiyon. Değerler ortalama ev/lokanta porsiyonu için yaklaşıktır.
const FOODS=Object.entries({
'Kahvaltı':`Haşlanmış yumurta|1 adet|75|6|a
Sahanda yumurta|2 yumurta|210|13|p
Peynirli omlet|2 yumurta|280|18|p
Menemen|1 tabak, 250 g|230|12|p
Sucuklu yumurta|2 yumurta|390|23|p
Beyaz peynir|1 dilim, 30 g|80|5|a
Kaşar peyniri|1 dilim, 20 g|75|5|a
Lor peyniri|60 g|70|8|p
Labne|1 yemek kaşığı|45|1|a
Zeytin|5 adet|35|0|p
Tereyağı|1 tatlı kaşığı|37|0|a
Bal|1 tatlı kaşığı|30|0|a
Reçel|1 tatlı kaşığı|27|0|a
Tahin pekmez|1 yemek kaşığı|95|2|a
Simit|1 adet|320|10|a
Poğaça, peynirli|1 adet, 80 g|290|8|a
Açma|1 adet|310|6|a
Su böreği|1 dilim, 150 g|390|14|p
Kol böreği|1 dilim, 150 g|430|12|p
Sigara böreği|1 adet|85|3|a
Kaşarlı tost|1 adet|350|16|a
Gözleme, peynirli|1 adet|450|17|a
Yulaf ezmesi|40 g kuru|150|5|p`,
'Çorba':`Mercimek çorbası|1 kâse|150|8|p
Ezogelin çorbası|1 kâse|160|7|p
Yayla çorbası|1 kâse|140|6|p
Tarhana çorbası|1 kâse|130|5|p
Domates çorbası|1 kâse|120|3|p
Tavuk suyu çorbası|1 kâse|120|9|p
İşkembe çorbası|1 kâse|160|13|p
Kelle paça|1 kâse|220|20|p`,
'Et, tavuk, balık':`Izgara tavuk göğsü|150 g pişmiş|250|46|p
Tavuk but, fırında|1 adet|230|25|a
Tavuk sote|1 tabak|280|30|p
Tavuk şiş|1 porsiyon|260|36|p
Izgara köfte|5 adet, 150 g|350|27|p
İzmir köfte|1 tabak|400|24|p
Et sote|1 tabak|360|32|p
Kuzu şiş|1 porsiyon|330|36|p
Adana kebap|1 porsiyon|480|30|p
Urfa kebap|1 porsiyon|470|30|p
İskender|1 porsiyon|850|42|p
Et döner|120 g|330|27|p
Tavuk döner|120 g|260|27|p
Et döner dürüm|1 adet|600|30|a
Tavuk döner dürüm|1 adet|520|30|a
Lahmacun|1 adet|240|11|a
Kıymalı pide|1 adet|750|32|a
Kaşarlı pide|1 adet|800|34|a
Karnıyarık|1 adet|300|12|a
Hünkârbeğendi|1 tabak|520|28|p
Mantı, yoğurtlu|1 tabak|480|20|p
Çiğ köfte dürüm|1 adet, etsiz|350|8|a
Kokoreç|yarım ekmek|600|28|a
Hamburger|1 adet|500|26|a
Somon ızgara|150 g|310|33|p
Levrek ızgara|1 adet|200|33|a
Hamsi tava|1 porsiyon|330|27|p
Ton balığı, suda|100 g süzülmüş|120|26|p`,
'Sebze, bakliyat':`Kuru fasulye|1 tabak|290|14|p
Nohut yemeği|1 tabak|300|14|p
Yeşil mercimek yemeği|1 tabak|230|14|p
Barbunya, zeytinyağlı|1 tabak|250|11|p
Taze fasulye|1 tabak|160|4|p
Bezelye yemeği|1 tabak|190|8|p
Ispanak yemeği|1 tabak|150|7|p
Türlü|1 tabak|170|4|p
İmambayıldı|1 adet|230|3|a
Biber dolması, etli|1 adet|150|7|a
Biber dolması, zeytinyağlı|1 adet|130|2|a
Yaprak sarma|1 adet|35|0.5|a
Lahana sarması, etli|1 adet|45|2|a
Mücver|1 adet|90|3|a
Haşlanmış patates|1 orta boy|130|3|a
Patates püresi|1 tabak|210|4|p
Patates kızartması|150 g|430|5|p
Çoban salata, yağlı|1 kâse|130|2|p
Mevsim salata, yağsız|1 kâse|40|2|p`,
'Pilav, makarna, ekmek':`Pirinç pilavı|1 tabak, 180 g|300|5|p
Bulgur pilavı|1 tabak, 180 g|230|6|p
Nohutlu pilav|1 tabak|340|8|p
Makarna, sade|1 tabak, 200 g|310|10|p
Makarna, kıymalı|1 tabak|430|18|p
Ekmek|1 dilim, 25 g|65|2|a
Tam buğday ekmeği|1 dilim, 25 g|60|2.5|a
Lavaş|1 adet|165|5|a
Bazlama|1 adet|260|8|a`,
'Süt ürünleri':`Yoğurt|1 kâse, 200 g|125|7|p
Süzme yoğurt|1 kâse, 200 g|200|17|p
Süt, yarım yağlı|1 bardak|95|6.5|a
Ayran|1 bardak|75|4|a
Kefir|1 bardak|120|6.5|a
Cacık|1 kâse|90|5|p
Protein tozu|1 ölçek, 30 g|120|24|a`,
'Meyve':`Elma|1 orta boy|80|0|a
Muz|1 orta boy|105|1.3|a
Portakal|1 orta boy|65|1.2|a
Mandalina|1 adet|40|0.6|a
Üzüm|1 kâse, 150 g|105|1|p
Karpuz|1 dilim, 300 g|90|2|p
Çilek|1 kâse, 150 g|50|1|p
Kuru kayısı|1 adet|17|0|a
Hurma|1 adet|23|0|a`,
'Atıştırmalık, tatlı':`Ceviz|1 tam ceviz içi|33|0.8|a
Fındık|1 avuç, 25 g|160|4|p
Badem|1 avuç, 25 g|145|5|p
Ay çekirdeği|30 g iç|175|6|p
Cips|1 küçük paket|210|2.5|a
Çikolata|30 g|160|2|p
Bisküvi|1 adet|35|0.5|a
Kek|1 dilim|220|4|a
Baklava|1 dilim|180|3|a
Sütlaç|1 kâse|260|7|p
Künefe|1 porsiyon|480|10|p
Dondurma|1 top|125|2|a`,
'İçecek':`Küp şeker|1 adet|12|0|a
Türk kahvesi, sade|1 fincan|5|0|a
Latte|1 bardak, 300 ml|130|8|a
Kola|1 kutu, 330 ml|139|0|a
Meyve suyu|1 bardak|90|0|a
Şalgam suyu|1 bardak|20|0|a`}).flatMap(([c,t])=>t.split('\n').map(l=>{const[n,u,k,p,t]=l.split('|');return{n,u,k:+k,p:+p,t,c}}));
// Yağ (g), yukarıdaki sırayla. Karbonhidrat kalan kaloriden hesaplanır.
'5 17 22 16 32 6.5 6 3.5 4.2 3.6 4.1 0 0 5 6 15 14 17 20 5 15 16 2.8 4 4.5 5 3.5 5 4 8 14 7 14 14 11.5 23 23 23 20 37 36 48 23 16 26 19 8 27 31 21 36 17 8 30 26 19 7 20 1.5 8 8.5 6 9 10 8 9 9 18 8 6 1.5 2 5.5 .2 8 21 10 .4 7 6 8 5 14 .4 .6 1 2.5 7 10 3.2 3.8 6.5 4 1.5 .3 .4 .2 .2 .2 .4 .4 0 0 3.2 15 12.5 15 13 9.5 1.4 10 10 7 23 6.5 0 0 5 0 .2 0'.split(' ').forEach((y,i)=>{const x=FOODS[i];x.yg=+y;x.kh=Math.max(0,Math.round((x.k-4*x.p-9*y)/4*10)/10)});
const REG=['Göğüs','Sırt','Omuz','Ön kol','Arka kol','Bacak','Karın'];
// id:ad:ekipman (s salon, d dambıl, y ekipmansız)
const EXS=Object.entries({
'Göğüs':'bench:Bench press:s,incdb:Incline dumbbell press:d,chestp:Chest press makinesi:s,pecdeck:Pec deck:s,pushup:Şınav:y,cabfly:Cable fly:s,incm:Incline press makinesi:s,decl:Decline press:s',
'Sırt':'latpd:Lat pulldown:s,cabrow:Seated cable row:s,lowrow:Low row makinesi:s,dbrow:Dumbbell row:d,pullup:Barfiks:sy,tbar:T-bar row:s,bbrow:Barbell row:s,sapd:Straight arm pulldown:s,hyper:Hyperextension:s',
'Omuz':'shp:Shoulder press:sd,latr:Lateral raise:d,frr:Front raise:d,facep:Face pull:s,revfly:Reverse fly:sd,arnold:Arnold press:d,cablat:Kablo lateral raise:s,shrug:Shrug:sd',
'Ön kol':'bbcurl:Barbell curl:s,dbcurl:Dumbbell curl:d,hammer:Hammer curl:d,preach:Preacher curl:s,cabcurl:Kablo curl:s,conc:Konsantrasyon curl:d,inccurl:Incline dumbbell curl:d',
'Arka kol':'pushd:Rope pushdown:s,ohtri:Overhead triceps:sd,skull:Skull crusher:sd,dips:Dips:sy,cgb:Dar tutuş bench press:s,kick:Kickback:d,sapush:Tek kol pushdown:s',
'Bacak':'squat:Squat:sdy,legp:Leg press:s,legc:Leg curl:s,lege:Leg extension:s,calf:Calf raise:sdy,rdl:Romanian deadlift:sd,hipt:Hip thrust:sd,lunge:Lunge:dy,bulg:Bulgarian split squat:dy,abd:Abductor makinesi:s,add:Adductor makinesi:s',
'Karın':'plank:Plank (saniye):y,crunch:Crunch:y,legr:Leg raise:y,cabcr:Kablo crunch:s,deadb:Dead bug:y,rtwist:Russian twist:dy,mclimb:Mountain climber:y,sidep:Side plank (saniye):y'}).flatMap(([r,t])=>t.split(',').map(x=>{const[id,n,e]=x.split(':');return{id,n,e,r}}));
const TPL={3:[['Göğüs + Arka kol + Karın','bench incdb chestp pushd ohtri crunch'],['Sırt + Ön kol + Bacak','latpd cabrow dbrow bbcurl hammer legp legc'],['Tüm vücut','squat chestp cabrow shp latr plank']],
4:[['Göğüs + Arka kol','bench incdb pecdeck pushd ohtri'],['Bacak + Karın','squat legp legc calf plank'],['Sırt + Ön kol','latpd cabrow dbrow bbcurl hammer'],['Omuz + Göğüs + Bacak','shp latr facep chestp lege crunch']]};
const NEWS=[['1.4','27 Aralık 2026',['Spor ekranında günü seçersin: Spor günü ya da Dinlenme günü','Spor günü seçince antrenman, pilates ve kardiyo altta açılır','Dinlenme gününde uzun liste yerine sakin bir kart gelir','Spor ve dinlenme hedefin ayrıysa, seçtiğin an kalori hedefin de değişir','Geçmiş takviminde dinlenme günlerinde küçük bir ay görünür','Eski kayıtların aynen durur, spor yazdığın günler kendiliğinden spor günüdür']],
['1.3','26 Aralık 2026',['Antrenmanı bitirince liste küçülüp tek bir özet karta döner, dokununca açılıp kapanır','Antrenmanı biten günlerde, eski kayıtların dahil, tik görünür','Kayıtların zarar görürse artık silinmez: aslı ayrı bir yerde saklanır','Yalnızca bir gün bozulduysa diğer günlerin aynen açılır','Okunamayan defterde açık bir uyarı ve yedekten geri yükleme çıkar','Bozuk bir yedek, sağlam defterinin yerine geçemez']],
['1.2','26 Aralık 2026',['Yazdığın hareket ✓ ile işaretlenir, antrenmanı bitirince özetin gelir','Ana programı bozmadan o güne özel hareket ekleme','Setleri ayrı ayrı yazma ve antrenman notu','Spor geçmişi: takvim ve her hareketin grafiği','Haftalık ve aylık rapor','Spor ekranında o gün sporla yaktığın kalori']],
['1.1','26 Aralık 2026',['Salon, pilates, kardiyo ya da sadece takip: ekranın sana göre değişir','Su takibi','Yemeklerde karbonhidrat ve yağ','58 hareketlik havuz; salon, dambıl ve ekipmansız filtresi','Pilates, yoga, futbol, basketbol, voleybol ve tenis','Günü spor günü sayıp saymamak sana kalmış']],
['1.0','25 Aralık 2026',['İlk sürüm: Bugün, Yemek, Spor ve Ölçüm ekranları','Türk yemekleri havuzu ve direkt kalori girişi','35 hareketlik havuzdan kendi programını kurma']]];

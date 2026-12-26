const fs=require("fs"),path=require("path"),B=__dirname,Z=process.argv[2]||path.join(B,"..");
const {O}=new Function(fs.readFileSync(B+"/orte.js","utf8")+";return{O}")();
const alt=Object.fromEntries(O.map(o=>[o[0],o]));
const WL=n=>["Wongnai, "+n,{Nudeln:"https://www.wongnai.com/listings/noodle-hokkien-phuket",Roti:"https://www.wongnai.com/listings/roti-restaurant-phuket",Meerblick:"https://www.wongnai.com/listings/seafood-goodview-restaurants-phuket"}[n]];
const gm=[["Kata Beach, Dez. 2026","https://www.visitthailandtoday.com/beaches/phuket/kata-beach"]];
// name | thai | art | lat | lng | Google-Wert | Anzahl | Zeiten (Mo..So mit / getrennt, sonst täglich) | Text | praktisch | beliebt
const R=String.raw`
Nai Harn|หาดในหาน|strand|7.7762|98.3058|4.6|2222||Großer Badestrand im Süden, im Januar meist ruhiges Wasser. Zum Sonnenuntergang wird es voll.|Frei, Liege etwa 200 Baht||fav
Kata Beach|หาดกะตะ|strand|7.8207|98.2976|4.5|4893||Rund 1,5 Kilometer Sand und im Januar ruhiges Wasser. Am südlichen Ende gibt es Surfkurse für Anfänger.|Frei, Liege ab etwa 100 Baht. Zugang am Nord- und Südende||fav
Fischmarkt Rawai|ตลาดอาหารทะเลราไวย์|markt|7.7757|98.3289|4.4|4847|9-21|Meeresfrüchte bei den Moken-Familien kaufen und gegenüber kochen lassen.|Am besten 17 bis 20 Uhr. Preis fürs Kochen vorher klären||fav
Ali’s BBQ Nai Harn||essen|7.7830|98.3171|4.6|1670|11-24|Steaks, gemischter Grillteller und Hähnchenspieße, an Tischen oder auf Bodenkissen.|Abends mit Wartezeit rechnen||fav|Ali's BBQ Naiharn Phuket
Red Chair||essen|7.8165|98.3072|4.7|962|11-21|Thai-Küche in Kata: Massaman, Curry mit Krebsfleisch, Tom Yam mit Barsch.|Schließt schon um 21 Uhr||fav|Red Chair Restaurant Kata Phuket
Ya Nui||strand|7.7678|98.3064|4.5|2119||||
Ao Yon||strand|7.8128|98.3916|4.6|797||||Abends kommen Familien aus der Stadt
Kata Noi||strand|7.8063|98.2990|4.6|3116||||
Banana Beach||strand|8.0418|98.2765|4.5|3942||||
Nai Thon||strand|8.0606|98.2772|4.7|1256||||
Nai Yang||strand|8.0899|98.2975|4.4|1328||||
Layan||strand|8.0269|98.2894|4.6|151||||
Mor Mu Dong||essen|7.8431|98.3720|4.4|3810|10-21|Bambushütten in den Mangroven von Chalong. Bekannt für gefüllte Makrele und gedämpftes Curry. Bib Gourmand.|Mittags mit Wartezeit rechnen|Wongnai 4,2 bei 782 Wertungen
Nam Yoi|น้ำย้อย|essen|7.9007|98.4031|4.6|2201|10:30-14:15,16:30-19:15/10:30-14:15,16:30-19:15/10:30-14:15,16:30-19:15/10:30-14:15,16:30-19:15/10:30-14:15,16:30-19:15/10:30-14,16:30-19/10:30-14,16:30-19|Südthai-Küche mit Stinkbohnen, Garnelen und viel frischem Gemüse. Bib Gourmand.||Wongnai 4,5 bei 204 Bewertungen|Naam Yoi
Ko Tee Sangkasi|สังกะสี|essen|7.9033|98.3778|4.5|1101|zu/9-20/9-20/9-20/9-20/9-20/9-20|Deftige Südküche in Samkong. Gäste loben vor allem das saure Curry und den Chili-Dip.|Nur Bargeld|Wongnai 4,3 bei 234 Wertungen|Sangkasi
Ton Mayom||essen|7.9087|98.3913|4.7|718|9-20/9-20/zu/9-20/9-20/9-20/9-20|Einfaches Lokal unter einem alten Baum. Saures Curry, Garnelenpaste und frittierter Fisch. Bib Gourmand.|Manches ist früh ausverkauft|Von thailändischen Seiten empfohlen
Krua Baan Platong||essen|7.9968|98.3555|4.6|169|11:30-20|Wohnzimmerlokal bei Thalang ohne Speisekarte, mit Rezepten aus der Familie. Bib Gourmand.|Vorher anrufen, wenige Tische|
Kin-Kub-Ei||essen|7.9800|98.3333|4.5|382|zu/zu/12-18/12-18/12-18:30/12-18:30/12-18:30|Familienküche in einem schattigen Garten, bekannt für frittierten Fisch. Bib Gourmand.||In thailändischen Bestenlisten
Krua Praya||essen|7.9748|98.3705|4.6|486|11-22/zu/11-22/11-22/11-22/11-22/11-22|Kräftige Phuket-Küche, zum Beispiel Schweinebauch mit Currypaste. Bib Gourmand.||
Lob-Baan||essen|7.9536|98.3830|4.9|134|17-22/zu/zu/17-22/17-22/17-22/17-22|Kleines Lokal im Wohnviertel mit verfeinerten Phuket-Rezepten. Bib Gourmand.|Wenige Plätze|
Peang Prai||essen|8.0417|98.3955|4.5|627|10-20|Zwei Holzhäuser im Wald am See, gleich am Wasserfall Bang Pae.||Am Wochenende kommen viele Einheimische
Bang Pae Seafood||essen|8.0367|98.4152|4.5|1233|10-20|Fischlokal an den Mangroven der Ostküste. Krebs in Kokoscurry und saures Fischcurry.|Mückenspray mitnehmen|Wongnai 4,0, am Wochenende voll mit Einheimischen
Laem Sai Seafood||essen|8.1202|98.3704|4.4|1458|10:30-20:30|Abgelegen an der Nordostküste mit Blick auf die Bucht von Phang Nga.||Wongnai 4,2 bei 35 Bewertungen, viele Einheimische
Crispy Pork Ji Hong||essen|7.8850|98.3793|4.6|1151|6-14/zu/6-14/6-14/6-14/6-14/6-14|Knuspriger Schweinebauch und rotes Schwein auf Reis, ein Frühstücksklassiker der Stadt.||Wongnai 4,4 bei 94 Bewertungen|Mu Krob Ji Hong
Bang Jiam Dim Sum||essen|7.9143|98.3323|4.4|838|6-13|Dim Sum zum Frühstück in Kathu, eine alte Gewohnheit der Hokkien-Familien.||Wongnai 4,3 bei 54 Bewertungen
Roti Thaew Nam||essen|7.8848|98.3909|4.5|1003|7-12|Roti vom Holzkohlefeuer mit Rindercurry. Bib Gourmand.|Mittags ist Schluss|Wongnai 3,9 bei 152 Bewertungen
Go Benz||essen|7.8847|98.3826|4.4|5200|zu/17-1:30/17-1:30/17-1:30/17-1:30/17-1:30/17-1:30|Trockene Reissuppe mit knusprigem Schwein, spät am Abend. Bib Gourmand.|Oft eine Schlange|
Mee Sapam|หมี่สะปำ|essen|7.9475|98.3919|4.6|4115|8-17|Gebratene Hokkien-Nudeln, Austernomelett und Saté-Spieße, auf dem Weg zum Flughafen.|Eigener Parkplatz|Wongnai 3,9 bei 245 Bewertungen||Nudeln
Mee Ao Gea|หมี่อ่าวเก|essen|7.8763|98.3887|4.5|840|10-15|Hokkien-Nudeln mit Ei und Saté vom Schwein, unter 100 Baht pro Person.||Wongnai 4,1 bei 143 Wertungen||Nudeln
Prawn Noodle Ao Ke|หมี่น้ำกุ้งอ่าวเก|essen|7.8762|98.3883|4.7|436|10-15|Nudelsuppe mit kräftiger Garnelenbrühe, gleich neben Mee Ao Gea.||
O-Tao Ji Pien|โอวต้าวจี้เปี่ยน|essen|7.8783|98.3888|4.5|563|16-21:30|Oh Tao, das Phuket-Gericht aus Taro, Austern, Ei und knuspriger Kruste.||
Roti Chaofa|โรตีเจ้าฟ้า|essen|7.8782|98.3805|4.5|1580|zu/6:30-13:30/6:30-13:30/6:30-13:30/6:30-13:30/6:30-13:30/6:30-13:30|Roti mit Massaman, Ziegen- oder Hähnchencurry und gefülltes Murtabak. Halal.||Wongnai 4,0 bei 128 Bewertungen||Roti
Aroon Po Chana|อรุณโภชนา|essen|7.8795|98.3907|4.5|890|6:30-17/6:30-17/zu/6:30-17/6:30-17/6:30-17/6:30-17|Halal-Frühstück mit gezogenem Milchtee, Roti und Murtabak.||Wongnai 3,9 bei 52 Bewertungen||Roti
Chuan Heang Dim Sum||essen|7.8795|98.3937|4.5|677|6-11:30|Dim Sum am Morgen in der Stadt, gelobt wird vor allem die Soße.||||
Eiab Dim Sum|เอียบ ติ่มซำ|essen|7.8658|98.3495|4.8|425|6:30-13:30|Dim Sum, Reisnudeln mit Curry und Roti zum Frühstück bei Chalong.||
Chomchan||essen|7.9004|98.3822|4.7|1528||Thai-Küche mit Krabbencurry und regionalen Gerichten.|Öffnungszeiten vorher prüfen|||Chomchan Thai Restaurant Phuket
Baan Chalong Nom Jeen|หนมจีน บ้านฉลอง|essen|7.8414|98.3463|4.7|168|7-15/7-15/zu/7-15/7-15/7-15/7-15|Reisnudeln mit verschiedenen Currys, dazu gebratenes Hähnchen.|||Nom Jeen Ban Chalong
Somjit Noodles Chalong|หมี่สมจิตต์ สาขาฉลอง|essen|7.8263|98.3430|4.4|850|8-16/zu/8-16/8-16/8-16/8-16/8-16|Phuket-Nudeln in Garnelenbrühe, die Filiale im Süden.||
Kan Eang|ร้านกันเอง ฉลอง|essen|7.8201|98.3442|4.5|5192|10-23|Großes Fischlokal am Wasser in Chalong mit Blick auf die Bucht.|Gut für größere Gruppen||||
KaLa by Tan|ครัวกะลา บายแตน|essen|7.8182|98.3345|4.8|768|zu/11-21/11-21/11-21/11-21/11-21/11-21|Gartenlokal bei Chalong mit Papayasalat, Thai-Küche und Pizza.|Mit Spielplatz|
Coconut Seafood 2||essen|7.7694|98.3183|4.6|774|10-23|Tom Yam und Fisch am Ufer von Rawai, mit Blick auf den Sonnenuntergang.||||Coconut Seafood 2 Rawai
Issan Classic||essen|7.7925|98.3242|4.5|583|10-23|Isaan- und Thai-Küche in Rawai mit großer Auswahl.||||Issan Classic Rawai
Laem Ka Noi Seafood||essen|7.7832|98.3366|4.5|340|10:30-21|Ruhiges Thai-Lokal direkt an der Bucht von Laem Ka bei Rawai.||||Laem Ka Noi Seafood Phuket
Chaiyo Seafood||essen|7.8474|98.3715|4.5|587|10:30-21:30|Fisch zwischen den Mangroven am Kanal, nicht weit von Mor Mu Dong.||||Chaiyo Seafood Restaurant Phuket
Nai Suan Indy Seafood|ในสวนอินดี้ Seafood|essen|7.8405|98.3507|4.5|457|11:30-20:30/11:30-20:30/zu/11:30-20:30/11:30-20:30/11:30-20:30/11:30-20:30|Fisch im Garten in Chalong. Saures Curry und Tintenfisch werden oft genannt.||
Chai Thai Food||essen|7.8153|98.3051|4.7|886|11:30-22:30|Pad Thai, Tom Yam und viele vegane Gerichte in Kata.||||Chai Thai Food Kata Phuket
Brauhaus||essen|7.7772|98.3191|4.9|625|12-22/12-22/zu/12-22/12-22/12-22/12-22|Deutsch-bayerische Küche in Rawai: Schnitzel, Cordon bleu, Schweinshaxe und Bier vom Fass.|||BRAUHAUS a German Bavarian Restaurant Rawai
Maew Som Coffee|แมวส้ม coffee|cafe|7.7778|98.3105|5.0|77|6:30-10:30/6:30-10:30/6:30-10:30/zu/6:30-10:30/6:30-10:30/6:30-10:30|Kleiner Coffeeshop am See von Nai Harn. Gäste loben den liebevoll zubereiteten Kaffee und sitzen auf Campingstühlen.|Nur vormittags, manchmal mit Warteschlange||Maew Som Coffee Nai Harn Phuket
Chill Rim Lay||cafe|7.8373|98.3797|4.7|770|11-21:30|Entspannt am Wasser essen, mit Sonnenuntergang und Südthai-Gerichten.||||Chill Rim Lay Phuket
Grove Phuket||cafe|7.8367|98.3792|4.7|1673|10-22|Café zwischen Mangroven und Meer mit Bänken zum Ausruhen, gut zum Sonnenuntergang.||||Grove Phuket cafe
Nak-Kerd Seaview Cafe||cafe|7.8341|98.3155|4.6|774|9-20|Am Weg zum Big Buddha, mit Blick bis Karon. Smoothies und kleine Küche.||||Nak-Kerd Seaview Cafe Phuket
Lay Cafe||cafe|7.8084|98.3398|4.7|503|9-17/9-17/9-17/9-17/zu/9-17/9-17|Kaffee und Süßes direkt am Meer zwischen Rawai und Chalong.||||Lay Cafe Phuket
View Cafe||cafe|7.8701|98.3299|4.5|614|9-19:30/9-19:30/9-19:30/9-19:30/9-20/9-20/9-20|Kuchen und Kaffee mit weitem Blick über Chalong.||||View Cafe at Phuket Chalong
Koh Bon||aktiv|7.7564|98.3321|4.5|91||Kleine Insel direkt vor Rawai, etwa 10 Minuten mit dem Longtail.|Halber Tag etwa 1.200 bis 1.800 Baht pro Boot, verhandelbar
Racha Yai|เกาะราชาใหญ่|aktiv|7.6038|98.3664|4.6|521||Sehr klares Wasser, gut zum Schnorcheln und Tauchen. Boote fahren ab Chalong.|30 bis 45 Minuten, Tagestour etwa 1.100 Baht||||Racha Yai ab Chalong
Gibbon-Projekt|โครงการคืนชะนีสู่ป่า|aktiv|8.0400|98.3920|4.5|595|12:30-13:30,14-15/10:30-11:30,12:30-13:30,14-15/10:30-11:30,12:30-13:30,14-15/10:30-11:30,12:30-13:30,14-15/12:30-13:30,14-15/10:30-11:30,12:30-13:30,14-15/10:30-11:30,12:30-13:30,14-15|Auswilderung von Gibbons im Regenwald, gleich am Wasserfall Bang Pae.|Nationalpark 200 Baht. Besuch nur in kurzen Zeitfenstern||||Bang Pae und Gibbons
Ni Massage||massage|7.7692|98.3151|4.7|413|9-23|Massagesalon zwischen Nai Harn und Kap Promthep. Beliebt sind Thai-, Öl- und Fußmassagen.|Termin auch online buchbar||Ni Massage Rawai Phuket
You Massage and Hair Spa||massage|7.8138|98.3393|4.9|457|10-22|Modernes Spa an der Wiset Road Richtung Chalong. Thai-, Öl- und Fußmassagen, dazu Kopf- und Haarbehandlungen.|Termin auch online buchbar||You Massage and Hair Spa Rawai Phuket
Nua Thai Massage||massage|7.8139|98.3399|4.9|340|10-21|Ruhiges Spa der gehobenen Art an der Fisherman Way. Gäste loben vor allem die Atmosphäre.|60 Minuten etwa 950 bis 1.300 Baht, online buchbar||Nua Thai Massage Fisherman Way Rawai Phuket
Ton Mai Spa|ต้นไม้สปาราไวย์|massage|7.7794|98.3286|4.7|2712|9-23|Garten-Spa an der Wiset Road mit Dampfbad, Sauna, Eisbad und Pool, dazu Massagen für Schultern, Nacken und Rücken. Auch gut an einem Regentag.|Tageseintritt etwa 200 Baht, Handtuch etwa 20 Baht||Ton Mai Spa & Massage Rawai Phuket
Opol Rose Massage||massage|7.7734|98.3237|4.9|324|9-23|Einfacher, gepflegter Salon mitten in Rawai mit freundlichem Team. Beliebt sind Öl-, Thai- und Fußmassagen.|||Opol Rose Massage Rawai Phuket
Phuket Mining Museum|พิพิธภัณฑ์เหมืองแร่ภูเก็ต|aktiv|7.9333|98.3495|4.4|708|9-16/9-16/9-16/9-16/9-16/9-16/10-16|Geschichte des Zinnabbaus in Kathu, eine gute Idee für einen Regentag.||
Phuket Art Village||aktiv|7.7883|98.3158|4.6|259|9-21|Ateliers und Galerien im Grünen in Rawai, manches entsteht aus Müll aus dem Meer.|Eintritt frei||Phuket Art Village Rawai
The Distillery Phuket||aktiv|7.8416|98.3524|4.7|1047|11-22|Rumbrennerei Chalong Bay mit Bar. Es gibt Führungen, Verkostungen und Cocktailkurse.|Cocktailkurs ab 990 Baht, besser vorher buchen||The Distillery Phuket Home of Chalong Bay
Kochkurs bei Chef VJ||aktiv|7.8197|98.3069|5.0|1537|10-19|Thai-Kochkurs in Kata, vormittags mit Marktbesuch. Gekocht wird in der Gruppe, gegessen danach zusammen.|Je nach Kurs etwa 60 bis 90 US-Dollar, vorher buchen||Phuket Thai Cooking Class by Chef VJ
Peranakan Phuket Museum|พิพิธภัณฑ์เพอรานากัน ภูเก็ต|aktiv|8.0147|98.3380|4.5|279|9-18|Kleidung, Schmuck und Alltag der chinesisch-malaiischen Familien von Phuket. Liegt in Thalang im Norden.|Eintritt 300 Baht
Mahasamutr||bar|7.7774|98.2995|4.7|328|11-22|Terrasse über Nai Harn mit freiem Blick aufs Meer. Cocktails und Thai-Küche.|Zum Sonnenuntergang rechtzeitig da sein||Mahasamutr Seaview Sunset Bar Nai Harn Phuket
Tree Bay Clubhouse||bar|7.7985|98.2993|4.7|2611|12-23|Zwei Ebenen über der Küste bei Kata Noi: oben Bar mit DJ, unten ruhiger zum Essen.|Ab etwa 1.000 Baht pro Person, gegen 17 Uhr kommen oder reservieren||Tree Bay Clubhouse Phuket
The Sundeck||bar|7.8103|98.3021|4.5|1101|11-22|Dachterrasse über Kata Noi mit Cocktails und Mittelmeerküche.|Zum Sonnenuntergang reservieren||The Sundeck Phuket Kata Noi
Ska Bar||bar|7.8137|98.2983|4.4|1474|10-1|Tische im Sand am südlichen Ende von Kata Beach, dazu Reggae. Entspannt bis spät.|||SKA BAR Kata seafood Restaurant Phuket
Coconut at Rawai Beach||bar|7.7710|98.3194|4.4|429|15-1|Bar an der Uferstraße von Rawai. Jeden Abend spielt eine Band, auch Musikwünsche.|||Coconut at Rawai Beach Phuket
Paradise Beach Bar||bar|7.7634|98.3128|4.5|430|11-21|Am Wasser südlich von Rawai, mit überdachten Plätzen. Livemusik in kleiner Runde.|Livemusik sonntags und montags||Paradise Beach Bar Rawai Phuket
Back Cat’s Bar||bar|7.8254|98.2974|4.7|171|17-2|Rockklassiker live in Kata, dazu Billard, Darts und Tischtennis. Es wird laut.|Band meist 21 bis 1 Uhr||Back Cat's Bar Kata Beach Phuket
Bebop Live Music Bar||bar|7.8839|98.3875|4.7|495|18-24/18-24/18-24/18-24/18-24/15-24/15-24|Jazz, Soul und Blues im ersten Stock in der Altstadt.|Die Hausband beginnt gegen 21 Uhr||Bebop Live Music Bar Phuket
Ther|เธอ|bar|7.8790|98.3978|4.6|634|18-2|Kneipe in der Stadt mit thailändischer Livemusik.||Das Publikum kommt überwiegend von der Insel|Ther เธอ Phuket Ongsimphai Road
Kap Promthep||blick|7.7618|98.3053|4.7|19383||Der bekannteste Sonnenuntergang der Insel. Voll, aber schön.|Frei, 60 bis 90 Minuten vorher da sein|Hier sind abends viele Thais
Windmühle Rawai||blick|7.7697|98.3064|4.7|6652||||
Black Rock||blick|7.7829|98.2976|4.8|940|24h|||
Karon Viewpoint|จุดชมวิวกะรน|blick|7.7973|98.3021|4.6|15083|24h|Blick auf gleich drei Buchten: Kata Noi, Kata und Karon.|Frei, direkt an der Straße
Kap Krathing|แหลมกระทิง|blick|7.7761|98.2887|4.8|746||Felskap westlich von Nai Harn mit freiem Blick zum Sonnenuntergang.|Nur zu Fuß, feste Schuhe und Wasser mitnehmen
Khao Khad||blick|7.8251|98.3814|4.7|1580|24h|Aussichtspunkt am Kap Panwa mit Blick über die Bucht von Chalong.|Frei, lässt sich mit Ao Yon verbinden
Laem Dinso|จุดชมวิวแหลมดินสอ|blick|7.8343|98.3783|4.7|321|24h|Kleiner Aussichtspunkt am Wasser bei Kap Panwa, neben Grove und Chill Rim Lay.|Frei
Khao Rang||blick|7.8924|98.3801|4.6|7205||||
Big Buddha||blick|7.8276|98.3128|4.6|41468|9-18|Seit 3. März 2026 wieder offen. Schultern und Knie bedecken.|Frei, letzter Einlass 17:30 Uhr
Wat Chalong||blick|7.8468|98.3369|4.6|17701|7-17|||Der wichtigste Tempel der Einheimischen
Wat Phra Thong||blick|8.0339|98.3377|4.6|1148|8-17:30|||
Samet Nangshe||blick|8.2351|98.4452|4.7|9509||||
Lard Yai Sonntagsmarkt||markt|7.8847|98.3901|4.5|2293|zu/zu/zu/zu/zu/zu/16-22|Die Thalang Road in der Altstadt wird zur Fußgängerzone, mit Musik und Phuket-Snacks.|Nur sonntags ab 16 Uhr|Fest im Wochenplan vieler Einheimischer|Lard Yai, Sonntagsmarkt
Chillva Market||markt|7.9070|98.3733|4.4|10968||Containermarkt mit Essen, Kleidung und Livemusik.|Abends ab 17 Uhr, sonntags laut einer Quelle zu|Vor allem junge Leute aus Phuket|Chillva
Naka-Wochenendmarkt||markt|7.8807|98.3656|4.4|12394|zu/zu/zu/zu/zu/16-22/16-22|||Als „Kofferraummarkt“ bekannt|Naka, Wochenendmarkt
Markt am Thepnimit-Tempel|ตลาดนัดวัดเทพนิมิตร|markt|7.8617|98.3682|4.5|1319|zu/14-20/zu/14-20/14-20/zu/14-20|Nachmittagsmarkt am Tempel zwischen Chalong und der Stadt.||||
Samkhong Boat Plaza Market||markt|7.9255|98.3774|4.4|662|zu/13:30-20/13:30-20/13:30-20/zu/13:30-20/13:30-20|Nachbarschaftsmarkt im Norden der Stadt.||||Samkhong Boat Plaza Market Phuket
Indy Market|หลาดปล่อยของ|markt|7.8863|98.3917|4.4|1950|zu/zu/16-22:30/16-22:30/16-22:30/zu/zu|Kleiner Abendmarkt in der Altstadt mit Essen und Livemusik.||||Phuket Indy Night Market`.trim().split("\n").map(l=>l.split("|"));
const INS={Brauhaus:"brauhaus","You Massage and Hair Spa":"you-massage-and-hair-spa/","Nua Thai Massage":"nua-thai-massage/","Opol Rose Massage":"opol-rose-massage/","Ton Mai Spa":"ton-mai-spa-massage-rawai-phuket/","Phuket Art Village":"phuket-art-village/","The Distillery Phuket":"the-distillery-phuket-home-of-chalong-bay/","Peranakan Phuket Museum":"peranakan-phuket-museum",Mahasamutr:"mahasamutr-seaview-sunset-bar-restaurant/","Tree Bay Clubhouse":"tree-bay-clubhouse/","The Sundeck":"the-sundeck/","Ska Bar":"ska-bar-kata-seafood-restaurant/","Coconut at Rawai Beach":"coconut-at-rawai-beach/","Paradise Beach Bar":"paradise-beach-bar/","Back Cat’s Bar":"back-cats-bar/"};
const VTT="https://www.visitthailandtoday.com/",TO="https://www.timeout.com/phuket/";
// Weitere Quellen je Ort
const QU={"Kochkurs bei Chef VJ":[["visitthailandtoday.com",VTT+"activities-tours/phuket/phuket-thai-cooking-class-by-chef-vj"],["Tripadvisor","https://www.tripadvisor.com/Attraction_Review-g1210687-d4745654-Reviews-Phuket_Thai_Cooking_Class_by_Chef_VJ-Kata_Beach_Karon_Phuket.html"]],"The Distillery Phuket":[["Time Out",TO+"things-to-do/phukets-best-indoor-activities-this-rainy-season"]],"Phuket Art Village":[["Time Out",TO+"things-to-do/phukets-best-indoor-activities-this-rainy-season"]],"Bebop Live Music Bar":[["visitthailandtoday.com",VTT+"guides/phuket-nightlife"],["phuket101.net","https://www.phuket101.net/best-live-music-bars-in-phuket/"]],Ther:[["visitthailandtoday.com",VTT+"guides/phuket-nightlife"]]};
// Ziele, die auch bei Regen gehen
const REGEN=["Ton Mai Spa","Phuket Art Village","The Distillery Phuket","Kochkurs bei Chef VJ","Phuket Mining Museum","Peranakan Phuket Museum"];
// Bootstouren: von fremden Portalen, deshalb eigene Bewertungsquelle statt Google
const TOUREN=[
{ziel:"Racha Yai und Coral Island",fuer:"Baden und Schnorcheln, kurze Fahrt",dauer:"5,5 bis 7 Stunden",preis:"ab etwa 48 US-Dollar",wert:4.5,anzahl:553,wo:"GetYourGuide",anbieter:"Phuket Paradise Travel",text:"Schnellboot ab dem Süden, Abholung auch in Rawai. Essen und Schnorchelausrüstung sind dabei.",link:"https://www.getyourguide.com/patong-l93618/phuket-racha-and-banana-beach-or-kahung-beach-with-lunch-t854480/"},
{ziel:"Phang Nga mit dem Kajak",fuer:"Höhlen, Abendstimmung und Meeresleuchten",dauer:"6 bis 7 Stunden, ab mittags",preis:"ab 3.950 Baht",wert:4.9,anzahl:742,wo:"Google",anbieter:"John Gray’s Sea Canoe",text:"Los geht es, wenn viele andere Boote schon zurückfahren. Essen, Parkgebühr und Abholung am Hotel sind dabei.",link:"https://johngray-seacanoe.com/"},
{ziel:"Phang Nga mit dem Schnellboot",fuer:"Felsen und Inseln in kleiner Gruppe",dauer:"etwa 8 Stunden, ab 7 Uhr",preis:"ab 4.830 Baht",wert:4.9,anzahl:334,wo:"Viator und Tripadvisor",anbieter:"Simba Sea Trips",text:"Höchstens 18 Gäste. Frühstück, Mittagessen, Parkgebühr und Abholung sind dabei.",link:"https://simbaseatrips.com/tours/phang-nga-bay-tours-james-bond-island/"},
{ziel:"Similan-Inseln",fuer:"Das klarste Wasser, aber ein langer Tag",dauer:"10 bis 13 Stunden",preis:"ab etwa 93 US-Dollar",wert:4.6,anzahl:1023,wo:"GetYourGuide",anbieter:"Love Andaman",text:"Erst etwa 90 Minuten Bus, dann über eine Stunde Boot. Nur vom 15. Oktober bis 15. Mai offen. Essen, Schnorchelausrüstung und Parkgebühr sind dabei.",link:"https://www.getyourguide.com/phuket-l32123/from-phuket-or-khaolak-similan-islands-day-trip-t191459/"}];;
const slug=n=>n.toLowerCase().replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const GR={frueh:"Crispy Pork Ji Hong,Bang Jiam Dim Sum,Roti Thaew Nam,Roti Chaofa,Aroon Po Chana,Chuan Heang Dim Sum,Eiab Dim Sum,Baan Chalong Nom Jeen,Somjit Noodles Chalong,Mee Sapam,Mee Ao Gea,Prawn Noodle Ao Ke",fisch:"Bang Pae Seafood,Laem Sai Seafood,Kan Eang,Coconut Seafood 2,Laem Ka Noi Seafood,Chaiyo Seafood,Nai Suan Indy Seafood",abend:"Ali’s BBQ Nai Harn,Go Benz,Brauhaus,O-Tao Ji Pien,Lob-Baan,Issan Classic,Chai Thai Food",sonne:"Mahasamutr,Tree Bay Clubhouse,The Sundeck,Ska Bar",musik:"Coconut at Rawai Beach,Paradise Beach Bar,Back Cat’s Bar,Bebop Live Music Bar,Ther",thai:"Mor Mu Dong,Nam Yoi,Ko Tee Sangkasi,Ton Mayom,Krua Baan Platong,Kin-Kub-Ei,Krua Praya,Peang Prai,Chomchan,KaLa by Tan,Red Chair"};
const FOTO=fs.existsSync(B+"/fotos.json")?JSON.parse(fs.readFileSync(B+"/fotos.json","utf8")):{orte:{},kacheln:{}};
const orte=R.map(z=>{let [name,thai,art,lat,lng,g,c,zeit,text,prak,bel,...x]=z;x=x.filter(Boolean);
 const fav=x.includes("fav")||bel==="fav";if(bel==="fav")bel="";const wl=x.find(q=>["Nudeln","Roti"].includes(q));
 const rest=x.filter(q=>q!=="fav"&&q!==wl);const a=alt[rest.find(q=>alt[q])||name]||alt[{ "Laem Sai Seafood":"Laem Sai Seafood"}[name]];const such=rest.find(q=>!alt[q]);
 const p={id:slug(name),name,thai:thai||a?.[1]||"",art,lat:+lat,lng:+lng,google:+g,anzahl:+c};
 if(such)p.suche=such;if(zeit)p.zeiten=zeit.includes("/")?zeit.split("/"):Array(7).fill(zeit);
 p.text=text||a?.[6];p.praktisch=prak||(text||zeit?"":a?.[7])||"";if(!text&&!prak&&a&&!zeit)p.praktisch=a[7];
 if(art==="essen"||art==="bar"){p.gruppe=Object.keys(GR).find(k=>GR[k].split(",").includes(name));if(!p.gruppe)throw"ohne Gruppe: "+name}
 if(FOTO.orte[p.id])p.foto=FOTO.orte[p.id];
 if(REGEN.includes(name))p.regen=true;
 if(bel)p.beliebt=bel;if(fav)p.fav=true;
 p.quellen=[...(a?.[8]||[]),...(wl?[WL(wl)]:[]),...(name==="Kata Beach"?gm:[]),...(QU[name]||[]),...(INS[name]?[["phuket-insider.com","https://phuket-insider.com/en/places/"+INS[name]]]:[]),...(name==="Laem Sai Seafood"?[WL("Meerblick")]:[])].map(q=>q[0]==="Wongnai"?["Wongnai",q[1]]:q);
 if(!p.text||!(p.google>=4.4)||!(p.anzahl>50)||p.zeiten&&p.zeiten.length!==7)throw JSON.stringify(p);return p});
const D={version:"3.5",stand:"22. bis 26.12.2026",titelfoto:FOTO.titel,kacheln:FOTO.kacheln,weitereFotos:FOTO.weitere,
favoriten:["nai-harn","kata-beach","fischmarkt-rawai","ali-s-bbq-nai-harn","red-chair"],
termine:[["Sa 9.","Kindertag, an Ausflugszielen ist viel los"],["So 10.","Sonntagsmarkt Lard Yai ab 16 Uhr"],["Mi 13.","Start der Thailand International Boat Show"],["Do 14.","Start des Boat Festivals im Boat Lagoon"],["So 17.","Sonntagsmarkt Lard Yai ab 16 Uhr"]],
saetze:[["ไม่เผ็ด","mai phet","Nicht scharf"],["เผ็ดน้อย","phet noi","Wenig scharf"],["เท่าไหร่","thao rai","Wie viel kostet das?"],["เช็คบิล","tschek bin","Die Rechnung bitte"],["อร่อยมาก","aroi mak","Sehr lecker"],["ขอบคุณ","khop khun","Danke. Männer hängen khrap an, Frauen kha"]],touren:TOUREN,orte};
if(new Set(orte.map(p=>p.id)).size!==orte.length)throw"doppelt";
const html=fs.readFileSync(B+"/tpl.html","utf8").replace("/*DATA*/",()=>JSON.stringify(D,null,1).replace(/</g,"\\u003c")).replace("/*KACHELN*/",()=>fs.readdirSync(path.join(B,"../karte")).map(f=>f.match(/^s(\d+-\d+)\.webp$/)?.[1]).filter(Boolean).join(" ")).replace("/*MAP*/",()=>fs.readFileSync(B+"/map.json","utf8").trim());
fs.writeFileSync(Z+"/index.html",html);console.log(orte.length,"Orte",html.length,Object.entries(orte.reduce((a,p)=>(a[p.art]=(a[p.art]||0)+1,a),{})).join(" "),"ohne Quelle:",orte.filter(p=>!p.quellen.length).length,"ohne Thai:",orte.filter(p=>!p.thai).map(p=>p.name).join(", "));

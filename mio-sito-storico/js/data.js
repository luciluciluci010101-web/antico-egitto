// ==========================================
// DATABASE STORICO (CITTÀ E CAPITALI) - PARTE 1
// ==========================================

const historicalData = [
    { 
        name: "Amman (Rabbat Ammon)", 
        cat: "citta", 
        year: -7000, 
        lat: 31.9522, 
        lng: 35.9106, 
        desc: "Uno dei siti più anticamente abitati al mondo. Si struttura come città fortificata attorno al 1200 a.C. come capitale degli Ammoniti." 
    },
    { 
        name: "Atene (Athenai)", 
        cat: "citta", 
        year: -3000, 
        lat: 37.9838, 
        lng: 23.7275, 
        desc: "I primi insediamenti sulla rocca dell'Acropoli segnano l'inizio della millenaria storia di Atene." 
    },
    { 
        name: "Skopje (Scupi)", 
        cat: "citta", 
        year: -3000, 
        lat: 41.9981, 
        lng: 21.4254, 
        desc: "Fondata originariamente come insediamento tracio e successivamente nota come Scupi, un'importante fortezza dardanica." 
    },
    { 
        name: "Gerusalemme (Rusalimum)", 
        cat: "citta", 
        year: -3000, 
        lat: 31.7683, 
        lng: 35.2137, 
        desc: "Menzionata nei testi egizi come Rusalimum, era l'antico centro dei Gebusei prima della conquista di Re Davide nel 1000 a.C." 
    },
    { 
        name: "Damasco (Dimashqa)", 
        cat: "citta", 
        year: -3000, 
        lat: 33.5138, 
        lng: 36.2913, 
        desc: "Fondata stabilmente nel III millennio a.C., è considerata una delle città continuamente abitate più antiche del mondo." 
    },
    { 
        name: "Kabul (Kabura)", 
        cat: "citta", 
        year: -1500, 
        lat: 34.5553, 
        lng: 69.2075, 
        desc: "Antichissimo centro menzionato nei testi vedici dell'India e successivamente dal geografo Tolomeo con il nome di Kabura." 
    },
    { 
        name: "Lisbona (Olissipo)", 
        cat: "citta", 
        year: -1200, 
        lat: 38.7223, 
        lng: -9.1393, 
        desc: "Fondata dai Fenici con il nome di Olissipo, come porto strategico sull'estuario del fiume Tago." 
    },
    { 
        name: "Ankara (Ankuwash)", 
        cat: "citta", 
        year: -1200, 
        lat: 39.9334, 
        lng: 32.8597, 
        desc: "Nasce come importante centro fortificato ittita. Sarà poi nota come Ancyra sotto i Galati e l'Impero Romano." 
    },
    { 
        name: "Pyongyang (Wanggeom-seong)", 
        cat: "citta", 
        year: -1122, 
        lat: 39.0392, 
        lng: 125.7625, 
        desc: "Secondo la tradizione storica e archeologica, fu fondata come prima capitale del leggendario regno coreano di Gojoseon." 
    },
    { 
        name: "Pechino (Ji)", 
        cat: "citta", 
        year: -1045, 
        lat: 39.9042, 
        lng: 116.4074, 
        desc: "Fondata originariamente come città fortificata di Ji, capitale dello Stato di Ji durante la dinastia Zhou." 
    },
    { 
        name: "Algeri (Icosium)", 
        cat: "citta", 
        year: -1200, 
        lat: 36.7538, 
        lng: 3.0588, 
        desc: "Nata originariamente come emporio commerciale fenicio e berbero, divenne poi nota ai romani come Icosium." 
    },
    { 
        name: "Sofia (Serdica)", 
        cat: "citta", 
        year: -900, 
        lat: 42.6977, 
        lng: 23.3219, 
        desc: "Fondata originariamente dalla tribù celtica dei Serdi, l'antica Serdica sorge vicino a importanti sorgenti termali." 
    },
    { 
        name: "Tunisi (Tunes)", 
        cat: "citta", 
        year: -800, 
        lat: 36.8065, 
        lng: 10.1815, 
        desc: "Fondata originariamente come insediamento berbero (Tunes), si sviluppò all'ombra della vicina e potente Cartagine." 
    },
    { 
        name: "Erevan (Erebuni)", 
        cat: "citta", 
        year: -782, 
        lat: 40.1792, 
        lng: 44.5152, 
        desc: "La datazione è certa grazie a un'iscrizione cuneiforme: fondata come fortezza di Erebuni dal re di Urartu, Argishti I." 
    },
    { 
        name: "Roma", 
        cat: "citta", 
        year: -753, 
        lat: 41.9028, 
        lng: 12.4964, 
        desc: "La leggendaria fondazione di Roma ad opera di Romolo sul colle Palatino, origine del futuro Impero Romano." 
    },
    { 
        name: "Siracusa (Syrakousai)", 
        cat: "citta", 
        year: -734, 
        lat: 37.0755, 
        lng: 15.2866, 
        desc: "Fondata da coloni greci provenienti da Corinto sull'isola di Ortigia, diventerà una delle più potenti poleis della Magna Grecia." 
    },
    { 
        name: "Taranto (Taras)", 
        cat: "citta", 
        year: -706, 
        lat: 40.4644, 
        lng: 17.2470, 
        desc: "L'unica colonia fondata dagli Spartani (i Parteni) in Italia meridionale, in una posizione marittima straordinariamente strategica." 
    },
    { 
        name: "Cagliari (Karalis)", 
        cat: "citta", 
        year: -700, 
        lat: 39.2238, 
        lng: 9.1217, 
        desc: "Fondata dai Fenici come emporio commerciale fenicio lungo le rotte del Mediterraneo occidentale." 
    },
    { 
        name: "Dacca (Dhaka)", 
        cat: "citta", 
        year: -700, 
        lat: 23.8103, 
        lng: 90.4125, 
        desc: "Le origini risalgono al primo millennio a.C. sotto regni buddisti regionali, secoli prima dello sviluppo sotto la dinastia Sena." 
    },
    { 
        name: "Tripoli (Oea)", 
        cat: "citta", 
        year: -700, 
        lat: 32.8872, 
        lng: 13.1740, 
        desc: "Fondata dai Fenici con il nome di Oea come emporio commerciale, formava la 'Tripoli' (tre città) insieme a Sabratha e Leptis Magna." 
    },
    { 
        name: "Nicosia (Ledra)", 
        cat: "citta", 
        year: -600, 
        lat: 35.1856, 
        lng: 33.3823, 
        desc: "Conosciuta anticamente come Ledra, nasce come una delle città-stato greche dell'isola di Cipro." 
    },
    { 
        name: "Nicosia Nord (Ledra)", 
        cat: "citta", 
        year: -600, 
        lat: 35.1932, 
        lng: 33.3572, 
        desc: "Condivide la stessa identica fondazione storica e archeologica dell'antica Ledra greca prima della divisione moderna." 
    },
    { 
        name: "Milano (Mediolanum)", 
        cat: "citta", 
        year: -600, 
        lat: 45.4642, 
        lng: 9.1900, 
        desc: "Fondata dalla tribù celtica degli Insubri, il suo nome indica una terra di mezzo o un santuario centrale." 
    },
    { 
        name: "Napoli (Parthenope / Neapolis)", 
        cat: "citta", 
        year: -600, 
        lat: 40.8518, 
        lng: 14.2681, 
        desc: "Fondata dai coloni di Cuma prima come Parthenope e successivamente rifondata come Neapolis ('Città Nuova') nel V secolo a.C." 
    },
    { 
        name: "Sukhumi (Dioscurias)", 
        cat: "citta", 
        year: -600, 
        lat: 43.0016, 
        lng: 41.0150, 
        desc: "Fondata dai coloni greci di Mileto con il nome di Dioscurias, sulla costa orientale del Mar Nero." 
    },
    { 
        name: "Bologna (Felsina)", 
        cat: "citta", 
        year: -500, 
        lat: 44.4949, 
        lng: 11.3426, 
        desc: "Fondata dagli Etruschi con il nome di Felsina, diventa il centro principale della pianura padana etrusca." 
    },
    { 
        name: "Perugia (Perusna)", 
        cat: "citta", 
        year: -500, 
        lat: 43.1107, 
        lng: 12.3908, 
        desc: "Appare storicamente come uno dei dodici lucumoni (città-stato) che formavano la potente dodecapoli etrusca." 
    },
    { 
        name: "Sana’a", 
        cat: "citta", 
        year: -500, 
        lat: 15.3694, 
        lng: 44.2041, 
        desc: "Fondata alla base del monte Naqum, era uno dei centri nevralgici fortificati del millenario Regno di Saba." 
    },
    { 
        name: "Genova (Genua)", 
        cat: "citta", 
        year: -400, 
        lat: 44.4056, 
        lng: 8.9463, 
        desc: "Fondata dagli antichi Liguri, si sviluppà come oppidum fortificato e strategico porto di scambio con Etruschi e Greci." 
    },
    { 
        name: "Ancona (Ankon)", 
        cat: "citta", 
        year: -387, 
        lat: 43.6158, 
        lng: 13.5189, 
        desc: "Fondata da greci fuggiti dalla tirannia di Siracusa. Il nome significa 'gomito', dovuto alla forma del promontorio che protegge il porto." 
    },
    { 
        name: "Belgrado (Singidunum)", 
        cat: "citta", 
        year: -279, 
        lat: 44.7871, 
        lng: 20.4573, 
        desc: "La tribù celtica degli Scordisci fonda un insediamento fortificato alla confluenza tra i fiumi Sava e Danubio." 
    },
    { 
        name: "Parigi (Lutetia)", 
        cat: "citta", 
        year: -250, 
        lat: 48.8566, 
        lng: 2.3522, 
        desc: "La tribù celtica dei Parisii si stabilisce sull'Île de la Cité, nel cuore della Senna." 
    },
    { 
        name: "Torino (Taurinoum)", 
        cat: "citta", 
        year: -200, 
        lat: 45.0703, 
        lng: 7.6869, 
        desc: "Fondata dalla tribù celto-ligura dei Taurini, verrà successivamente rifondata dai Romani come Julia Augusta Taurinorum." 
    },
    { 
        name: "Tashkent (Chach / Binkath)", 
        cat: "citta", 
        year: -200, 
        lat: 41.2995, 
        lng: 69.2401, 
        desc: "Nasce come importante oasi fortificata e mercato di scambio commerciale lungo i floridi rami della Via della Seta." 
    },
    { 
        name: "Firenze (Florentia)", 
        cat: "citta", 
        year: -59, 
        lat: 43.7696, 
        lng: 11.2558, 
        desc: "Fondata dai Romani come colonia per i veterani di guerra, concepita con la tipica struttura del castrum militare." 
    },
    { 
        name: "Il Cairo (Babylon)", 
        cat: "citta", 
        year: -30, 
        lat: 30.0444, 
        lng: 31.2357, 
        desc: "Benché l'antica Menfi sia vicina, il nucleo urbano sul sito attuale nasce con la fortezza romana di Babilonia d'Egitto." 
    },
    { 
        name: "Aosta (Augusta Praetoria)", 
        cat: "citta", 
        year: -25, 
        lat: 45.7349, 
        lng: 7.3130, 
        desc: "Fondata dall'imperatore Augusto nel territorio dei Salassi, per controllare i valichi alpini del Piccolo e Gran San Bernardo." 
    },
    { 
        name: "Seul (Wiryeseong)", 
        cat: "citta", 
        year: -18, 
        lat: 37.5665, 
        lng: 126.9780, 
        desc: "Fondata con il nome di Wiryeseong, fu la prima storica capitale del Regno coreano di Baekje." 
    },
    { 
        name: "Lubiana (Emona)", 
        cat: "citta", 
        year: 14, 
        lat: 46.0569, 
        lng: 14.5058, 
        desc: "I Romani fondano l'accampamento militare permanente e colonia fortificata di Emona sul sito della futura città." 
    },
    { 
        name: "Londra (Londinium)", 
        cat: "citta", 
        year: 47, 
        lat: 51.5074, 
        lng: -0.1278, 
        desc: "I Romani fondano l'insediamento commerciale di Londinium sulle sponde del fiume Tamigi." 
    },
    { 
        name: "Vienna (Vindobona)", 
        cat: "citta", 
        year: 100, 
        lat: 48.2082, 
        lng: 16.3738, 
        desc: "Nasce come accampamento militare romano (Vindobona) per proteggere i confini dell'impero lungo il corso del Danubio." 
    },
    { 
        name: "San Marino (Sanctus Marinus)", 
        cat: "citta", 
        year: 301, 
        lat: 43.9356, 
        lng: 12.4473, 
        desc: "Il santo costruttore Marino si rifugia sul Monte Titano fondando una piccola comunità cristiana, nucleo della repubblica." 
    },
    { 
        name: "Giacarta (Sundapura)", 
        cat: "citta", 
        year: 397, 
        lat: -6.2088, 
        lng: 106.8456, 
        desc: "Fondata come Sundapura, capitale del regno di Tarumanagara; assumerà poi i nomi di Sundakelapa, Jayakarta e Batavia." 
    },
    { 
        name: "Podgorica (Birziminium)", 
        cat: "citta", 
        year: 400, 
        lat: 42.4304, 
        lng: 19.2594, 
        desc: "Nasce come stazione stradale romana di Birziminium. Nel medioevo assumerà il nome di Ribnica, e infine Podgorica." 
    },
    { 
        name: "Venezia (Venetia)", 
        cat: "citta", 
        year: 421, 
        lat: 45.4408, 
        lng: 12.3155, 
        desc: "Fondata tradizionalmente il 25 marzo con la consacrazione della chiesa di San Giacometto a Rialto da parte dei profughi della terraferma." 
    },
    { 
        name: "Tbilisi (Tphilisi)", 
        cat: "citta", 
        year: 458, 
        lat: 41.7151, 
        lng: 44.8271, 
        desc: "Fondata dal re Vakhtang I di Iberia, che decise di edificare una città attratto dalle straordinarie sorgenti di acqua calda sulfurea." 
    },
    { 
        name: "Kiev (Kyiv)", 
        cat: "citta", 
        year: 482, 
        lat: 50.4501, 
        lng: 30.5234, 
        desc: "La leggendaria fondazione ad opera dei tre fratelli slavi Kyi, Shchek e Khoryv sulle colline fertili lungo il fiume Dnepr." 
    },
    { 
        name: "Baku (Bagavan)", 
        cat: "citta", 
        year: 500, 
        lat: 40.4093, 
        lng: 49.8671, 
        desc: "Le prime tracce stabili risalgono al VI secolo sotto l'Impero Sassanide, legata fin dall'antichità ai fuochi perenni di gas naturale." 
    },
    { 
        name: "Andorra la Vella", 
        cat: "citta", 
        year: 800, 
        lat: 42.5063, 
        lng: 1.5218, 
        desc: "L'imperatore Carlo Magno riconosce e stabilisce la comunità locale come baluardo e Stato cuscinetto contro l'avanzata dei Mori." 
    },
    { 
        name: "Teheran (Tihan)", 
        cat: "citta", 
        year: 800, 
        lat: 35.6892, 
        lng: 51.3890, 
        desc: "Documentata nei primi secoli medievali come un piccolo villaggio agricolo fertile, subordinato alla vicina città di Rey." 
    },
    { 
        name: "Dublino (Dubh Linn)", 
        cat: "citta", 
        year: 841, 
        lat: 53.3498, 
        lng: -6.2603, 
        desc: "Fondata dai Vichinghi come base fortificata per le loro navi e centro per il commercio di merci (il nome significa 'Stagno Nero')." 
    },
    { 
        name: "Madrid (Mayrit)", 
        cat: "citta", 
        year: 865, 
        lat: 40.4168, 
        lng: -3.7038, 
        desc: "Fondata dall'emiro Muhammad I di Cordova con la costruzione di una fortezza (Mayrit) a guardia del fiume Manzanarre." 
    },
    { 
        name: "Reykjavik", 
        cat: "citta", 
        year: 874, 
        lat: 64.1466, 
        lng: -21.9426, 
        desc: "Il colono norvegese Ingólfur Arnarson stabilisce il primo insediamento permanente in Islanda nella celebre 'Baia dei Fumi'." 
    },
    { 
        name: "Praga (Praha)", 
        cat: "citta", 
        year: 885, 
        lat: 50.0755, 
        lng: 14.4378, 
        desc: "Con la costruzione del primo nucleo del Castello di Praga da parte del principe Bořivoj I, nasce formalmente la città." 
    },
    { 
        name: "Mogadiscio (Sarabion)", 
        cat: "citta", 
        year: 900, 
        lat: 2.0469, 
        lng: 45.3182, 
        desc: "Antico scalo commerciale, viene rifondato stabilmente nel X secolo da mercanti arabi e persiani come fulcro del Sultanato di Mogadiscio." 
    },
    { 
        name: "Bratislava (Brezalauspurc)", 
        cat: "citta", 
        year: 907, 
        lat: 48.1486, 
        lng: 17.1077, 
        desc: "Menzionata negli annali di Salisburgo in occasione di una battaglia che segna la caduta del regno di Grande Moravia." 
    },
    { 
        name: "Lussemburgo (Lucilinburhuc)", 
        cat: "citta", 
        year: 963, 
        lat: 49.6116, 
        lng: 6.1319, 
        desc: "Il conte Sigfrido acquisisce lo sperone roccioso del Bock e vi costruisce un piccolo castello fortificato, origine della città." 
    },
    { 
        name: "Bruxelles (Bruocsella)", 
        cat: "citta", 
        year: 979, 
        lat: 50.8503, 
        lng: 4.3517, 
        desc: "Il duca Carlo della Bassa Lorena fonda un castello su un'isola del fiume Senne (il nome significa 'insediamento nella palude')." 
    },
    { 
        name: "Quito (Kitwa)", 
        cat: "citta", 
        year: -980, 
        lat: -0.1807, 
        lng: -78.4678, 
        desc: "Fondata dal popolo indigeno dei Quitu, divenne in seguito un importantissimo centro commerciale e militare per l'Impero Inca." 
    },
    { 
        name: "Moroni", 
        cat: "citta", 
        year: 1000, 
        lat: -11.7172, 
        lng: 43.2473, 
        desc: "Fondata attorno al X secolo da coloni e navigatori arabi come porto commerciale strategico nell'arcipelago delle Comore." 
    },
    { 
        name: "Oslo (Ánslo)", 
        cat: "citta", 
        year: 1040, 
        lat: 59.9139, 
        lng: 10.7522, 
        desc: "Fondata secondo le saghe nordiche da re Harald Hardrada alla fine dell'era vichinga." 
    },
    { 
        name: "Minsk (Menesk)", 
        cat: "citta", 
        year: 1067, 
        lat: 53.9045, 
        lng: 27.5615, 
        desc: "Menzionata per la prima volta nelle cronache storiche medievali in occasione della sanguinosa battaglia sul fiume Nemiga." 
    },
    { 
        name: "Zagabria", 
        cat: "citta", 
        year: 1094, 
        lat: 45.8150, 
        lng: 15.9819, 
        desc: "Il re Ladislao I d'Ungheria fonda una diocesi sulla collina di Kaptol, segnando l'atto di nascita ufficiale della città." 
    },
    { 
        name: "Asmara (Arbaete Asmera)", 
        cat: "citta", 
        year: 1100, 
        lat: 15.3229, 
        lng: 38.9251, 
        desc: "Nata dall'unione pacifica di quattro storici villaggi indigeni rivali. Il nome originale significa 'Le quattro donne li hanno uniti'." 
    },
    { 
        name: "Mosca (Moskov)", 
        cat: "citta", 
        year: 1147, 
        lat: 55.7558, 
        lng: 37.6173, 
        desc: "Citata per la prima volta nelle cronache russe quando il principe Jurij Dolgorukij invitò i suoi alleati in un avamposto sul fiume." 
    },
    { 
        name: "Vaduz (Faduzes)", 
        cat: "citta", 
        year: 1150, 
        lat: 47.1410, 
        lng: 9.5209, 
        desc: "Primi insediamenti medievali documentati ai piedi della rocca fortificata, che diventerà poi la sede dei conti del Liechtenstein." 
    },
    { 
        name: "Rabat (Ribat al-Fath)", 
        cat: "citta", 
        year: 1150, 
        lat: 34.0209, 
        lng: -6.8416, 
        desc: "Fondata dal califfo almohade Abd al-Mu'min come un ribat (fortezza militare musulmana) per lanciare le campagne in Spagna." 
    },
    { 
        name: "Copenaghen (Køpmannæhafn)", 
        cat: "citta", 
        year: 1167, 
        lat: 55.6761, 
        lng: 12.5683, 
        desc: "Il vescovo Absalon fa costruire un castello per proteggere il piccolo villaggio e porto di mercanti (Køpmannæhafn)." 
    },
    { 
        name: "Berna (Bern)", 
        cat: "citta", 
        year: 1191, 
        lat: 46.9480, 
        lng: 7.4474, 
        desc: "Il duca Bertoldo V di Zähringen fonda la città sul fiume Aare, battezzandola col nome del primo animale cacciato: un orso." 
    }
];
// ==========================================
// DATABASE STORICO (CITTÀ E CAPITALI) - PARTE 2
// ==========================================

const historicalDataPart2 = [
    { 
        name: "Riga", 
        cat: "citta", 
        year: 1201, 
        lat: 56.9496, 
        lng: 24.1052, 
        desc: "Fondata dal vescovo tedesco Alberto di Buxthoeven come porto mercantile strategico e base per i Cavalieri Portaspada." 
    },
    { 
        name: "Monaco (Arx Monoeci)", 
        cat: "citta", 
        year: 1215, 
        lat: 43.7384, 
        lng: 7.4246, 
        desc: "I Genovesi ghibellini iniziano la costruzione di una fortezza sulla celebre Rocca di Monaco, sul sito di un antico porto ellenico." 
    },
    { 
        name: "Tallinn (Reval)", 
        cat: "citta", 
        year: 1219, 
        lat: 59.4370, 
        lng: 24.7536, 
        desc: "Il re Valdemaro II di Danimarca conquista la collina di Toompea e vi edifica un castello, avviando lo sviluppo di Reval." 
    },
    { 
        name: "L’Aia (Die Haghe)", 
        cat: "citta", 
        year: 1230, 
        lat: 52.0705, 
        lng: 4.3007, 
        desc: "Nasce come riserva di caccia e piccola residenza fortificata (Die Haghe) per i conti d'Olanda." 
    },
    { 
        name: "Berlino (Cölln / Berlin)", 
        cat: "citta", 
        year: 1237, 
        lat: 52.5200, 
        lng: 13.4050, 
        desc: "Prima menzione storica documentata di Cölln, il nucleo originario gemello situato sull'isola della Sprea." 
    },
    { 
        name: "Stoccolma (Stockholmer)", 
        cat: "citta", 
        year: 1252, 
        lat: 59.3293, 
        lng: 18.0686, 
        desc: "Fondata dal reggente svedese Birger Jarl come fortezza per proteggere il lago Mälaren dalle incursioni piratesche esterne." 
    },
    { 
        name: "Amsterdam (Amstelredam)", 
        cat: "citta", 
        year: 1275, 
        lat: 52.3676, 
        lng: 4.9041, 
        desc: "I residenti ottengono l'esenzione dai pedaggi commerciali dopo aver costruito una diga (Dam) sul fiume Amstel." 
    },
    { 
        name: "Singapore (Temasek / Singapura)", 
        cat: "citta", 
        year: 1299, 
        lat: 1.3521, 
        lng: 103.8198, 
        desc: "Fondata come porto marittimo col nome di Temasek, venne ribattezzata Singapura ('Città del leone') dal principe Sang Nila Utama." 
    },
    { 
        name: "Varsavia (Warszewa)", 
        cat: "citta", 
        year: 1300, 
        lat: 52.2297, 
        lng: 21.0122, 
        desc: "Fondata dai duchi di Masovia, la città si sviluppa rapidamente attorno al piccolo nucleo fortificato originario." 
    },
    { 
        name: "Pristina", 
        cat: "citta", 
        year: 1300, 
        lat: 42.6629, 
        lng: 21.1655, 
        desc: "Si sviluppa come florido nucleo medievale e residenza reale sotto il regno serbo della dinastia Nemanjić." 
    },
    { 
        name: "Vilnius (Vilna)", 
        cat: "citta", 
        year: 1323, 
        lat: 54.6872, 
        lng: 25.2797, 
        desc: "Il Granduca Gediminas menziona la città in lettere ufficiali, invitando mercanti e artigiani europei a stabilirsi nel nuovo centro." 
    },
    { 
        name: "Manama", 
        cat: "citta", 
        year: 1345, 
        lat: 26.2285, 
        lng: 50.5860, 
        desc: "Menzionata per la prima volta nelle cronache islamiche come porto commerciale e riparo per le flotte nel Golfo Persico." 
    },
    { 
        name: "Phnom Penh (Krong Chaktomuk)", 
        cat: "citta", 
        year: 1372, 
        lat: 11.5564, 
        lng: 104.9282, 
        desc: "Fondata attorno a una collina e un piccolo tempio buddhista protetto dalla nobildonna Penh, alla confluenza di tre fiumi." 
    },
    { 
        name: "Tskhinvali (Krtskhinvali)", 
        cat: "citta", 
        year: 1398, 
        lat: 42.2258, 
        lng: 43.9694, 
        desc: "Fondata originariamente come un piccolo villaggio fortificato mercantile georgiano lungo le rotte caucasiche." 
    },
    { 
        name: "Sri Jayawardenepura Kotte (Kotte)", 
        cat: "citta", 
        year: 1400, 
        lat: 6.9010, 
        lng: 79.9074, 
        desc: "Una fortezza protetta da fitte paludi creata dal ministro Alakesvara per difendere il territorio dalle invasioni costiere." 
    },
    { 
        name: "Bangkok (Bangka)", 
        cat: "citta", 
        year: 1400, 
        lat: 13.7563, 
        lng: 100.5018, 
        desc: "Nasce come un piccolo villaggio doganale e avamposto commerciale sul delta del fiume Chao Phraya, secoli prima di diventare capitale." 
    },
    { 
        name: "Chisinau (Chisinaul)", 
        cat: "citta", 
        year: 1436, 
        lat: 47.0105, 
        lng: 28.8638, 
        desc: "Citata per la prima volta in un antico statuto medievale moldavo come insediamento monastico sorto vicino a una sorgente d'acqua." 
    },
    { 
        name: "Ouagadougou (Wogodogo)", 
        cat: "citta", 
        year: 1441, 
        lat: 12.3714, 
        lng: -1.5197, 
        desc: "Fondata col nome di Wogodogo ('luogo dove le persone ottengono onore'), divenne subito la sede centrale del Regno Mossi." 
    },
    { 
        name: "Dakar (Ngor)", 
        cat: "citta", 
        year: 1444, 
        lat: 14.7167, 
        lng: -17.4677, 
        desc: "I navigatori portoghesi mappano la penisola abitata dai pescatori Lebou. La città moderna verrà strutturata dai francesi nel 1857." 
    },
    { 
        name: "Tokyo (Edo)", 
        cat: "citta", 
        year: 1457, 
        lat: 35.6762, 
        lng: 139.6503, 
        desc: "Nasce come villaggio fortificato quando il guerriero Ota Dokan vi costruisce il primo storico Castello di Edo." 
    },
    { 
        name: "Bucarest (Cetatea Bucureștilor)", 
        cat: "citta", 
        year: 1459, 
        lat: 44.4268, 
        lng: 26.1025, 
        desc: "Prima menzione ufficiale della fortezza di Bucarest in un documento firmato dal celebre principe Vlad III l'Impalatore." 
    },
    { 
        name: "Sarajevo (Vrhbosna / Saray-Ova)", 
        cat: "citta", 
        year: 1461, 
        lat: 43.8563, 
        lng: 18.4131, 
        desc: "Fondata dagli Ottomani con la costruzione di un palazzo governativo (saray) ad opera del governatore Isa-Beg Ishaković." 
    },
    { 
        name: "Sao Tomè", 
        cat: "citta", 
        year: 1493, 
        lat: 0.3302, 
        lng: 6.7333, 
        desc: "Fondata dai navigatori portoghesi nel giorno di San Tommaso, convertita in un immenso centro per la canna da zucchero." 
    },
    { 
        name: "Santo Domingo (La Nueva Isabela)", 
        cat: "citta", 
        year: 1496, 
        lat: 18.4861, 
        lng: -69.9312, 
        desc: "Fondata da Bartolomeo Colombo, è la più antica città fondata dagli europei nelle Americhe ancora continuamente abitata." 
    },
    { 
        name: "Porto-Novo (Hogbonu)", 
        cat: "citta", 
        year: 1500, 
        lat: 6.4969, 
        lng: 2.6281, 
        desc: "Fondata dal popolo Alaako come Hogbonu, venne rinominata Porto-Novo dai commercianti portoghesi nel 1730." 
    },
    { 
        name: "Manila (Maynila)", 
        cat: "citta", 
        year: 1500, 
        lat: 14.5995, 
        lng: 120.9842, 
        desc: "Nata come un florido insediamento fortificato islamico sul fiume Pasig, prima dell'arrivo del conquistatore López de Legazpi nel 1571." 
    },
    { 
        name: "Accra (Kinka)", 
        cat: "citta", 
        year: 1500, 
        lat: 5.6037, 
        lng: -0.1870, 
        desc: "Nata come centro di villaggi commerciali del popolo Ga, divenne sede di forti commerciali portoghesi, olandesi e inglesi." 
    },
    { 
        name: "Male", 
        cat: "citta", 
        year: 1500, 
        lat: 4.1755, 
        lng: 73.5093, 
        desc: "Antica isola del re (Koimala), fu fortificata stabilmente con palizzate e mura dai sultani nel XVI secolo contro i portoghesi." 
    },
    { 
        name: "L’Avana (San Cristóbal de la Habana)", 
        cat: "citta", 
        year: 1515, 
        lat: 23.1136, 
        lng: -82.3666, 
        desc: "Fondata dal conquistatore Diego Velázquez de Cuéllar sulla costa meridionale e subito mossa nella sua strategica posizione attuale." 
    },
    { 
        name: "Panama (Nuestra Señora de la Asunción)", 
        cat: "citta", 
        year: 1519, 
        lat: 9.0833, 
        lng: -79.5917, 
        desc: "Fondata dallo spagnolo Pedro Arias Dávila, fu il primo porto d'appoggio europeo sul Pacifico per l'esplorazione del Perù." 
    },
    { 
        name: "Dili", 
        cat: "citta", 
        year: 1520, 
        lat: -8.5579, 
        lng: 125.5736, 
        desc: "I portoghesi si stabiliscono sulla costa dell'isola di Timor creando un insediamento commerciale che scalzerà la vecchia sede di Lifau." 
    },
    { 
        name: "San Salvador (Gran San Salvador)", 
        cat: "citta", 
        year: 1525, 
        lat: 13.6929, 
        lng: -89.2182, 
        desc: "Fondata dal capitano spagnolo Gonzalo de Alvarado nei pressi di Ciudad Vieja, spostata successivamente nella valle di Las Hamacas." 
    },
    { 
        name: "Lima (Ciudad de los Reyes)", 
        cat: "citta", 
        year: 1535, 
        lat: -12.0464, 
        lng: -77.0428, 
        desc: "Fondata dal celebre conquistatore Francisco Pizarro nella valle del fiume Rímac, concepita come capitale del Vicereame del Perù." 
    },
    { 
        name: "Buenos Aires (Ciudad de la Santísima Trinidad)", 
        cat: "citta", 
        year: 1536, 
        lat: -34.6037, 
        lng: -58.3816, 
        desc: "Fondata dal cercatore d'oro Pedro de Mendoza. Abbandonata a causa degli attacchi indigeni, fu rifondata stabilmente nel 1580." 
    },
    { 
        name: "Asunción (Nuestra Señora de la Asunción)", 
        cat: "citta", 
        year: 1537, 
        lat: -25.2637, 
        lng: -57.5759, 
        desc: "Fondata da Juan de Salazar y Espinosa nel giorno dell'Assunzione, considerata la 'Madre delle Città' nella regione del Río de la Plata." 
    },
    { 
        name: "Bogotà (Bacatá / Nuestra Señora de la Esperanza)", 
        cat: "citta", 
        year: 1538, 
        lat: 4.7110, 
        lng: -74.0721, 
        desc: "Fondata da Gonzalo Jiménez de Quesada sulle rovine di un importante centro politico dei nativi Muisca (Bacatá)." 
    },
    { 
        name: "Santiago del Cile (Santiago de Nueva Extremadura)", 
        cat: "citta", 
        year: 1541, 
        lat: -33.4489, 
        lng: -70.6693, 
        desc: "Fondata dal conquistatore Pedro de Valdivia ai piedi della collina di Santa Lucía, lungo il corso del fiume Mapocho." 
    },
    { 
        name: "La Paz (Nuestra Señora de La Paz)", 
        cat: "citta", 
        year: 1548, 
        lat: -16.4897, 
        lng: -68.1193, 
        desc: "Fondata dal capitano Alonso de Mendoza in una gola protetta per celebrare la fine delle guerre civili tra conquistadores." 
    },
    { 
        name: "Helsinki (Forsby)", 
        cat: "citta", 
        year: 1550, 
        lat: 60.1699, 
        lng: 24.9384, 
        desc: "Fondata dal re Gustavo I di Svezia sulla foce del fiume Vantaa per competere con i commerci della città di Reval (Tallinn)." 
    },
    { 
        name: "La Valletta (Humilissima Civitas Vallettae)", 
        cat: "citta", 
        year: 1566, 
        lat: 35.8989, 
        lng: 14.5146, 
        desc: "Il Grande Maestro Jean de la Valette posa la prima pietra della nuova e inespugnabile città fortificata dei Cavalieri Ospitalieri." 
    },
    { 
        name: "Caracas (Santiago de León de Caracas)", 
        cat: "citta", 
        year: 1567, 
        lat: 10.5050, 
        lng: -66.9036, 
        desc: "Fondata dal capitano Diego de Losada in una fertile vallata protetta dalla costa dalla catena montuosa dell'Avila." 
    },
    { 
        name: "Luanda (São Paulo de Loanda)", 
        cat: "citta", 
        year: 1576, 
        lat: -8.8390, 
        lng: 13.2894, 
        desc: "Fondata dal navigatore ed esploratore portoghese Paulo Dias de Novais con lo sbarco di cento famiglie di coloni nell'isola." 
    },
    { 
        name: "Tegucigalpa (Real de Minas de Tegucigalpa)", 
        cat: "citta", 
        year: 1578, 
        lat: 14.0723, 
        lng: -87.1921, 
        desc: "Nata formalmente come avamposto coloniale spagnolo dedito all'estrazione mineraria di ricchi giacimenti d'oro e argento." 
    },
    { 
        name: "Port Vila", 
        cat: "citta", 
        year: 1606, 
        lat: -17.7333, 
        lng: 168.3200, 
        desc: "L'esploratore Pedro Fernandes de Queirós mappa la baia. La città stabile si svilupperà a fine '800 sotto il condominio anglo-francese." 
    },
    { 
        name: "Paramaribo", 
        cat: "citta", 
        year: 1613, 
        lat: 5.8520, 
        lng: -55.2038, 
        desc: "Fondata da mercanti olandesi come avamposto di scambio vicino a un preesistente villaggio indigeno chiamato Parmurbo." 
    },
    { 
        name: "Tirana (Tehran)", 
        cat: "citta", 
        year: 1614, 
        lat: 41.3275, 
        lng: 19.8187, 
        desc: "Il generale ottomano Sulejman Bargjini fonda l'insediamento costruendo una moschea, un panificio e dei bagni turchi." 
    },
    { 
        name: "Al Kuwait (Kut)", 
        cat: "citta", 
        year: 1613, 
        lat: 29.3759, 
        lng: 47.9774, 
        desc: "Nasce come un piccolo insediamento fortificato di pescatori (Kut, 'fortezza') circondato dagli accampamenti di nomadi Bani Utbah." 
    },
    { 
        name: "Praia (Praia de Santa Maria)", 
        cat: "citta", 
        year: 1615, 
        lat: 14.9330, 
        lng: -23.5133, 
        desc: "Fondata sull'isola di Santiago come un porto protetto per l'imbarco di merci, al riparo dai pirati che infestavano la vecchia capitale." 
    },
    { 
        name: "Bridgetown (The Indian Bridge)", 
        cat: "citta", 
        year: 1628, 
        lat: 13.1132, 
        lng: -59.5988, 
        desc: "Fondata da coloni inglesi, prese il nome da un ponte di legno rudimentale costruito sul fiume dai precedenti abitanti nativi." 
    },
    { 
        name: "Saint John’s", 
        cat: "citta", 
        year: 1632, 
        lat: 17.1200, 
        lng: -61.8450, 
        desc: "Primi insediamenti stabili di coloni britannici arrivati dall'isola di Saint Kitts per coltivare piantagioni di zucchero." 
    },
    { 
        name: "Ulan Bator (Örgöö)", 
        cat: "citta", 
        year: 1639, 
        lat: 47.8864, 
        lng: 106.9057, 
        desc: "Nata come un grande monastero mobile di tende di feltro (ger) che si spostava lungo i fiumi, stabilizzatasi nel sito attuale nel 1778." 
    },
    { 
        name: "Bamako", 
        cat: "citta", 
        year: 1640, 
        lat: 12.6392, 
        lng: -8.0029, 
        desc: "Fondata dai fratelli Niaré come piccolo villaggio di agricoltori Bambara e centro per la pesca sul fiume Niger." 
    },
    { 
        name: "Città del Capo (Kaapstad)", 
        cat: "citta", 
        year: 1652, 
        lat: -33.9249, 
        lng: 18.4241, 
        desc: "Fondata dall'olandese Jan van Riebeeck come stazione di rifornimento marittimo per le navi della Compagnia delle Indie Orientali." 
    },
    { 
        name: "Roseau (Charlotte Town)", 
        cat: "citta", 
        year: 1650, 
        lat: 15.3014, 
        lng: -61.3881, 
        desc: "Fondata da esploratori e cacciatori francesi sul sito di un preesistente villaggio di nativi americani Kalinago." 
    },
    { 
        name: "Saint George’s (Fort Royal)", 
        cat: "citta", 
        year: 1650, 
        lat: 12.0529, 
        lng: -61.7522, 
        desc: "Fondata dai coloni francesi come un piccolo avamposto e forte di legno a guardia dello strategico porto naturale dell'isola." 
    },
    { 
        name: "Castries (Carenage)", 
        cat: "citta", 
        year: 1650, 
        lat: 14.0101, 
        lng: -60.9875, 
        desc: "Fondata dai francesi come scalo commerciale; rinominata Castries nel 1756 in onore del ministro della marina Charles de Castries." 
    },
    { 
        name: "Dusanbe (Dyushambe)", 
        cat: "citta", 
        year: 1675, 
        lat: 38.5358, 
        lng: 68.7791, 
        desc: "Nata come un villaggio rurale che ospitava un importante mercato del lunedì ('Dushanbe' in persiano significa appunto Lunedì)." 
    },
    { 
        name: "Nassau (Charles Towne)", 
        cat: "citta", 
        year: 1670, 
        lat: 25.0475, 
        lng: -77.3554, 
        desc: "Fondata da coloni britannici col nome di Charles Towne; fu rifondata e chiamata Nassau nel 1695 in onore di Guglielmo III d'Orange-Nassau." 
    },
    { 
        name: "Kingston", 
        cat: "citta", 
        year: 1692, 
        lat: 17.9714, 
        lng: -76.7936, 
        desc: "Fondata dai sopravvissuti all'apocalittico terremoto che inghiottì la vicina e famosa roccaforte corsara di Port Royal." 
    },
    { 
        name: "Bissau (São José de Bissau)", 
        cat: "citta", 
        year: 1692, 
        lat: 11.8632, 
        lng: -15.5843, 
        desc: "Fondata come porto fortificato e centro di scambio fortificato dai portoghesi sull'estuario del fiume Geba." 
    },
    { 
        name: "Taipei (Bangka)", 
        cat: "citta", 
        year: 1709, 
        lat: 25.0330, 
        lng: 121.5654, 
        desc: "Nata quando gli immigrati cinesi Han ottennero il permesso di coltivare la pianura, espandendosi poi attorno al porto fluviale di Bangka." 
    },
    { 
        name: "Kingstown", 
        cat: "citta", 
        year: 1722, 
        lat: 13.1583, 
        lng: -61.2250, 
        desc: "Fondata dai coloni francesi poco dopo aver strappato il controllo della baia alla fiera popolazione locale dei Caribi neri." 
    },
    { 
        name: "Montevideo (San Felipe y Santiago de Montevideo)", 
        cat: "citta", 
        year: 1724, 
        lat: -34.9011, 
        lng: -56.1645, 
        desc: "Fondata dal governatore spagnolo Bruno Mauricio de Zabala come fortezza militare per frenare l'avanzata coloniale dei portoghesi." 
    },
    { 
        name: "Port Louis", 
        cat: "citta", 
        year: 1735, 
        lat: -20.1609, 
        lng: 57.5012, 
        desc: "Fondata e strutturata stabilmente dal governatore francese Mahé de La Bourdonnais come porto di rifornimento per le navi." 
    },
    { 
        name: "San José (Villa de San José de la Boca del Monte)", 
        cat: "citta", 
        year: 1736, 
        lat: 9.9281, 
        lng: -84.0907, 
        desc: "Fondata per ordine delle autorità coloniali per raggruppare gli abitanti sparsi e isolati della fertile valle aspromontana." 
    },
    { 
        name: "Riad (Hajr al-Yamamah)", 
        cat: "citta", 
        year: 1746, 
        lat: 24.7136, 
        lng: 46.6753, 
        desc: "Sulle ceneri dell'antica Hajr, Deham bin Dawwas circonda di mura un nucleo di frutteti che prenderà il nome di Al-Riyadh ('I Giardini')." 
    },
    { 
        name: "Port-au-Prince", 
        cat: "citta", 
        year: 1749, 
        lat: 18.5944, 
        lng: -72.3074, 
        desc: "Fondata formalmente dai coloni piantatori francesi e chiamata così in onore della nave 'Le Prince' che aveva attraccato nella baia." 
    },
    { 
        name: "Port of Spain (Puerto de los Hispanioles)", 
        cat: "citta", 
        year: 1560, 
        lat: 10.6549, 
        lng: -61.5019, 
        desc: "Un piccolo e sperduto avamposto militare spagnolo costruito nei pressi del villaggio di pescatori nativi di Cumucurapo." 
    },
    { 
        name: "Abu Dhabi", 
        cat: "citta", 
        year: 1761, 
        lat: 24.4539, 
        lng: 54.3773, 
        desc: "Nata come piccolo villaggio di capanne di raccoglitori di perle attorno a un pozzo d'acqua dolce scoperto dalla tribù Bani Yas." 
    },
    { 
        name: "Città del Guatemala (Nueva Guatemala de la Asunción)", 
        cat: "citta", 
        year: 1776, 
        lat: 14.6349, 
        lng: -90.5069, 
        desc: "Fondata dagli spagnoli per trasferire la capitale dopo che la precedente sede (Antigua) fu rasa al suolo da violenti terremoti." 
    },
    { 
        name: "Victoria", 
        cat: "citta", 
        year: 1778, 
        lat: -4.6191, 
        lng: 55.4513, 
        desc: "Fondata dal francese Charles Routier de Romainville col nome di L'Établissement, rinominata dagli inglesi in onore della Regina." 
    },
    { 
        name: "Georgetown (Stabroek)", 
        cat: "citta", 
        year: 1781, 
        lat: 6.8013, 
        lng: -58.1551, 
        desc: "Fondata dai francesi e subito sviluppata dagli olandesi col nome di Stabroek; rinominata dagli inglesi nel 1812." 
    },
    { 
        name: "Maputo (Lourenço Marques)", 
        cat: "citta", 
        year: 1781, 
        lat: -25.9692, 
        lng: 32.5732, 
        desc: "Nasce formalmente con la costruzione di un forte militare e stabilimento commerciale portoghese nella vasta baia meridionale." 
    },
    { 
        name: "Washington", 
        cat: "citta", 
        year: 1790, 
        lat: 38.9072, 
        lng: -77.0369, 
        desc: "Fondata sul Distretto di Columbia lungo il fiume Potomac per fungere da capitale federale unificata degli Stati Uniti d'America." 
    },
    { 
        name: "Tiraspol", 
        cat: "citta", 
        year: 1792, 
        lat: 46.8404, 
        lng: 29.6433, 
        desc: "Fondata dal generale russo Aleksandr Suvorov come fortezza di confine sul fiume Dnestr all'indomani delle guerre turche." 
    },
    { 
        name: "Freetown", 
        cat: "citta", 
        year: 1792, 
        lat: 8.4842, 
        lng: -13.2284, 
        desc: "Fondata dalla Sierra Leone Company per reinsediare i 'Black Poor', ex schiavi afroamericani liberati dalla Gran Bretagna." 
    },
    { 
        name: "Nuku’alofa", 
        cat: "citta", 
        year: 1797, 
        lat: -21.1394, 
        lng: -175.2049, 
        desc: "Inizia a svilupparsi stabilmente come insediamento attorno alla prima missione fortificata cristiana sbarcata sull'isola." 
    },
    { 
        name: "Lobamba", 
        cat: "citta", 
        year: 1800, 
        lat: -26.4167, 
        lng: 31.1667, 
        desc: "Creata all'inizio dell'Ottocento dal re Sobhuza I come residenza reale tradizionale e spirituale del popolo Swazi." 
    },
    { 
        name: "Avarua", 
        cat: "citta", 
        year: 1800, 
        lat: -21.2069, 
        lng: -159.7750, 
        desc: "Sviluppatasi come villaggio costiero nell'isola di Rarotonga, strutturato stabilmente dai missionari della London Missionary Society." 
    },
    { 
        name: "Funafuti", 
        cat: "citta", 
        year: 1800, 
        lat: -8.5212, 
        lng: 179.1961, 
        desc: "Originariamente un insieme di sparsi villaggi polinesiani, si unificò nell'Ottocento con l'arrivo dei mercanti europei di copra." 
    },
    { 
        name: "Majuro", 
        cat: "citta", 
        year: 1800, 
        lat: 7.1009, 
        lng: 171.1852, 
        desc: "Antico stanziamento micronesiano marshallese, si espanse quando i commercianti tedeschi vi stabilirono scali per l'olio di cocco." 
    },
    { 
        name: "Alofi", 
        cat: "citta", 
        year: 1800, 
        lat: -19.0556, 
        lng: -169.9178, 
        desc: "Piccolo e isolato villaggio costiero polinesiano strutturatosi stabilmente solo con l'arrivo dei primi missionari cristiani a Niue." 
    },
    { 
        name: "Hargheisa", 
        cat: "citta", 
        year: 1800, 
        lat: 9.5624, 
        lng: 44.0770, 
        desc: "Nata come punto di sosta, pascolo e mercato carovaniero protetto per i cammelli dei pastori nomadi somali del clan Isaaq." 
    },
    { 
        name: "Lusaka", 
        cat: "citta", 
        year: 1905, 
        lat: -15.4167, 
        lng: 28.2833, 
        desc: "Nata come villaggio rurale intitolato al capo locale Lusakasa, espansa enormemente con la costruzione della ferrovia britannica." 
    },
    { 
        name: "Banjul (Bathurst)", 
        cat: "citta", 
        year: 1816, 
        lat: 13.4549, 
        lng: -16.5790, 
        desc: "Fondata dagli inglesi col nome di Bathurst come base militare e posto di blocco per contrastare la tratta illegale degli schiavi." 
    },
    { 
        name: "Managua (Leal Villa de Santiago de Managua)", 
        cat: "citta", 
        year: 1819, 
        lat: 12.1150, 
        lng: -86.2361, 
        desc: "Nata come villaggio di pescatori indigeni, convertito in città per pacificare le storiche rivalità tra León e Granada." 
    },
    { 
        name: "Khartum", 
        cat: "citta", 
        year: 1821, 
        lat: 15.5007, 
        lng: 32.5599, 
        desc: "Fondata come accampamento militare per l'esercito egiziano guidato da Ibrahim Pasha alla confluenza strategica dei due Nili." 
    },
    { 
        name: "Monrovia (Christopolis)", 
        cat: "citta", 
        year: 1822, 
        lat: 6.3156, 
        lng: -10.8074, 
        desc: "Fondata dall'American Colonization Society per reinsediare gli ex schiavi liberati negli Stati Uniti. Rinominata in onore del presidente Monroe." 
    },
    { 
        name: "Canberra (Canberry Station)", 
        cat: "citta", 
        year: 1824, 
        lat: -35.2809, 
        lng: 149.1300, 
        desc: "Il primo insediamento coloniale stanziale fu la fattoria di Canberry Station, aperta dall'allevatore Joshua John Moore nel 1824." 
    },
    { 
        name: "Biskek (Pishpek)", 
        cat: "citta", 
        year: 1825, 
        lat: 42.8746, 
        lng: 74.5698, 
        desc: "Fondata come una piccola fortezza d'argilla di confine dal Khanato di Kokand lungo le vecchie rotte carovaniere." 
    },
    { 
        name: "Doha (Al-Bida)", 
        cat: "citta", 
        year: 1825, 
        lat: 25.2854, 
        lng: 51.5310, 
        desc: "Inizia a espandersi come sobborgo del vecchio villaggio di pescatori e cercatori di perle di Al-Bida." 
    },
    { 
        name: "Ottawa (Bytown)", 
        cat: "citta", 
        year: 1826, 
        lat: 45.4215, 
        lng: -75.6972, 
        desc: "Nata come un affollato accampamento di boscaioli e costruttori di canali guidati dal colonnello John By." 
    },
    { 
        name: "Astana (Akmoly)", 
        cat: "citta", 
        year: 1830, 
        lat: 51.1605, 
        lng: 71.4704, 
        desc: "Nata come una piccola fortificazione militare cosacca russa eretta nella steppa semi-desertica del Kazakistan." 
    },
    { 
        name: "Wellington (Britannia)", 
        cat: "citta", 
        year: 1839, 
        lat: -41.2865, 
        lng: 174.7762, 
        desc: "Fondata col nome di Britannia dai primi coloni britannici sbarcati dalle navi della New Zealand Company." 
    },
    { 
        name: "Windhoek (Winterhoek)", 
        cat: "citta", 
        year: 1840, 
        lat: -22.5609, 
        lng: 17.0658, 
        desc: "Fondata dal capo tribù Jonker Afrikaner vicino alle sorgenti calde; successivamente rifondata dai colonizzatori tedeschi nel 1890." 
    },
    { 
        name: "Bloemfontein", 
        cat: "citta", 
        year: 1846, 
        lat: -29.0852, 
        lng: 26.1596, 
        desc: "Fondata come un isolato avamposto militare britannico dal maggiore Henry Douglas Warden nel territorio boero." 
    },
    { 
        name: "Suva", 
        cat: "citta", 
        year: 1849, 
        lat: -18.1248, 
        lng: 178.4501, 
        desc: "Un piccolo villaggio nativo di capanne di paglia convertito in porto e centro di scambio polinesiano dai mercanti bianchi." 
    },
    { 
        name: "Apia", 
        cat: "citta", 
        year: 1850, 
        lat: -13.8333, 
        lng: -171.7667, 
        desc: "Un piccolo villaggio rurale samoano espansosi a metà ottocento come strategico porto commerciale per le navi europee." 
    },
    { 
        name: "Pretoria (Pretoria Philadelphia)", 
        cat: "citta", 
        year: 1855, 
        lat: -25.7479, 
        lng: 28.2293, 
        desc: "Fondata dal leader dei coloni boeri Marthinus Pretorius lungo le sponde del fiume Apies." 
    },
    { 
        name: "Kuala Lumpur", 
        cat: "citta", 
        year: 1857, 
        lat: 3.1390, 
        lng: 101.6869, 
        desc: "Nata come un insediamento di capanne di minatori cinesi di stagno nel punto di confluenza fangosa dei fiumi Gombak e Klang." 
    },
    { 
        name: "Budapest", 
        cat: "citta", 
        year: 1873, 
        lat: 47.4979, 
        lng: 19.0402, 
        desc: "Unificazione ufficiale delle tre storiche città separate: Buda e Óbuda (sulla sponda ovest) e Pest (sulla sponda est)." 
    },
    { 
        name: "Port Moresby", 
        cat: "citta", 
        year: 1873, 
        lat: -9.4438, 
        lng: 147.1803, 
        desc: "Mappata dal capitano britannico John Moresby sul sito di preesistenti villaggi costieri su palafitte del popolo Motu." 
    },
    { 
        name: "Lomé (Beyikou)", 
        cat: "citta", 
        year: 1880, 
        lat: 6.1375, 
        lng: 1.2123, 
        desc: "Villaggio nativo del popolo Ewe (Beyikou), sviluppato poi come emporio commerciale costiero dai mercanti tedeschi." 
    },
    { 
        name: "Brazzaville (Ntamo)", 
        cat: "citta", 
        year: 1880, 
        lat: -4.2634, 
        lng: 15.2832, 
        desc: "Rifondata dall'esploratore italo-francese Pietro Savorgnan di Brazzà sul sito del villaggio di mercato indigeno di Ntamo." 
    },
    { 
        name: "Kinshasa (Leopoldville)", 
        cat: "citta", 
        year: 1881, 
        lat: -4.4419, 
        lng: 15.2663, 
        desc: "Fondata dall'esploratore Henry Morton Stanley come stazione commerciale fluviale per conto del re del Belgio." 
    },
    { 
        name: "Asgabat (Askhabad)", 
        cat: "citta", 
        year: 1881, 
        lat: 37.9601, 
        lng: 58.3261, 
        desc: "Fondata come fortificazione militare dall'Impero Russo nei pressi di un omonimo villaggio sulla via carovaniera." 
    },
    { 
        name: "Addis Abeba (Finfinnee)", 
        cat: "citta", 
        year: 1886, 
        lat: 9.0192, 
        lng: 38.7469, 
        desc: "Nata attorno alle sorgenti calde (Finfinnee); rifondata e battezzata Addis Abeba ('Nuovo Fiore') dall'imperatore Menelik II." 
    },
    { 
        name: "Conakry", 
        cat: "citta", 
        year: 1887, 
        lat: 9.5370, 
        lng: -13.6785, 
        desc: "Fondata dai francesi unificando un piccolo villaggio di pescatori sull'isola di Tombo con la terraferma." 
    },
    { 
        name: "Gibuti", 
        cat: "citta", 
        year: 1888, 
        lat: 11.5880, 
        lng: 43.1456, 
        desc: "Fondata dall'ingegnere e governatore francese Léonce Lagarde come porto coloniale strategico d'ingresso al Mar Rosso." 
    },
    { 
        name: "Yaoundé (Jaunde)", 
        cat: "citta", 
        year: 1889, 
        lat: 3.8480, 
        lng: 11.5021, 
        desc: "Nasce come un piccolo avamposto scientifico, botanico e militare tedesco nel cuore del territorio del popolo Ewondo." 
    },
    { 
        name: "Bangui", 
        cat: "citta", 
        year: 1889, 
        lat: 4.3947, 
        lng: 18.5582, 
        desc: "Fondata come piccolo avamposto militare francese sulle sponde del torrenziale fiume Ubangui." 
    },
    { 
        name: "Harare (Fort Salisbury)", 
        cat: "citta", 
        year: 1890, 
        lat: -17.8252, 
        lng: 31.0335, 
        desc: "Fondata come fortezza militare coloniale britannica dai membri della Pioneer Column guidata da Cecil Rhodes." 
    },
    { 
        name: "Kampala (Fort Kampala)", 
        cat: "citta", 
        year: 1890, 
        lat: 0.3163, 
        lng: 32.5825, 
        desc: "Il capitano britannico Lugard costruisce un forte sulla collina che il Re del Buganda usava come riserva di caccia per le impala." 
    },
    { 
        name: "Nairobi", 
        cat: "citta", 
        year: 1899, 
        lat: -1.2921, 
        lng: 36.8219, 
        desc: "Nata come un semplice deposito ferroviario e snodo logistico della linea Uganda-Kenya in una palude disabitata." 
    },
    { 
        name: "N’Djamena (Fort-Lamy)", 
        cat: "citta", 
        year: 1900, 
        lat: 12.1348, 
        lng: 15.0557, 
        desc: "Fondata come avamposto militare francese dal comandante Émile Gentil in onore dell'ufficiale caduto Amédée Lamy." 
    },
    { 
        name: "Niamey", 
        cat: "citta", 
        year: 1900, 
        lat: 13.5116, 
        lng: 2.1254, 
        desc: "Nata dall'unificazione di piccoli villaggi agricoli autoctoni (Maourey) all'arrivo delle colonne coloniali francesi." 
    },
    { 
        name: "Yamoussoukro (N'Gokro)", 
        cat: "citta", 
        year: 1901, 
        lat: 6.8120, 
        lng: -5.2793, 
        desc: "Un piccolo villaggio indigeno baoulé governato dalla regina Yamousso prima della stipula dei trattati con i francesi." 
    },
    { 
        name: "Lilongwe", 
        cat: "citta", 
        year: 1906, 
        lat: -13.9632, 
        lng: 33.7741, 
        desc: "Nasce come un piccolo avamposto e centro di scambio commerciale britannico sulle sponde del fiume Lilongwe." 
    },
    { 
        name: "Kigali", 
        cat: "citta", 
        year: 1907, 
        lat: -1.9441, 
        lng: 30.0619, 
        desc: "Fondata dall'esploratore e medico tedesco Richard Kandt come centro amministrativo coloniale fortificato del Ruanda." 
    },
    { 
        name: "Dodoma", 
        cat: "citta", 
        year: 1907, 
        lat: -6.1630, 
        lng: 35.7516, 
        desc: "Fondata dai coloni ingegneri tedeschi durante la titanica costruzione della linea ferroviaria centrale della Tanzania." 
    },
    { 
        name: "Bandar Seri Begawan (Brunei Town)", 
        cat: "citta", 
        year: 1910, 
        lat: 4.8903, 
        lng: 114.9404, 
        desc: "La popolazione abbandona parzialmente le palafitte del millenario villaggio sul fiume per stabilirsi sulla terraferma." 
    },
    { 
        name: "Nuova Delhi", 
        cat: "citta", 
        year: 1911, 
        lat: 28.6139, 
        lng: 77.2090, 
        desc: "Progettata dagli architetti britannici Edwin Lutyens e Herbert Baker a sud della millenaria e storica Delhi medievale." 
    },
    { 
        name: "Gitega (Kitega)", 
        cat: "citta", 
        year: 1912, 
        lat: -3.4274, 
        lng: 29.9309, 
        desc: "Fondata dai colonizzatori dell'Impero Tedesco come centro amministrativo centrale fortificato del Burundi." 
    },
    { 
        name: "Giuba", 
        cat: "citta", 
        year: 1922, 
        lat: 4.8594, 
        lng: 31.5713, 
        desc: "Fondata da mercanti greci e amministratori anglo-egiziani come importante scalo fluviale commerciale sul Nilo Bianco." 
    },
    { 
        name: "El Aaiun (Laâyoune)", 
        cat: "citta", 
        year: 1938, 
        lat: 27.1253, 
        lng: -13.1625, 
        desc: "Fondata ufficialmente dal colonnello spagnolo Antonio de Oro come presidio militare vicino a un'oasi fluviale." 
    },
    { 
        name: "Honiara (Naho-ni-ara)", 
        cat: "citta", 
        year: 1942, 
        lat: -9.4456, 
        lng: 159.9594, 
        desc: "Nata interamente a tavolino durante la Seconda Guerra Mondiale come base militare e aeroporto costruito da americani e giapponesi." 
    },
    { 
        name: "Tarawa Sud", 
        cat: "citta", 
        year: 1947, 
        lat: 1.3283, 
        lng: 172.9739, 
        desc: "Nata dall'unificazione amministrativa di vari villaggi isolani dispersi sull'atollo dopo i tragici scontri della Seconda Guerra Mondiale." 
    },
    { 
        name: "Thimphu (Tashichho Dzong)", 
        cat: "citta", 
        year: 1952, 
        lat: 27.4728, 
        lng: 89.6393, 
        desc: "L'area ospitava solo nuclei rurali sparsi attorno al monastero fortificato del 1216. Viene strutturata come città dal re del Bhutan." 
    },
    { 
        name: "Nouakchott", 
        cat: "citta", 
        year: 1958, 
        lat: 18.0889, 
        lng: -15.9772, 
        desc: "Scelta quando era solo un minuscolo villaggio costiero fortificato per diventare la grandiosa capitale nel deserto della Mauritania." 
    },
    { 
        name: "Brasilia", 
        cat: "citta", 
        year: 1960, 
        lat: -15.7942, 
        lng: -47.8822, 
        desc: "La più celebre città pianificata al mondo, disegnata da Oscar Niemeyer e Lúcio Costa su un altopiano totalmente deserto." 
    },
    { 
        name: "Islamabad", 
        cat: "citta", 
        year: 1960, 
        lat: 33.6844, 
        lng: 73.0479, 
        desc: "Costruita interamente da zero negli anni Sessanta come nuova capitale geopolitica del Pakistan per sostituire Karachi." 
    },
    { 
        name: "Gaborone (Gaberones)", 
        cat: "citta", 
        year: 1964, 
        lat: -24.6580, 
        lng: 25.9122, 
        desc: "Fondata a tavolino vicino alla ferrovia e al vecchio villaggio del leggendario capo tribù Gaberone Matlapin." 
    },
    { 
        name: "Yeren (Yaren)", 
        cat: "citta", 
        year: 1968, 
        lat: -0.5472, 
        lng: 166.9167, 
        desc: "Non è una vera città, ma un distretto rurale eletto a centro governativo dell'atollo di Nauru al momento dell'indipendenza." 
    },
    { 
        name: "Belmopan", 
        cat: "citta", 
        year: 1970, 
        lat: 17.2510, 
        lng: -88.7590, 
        desc: "Città pianificata nell'entroterra del Belize dopo che la vecchia capitale costiera fu quasi interamente rasa al suolo da un uragano." 
    },
    { 
        name: "Palikir", 
        cat: "citta", 
        year: 1980, 
        lat: 6.9172, 
        lng: 158.1601, 
        desc: "Un piccolo villaggio rurale micronesiano espanso artificialmente a tavolino per ospitare gli uffici della nuova federazione." 
    },
    { 
        name: "Abuja", 
        cat: "citta", 
        year: 1980, 
        lat: 9.0765, 
        lng: 7.3986, 
        desc: "Città interamente pianificata al centro geografico esatto della Nigeria per garantire neutralità etnica e pacificazione religiosa." 
    },
    { 
        name: "Putrajaya", 
        cat: "citta", 
        year: 1995, 
        lat: 2.9264, 
        lng: 101.6964, 
        desc: "Città futuristica e pianificata, costruita per spostare i ministeri governativi fuori dalla congestionata Kuala Lumpur." 
    },
    { 
        name: "Naypyidaw", 
        cat: "citta", 
        year: 2002, 
        lat: 19.7633, 
        lng: 96.0785, 
        desc: "Costruita in segreto dal regime militare birmano in un'area di fitta giungla tropicale precedentemente disabitata." 
    },
    { 
        name: "Ngerulmud", 
        cat: "citta", 
        year: 2006, 
        lat: 7.5004, 
        lng: 134.6242, 
        desc: "Il centro governativo meno popolato al mondo, costruito ex novo su una collina isolata nell'isola di Babeldaob a Palau." 
    },
    { 
        name: "Ciudad de la Paz (Oyala)", 
        cat: "citta", 
        year: 2015, 
        lat: 1.5972, 
        lng: 10.8242, 
        desc: "Città pianificata in corso di costruzione nel cuore della giungla della Guinea Equatoriale per sostituire Malabo." 
    },
    { 
        name: "Nusantara", 
        cat: "citta", 
        year: 2022, 
        lat: -0.9619, 
        lng: 116.7111, 
        desc: "Nuovissima capitale pianificata in corso di edificazione nell'isola del Borneo per sostituire la sprofondante Giacarta." 
    }
];

// Uniamo i due blocchi per generare l'array finale completo
historicalData.push(...historicalDataPart2);
// Incolla questo blocco in fondo a js/data.js per aggiungere le nuove città
historicalData.push(
    {
        name: "Agrigento (Akragas)",
        cat: "citta",
        year: -581,
        lat: 37.3106,
        lng: 13.5766,
        desc: "Antica colonia greca di Akragas, celebre per la splendida Valle dei Templi e la sua potenza nel mondo antico."
    },
    {
        name: "Ancona (Ankon)",
        cat: "citta",
        year: -387,
        lat: 43.6158,
        lng: 13.5189,
        desc: "Fondata come Ankon dai greci di Siracusa, celebre per il suo porto naturale a forma di gomito."
    },
    {
        name: "Bari (Barion)",
        cat: "citta",
        year: -1500,
        lat: 41.1172,
        lng: 16.8718,
        desc: "Origini antichissime come Barion, importante centro peuceta e poi strategico municipio romano."
    },
    {
        name: "Bergamo (Bergomum)",
        cat: "citta",
        year: -500,
        lat: 45.6983,
        lng: 9.6773,
        desc: "Nata come Bergomum, antico insediamento degli Orobi prima di diventare un municipio romano."
    },
    {
        name: "Brescia (Brixia)",
        cat: "citta",
        year: -400,
        lat: 45.5416,
        lng: 10.2118,
        desc: "Antica Brixia, capitale dei Galli Cenomani e successivamente fiorente colonia romana."
    },
    {
        name: "Brindisi (Brundisium)",
        cat: "citta",
        year: -244,
        lat: 40.6321,
        lng: 17.9361,
        desc: "Conosciuta come Brundisium, fondamentale porto romano verso l'Oriente e termine della Via Appia."
    },
    {
        name: "Catania (Katane)",
        cat: "citta",
        year: -729,
        lat: 37.5079,
        lng: 15.0830,
        desc: "Fondata come Katane dai coloni calcidesi alle pendici dell'Etna."
    },
    {
        name: "Como (Novum Comum)",
        cat: "citta",
        year: -59,
        lat: 45.8081,
        lng: 9.0852,
        desc: "Ricostruita da Giulio Cesare come Novum Comum per consolidare il confine settentrionale."
    },
    {
        name: "Cremona (Cremona)",
        cat: "citta",
        year: -218,
        lat: 45.1333,
        lng: 10.0231,
        desc: "Fondata dai Romani nel 218 a.C. come fortezza militare avanzata contro le invasioni galliche."
    },
    {
        name: "Firenze (Florentia)",
        cat: "citta",
        year: -59,
        lat: 43.7696,
        lng: 11.2558,
        desc: "Nata come Florentia, colonia romana fondata per i veterani di Giulio Cesare lungo la valle dell'Arno."
    },
    {
        name: "Genova (Genua)",
        cat: "citta",
        year: -400,
        lat: 44.4056,
        lng: 8.9463,
        desc: "Antica Genua, emporio ligure che divenne un alleato fondamentale di Roma nei commerci marittimi."
    },
    {
        name: "L'Aquila (Aquila)",
        cat: "citta",
        year: 1254, // Corretto da a.C. a d.C.
        lat: 42.3498,
        lng: 13.3995,
        desc: "Fondata in pieno Medioevo (1254 d.C.) dall'unione di numerosi castelli del contado per volere imperiale."
    },
    {
        name: "Lecce (Lupiae)",
        cat: "citta",
        year: -100,
        lat: 40.3515,
        lng: 18.1750,
        desc: "Sviluppatasi come Lupiae in epoca romana nei pressi dell'antico insediamento messapico."
    },
    {
        name: "Livorno (Livorno)",
        cat: "citta",
        year: 1606,
        lat: 43.5485,
        lng: 10.3106,
        desc: "Inizialmente piccolo borgo costiero, fu proclamata città nel 1606 grazie alle storiche Leggi Livornine dei Medici."
    },
    {
        name: "Lucca (Luca)",
        cat: "citta",
        year: -180,
        lat: 43.8429,
        lng: 10.5027,
        desc: "Fondata come Luca, storica città di origine ligure-etrusca e poi importante colonia romana."
    },
    {
        name: "Messina (Zancle)",
        cat: "citta",
        year: -730,
        lat: 38.1938,
        lng: 15.5540,
        desc: "Fondata come Zancle per via della forma a falce del suo porto naturale, porta d'accesso alla Sicilia."
    },
    {
        name: "Modena (Mutina)",
        cat: "citta",
        year: -183,
        lat: 44.6471,
        lng: 10.9252,
        desc: "Antica Mutina, importante colonia romana sulla Via Emilia e teatro di storiche battaglie repubblicane."
    },
    {
        name: "Padova (Patavium)",
        cat: "citta",
        year: -45,
        lat: 45.4064,
        lng: 11.8768,
        desc: "Fondata come Patavium, secondo la leggenda dal principe troiano Antenore; fu un ricchissimo centro romano."
    },
    {
        name: "Palermo (Ziz)",
        cat: "citta",
        year: -734,
        lat: 38.1157,
        lng: 13.3615,
        desc: "Fondata dai Fenici con il nome di Ziz ('fiore'), divenne un fulcro commerciale e culturale del Mediterraneo."
    },
    {
        name: "Parma (Parma)",
        cat: "citta",
        year: -183,
        lat: 44.8015,
        lng: 10.3279,
        desc: "Fondata come colonia romana nel 183 a.C. lungo la fondamentale via consolare Emilia."
    },
    {
        name: "Pavia (Ticinum)",
        cat: "citta",
        year: -100,
        lat: 45.1850,
        lng: 9.1556,
        desc: "Antica Ticinum, nata sulle sponde del fiume Ticino e futura e gloriosa capitale del Regno Longobardo."
    },
    {
        name: "Perugia (Perusia)",
        cat: "citta",
        year: -500,
        lat: 43.1107,
        lng: 12.3908,
        desc: "Fiorente lucumonia etrusca di Perusia, passata poi sotto l'influenza di Roma dopo la guerra perugina."
    },
    {
        name: "Pescara (Aternum)",
        cat: "citta",
        year: -100,
        lat: 42.4618,
        lng: 14.2185,
        desc: "Conosciuta in epoca antica come Aternum, storico snodo commerciale e marittimo alla foce del fiume omonimo."
    },
    {
        name: "Piacenza (Placentia)",
        cat: "citta",
        year: -218,
        lat: 45.0526,
        lng: 9.6930,
        desc: "Fondata insieme a Cremona nel 218 a.C. come avamposto romano contro i Galli e prima colonia in Italia settentrionale."
    },
    {
        name: "Ravenna (Ravenna)",
        cat: "citta",
        year: -100,
        lat: 44.4184,
        lng: 12.2035,
        desc: "Antica Ravenna, nata su palafitte tra le lagune e destinata a diventare capitale di ben tre imperi e regni."
    },
    {
        name: "Reggio Calabria (Rhegion)",
        cat: "citta",
        year: -730,
        lat: 38.1144,
        lng: 15.6500,
        desc: "Fondata come Rhegion, una delle più antiche, floride e importanti colonie greche della Magna Grecia."
    },
    {
        name: "Reggio Emilia (Forum Lepidi)",
        cat: "citta",
        year: -187,
        lat: 44.6983,
        lng: 10.6313,
        desc: "Fondata come Forum Lepidi dal console Marco Emilio Lepido lungo la via che porta ancora oggi il suo nome."
    },
    {
        name: "Rimini (Ariminum)",
        cat: "citta",
        year: -268,
        lat: 44.0575,
        lng: 12.5653,
        desc: "Fondata come Ariminum alla foce del fiume Marecchia, colonia strategica e fondamentale testa di ponte romana."
    },
    {
        name: "Salerno (Salernum)",
        cat: "citta",
        year: -197,
        lat: 40.6780,
        lng: 14.7569,
        desc: "Nata come Salernum, colonia romana fondata per scopi militari e per controllare il territorio dei Picentini."
    },
    {
        name: "Sassari (Tathari)",
        cat: "citta",
        year: 1118,
        lat: 40.7259,
        lng: 8.5556,
        desc: "Sviluppatasi in pieno Medioevo come Tathari, divenne un libero comune di grande importanza nel nord della Sardegna."
    },
    {
        name: "Siracusa (Syrakousai)",
        cat: "citta",
        year: -734,
        lat: 37.0755,
        lng: 15.2866,
        desc: "La potentissima Syrakousai, fondata dai Corinzi, che arrivò a rivaleggiare con Atene e Cartagine per l'egemonia."
    },
    {
        name: "Taranto (Taras)",
        cat: "citta",
        year: -706,
        lat: 40.4677,
        lng: 17.2430,
        desc: "Fondata come Taras, l'unica colonia spartana nel Mediterraneo e perla culturale e militare della Magna Grecia."
    },
    {
        name: "Torino (Julia Augusta Taurinorum)",
        cat: "citta",
        year: -28,
        lat: 45.0703,
        lng: 7.6869,
        desc: "Fondata come Castrum e poi colonia sotto l'imperatore Augusto nel cuore del territorio della tribù dei Taurini."
    },
    {
        name: "Trento (Tridentum)",
        cat: "citta",
        year: -100,
        lat: 46.0704,
        lng: 11.1211,
        desc: "Antica Tridentum, splendido municipio romano sviluppatosi come snodo stradale strategico racchiuso tra le Alpi."
    },
    {
        name: "Treviso (Tarvisium)",
        cat: "citta",
        year: -49,
        lat: 45.6669,
        lng: 12.2431,
        desc: "Nata come Tarvisium, attivo centro veneto divenuto poi prospero municipio romano sotto Giulio Cesare."
    },
    {
        name: "Trieste (Tergeste)",
        cat: "citta",
        year: -178,
        lat: 45.6495,
        lng: 13.7768,
        desc: "Antica Tergeste, cittadina fortificata e porto strategico romano sull'alto Adriatico ai confini orientali."
    },
    {
        name: "Venezia (Civitas Venetiarum)",
        cat: "citta",
        year: 421,
        lat: 45.4408,
        lng: 12.3155,
        desc: "La leggendaria Civitas Venetiarum, fondata secondo la tradizione il 25 marzo 421 d.C. dalle popolazioni in fuga dai barbari."
    },
    {
        name: "Verona (Verona)",
        cat: "citta",
        year: -148,
        lat: 45.4384,
        lng: 10.9916,
        desc: "Splendida città nata come Verona, importante crocevia stradale, commerciale e monumentale centro romano."
    },
    {
        name: "Vicenza (Vicetia)",
        cat: "citta",
        year: -49,
        lat: 45.5455,
        lng: 11.5347,
        desc: "Antica Vicetia, fiorente centro veneto e poi attivo municipio romano noto per la sua ricchezza ed efficienza."
    }
);
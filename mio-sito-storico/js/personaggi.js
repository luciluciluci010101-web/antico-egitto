const databasePersonaggi = [
    {
        name: "Menes (Narmer)",
        cat: "personaggi",
        nascita: -3200, morte: -3140, // ca. 3200 a.C. (durata stimata per la timeline)
        lat: 26.1500, lng: 31.9200, 
        desc: "<b>Date:</b> ca. 3200 a.C.<br><b>Luoghi:</b> Nascita: Alto Egitto | Morte: Egitto<br><br><b>Biografia:</b> Faraone leggendario dell'Antico Egitto, spesso identificato con Narmer. È storicamente riconosciuto come il sovrano che unificò politicamente l'Alto e il Basso Egitto, fondando la Prima Dinastia e stabilendo la capitale a Menfi, dando di fatto inizio all'incredibile civiltà faraonica."
    },
    {
        name: "Sargon il Grande",
        cat: "personaggi",
        nascita: -2334, morte: -2279,
        lat: 32.5000, lng: 44.0000, 
        desc: "<b>Date:</b> ca. 2334 a.C. – 2279 a.C.<br><b>Luoghi:</b> Nascita: Azupiranu (Mesopotamia) | Morte: Akkad (Mesopotamia)<br><br><b>Biografia:</b> Re semita e fondatore dell'Impero Accadico. È considerato uno dei primissimi costruttori di un vero impero multinazionale nella storia. Conquistò le città-stato sumere, standardizzò l'amministrazione, creò il primo esercito permanente e incentivò il commercio su vasta scala nell'Antico Vicino Oriente."
    },
    {
        name: "Hammurabi",
        cat: "personaggi",
        nascita: -1810, morte: -1750,
        lat: 32.5300, lng: 44.4200, 
        desc: "<b>Date:</b> ca. 1810 a.C. – 1750 a.C.<br><b>Luoghi:</b> Nascita: Babilonia | Morte: Babilonia<br><br><b>Biografia:</b> Sesto re della Prima dinastia di Babilonia, trasformò una piccola città-stato in un vasto impero mesopotamico. È ricordato in eterno per il 'Codice di Hammurabi', una delle prime e più complete raccolte di leggi scritte dell'umanità, basato sul principio della legge del taglione."
    },
    {
        name: "Mosè",
        cat: "personaggi",
        nascita: -1391, morte: -1271,
        lat: 30.8025, lng: 31.8289, 
        desc: "<b>Date:</b> ca. 1391 a.C. – 1271 a.C.<br><b>Luoghi:</b> Nascita: Goscen (Egitto) | Morte: Monte Nebo (Giordania)<br><br><b>Biografia:</b> Profeta, leader e legislatore, è una figura centrale per Ebraismo, Cristianesimo e Islam. Secondo la tradizione biblica, guidò il popolo ebraico fuori dall'Egitto attraverso il Mar Rosso e ricevette i Dieci Comandamenti sul Monte Sinai, dettando le basi morali e legali di gran parte della civiltà moderna."
    },
    {
        name: "Ciro il Grande",
        cat: "personaggi",
        nascita: -600, morte: -530,
        lat: 30.0000, lng: 52.4000, 
        desc: "<b>Date:</b> ca. 600 a.C. – 530 a.C.<br><b>Luoghi:</b> Nascita: Anshan (Persia) | Morte: Syr Darya<br><br><b>Biografia:</b> Fondatore dell'Impero Achemenide, il più grande impero che il mondo avesse mai visto. Era noto per la sua tolleranza religiosa e per il rispetto delle culture dei popoli sottomessi. Il suo 'Cilindro di Ciro' è talvolta considerato la prima rudimentale dichiarazione dei diritti umani della storia."
    },
    {
        name: "Siddhartha Gautama (Buddha)",
        cat: "personaggi",
        nascita: -563, morte: -483,
        lat: 27.4840, lng: 83.2760, 
        desc: "<b>Date:</b> ca. 563 a.C. – 483 a.C.<br><b>Luoghi:</b> Nascita: Lumbini (Nepal) | Morte: Kushinagar (India)<br><br><b>Biografia:</b> Principe asceta e fondatore del Buddismo. Dopo aver rinunciato alle ricchezze, raggiunse l'illuminazione spirituale meditando sotto l'albero della Bodhi. I suoi insegnamenti sul superamento della sofferenza, il karma e il Nirvana hanno influenzato profondamente la filosofia, la religione e la cultura di tutta l'Asia."
    },
    {
        name: "Confucio",
        cat: "personaggi",
        nascita: -551, morte: -479,
        lat: 35.5900, lng: 116.9800, 
        desc: "<b>Date:</b> 28 settembre 551 a.C. – 11 aprile 479 a.C.<br><b>Luoghi:</b> Nascita: Qufu (Cina) | Morte: Qufu (Cina)<br><br><b>Biografia:</b> Filosofo, politico e insegnante cinese. Il suo sistema filosofico, il Confucianesimo, enfatizzava la moralità personale e governativa, la correttezza delle relazioni sociali, la giustizia e la sincerità. Le suas idee sono diventate le fondamenta culturali ed etiche dell'intera Asia Orientale per millenni."
    },
    {
        name: "Alessandro Magno",
        cat: "personaggi",
        nascita: -356, morte: -323,
        lat: 40.7600, lng: 22.5200, 
        desc: "<b>Date:</b> 20 luglio 356 a.C. – 10 giugno 323 a.C.<br><b>Luoghi:</b> Nascita: Pella (Macedonia) | Morte: Babilonia (Iraq)<br><br><b>Biografia:</b> Re di Macedonia e uno dei più grandi strateghi militari della storia. In soli dodici anni conquistò l'Impero Persiano, spingendosi fino all'India. Le sue conquiste diedero inizio all'Età Ellenistica, diffondendo la cultura, l'arte e la lingua greca in tutto il mondo antico."
    },
    {
        name: "Ashoka il Grande",
        cat: "personaggi",
        nascita: -304, morte: -232,
        lat: 25.6100, lng: 85.1400, 
        desc: "<b>Date:</b> ca. 304 a.C. – 232 a.C.<br><b>Luoghi:</b> Nascita: Pataliputra (India) | Morte: Pataliputra (India)<br><br><b>Biografia:</b> Imperatore indiano della dinastia Maurya. Dopo le sanguinose conquiste giovanili, si convertì al Buddismo e abbracciò la non-violenza. Diffuse il pacifismo e i diritti umani attraverso i celebri Editti di Ashoka, incisi su pilastri di pietra in tutto il suo impero, favorendo la diffusione del Buddismo in Asia."
    },
    {
        name: "Qin Shi Huangdi",
        cat: "personaggi",
        nascita: -259, morte: -210,
        lat: 36.6000, lng: 114.4800, 
        desc: "<b>Date:</b> 18 febbraio 259 a.C. – 10 settembre 210 a.C.<br><b>Luoghi:</b> Nascita: Handan (Cina) | Morte: Shaqiu (Cina)<br><br><b>Biografia:</b> Fondatore della dinastia Qin e primo Imperatore a unificare la Cina. Standardizzò pesi, misure, monete e la scrittura cinese. Sotto il suo brutale ma efficace regno iniziarono i lavori per la Grande Muraglia e commissionò il celebre Esercito di Terracotta per la sua tomba."
    },
    {
        name: "Spartaco",
        cat: "personaggi",
        nascita: -109, morte: -71,
        lat: 41.5000, lng: 25.0000, 
        desc: "<b>Date:</b> ca. 109 a.C. – 71 a.C.<br><b>Luoghi:</b> Nascita: Tracia | Morte: Valle del Sele (Lucania)<br><br><b>Biografia:</b> Gladiatore e condottiero trace. Guidò la Terza Guerra Servile, la più vasta e minacciosa ribellione di schiavi contro la Repubblica Romana. Formò un esercito di decine di migliaia di schiavi e sconfisse più volte le legioni romane prima di cadere in battaglia, divenendo l'icona della ribellione contro l'oppressione."
    },
    {
        name: "Giulio Cesare",
        cat: "personaggi",
        nascita: -100, morte: -44,
        lat: 41.8902, lng: 12.4922, 
        desc: "<b>Date:</b> 12 luglio 100 a.C. – 15 marzo 44 a.C.<br><b>Luoghi:</b> Nascita: Roma | Morte: Roma<br><br><b>Biografia:</b> Genio militare, politico e scrittore, guidò le legioni romane alla conquista della Gallia e uscì vincitore dalla guerra civile romana. Divenuto dittatore a vita, avviò riforme epocali (incluso il calendario giuliano). Il suo assassinio alle Idi di Marzo segnò la transizione definitiva dalla Repubblica all'Impero."
    },
    {
        name: "Cleopatra VII",
        cat: "personaggi",
        nascita: -69, morte: -30,
        lat: 31.2000, lng: 29.9100, 
        desc: "<b>Date:</b> 69 a.C. – 12 agosto 30 a.C.<br><b>Luoghi:</b> Nascita: Alessandria d'Egitto | Morte: Alessandria d'Egitto<br><br><b>Biografia:</b> Ultima regina dell'Egitto tolemaico, celebre per la sua immensa cultura, il carisma politico e la sua astuzia diplomatica. Le sue relazioni fatali con Giulio Cesare e Marco Antonio l'hanno resa una delle donne più iconiche dell'antichità, simbolo della fine dell'era faraonica e dell'inizio del dominio romano."
    },
    {
        name: "Gesù di Nazareth",
        cat: "personaggi",
        nascita: -4, morte: 33,
        lat: 31.7049, lng: 35.2038, 
        desc: "<b>Date:</b> ca. 4 a.C. – 30/33 d.C.<br><b>Luoghi:</b> Nascita: Betlemme (Giudea) | Morte: Gerusalemme<br><br><b>Biografia:</b> Predicatore e leader religioso, figura centrale del Cristianesimo, che lo riconosce come il Messia e il Figlio di Dio. Il suo messaggio di amore, perdono e salvezza ha ispirato la religion più diffusa al mondo, influenzando in modo radicale l'arte, la storia e la filosofia dei millenni successivi."
    },
    {
        name: "Boudicca",
        cat: "personaggi",
        nascita: 30, morte: 61,
        lat: 52.6300, lng: 1.3000, 
        desc: "<b>Date:</b> ca. 30 d.C. – 60/61 d.C.<br><b>Luoghi:</b> Nascita: Britannia | Morte: Britannia<br><br><b>Biografia:</b> Regina guerriera della tribù celtica degli Iceni. Guidò una sanguinosa ma coraggiosa ribellione contro l'occupazione dell'Impero Romano in Britannia. Pur essendo stata infine sconfitta, divenne un'eroina popolare e un simbolo intramontabile di resistenza britannica e lotta per la libertà."
    },
    {
        name: "Zenobia",
        cat: "personaggi",
        nascita: 240, morte: 274,
        lat: 34.5500, lng: 38.2800, 
        desc: "<b>Date:</b> ca. 240 d.C. – ca. 274 d.C.<br><b>Luoghi:</b> Nascita: Palmira (Siria) | Morte: Tivoli o Roma<br><br><b>Biografia:</b> Ambiziosa e colta regina dell'Impero di Palmira. Approfittando della Crisi del III secolo, si ribellò a Roma e conquistò l'Egitto e gran parte dell'Oriente romano, creando un proprio impero indipendente prima di essere sconfitta e catturata dall'imperatore Aureliano."
    },
    {
        name: "Attila",
        cat: "personaggi",
        nascita: 406, morte: 453,
        lat: 47.0000, lng: 19.0000, 
        desc: "<b>Date:</b> ca. 406 – 453<br><b>Luoghi:</b> Nascita: Pannonia | Morte: Pianura Pannonica<br><br><b>Biografia:</b> Re degli Unni, noto anche come 'Il flagello di Dio'. Creò un impero nomade che terrorizzò sia l'Impero Romano d'Oriente che quello d'Occidente. Invase i Balcani, la Gallia e l'Italia settentrionale, accelerando drammaticamente il crollo del mondo antico romano."
    },
    {
        name: "Giustiniano I",
        cat: "personaggi",
        nascita: 482, morte: 565,
        lat: 41.8000, lng: 21.0000, 
        desc: "<b>Date:</b> 11 maggio 482 – 14 novembre 565<br><b>Luoghi:</b> Nascita: Tauresio (Macedonia) | Morte: Costantinopoli<br><br><b>Biografia:</b> Uno dei più grandi imperatori bizantini. Tentò ambiziosamente di riconquistare l'Occidente perduto, riprendendo l'Italia, l'Africa e parte della Spagna. È famoso soprattutto per il 'Corpus Iuris Civilis', il monumentale riordino del diritto romano che ancora oggi fa da base al diritto civile moderno, e per aver fatto costruire la Basilica di Santa Sofia."
    },
    {
        name: "Maometto",
        cat: "personaggi",
        nascita: 570, morte: 632,
        lat: 21.4225, lng: 39.8262, 
        desc: "<b>Date:</b> 570 – 8 giugno 632<br><b>Luoghi:</b> Nascita: La Mecca | Morte: Medina<br><br><b>Biografia:</b> Profeta e fondatore dell'Islam. Unificò per la prima volta la penisola arabica sotto una singola religione monoteistica e una struttura sociopolitica coesa. Le rivelazioni da lui trasmesse formano il Corano. La sua influenza spirituale e politica diede vita a uno dei più vasti imperi e alla seconda religione del mondo."
    },
    {
        name: "Carlo Magno",
        cat: "personaggi",
        nascita: 742, morte: 814,
        lat: 50.7753, lng: 6.0839, 
        desc: "<b>Date:</b> 2 aprile 742 – 28 gennaio 814<br><b>Luoghi:</b> Nascita: Regno Franco | Morte: Aquisgrana<br><br><b>Biografia:</b> Re dei Franchi e primo Imperatore del Sacro Romano Impero. Unificò gran parte dell'Europa occidentale per la prima volta dalla caduta dell'Impero Romano. Promosse il Rinascimento carolingio, stimolando la cultura, l'educazione, le riforme religiose e legislative in tutto il continente."
    },
    {
        name: "Eleonora d'Aquitania",
        cat: "personaggi",
        nascita: 1122, morte: 1204,
        lat: 46.5800, lng: 0.3400, 
        desc: "<b>Date:</b> ca. 1122 – 1 aprile 1204<br><b>Luoghi:</b> Nascita: Poitiers (Francia) | Morte: Fontevraud (Francia)<br><br><b>Biografia:</b> Una delle donne più ricche, potenti e influenti del Medioevo. Fu prima Regina consorte di Francia e poi d'Inghilterra. Partecipò alla Seconda Crociata e fu un'importante mecenate culturale, favorendo la letteratura cavalleresca e la poesia trobadorica nelle corti europee."
    },
    {
        name: "Saladino",
        cat: "personaggi",
        nascita: 1138, morte: 1193,
        lat: 34.6100, lng: 43.6800, 
        desc: "<b>Date:</b> 1138 – 4 marzo 1193<br><b>Luoghi:</b> Nascita: Tikrit (Iraq) | Morte: Damasco (Siria)<br><br><b>Biografia:</b> Sultano d'Egitto e di Siria, fondatore della dinastia ayyubide. Celebre per aver riconquistato Gerusalemme sconfiggendo i crociati nel 1187. Fu rispettato sia nel mondo islamico che in quello cristiano europeo per il suo spiccato senso cavalleresco, la sua clemenza e la brillantezza militare."
    },
    {
        name: "Gengis Khan",
        cat: "personaggi",
        nascita: 1162, morte: 1227,
        lat: 48.0000, lng: 109.0000, 
        desc: "<b>Date:</b> ca. 1162 – 18 agosto 1227<br><b>Luoghi:</b> Nascita: Monti Hėntij (Mongolia) | Morte: Yinchuan (Cina)<br><br><b>Biografia:</b> Fondatore e Gran Khan dell'Impero Mongolo. Unificò le tribù nomadi e lanciò formidabili campagne militari creando l'impero contiguo più vasto della storia umana, esteso dalla Cina all'Europa dell'Est. Rivoluzionò le tattiche di cavalleria, incentivò le vie commerciali (Via della Seta) e impose la tolleranza religiosa."
    },
    {
        name: "Sundiata Keita",
        cat: "personaggi",
        nascita: 1190, morte: 1255,
        lat: 12.3000, lng: -8.3000, 
        desc: "<b>Date:</b> ca. 1190 – 1255<br><b>Luoghi:</b> Nascita: Niani (Guinea) | Morte: Impero del Mali<br><br><b>Biografia:</b> Principe e fondatore del leggendario Impero del Mali in Africa Occidentale. Celebrato nell'Epopea di Sundiata, superò enormi difficoltà fisiche e politiche per unificare le tribù mandingo. Stabilì una solida costituzione orale, garantì la pace e gettò le basi per le immense ricchezze d'oro del suo regno."
    },
    {
        name: "Tamerlano",
        cat: "personaggi",
        nascita: 1336, morte: 1405,
        lat: 39.0500, lng: 66.8300, 
        desc: "<b>Date:</b> 9 aprile 1336 – 18 febbraio 1405<br><b>Luoghi:</b> Nascita: Kesh (Uzbekistan) | Morte: Otrar (Kazakistan)<br><br><b>Biografia:</b> Condottiero turco-mongolo fondatore dell'Impero timuride in Persia e Asia Centrale. Genio militare invincibile e stratega spietato, condusse campagne brutali verso Russia, India e Medio Oriente. Parallelamente, fu un immenso mecenate dell'architettura e delle arti islamiche, arricchendo favolosamente la sua capitale, Samarcanda."
    },
    {
        name: "Giovanna d'Arco",
        cat: "personaggi",
        nascita: 1412, morte: 1431,
        lat: 48.4400, lng: 5.6700, 
        desc: "<b>Date:</b> 6 gennaio 1412 – 30 maggio 1431<br><b>Luoghi:</b> Nascita: Domrémy (Francia) | Morte: Rouen (Francia)<br><br><b>Biografia:</b> Eroina nazionale francese e santa. Guidata da visioni mistiche giovanili, condusse l'esercito francese alla vittoria ad Orléans rovesciando le sorti della Guerra dei Cent'Anni contro l'Inghilterra. Fu catturata dai nemici, ingiustamente processata per eresia e arsa viva a soli 19 anni."
    },
    {
        name: "Isabella I di Castiglia",
        cat: "personaggi",
        nascita: 1451, morte: 1504,
        lat: 41.0800, lng: -4.9900, 
        desc: "<b>Date:</b> 22 aprile 1451 – 26 novembre 1504<br><b>Luoghi:</b> Nascita: Madrigal de las Altas Torres (Spagna) | Morte: Medina del Campo (Spagna)<br><br><b>Biografia:</b> Regina di Castiglia. Attraverso il matrimonio con Ferdinando d'Aragona, unificò politicamente la Spagna. Nel cruciale anno 1492 completò la Reconquista scacciando i Mori, espulse gli Ebrei dai suoi regni e finanziò la storica spedizione transatlantica di Cristoforo Colombo."
    },
    {
        name: "Guru Nanak",
        cat: "personaggi",
        nascita: 1469, morte: 1539,
        lat: 31.4400, lng: 73.7100, 
        desc: "<b>Date:</b> 15 aprile 1469 – 22 settembre 1539<br><b>Luoghi:</b> Nascita: Nankana Sahib (Pakistan) | Morte: Kartarpur (Pakistan)<br><br><b>Biografia:</b> Fondatore del Sikhismo e primo dei dieci Guru Sikh. Viaggiò in lungo e in largo predicando un messaggio di eguaglianza, unità di Dio e fratellanza universale, opponendosi fortemente al sistema delle caste e ai rigidi dogmi ritualistici della sua epoca."
    },
    {
        name: "Babur",
        cat: "personaggi",
        nascita: 1483, morte: 1530,
        lat: 40.7800, lng: 72.3400, 
        desc: "<b>Date:</b> 14 febbraio 1483 – 26 dicembre 1530<br><b>Luoghi:</b> Nascita: Andijan (Uzbekistan) | Morte: Agra (India)<br><br><b>Biografia:</b> Condottiero turco-mongolo e fondatore della potente dinastia Moghul nel subcontinente indiano. Discendente di Tamerlano e Gengis Khan, sfruttò le armi da fuoco e brillanti tattiche campali per sconfiggere i regni indiani e gettare le basi di un impero fiorente per arte, cultura e architettura."
    },
    {
        name: "Martin Lutero",
        cat: "personaggi",
        nascita: 1483, morte: 1546,
        lat: 51.5200, lng: 11.5400, 
        desc: "<b>Date:</b> 10 novembre 1483 – 18 febbraio 1546<br><b>Luoghi:</b> Nascita: Eisleben (Germania) | Morte: Eisleben (Germania)<br><br><b>Biografia:</b> Teologo e monaco tedesco. Affiggendo le sue celebri 95 Tesi contro la vendita delle indulgenze, innescò la Riforma Protestante. Tradusse la Bibbia in tedesco, rendendola accessibile al popolo, spezzando per sempre l'unità religiosa dell'Europa e stimolando profondi cambiamenti politici e sociali."
    },
    {
        name: "Hernán Cortés",
        cat: "personaggi",
        nascita: 1485, morte: 1547,
        lat: 38.9600, lng: -5.9500, 
        desc: "<b>Date:</b> 1485 – 2 dicembre 1547<br><b>Luoghi:</b> Nascita: Medellín (Spagna) | Morte: Castilleja de la Cuesta (Spagna)<br><br><b>Biografia:</b> Spietato e astuto conquistador spagnolo. Guidò una audace spedizione che, alleandosi con le tribù locali ostili agli Aztechi, portò alla caduta del vasto e potente Impero Azteco di Montezuma. Pose così gran parte del Messico sotto il dominio della Corona Spagnola, avviando la colonizzazione delle Americhe."
    },
    {
        name: "Solimano il Magnifico",
        cat: "personaggi",
        nascita: 1494, morte: 1566,
        lat: 41.0000, lng: 39.7300, 
        desc: "<b>Date:</b> 6 novembre 1494 – 6 settembre 1566<br><b>Luoghi:</b> Nascita: Trebisonda (Impero Ottomano) | Morte: Szigetvár (Ungheria)<br><br><b>Biografia:</b> Decimo Sultano dell'Impero Ottomano. Sotto il suo regno, l'impero visse l'apice del suo potere militare, politico, economico e culturale. Riformò profondamente il sistema giudiziario, conquistò gran parte dell'Europa orientale fino ad assediare Vienna, e dominò il Mediterraneo e il Nord Africa."
    },
    {
        name: "Elisabetta I d'Inghilterra",
        cat: "personaggi",
        nascita: 1533, morte: 1603,
        lat: 51.4800, lng: 0.0000, 
        desc: "<b>Date:</b> 7 settembre 1533 – 24 marzo 1603<br><b>Luoghi:</b> Nascita: Greenwich (Inghilterra) | Morte: Richmond (Inghilterra)<br><br><b>Biografia:</b> La 'Regina Vergine', ultima sovrana della dinastia Tudor. Restaurò il protestantesimo, guidò l'Inghilterra alla gloriosa vittoria contro l'Invincibile Armata spagnola e incoraggiò l'esplorazione marittima. Il suo lungo regno, l'Età Elisabettiana, fu un'epoca d'oro per il teatro, la letteratura (come Shakespeare) e il potere navale inglese."
    },
    {
        name: "Tokugawa Ieyasu",
        cat: "personaggi",
        nascita: 1543, morte: 1616,
        lat: 34.9500, lng: 137.1600, 
        desc: "<b>Date:</b> 31 gennaio 1543 – 1 giugno 1616<br><b>Luoghi:</b> Nascita: Castello di Okazaki (Giappone) | Morte: Castello di Sunpu (Giappone)<br><br><b>Biografia:</b> Brillante e paziente daimyō che portò a termine l'unificazione del Giappone. Dopo aver trionfato nella battaglia di Sekigahara nel 1600, fu nominato Shogun, istituendo lo shogunato Tokugawa che assicurò al Giappone oltre 250 anni di pace, isolamento e stabilità interna (il periodo Edo)."
    },
    {
        name: "Yi Sun-sin",
        cat: "personaggi",
        nascita: 1545, morte: 1598,
        lat: 37.5600, lng: 126.9700, 
        desc: "<b>Date:</b> 28 aprile 1545 – 16 dicembre 1598<br><b>Luoghi:</b> Nascita: Hanseong (Corea) | Morte: Stretto di Noryang (Corea)<br><br><b>Biografia:</b> Straordinario ammiraglio coreano della dinastia Joseon. Imbattuto in battaglia, respinse le devastanti invasioni giapponesi del XVI secolo grazie alle sue geniali tattiche navali e all'invenzione delle celebri 'Navi Testuggine' corazzate. Perse la vita eroicamente nell'ultima decisiva battaglia di Noryang."
    },
    {
        name: "Luigi XIV (Re Sole)",
        cat: "personaggi",
        nascita: 1638, morte: 1715,
        lat: 48.8900, lng: 2.0900, 
        desc: "<b>Date:</b> 5 settembre 1638 – 1 settembre 1715<br><b>Luoghi:</b> Nascita: Saint-Germain-en-Laye (Francia) | Morte: Versailles (Francia)<br><br><b>Biografia:</b> Re di Francia per oltre 72 anni, l'epitome dell'assolutismo monarchico in Europa ('Lo Stato sono io'). Centralizzò il potere costruendo la fastosa Reggia di Versailles per controllare la nobiltà. Promosse le arti e la cultura, ma condusse numerose guerre che dissanguarono le finanze statali."
    },
    {
        name: "Federico il Grande (Federico II)",
        cat: "personaggi",
        nascita: 1712, morte: 1786,
        lat: 52.5200, lng: 13.4000, 
        desc: "<b>Date:</b> 24 gennaio 1712 – 17 agosto 1786<br><b>Luoghi:</b> Nascita: Berlino (Prussia) | Morte: Potsdam (Prussia)<br><br><b>Biografia:</b> Re di Prussia ed eccezionale esponente del 'dispotismo illuminato'. Modernizzò la burocrazia, promosse la tolleranza religiosa e le arti. Sfruttando un formidabile esercito e una mente strategica brillante, vinse la Guerra dei Sette Anni espandendo i territori prussiani ed elevando la nazione a grande potenza europea."
    },
    {
        name: "George Washington",
        cat: "personaggi",
        nascita: 1732, morte: 1799,
        lat: 38.1900, lng: -76.9300, 
        desc: "<b>Date:</b> 22 febbraio 1732 – 14 dicembre 1799<br><b>Luoghi:</b> Nascita: Popes Creek (Virginia) | Morte: Mount Vernon (Virginia)<br><br><b>Biografia:</b> Padre Fondatore e primo Presidente degli Stati Uniti d'America. Come Comandante dell'Esercito Continentale guidò le colonie americane alla vittoria contro la Gran Bretagna nella Guerra d'Indipendenza. Presiedette alla stesura della Costituzione americana e stabilì le fondamentali convenzioni per i futuri presidenti."
    },
    {
        name: "Olaudah Equiano",
        cat: "personaggi",
        nascita: 1745, morte: 1797,
        lat: 5.9500, lng: 6.2200, 
        desc: "<b>Date:</b> ca. 1745 – 31 marzo 1797<br><b>Luoghi:</b> Nascita: Essaka (Nigeria) | Morte: Londra (Regno Unito)<br><br><b>Biografia:</b> Scrittore e attivista abolizionista africano. Catturato da bambino e venduto come schiavo, riuscì a comprare la propria libertà. La sua intensa e cruda autobiografia divenne un best-seller internazionale e giocò un ruolo fondamentale nel galvanizzare l'opinione pubblica britannica contro la tratta transatlantica degli schiavi."
    },
    {
        name: "Maximilien de Robespierre",
        cat: "personaggi",
        nascita: 1758, morte: 1794,
        lat: 50.2900, lng: 2.7700, 
        desc: "<b>Date:</b> 6 maggio 1758 – 28 luglio 1794<br><b>Luoghi:</b> Nascita: Arras (Francia) | Morte: Parigi (Francia)<br><br><b>Biografia:</b> Avvocato e politico francese, tra i principali architetti della Rivoluzione Francese. Soprannominato 'L'Incorruttibile', difese l'uguaglianza, i diritti civili e l'abolizione della schiavitù. Successivamente, alla guida del Comitato di Salute Pubblica, orchestrò il brutale periodo del 'Terrore', finendo per essere decapitato dalla sua stessa fazione."
    },
    {
        name: "Napoleone Bonaparte",
        cat: "personaggi",
        nascita: 1769, morte: 1821,
        lat: 41.9200, lng: 8.7300, 
        desc: "<b>Date:</b> 15 agosto 1769 – 5 maggio 1821<br><b>Luoghi:</b> Nascita: Ajaccio (Corsica) | Morte: Sant'Elena (Oceano Atlantico)<br><br><b>Biografia:</b> Generale rivoluzionario e successivamente Imperatore dei Francesi. Considerato uno dei massimi geni militari della storia, conquistò gran parte dell'Europa tra la fine del XVIII e l'inizio del XIX secolo. Promulgò il Codice Napoleonico, che esportò riforme civili ed egualitarie, ponendo fine alle strutture feudali in molti paesi europei."
    },
    {
        name: "Simón Bolívar",
        cat: "personaggi",
        nascita: 1783, morte: 1830,
        lat: 10.4800, lng: -66.9000, 
        desc: "<b>Date:</b> 24 luglio 1783 – 17 dicembre 1830<br><b>Luoghi:</b> Nascita: Caracas (Venezuela) | Morte: Santa Marta (Colombia)<br><br><b>Biografia:</b> Soprannominato 'El Libertador', fu il grande leader politico e militare del Sud America. Condusse una feroce lotta armata per l'emancipazione dall'Impero Spagnolo, contribuendo in maniera determinante all'indipendenza di Venezuela, Colombia, Ecuador, Perù e Bolivia (che porta il suo nome)."
    },
    {
        name: "Maria Quitéria",
        cat: "personaggi",
        nascita: 1792, morte: 1853,
        lat: -12.2600, lng: -38.9600, 
        desc: "<b>Date:</b> 27 luglio 1792 – 21 agosto 1853<br><b>Luoghi:</b> Nascita: Feira de Santana (Brasile) | Morte: Salvador (Brasile)<br><br><b>Biografia:</b> Eroina nazionale dell'indipendenza brasiliana. Contro il volere del padre, si tagliò i capelli e si finse uomo per arruolarsi nell'esercito. Combatté con incredibile coraggio contro le truppe portoghesi in diverse battaglie. Anche dopo essere stata scoperta, fu autorizzata a combattere e in seguito decorata dall'Imperatore per il suo valore."
    },
    {
        name: "Giuseppe Garibaldi",
        cat: "personaggi",
        nascita: 1807, morte: 1882,
        lat: 43.7000, lng: 7.2600, 
        desc: "<b>Date:</b> 4 luglio 1807 – 2 giugno 1882<br><b>Luoghi:</b> Naccita: Nizza (Impero Francese) | Morte: Caprera (Italia)<br><br><b>Biografia:</b> Generale, patriota e condottiero italiano. Soprannominato 'l'Eroe dei due mondi' per le sue imprese militari in Sud America e in Europa. La sua gloriosa e audace Spedizione dei Mille fu l'evento militare decisivo che portò all'Unità d'Italia."
    },
    {
        name: "Karl Marx",
        cat: "personaggi",
        nascita: 1818, morte: 1883,
        lat: 49.7500, lng: 6.6400, 
        desc: "<b>Date:</b> 5 maggio 1818 – 14 marzo 1883<br><b>Luoghi:</b> Nascita: Treviri (Germania) | Morte: Londra (Regno Unito)<br><br><b>Biografia:</b> Filosofo, economista e teorico politico tedesco. Insieme a Friedrich Engels scrisse 'Il Manifesto del Partito Comunista'. La sua feroce critica al capitalismo e le sue teorie sulla lotta di classe hanno gettato le basi per il pensiero socialista e comunista, cambiando il corso politico del XX secolo."
    }
];

const databaseEruzioni = [
    {
        name: "Eruzione dell'Etna del 122 a.C.",
        cat: "natura",
        year: -122,
        lat: 37.7510, lng: 14.9934,
        desc: "<b>Durata:</b> 122 a.C. - 121 a.C.<br><b>Aree colpite:</b> Catania e intera area etnea. Causò gravissimi danni a Catania, tanto che i romani esentarono la città dalle tasse per 10 anni."
    },
    {
        name: "Eruzione dell'Etna del 1669",
        cat: "natura",
        year: 1669,
        lat: 37.7510, lng: 14.9934,
        desc: "<b>Durata:</b> 8 marzo - 11 luglio 1669<br><b>Aree colpite:</b> Nicolosi, Belpasso, San Pietro Clarenza, Camporotondo, Misterbianco, Mascalucia, Gravina, Catania. Una delle eruzioni più distruttive in epoca storica: la lava raggiunse il mare e circondò il Castello Ursino."
    },
    {
        name: "Eruzione dell'Etna del 1792-1793",
        cat: "natura",
        year: 1792,
        lat: 37.7510, lng: 14.9934,
        desc: "<b>Durata:</b> marzo 1792 - maggio 1793<br><b>Aree colpite:</b> Zafferana Etnea. La lava minacciò da vicino l'abitato per lunghi mesi."
    },
    {
        name: "Eruzione dell'Etna del 1800",
        cat: "natura",
        year: 1800,
        lat: 37.7510, lng: 14.9934,
        desc: "<b>Data inizio:</b> 25 febbraio 1800<br>Attività parossistica sommitale con fortes boati ed emissione di cenere."
    },
    {
        name: "Eruzione dell'Etna del 1832",
        cat: "natura",
        year: 1832,
        lat: 37.7510, lng: 14.9934,
        desc: "<b>Data inizio:</b> 31 ottobre 1832<br><b>Aree colpite:</b> Bronte. Il braccio lavico si diresse minacciosamente verso la cittadina di Bronte."
    },
    {
        name: "Eruzione dell'Etna del 1843",
        cat: "natura",
        year: 1843,
        lat: 37.7510, lng: 14.9934,
        desc: "<b>Durata:</b> 17 novembre - 27 novembre 1843<br><b>Aree colpite:</b> Bronte. Ricordata anche per una grave esplosione freatica che causò diverse vittime tra i coloni."
    },
    {
        name: "Eruzione dell'Etna del 1852",
        cat: "natura",
        year: 1852,
        lat: 37.7510, lng: 14.9934,
        desc: "<b>Durata:</b> 21 agosto 1852 - 27 maggio 1853<br><b>Aree colpite:</b> Milo, Zafferana Etnea. Grande colata che riversò enormi volumi di lava nella Valle del Bove."
    },
    {
        name: "Eruzione dell'Etna del 1865",
        cat: "natura",
        year: 1865,
        lat: 37.7510, lng: 14.9934,
        desc: "<b>Durata:</b> 29 gennaio - giugno 1865<br><b>Aree colpite:</b> Piedimonte Etneo, Linguaglossa, Mascali. Portò alla formatione dei Monti Sartorius sul versante nord-est."
    },
    {
        name: "Eruzione dell'Etna del 1879",
        cat: "natura",
        year: 1879,
        lat: 37.7510, lng: 14.9934,
        desc: "<b>Data inizio:</b> 26 maggio 1879<br><b>Aree colpite:</b> Biancavilla, Castiglione di Sicilia, Mojo Alcantara. Eruzione bilaterale che colpì contemporaneamente due versanti opposti."
    },
    {
        name: "Eruzione dell'Etna del 1899",
        cat: "natura",
        year: 1899,
        lat: 37.7510, lng: 14.9934,
        desc: "<b>Durata:</b> 19 luglio - 5 agosto 1899<br>Forte attività esplosiva sommitale concentrata al Cratere Centrale."
    },
    {
        name: "Eruzione dell'Etna del 1910",
        cat: "natura",
        year: 1910,
        lat: 37.7510, lng: 14.9934,
        desc: "<b>Durata:</b> 23 marzo - 18 aprile 1910<br><b>Aree colpite:</b> Belpasso, Nicolosi. Apertura di una frattura sul versante sud con forte sismicità."
    },
    {
        name: "Eruzione dell'Etna del 1911",
        cat: "natura",
        year: 1911,
        lat: 37.7510, lng: 14.9934,
        desc: "<b>Durata:</b> 9/10 settembre - 22 settembre 1911<br><b>Aree colpite:</b> Linguaglossa, Castiglione di Sicilia. Tagliò la ferrovia Circumetnea e minacciò il corso del fiume Alcantara."
    },
    {
        name: "Eruzione dell'Etna del 1923",
        cat: "natura",
        year: 1923,
        lat: 37.7510, lng: 14.9934,
        desc: "<b>Durata:</b> 16 giugno - 18 luglio 1923<br><b>Aree colpite:</b> Castiglione di Sicilia, Linguaglossa. Distrusse la stazione ferroviaria di Cerro e diverse case coloniche."
    },
    {
        name: "Eruzione dell'Etna del 1928",
        cat: "natura",
        year: 1928,
        lat: 37.7510, lng: 14.9934,
        desc: "<b>Durata:</b> 2 novembre - 20 novembre 1928<br><b>Aree colpite:</b> Mascali. L'eruzione più tragica del XX secolo: la colata lavica seppellì interamente l'abitato di Mascali, risparmiando solo una piccola frazione."
    },
    {
        name: "Eruzione dell'Etna del 1947",
        cat: "natura",
        year: 1947,
        lat: 37.7510, lng: 14.9934,
        desc: "<b>Durata:</b> 24 febbraio - 8 marzo 1947<br><b>Aree colpite:</b> Castiglione di Sicilia, Randazzo. Apertura di bocche a bassa quota sul versante nord."
    },
    {
        name: "Eruzione dell'Etna del 1950-51",
        cat: "natura",
        year: 1950,
        lat: 37.7510, lng: 14.9934,
        desc: "<b>Durata:</b> 25 novembre 1950 - 2 dicembre 1951<br><b>Aree colpite:</b> Milo, Zafferana Etnea. Una delle eruzioni più lunghe del secolo, durata ben 372 giorni."
    },
    {
        name: "Eruzione dell'Etna del 1971",
        cat: "natura",
        year: 1971,
        lat: 37.7510, lng: 14.9934,
        desc: "<b>Durata:</b> 5 aprile - 12 giugno 1971<br><b>Aree colpite:</b> Milo. Distrusse l'Osservatorio Vulcanologico Vulcaniano e la funivia dell'Etna."
    },
    {
        name: "Eruzione dell'Etna del 1981",
        cat: "natura",
        year: 1981,
        lat: 37.7510, lng: 14.9934,
        desc: "<b>Durata:</b> 17 marzo - 23 marzo 1981<br><b>Aree colpite:</b> Randazzo. Colata spaventosamente rapida che sfiorò la città di Randazzo e interruppe le linee di comunicazione."
    },
    {
        name: "Eruzione dell'Etna del 1983",
        cat: "natura",
        year: 1983,
        lat: 37.7510, lng: 14.9934,
        desc: "<b>Durata:</b> 28 marzo - 6 agosto 1983<br><b>Aree colpite:</b> Nicolosi, Belpasso, Paternò, Adrano. Famosa per essere stata la prima eruzione della storia in cui si tentarono (con successo parziale) deviazioni artificiali del flusso lavico tramite esplosivi."
    },
    {
        name: "Eruzione dell'Etna del 1991-1993",
        cat: "natura",
        year: 1991,
        lat: 37.7510, lng: 14.9934,
        desc: "<b>Durata:</b> 14 dicembre 1991 - 30 marzo 1993<br><b>Aree colpite:</b> Zafferana Etnea. Imponente eruzione durata ben 473 giorni; l'abitato di Zafferana fu salvato in extremis grazie all'intervento dei militari e all'operazione 'Canale d'Alba'."
    },
    {
        name: "Eruzione dell'Etna del 2001",
        cat: "natura",
        year: 2001,
        lat: 37.7510, lng: 14.9934,
        desc: "<b>Durata:</b> 17 luglio - 10 agosto 2001<br><b>Aree colpite:</b> Nicolosi, area etnea. Intensa attività sismica ed eruttiva sul versante sud, con danni alle strutture turistiche del Rifugio Sapienza."
    },
    {
        name: "Eruzione dell'Etna del 2002",
        cat: "natura",
        year: 2002,
        lat: 37.7510, lng: 14.9934,
        desc: "<b>Durata:</b> 27 ottobre 2002 - 29 gennaio 2003<br><b>Aree colpite:</b> Linguaglossa, Nicolosi, Santa Venerina, Trecastagni. Definita l'eruzione perfetta per la simultaneità dei fenomeni sui versanti Nord e Sud. Distrutti i complessi turistici di Piano Provenzana."
    },
    {
        name: "Eruzione dell'Etna del 2004-2005",
        cat: "natura",
        year: 2004,
        lat: 37.7510, lng: 14.9934,
        desc: "<b>Durata:</b> 7 settembre 2004 - 8 marzo 2005<br><b>Aree colpite:</b> Versante est. Eruzione prevalentemente effusiva silenziosa dentro la Valle del Bove, senza particolari pericoli per i centri abitati."
    },
    {
        name: "Eruzione dell'Etna del 2007-2009",
        cat: "natura",
        year: 2007,
        lat: 37.7510, lng: 14.9934,
        desc: "<b>Durata:</b> 4 settembre 2007 - 6 luglio 2009<br><b>Aree colpite:</b> Giarre, Linguaglossa, Randazzo, Francavilla, Castiglione di Sicilia. Caratterizzata da ripetuti ed spettacolari episodi di fontane di lava dal Cratere di Sud-Est."
    },
    {
        name: "Eruzione del Laki del 1783",
        cat: "natura",
        year: 1783,
        lat: 64.0640, lng: -18.2261,
        desc: "<b>Durata:</b> 8 giugno 1783 - 7 febbraio 1784<br>Eruzione fissurale devastante in Islanda che rilasciò enormi quantità di gas tossici e anidride solforosa, causando una gravissima carestia sull'isola e alterazioni climatiche severe in tutta Europa."
    },
    {
        name: "Eruzione del Monte Pelée del 1902",
        cat: "natura",
        year: 1902,
        lat: 14.8094, lng: -61.1664,
        desc: "<b>Durata:</b> 23 aprile 1902 - 5 ottobre 1905<br>Una delle eruzioni più letali del XX secolo. Distrusse completamente la città di Saint-Pierre, in Martinica, a causa di una devastante nube ardente (colata piroclastica) che provocò circa 30.000 vittime."
    },
    {
        name: "Eruzione del Monte Huaynaputina del 1600",
        cat: "natura",
        year: 1600,
        lat: -16.6156, lng: -70.8497,
        desc: "<b>Durata:</b> 19 febbraio 1600 - 15 marzo 1600<br>La più grande eruzione vulcanica registrata nella storia del Sud America (Perù). Causò un abbassamento globale delle temperature con conseguenti carestie severe in tutto il mondo, inclusa la Russia."
    },
    {
        name: "Eruzione del Nevado del Ruiz del 1985",
        cat: "natura",
        year: 1985,
        lat: 4.8926, lng: -75.3238,
        desc: "<b>Durata:</b> 11 settembre 1985 - 14 novembre 1985<br>Famosa per la tragica distruzione della città di Armero in Colombia. Il calore dell'eruzione sciolse i ghiacciai sommitali, generando un massiccio lahar (colata di fango) che causò oltre 20.000 morti."
    },
    {
        name: "Eruzione del Monte Tambora del 1815",
        cat: "natura",
        year: 1815,
        lat: -8.2479, lng: 117.9911,
        desc: "<b>Durata:</b> 5 aprile 1815 - 15 luglio 1815<br>Una delle eruzioni più violente della storia recente, responsabile del cambiamento climatico globale che causò il famoso 'anno senza estate' nel 1816."
    },
    {
        name: "Eruzione Minoica di Thera del 1600 a.C.",
        cat: "natura",
        year: -1600,
        lat: 36.4166, lng: 25.4324,
        desc: "<b>Data:</b> 1600 a.C.<br>Catastrofica eruzione pliniana che devastò l'isola di Santorini, seppellendo l'insediamento di Akrotiri e influenzando profondamente la civiltà minoica."
    },
    {
        name: "Eruzione del Samalas del 1257",
        cat: "natura",
        year: 1257,
        lat: -8.4194, lng: 116.4522,
        desc: "<b>Durata:</b> primavera-estate del 1257 - autunno del 1257<br>Eruzione colossale sull'isola di Lombok; immise una quantità enorme di gas solforati nell'atmosfera, causando un severo raffreddamento globale nel Medioevo."
    },
    {
        name: "Eruzione del Krakatoa del 1883",
        cat: "naturale",
        year: 1883,
        lat: -6.1020, lng: 105.4230,
        desc: "<b>Durata:</b> 20 maggio 1883 - 21 ottobre 1883<br>Eruzione celebre per le spaventose detonazioni udibili a migliaia di chilometri di distanza e per gli immensi tsunami generati nello stretto della Sonda."
    },
    {
        name: "Eruzione del Monte Pinatubo del 1991",
        cat: "natura",
        year: 1991,
        lat: 15.1300, lng: 120.3500,
        desc: "<b>Durata:</b> 2 aprile 1991 - 2 settembre 1991<br>La seconda eruzione vulcanica più grande del XX secolo, capace di generare enormi flussi piroclastici e una nube stratosferica che abbassò le temperature globali."
    }
];
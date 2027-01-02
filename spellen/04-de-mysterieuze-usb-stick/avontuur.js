const avontuur={
  "intro": "Tussen de koffie en de kassa ligt een zilveren USB-stick met het woord Cijfers. Van wie is die? Los het op zonder de stick aan te sluiten.",
  "einde": "De examenmedewerker tekent voor ontvangst. Op de stick staat nog steeds een raadsel. Wat erop staat, gaat ons niets aan.",
  "finale": [
    10,
    1
  ],
  "kamers": [
    {
      "naam": "Koffiebar",
      "wie": "sAArtje",
      "zin": "Ik vond hem bij de suiker. Moet ik even kijken welke bestanden erop staan?",
      "react": "Mijn koffie mag in de machine. Die stick blijft eruit.",
      "plek": [
        [
          "de USB-stick",
          "Een blauwe ring, het woord Cijfers en een kras over het nummer. Alleen de laatste cijfers 41 zijn leesbaar.",
          478,
          267,
          162,
          130
        ],
        [
          "de kassa",
          "Een bon van de bar geeft de vindplaats B4 en de tijd 08.15 uur.",
          753,
          196,
          162,
          130
        ],
        [
          "de koffiemachine",
          "Op de knop voor sterke koffie staat een kleine halter.",
          116,
          165,
          162,
          130
        ]
      ],
      "doel": "Onderzoek de USB-stick",
      "soort": "keus",
      "vraag": "Wat is een veilige eerste stap?",
      "opties": [
        "Open één bestand",
        "Noteer de vondst en meld die",
        "Test de stick thuis"
      ],
      "goed": "1",
      "hint": "De buitenkant geeft al informatie.",
      "uitkomst": "De stick is om 08.15 uur bij B4 gevonden en blijft los."
    },
    {
      "naam": "Gevonden spullen",
      "wie": "sAArtje",
      "zin": "Op mijn formulier past de tijd alleen in vier vakjes.",
      "react": "Voor de acht is nog plek voor een nul.",
      "plek": [
        [
          "het register",
          "Regel voor de vondst bij B4. Tijd in twee cijfers voor het uur en twee voor de minuten.",
          411,
          236,
          162,
          130
        ],
        [
          "de kluis",
          "De innamebon vermeldt kwart over acht in de ochtend. De stick is veilig opgeborgen.",
          764,
          215,
          162,
          130
        ],
        [
          "de potjes",
          "Zevenenveertig knopen. Niemand heeft ooit een jas opgeëist.",
          50,
          217,
          162,
          130
        ]
      ],
      "doel": "Onderzoek het register",
      "soort": "code",
      "vraag": "Welke tijd vul je in bij B4?",
      "opties": [],
      "goed": "0815",
      "hint": "Gebruik twee cijfers voor het uur en daarna de minuten.",
      "uitkomst": "De vondst is geregistreerd en veilig opgeborgen."
    },
    {
      "naam": "Ontwerpatelier",
      "wie": "sAArtje",
      "zin": "Hier maken ze de gekleurde ringen. Ik zie er precies zo eentje!",
      "react": "De vorm klopt. Nu de cijfers nog.",
      "plek": [
        [
          "de rode ring",
          "Media heeft U-014 met een rode ring. Techniek heeft U-104 met een blauwe ring.",
          436,
          272,
          162,
          130
        ],
        [
          "de tekentafel",
          "De tekening voor het examenbureau toont een blauwe ring met nummer U-041. Onze vondst eindigt op 41.",
          130,
          144,
          162,
          130
        ],
        [
          "de 3D-printer",
          "De printer maakt een reserveonderdeel voor zichzelf. Handig.",
          753,
          151,
          162,
          130
        ]
      ],
      "doel": "Onderzoek de rode ring",
      "soort": "keus",
      "vraag": "Welke registratie past bij beide kenmerken?",
      "opties": [
        "U-104",
        "U-014",
        "U-041"
      ],
      "goed": "2",
      "hint": "Controleer de laatste twee cijfers én de kleur.",
      "uitkomst": "Alleen U-041 past bij de blauwe ring en het nummer."
    },
    {
      "naam": "Examenbureau",
      "wie": "sAArtje",
      "zin": "Iemand aan de deur roept dat de stick van hem is.",
      "react": "Een luide stem is geen legitimatiebewijs.",
      "plek": [
        [
          "de map",
          "In de inventaris staat U-041 op naam van het examenbureau. Alleen de aangewezen beheerder mag hem ophalen.",
          136,
          208,
          162,
          130
        ],
        [
          "de envelop",
          "In de vermissingsmelding staan een blauwe ring en een kras over het nummer. Controleer bij afgifte de personeelspas.",
          461,
          260,
          162,
          130
        ],
        [
          "de stempel",
          "Deze stempel is afgekeurd. Er staat goedgekeurt op.",
          742,
          212,
          162,
          130
        ]
      ],
      "doel": "Onderzoek de map",
      "soort": "meer",
      "vraag": "Wat controleer je vóór afgifte?",
      "opties": [
        "De bevoegdheid van de ophaler",
        "De inhoud van de stick",
        "De identiteit van de ophaler"
      ],
      "goed": "02",
      "hint": "Wie staat er voor je en mag die de stick meenemen?",
      "uitkomst": "De pas en de bevoegdheid van de beheerder zijn gecontroleerd."
    },
    {
      "naam": "Uitgiftebalie",
      "wie": "sAArtje",
      "zin": "De beheerder staat klaar. Kan ik het dossier al sluiten?",
      "react": "Eerst wil ik weten waar die stick straks is.",
      "plek": [
        [
          "het kistje",
          "De beheerder controleert bij overdracht de verzegeling. De stick blijft in het zakje.",
          111,
          241,
          162,
          130
        ],
        [
          "het formulierenbakje",
          "Eerst de overdracht, dan een handtekening met tijdstip. Pas daarna mag het dossier dicht.",
          444,
          236,
          162,
          130
        ],
        [
          "de pen",
          "Een pen aan een ketting. Daar is kennelijk ook ooit een zaak over geweest.",
          728,
          215,
          162,
          130
        ]
      ],
      "doel": "Onderzoek het kistje",
      "soort": "rij",
      "vraag": "Zet de laatste stappen op volgorde.",
      "opties": [
        "Sluit de melding",
        "Draag het zakje over",
        "Laat tekenen met tijdstip"
      ],
      "goed": "120",
      "hint": "De beheerder tekent voor iets dat al ontvangen is.",
      "uitkomst": "De beheerder tekent voor ontvangst en de melding is gesloten."
    }
  ]
};

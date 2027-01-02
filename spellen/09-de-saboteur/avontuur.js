const avontuur={
  "intro": "Drie dagen achter elkaar valt tijdens een voorstelling het scherm uit. De toneelgroep verdenkt een saboteur. Vind het bewijs vóór de première.",
  "einde": "De saboteur bleek een oude pauzeregel. De technicus krijgt applaus en de hoofdverdachte mag gewoon de hoofdrol spelen.",
  "finale": [
    11,
    2
  ],
  "kamers": [
    {
      "naam": "Schouwburg",
      "wie": "ReporterAA",
      "zin": "Het doek wordt zwart, maar op de laptop gaat de voorstelling gewoon door.",
      "react": "Als dit toneel is, wil ik de regieaanwijzingen zien.",
      "plek": [
        [
          "het scherm",
          "Op maandag, dinsdag en woensdag viel alleen de projectie weg. De laptop bleef beeld geven.",
          494,
          117,
          162,
          130
        ],
        [
          "de wandklok",
          "Het beeld verdween elke keer om 12.00 uur en kwam om 12.15 uur vanzelf terug.",
          102,
          51,
          162,
          130
        ],
        [
          "de lessenaar",
          "De souffleur heeft hier één tekst achtergelaten. Zeg iets!",
          750,
          181,
          162,
          130
        ]
      ],
      "doel": "Onderzoek het scherm",
      "soort": "code",
      "vraag": "Hoeveel minuten duurde elke onderbreking?",
      "opties": [],
      "goed": "15",
      "hint": "Vergelijk twaalf uur met kwart over twaalf.",
      "uitkomst": "Alleen de projectie valt dagelijks precies een kwartier weg."
    },
    {
      "naam": "Lichtbrug",
      "wie": "ReporterAA",
      "zin": "De technicus trok volgens een leerling aan de kabels.",
      "react": "Wat deed de installatie zelf op dat moment?",
      "plek": [
        [
          "de monitor",
          "Het log vermeldt om twaalf uur een automatisch commando voor zwart beeld. Bron is de tijdklok.",
          770,
          139,
          162,
          130
        ],
        [
          "de kabelhaspels",
          "De verbinding bleef actief. Er is geen signaalverlies geregistreerd en de stekkers zitten vast.",
          58,
          153,
          162,
          130
        ],
        [
          "de lichttafel",
          "Knop twaalf laat één spot heel dramatisch naar de uitgang wijzen.",
          386,
          208,
          162,
          130
        ]
      ],
      "doel": "Onderzoek de monitor",
      "soort": "keus",
      "vraag": "Wat onderzoek je als eerste verder?",
      "opties": [
        "De automatische planning",
        "De leerling op de eerste rij",
        "De laptopaccu"
      ],
      "goed": "0",
      "hint": "Het log noemt de bron van het commando.",
      "uitkomst": "De tijdklok stuurt het commando voor zwart beeld."
    },
    {
      "naam": "Planbureau",
      "wie": "ReporterAA",
      "zin": "De lessen zijn sinds maandag twintig minuten langer. De pauze begint nu later.",
      "react": "Iemand moet dat ook aan de tijdklok vertellen.",
      "plek": [
        [
          "de kalender",
          "Nieuw rooster vanaf maandag. De voorstelling eindigt om 12.20 uur. De pauze duurt daarna vijftien minuten.",
          467,
          106,
          162,
          130
        ],
        [
          "de ordners",
          "In het oude schema liep de pauze van 12.00 tot 12.15 uur. Dat schema staat nog in de installatie.",
          133,
          224,
          162,
          130
        ],
        [
          "de telefoon",
          "Het antwoordapparaat heeft pauze tot gisteren.",
          759,
          222,
          162,
          130
        ]
      ],
      "doel": "Onderzoek de kalender",
      "soort": "meer",
      "vraag": "Welke tijden horen nu bij de pauze?",
      "opties": [
        "12.00 uur",
        "12.20 uur",
        "12.35 uur"
      ],
      "goed": "12",
      "hint": "Tel een kwartier bij het nieuwe begintijdstip.",
      "uitkomst": "De installatie gebruikt nog de pauze van het oude rooster."
    },
    {
      "naam": "Achter de coulissen",
      "wie": "ReporterAA",
      "zin": "Ik heb de beheerder aan de lijn. Ze vraagt om een voorstel.",
      "react": "Laat haar de oude instelling bewaren. Dan kunnen we altijd terug.",
      "plek": [
        [
          "de regielaptop",
          "Alleen de beheerder mag de tijdklok wijzigen. Zij wil eerst het oude schema opslaan en daarna de nieuwe pauze instellen.",
          736,
          200,
          162,
          130
        ],
        [
          "de maskers",
          "Onder het masker ligt het testplan. Controleer na de wijziging zowel het oude als het nieuwe tijdstip.",
          380,
          94,
          162,
          130
        ],
        [
          "de touwen",
          "Aan dit touw hangt een bordje. Niet trekken. Mijn nieuwsgierigheid is enorm.",
          83,
          144,
          162,
          130
        ]
      ],
      "doel": "Onderzoek de regielaptop",
      "soort": "rij",
      "vraag": "Welke volgorde spreek je met de beheerder af?",
      "opties": [
        "Test beide tijdstippen",
        "Bewaar het oude schema",
        "Stel de nieuwe pauze in"
      ],
      "goed": "120",
      "hint": "Maak eerst terugzetten mogelijk. Test als laatste.",
      "uitkomst": "De beheerder bewaart de oude planning en past de pauze aan."
    },
    {
      "naam": "Première",
      "wie": "ReporterAA",
      "zin": "Het is twaalf uur. Ik zie nog steeds beeld! Is de zaak nu opgelost?",
      "react": "We wachten nog even. De pauze moet ook weer eindigen.",
      "plek": [
        [
          "het blauwe scherm",
          "Bij de test blijft het beeld om twaalf uur zichtbaar. Om 12.20 uur schakelt de pauze in.",
          436,
          63,
          162,
          130
        ],
        [
          "het spreekgestoelte",
          "De opname bevestigt dat de projectie om 12.35 uur terugkeert. Er zijn geen handmatige ingrepen geregistreerd.",
          453,
          224,
          162,
          130
        ],
        [
          "de bloemen",
          "Op het kaartje staat voor de stille kracht. De tijdklok bloost.",
          784,
          189,
          162,
          130
        ]
      ],
      "doel": "Onderzoek het blauwe scherm",
      "soort": "keus",
      "vraag": "Wat schrijf je in het eindrapport?",
      "opties": [
        "De technicus trok een kabel los",
        "De laptop is vervangen",
        "De oude pauzeregel veroorzaakte de uitval"
      ],
      "goed": "2",
      "hint": "Baseer je conclusie op de logboeken en de geslaagde test.",
      "uitkomst": "De test bevestigt de nieuwe pauze. Er is geen bewijs voor sabotage."
    }
  ]
};

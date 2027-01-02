const avontuur={
  "intro": "Om drie uur ’s nachts verschijnt de naam van sAArtje in een melding van BALIE-02. De sterrenwacht heeft het enige raam met zicht op de hal.",
  "einde": "sAArtje sliep gewoon. De nachtdienst blijkt een geplande reservekopie. Voortaan toont de melding apart wie gebeld moet worden en welk account actief was.",
  "finale": [
    10,
    2
  ],
  "kamers": [
    {
      "naam": "Sterrenwacht",
      "wie": "sAArtje",
      "zin": "Ik stond vannacht in de slaapstand. Waarom staat mijn naam dan in het alarm?",
      "react": "Eens kijken wat er precies boven je naam staat.",
      "plek": [
        [
          "de laptop",
          "Melding van BALIE-02 om 03.00 uur. Bij contactpersoon staat sAArtje. Het veld voor het actieve account is ingeklapt.",
          453,
          224,
          162,
          130
        ],
        [
          "de klok",
          "De klok loopt gelijk met de schoolklok. De melding is van vannacht, niet van vanmiddag.",
          761,
          208,
          162,
          130
        ],
        [
          "de telescoop",
          "Ik zie een man op de maan. Of een vingerafdruk op de lens.",
          164,
          122,
          162,
          130
        ]
      ],
      "doel": "Onderzoek de laptop",
      "soort": "keus",
      "vraag": "Wat weten we zeker over sAArtje?",
      "opties": [
        "Ze is de contactpersoon",
        "Ze zat in de hal",
        "Ze startte de taak"
      ],
      "goed": "0",
      "hint": "Lees de veldnaam boven haar naam.",
      "uitkomst": "sAArtje staat als contactpersoon in de melding."
    },
    {
      "naam": "Nachthal",
      "wie": "sAArtje",
      "zin": "In die donkere hal zie ik alleen de snoepautomaat branden.",
      "react": "En toch was de computer wakker. Kijk eens naar het scherm.",
      "plek": [
        [
          "de balie",
          "Het logboek vermeldt een automatische start om 02.59 uur. De eerste handmatige aanmelding is om 08.05 uur.",
          492,
          158,
          162,
          130
        ],
        [
          "de automaat",
          "De nachtfoto van de hal om drie uur toont een lege stoel. De automaat weerspiegelt het licht van het scherm.",
          133,
          165,
          162,
          130
        ],
        [
          "de kapstok",
          "De verdachte in de lange jas blijkt een lange jas.",
          797,
          160,
          162,
          130
        ]
      ],
      "doel": "Onderzoek de balie",
      "soort": "code",
      "vraag": "Hoe laat was de eerste handmatige aanmelding in vier cijfers?",
      "opties": [],
      "goed": "0805",
      "hint": "Zoek het woord handmatig en behoud beide nullen.",
      "uitkomst": "De eerste handmatige aanmelding was pas om 08.05 uur."
    },
    {
      "naam": "Tramremise",
      "wie": "sAArtje",
      "zin": "De nachtwaker zag het licht toen de eerste lege tram vertrok.",
      "react": "Dan hebben we een tweede klok voor onze tijdlijn.",
      "plek": [
        [
          "de stationsklok",
          "Het vertrek is om precies 03.00 uur geregistreerd. De klok loopt gelijk met BALIE-02.",
          80,
          70,
          162,
          130
        ],
        [
          "het rittenbord",
          "De nachtwaker noteerde het oplichten van het scherm bij vertrek. Acht minuten later werd het weer donker.",
          456,
          196,
          162,
          130
        ],
        [
          "de werktelefoon",
          "De wachtmuziek is een conducteur die steeds bijna fluit.",
          772,
          215,
          162,
          130
        ]
      ],
      "doel": "Onderzoek de stationsklok",
      "soort": "rij",
      "vraag": "Zet de gebeurtenissen op tijd.",
      "opties": [
        "Scherm donker om 03.08",
        "Start om 02.59",
        "Tram vertrekt om 03.00"
      ],
      "goed": "120",
      "hint": "Begin vlak voor drie uur.",
      "uitkomst": "Het scherm lichtte om drie uur op en werd acht minuten later donker."
    },
    {
      "naam": "Back-upkluis",
      "wie": "sAArtje",
      "zin": "De uitgebreide melding is binnen. Daar staat nog een naam!",
      "react": "En deze keer staat er account boven.",
      "plek": [
        [
          "het bedieningspaneel",
          "Actief account BACKUP-DIENST. Taak 081 maakt iedere nacht om drie uur een reservekopie van BALIE-02.",
          130,
          193,
          162,
          130
        ],
        [
          "de logprinter",
          "Taak 081 is om 03.00 uur gestart en om 03.08 uur geslaagd. Type aanmelding is automatisch.",
          759,
          222,
          162,
          130
        ],
        [
          "de schijf",
          "Mijn eigen reservekopie heeft nog een snor uit 1998.",
          447,
          203,
          162,
          130
        ]
      ],
      "doel": "Onderzoek het bedieningspaneel",
      "soort": "meer",
      "vraag": "Welke gegevens verklaren het alarm samen?",
      "opties": [
        "Het dienstaccount",
        "De naam van de contactpersoon",
        "De tijden van taak 081"
      ],
      "goed": "02",
      "hint": "Vergelijk de taak met de tijdlijn en het actieve account.",
      "uitkomst": "Taak 081 draaide automatisch onder BACKUP-DIENST."
    },
    {
      "naam": "Ochtenddienst",
      "wie": "sAArtje",
      "zin": "Ik heb de melding van gisteren gevonden. Ook precies om drie uur.",
      "react": "Tijd om een zorgvuldig verslag te schrijven.",
      "plek": [
        [
          "de agenda",
          "Elke nacht staat taak 081 ingepland. De beheerder bevestigt het tijdstip en het apparaat.",
          709,
          212,
          162,
          130
        ],
        [
          "de printer",
          "Op het rapport moeten de oorzaak en de rol van de contactpersoon apart staan.",
          372,
          170,
          162,
          130
        ],
        [
          "de koffie",
          "Eindelijk koffie. Er drijft een piepklein maantje in.",
          116,
          236,
          162,
          130
        ]
      ],
      "doel": "Onderzoek de agenda",
      "soort": "keus",
      "vraag": "Welke conclusie hoort in het verslag?",
      "opties": [
        "sAArtje werkte om drie uur",
        "De geplande back-up verklaart het alarm",
        "Er was geen activiteit"
      ],
      "goed": "1",
      "hint": "De computer werkte terwijl de stoel leeg bleef.",
      "uitkomst": "De beheerder bevestigt dat de taak volgens planning liep."
    }
  ]
};

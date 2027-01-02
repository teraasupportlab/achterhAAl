const avontuur={
  "intro": "Tijdens de buitenles verdwijnt een laptop uit een koffer. CamerAA heeft alleen een foto van twee modderige wielen. Trek je laarzen aan!",
  "einde": "De klas maakt de laatste natuurfoto af. De laptop gaat terug in vak 08. Op de groepsfoto staan twaalf leerlingen en één bijzonder nieuwsgierige eekhoorn.",
  "finale": [
    10,
    3
  ],
  "kamers": [
    {
      "naam": "Boskamp",
      "wie": "CamerAA",
      "zin": "Ik tel elf laptops. Toen we het bos in gingen waren het er twaalf.",
      "react": "Misschien is er eentje gaan wandelen. Waar sliep hij vannacht?",
      "plek": [
        [
          "de koffer",
          "Vak 08 is leeg. Op het etiket staat LT-208. De elf andere vakken zijn gevuld.",
          133,
          210,
          162,
          130
        ],
        [
          "het kampboek",
          "LT-208 heeft serienummer K9P. Naast de uitgifte staat een blauwe driehoek, zonder naam.",
          628,
          210,
          162,
          130
        ],
        [
          "de lantaarn",
          "In de lantaarn woont een glimworm. Hij draait de nachtdienst.",
          822,
          120,
          162,
          130
        ]
      ],
      "doel": "Onderzoek de koffer",
      "soort": "meer",
      "vraag": "Welke kenmerken neem je mee op pad?",
      "opties": [
        "LT-208",
        "K9R",
        "K9P"
      ],
      "goed": "02",
      "hint": "Noteer het apparaatnummer en het serienummer uit het boek.",
      "uitkomst": "Uit vak 08 ontbreekt LT-208 met serienummer K9P."
    },
    {
      "naam": "Bospad",
      "wie": "CamerAA",
      "zin": "Op mijn foto staan twee smalle wielsporen en een afdruk van een laars.",
      "react": "Een laptop op laarzen lijkt me sterk. Volg de wielen.",
      "plek": [
        [
          "de wegwijzer",
          "De blauwe driehoek wijst naar de vogelhut aan de overkant van de beek. Rechtdoor ligt het heideveld.",
          111,
          99,
          162,
          130
        ],
        [
          "de modder",
          "De twee wielsporen buigen af naar rechts. Op de eerste plank van de brug zit verse modder.",
          422,
          234,
          162,
          130
        ],
        [
          "de brug",
          "Een eekhoorn heeft hier een tolpoortje gebouwd. Tarief per noot.",
          753,
          151,
          162,
          130
        ]
      ],
      "doel": "Onderzoek de wegwijzer",
      "soort": "keus",
      "vraag": "Waar ga je zoeken?",
      "opties": [
        "Rechtdoor op de heide",
        "Over de brug naar de vogelhut",
        "Terug bij de tent"
      ],
      "goed": "1",
      "hint": "Volg de blauwe markering én de afdrukken.",
      "uitkomst": "Beide sporen leiden over de brug naar de vogelhut."
    },
    {
      "naam": "Vogelhut",
      "wie": "CamerAA",
      "zin": "In het logboek staat dat de boswachter twee kisten heeft opgehaald.",
      "react": "Als we haar postnummer vinden, kunnen we vragen wat erin zit.",
      "plek": [
        [
          "het logboek",
          "De boswachter bracht twee leskisten naar de post bij de oude eik. Op de kaart staat die post in vak 3.",
          425,
          217,
          162,
          130
        ],
        [
          "de wandelkaart",
          "Bij de oude eik staat hut 17. De routecode bestaat uit het vaknummer gevolgd door het hutnummer.",
          728,
          203,
          162,
          130
        ],
        [
          "de verrekijker",
          "Ik heb een zeldzame specht gespot. Hij zit aan de verkeerde kant van de kijker.",
          133,
          196,
          162,
          130
        ]
      ],
      "doel": "Onderzoek het logboek",
      "soort": "code",
      "vraag": "Wat is de routecode voor de bospost?",
      "opties": [],
      "goed": "317",
      "hint": "Zet het vak vóór het nummer van de hut.",
      "uitkomst": "Via vak 3 en hut 17 vinden we de boswachter."
    },
    {
      "naam": "Boswachterspost",
      "wie": "CamerAA",
      "zin": "De kisten zijn terug. De laptops zijn nog bij de leerlingen.",
      "react": "De paklijsten zitten gelukkig onder de deksels.",
      "plek": [
        [
          "de rode kist",
          "Kist A bevatte een laptop met nummer K9R voor de waterproef aan de beek.",
          139,
          198,
          162,
          130
        ],
        [
          "de blauwe kist",
          "Kist B bevatte K9P voor de buitenles bij het krijtbord. De docent tekende voor ontvangst.",
          389,
          177,
          162,
          130
        ],
        [
          "de kar",
          "Precies dezelfde modder als op de foto. En twee liftende slakken.",
          720,
          198,
          162,
          130
        ]
      ],
      "doel": "Onderzoek de rode kist",
      "soort": "keus",
      "vraag": "Welke levering volg je voor K9P?",
      "opties": [
        "Kist A naar de beek",
        "Kist B naar de beek",
        "Kist B naar de buitenles"
      ],
      "goed": "2",
      "hint": "Kijk naar de laatste letter op de paklijst.",
      "uitkomst": "Kist B bracht K9P naar de buitenles bij het krijtbord."
    },
    {
      "naam": "Buitenklas",
      "wie": "CamerAA",
      "zin": "Daar staat hij! Zal ik hem alvast in de koffer stoppen?",
      "react": "Wacht even. Ze zijn een foto van een ijsvogel aan het opslaan.",
      "plek": [
        [
          "de laptop",
          "Op de onderkant staat LT-208 met serienummer K9P. De klas heeft het bestand nu opgeslagen.",
          475,
          210,
          162,
          130
        ],
        [
          "de zonnelader",
          "Aan de lader hangt de uitleenkaart. Controleer het nummer, laat de docent de uitgifte aanvullen en teken bij terugkomst af.",
          111,
          205,
          162,
          130
        ],
        [
          "de thermosfles",
          "Bosbessenthee. Daarom is mijn snor ineens paars.",
          761,
          200,
          162,
          130
        ]
      ],
      "doel": "Onderzoek de laptop",
      "soort": "rij",
      "vraag": "Hoe rond je de uitlening af?",
      "opties": [
        "Registreer de teruggave",
        "Controleer het nummer",
        "Vul de uitgifte aan"
      ],
      "goed": "120",
      "hint": "Van identificatie naar uitgifte en ten slotte retour.",
      "uitkomst": "De docent vult de uitgifte aan en de laptop komt terug in vak 08."
    }
  ]
};

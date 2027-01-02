const avontuur={
  "intro": "Vlak voor de première hapert de schoolfilm. De regisseur wil alle scènes opnieuw filmen. Kun jij de oorzaak vinden voordat het publiek zit?",
  "einde": "Het publiek applaudisseert. De regisseur heeft zijn recepten in één map gezet. De film heet nu De laatste tab.",
  "finale": [
    11,
    0
  ],
  "kamers": [
    {
      "naam": "Filmset",
      "wie": "CamerAA",
      "zin": "De achtervolging staat telkens stil. Zelfs de fiets haalt de raceauto in.",
      "react": "Voordat we opnieuw filmen wil ik dezelfde scène op een ander apparaat zien.",
      "plek": [
        [
          "het klapbord",
          "Scène 6, opname 2. Het origineel staat op de geheugenkaart en er is een kopie in de montagekamer.",
          436,
          227,
          162,
          130
        ],
        [
          "de camera",
          "De camera speelt de hele opname soepel af. Op de montagecomputer hapert dezelfde scène.",
          147,
          139,
          162,
          130
        ],
        [
          "de regisseursstoel",
          "Onder de stoel ligt het script voor een spannende film over een bureaustoel.",
          728,
          217,
          162,
          130
        ]
      ],
      "doel": "Onderzoek het klapbord",
      "soort": "keus",
      "vraag": "Welke test vergelijkt de computers eerlijk?",
      "opties": [
        "Speel een andere film af",
        "Test hetzelfde bestand op een tweede computer",
        "Film de scène opnieuw"
      ],
      "goed": "1",
      "hint": "Verander alleen het apparaat.",
      "uitkomst": "De opname speelt in de camera zonder haperingen."
    },
    {
      "naam": "Montagekamer",
      "wie": "CamerAA",
      "zin": "Op de tweede computer loopt hetzelfde bestand prima. Misschien ligt het aan wifi?",
      "react": "Ook een film die op de computer zelf staat?",
      "plek": [
        [
          "de harde schijf",
          "Een lokale kopie hapert ook als de montagecomputer geen netwerkverbinding gebruikt.",
          759,
          264,
          162,
          130
        ],
        [
          "het montagescherm",
          "Op de andere computer draait dezelfde lokale kopie soepel. Beide gebruiken dezelfde speler.",
          431,
          127,
          162,
          130
        ],
        [
          "de koptelefoon",
          "Ik hoor de regisseur nog roepen dat het stil moet zijn.",
          61,
          196,
          162,
          130
        ]
      ],
      "doel": "Onderzoek de harde schijf",
      "soort": "meer",
      "vraag": "Welke oorzaken zijn nu minder waarschijnlijk?",
      "opties": [
        "Een kapot videobestand",
        "Te weinig vrij werkgeheugen",
        "Een trage netwerkverbinding"
      ],
      "goed": "02",
      "hint": "Dezelfde kopie werkt elders en heeft geen netwerk nodig.",
      "uitkomst": "Het probleem zit waarschijnlijk op de montagecomputer."
    },
    {
      "naam": "Projectiecabine",
      "wie": "CamerAA",
      "zin": "Ik heb de metingen van de montagecomputer op dit scherm gezet.",
      "react": "Vier meters. Welke raakt bijna het plafond?",
      "plek": [
        [
          "de meters",
          "Tijdens het afspelen staat de processor op 24 procent en het werkgeheugen op 97 procent.",
          467,
          215,
          162,
          130
        ],
        [
          "de projector",
          "Op het tweede meetblad staat schijf 38 procent en netwerk 2 procent. De browser heeft 46 tabbladen open.",
          102,
          153,
          162,
          130
        ],
        [
          "de filmblikken",
          "In het blik met bloopers zit een film die langer duurt dan het origineel.",
          756,
          236,
          162,
          130
        ]
      ],
      "doel": "Onderzoek de meters",
      "soort": "code",
      "vraag": "Hoeveel procent gebruikt de drukste meter?",
      "opties": [],
      "goed": "97",
      "hint": "Vergelijk de vier percentages. Het aantal tabbladen telt niet mee.",
      "uitkomst": "Het werkgeheugen is voor 97 procent bezet."
    },
    {
      "naam": "Geluidsstudio",
      "wie": "CamerAA",
      "zin": "De regisseur zegt dat hij elk tabblad nodig heeft. Zelfs de negentien recepten.",
      "react": "Vraag welke dicht mogen en zorg dat zijn werk bewaard blijft.",
      "plek": [
        [
          "het scherm",
          "De browser gebruikt het meeste geheugen. In een van de tabbladen staat een tekst die nog niet is opgeslagen.",
          692,
          120,
          162,
          130
        ],
        [
          "het mengpaneel",
          "Een briefje van de regisseur. Vraag eerst toestemming. Bewaar daarna mijn werk voordat je ongebruikte tabbladen sluit.",
          431,
          231,
          162,
          130
        ],
        [
          "de microfoon",
          "De microfoon stond aan. De hele zaal kent nu het recept voor preisoep.",
          228,
          91,
          162,
          130
        ]
      ],
      "doel": "Onderzoek het scherm",
      "soort": "rij",
      "vraag": "Wat doe je in welke volgorde?",
      "opties": [
        "Sla open werk op",
        "Sluit ongebruikte tabbladen",
        "Vraag toestemming"
      ],
      "goed": "201",
      "hint": "Eerst overleggen. Sluiten komt als laatste.",
      "uitkomst": "Na toestemming is het werk bewaard en zijn overbodige tabs gesloten."
    },
    {
      "naam": "Filmzaal",
      "wie": "CamerAA",
      "zin": "Dezelfde scène speelt nu vloeiend. De fiets verliest weer.",
      "react": "Mooi. Ik wil ook een meting na de ingreep.",
      "plek": [
        [
          "het filmdoek",
          "Scène 6, opname 2 speelt op de montagecomputer drie keer achter elkaar zonder haperen.",
          486,
          70,
          162,
          130
        ],
        [
          "de filmprojector",
          "Het werkgeheugen staat bij dezelfde test op 61 procent. Voorheen was dat 97 procent.",
          89,
          189,
          162,
          130
        ],
        [
          "de popcorn",
          "De enige hapering die ik nog hoor komt uit de popcornmachine.",
          433,
          241,
          162,
          130
        ]
      ],
      "doel": "Onderzoek het filmdoek",
      "soort": "code",
      "vraag": "Hoeveel procentpunten daalde het geheugengebruik?",
      "opties": [],
      "goed": "36",
      "hint": "Trek de nieuwe meting af van de oude.",
      "uitkomst": "Het geheugengebruik daalt 36 procentpunten en de film loopt soepel."
    }
  ]
};

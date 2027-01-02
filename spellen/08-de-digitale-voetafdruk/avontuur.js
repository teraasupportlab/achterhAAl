const avontuur={
  "intro": "CamerAA wil de diplomafoto naar de krant sturen. De locatiegegevens zijn verwijderd. Toch herkent een klasgenoot precies waar de foto is gemaakt. Hoe kan dat?",
  "einde": "De krant kiest de uitsnede met de beker. Het originele bestand blijft bij de fotograaf. Het huisadres haalt de voorpagina niet.",
  "finale": [
    11,
    1
  ],
  "kamers": [
    {
      "naam": "Diplomafeest",
      "wie": "CamerAA",
      "zin": "Ik heb de locatie uit mijn foto gehaald. Hoe weet iemand dan waar ik stond?",
      "react": "Een foto kan meer vertellen dan de gegevens in het bestand.",
      "plek": [
        [
          "de camera",
          "Het exportbestand bevat geen gps-gegevens. In de hoek van het beeld glanst een etalageruit.",
          739,
          160,
          162,
          130
        ],
        [
          "het diploma",
          "De naam op het diploma moet buiten beeld blijven. Alleen de prijsbeker mag in de krant.",
          450,
          255,
          162,
          130
        ],
        [
          "de beker",
          "In de beker ligt een bedankbriefje voor de afwasploeg.",
          114,
          167,
          162,
          130
        ]
      ],
      "doel": "Onderzoek de camera",
      "soort": "keus",
      "vraag": "Welke controle ontbreekt nog?",
      "opties": [
        "De batterij meten",
        "De lens poetsen",
        "Alle zichtbare details bekijken"
      ],
      "goed": "2",
      "hint": "Denk ook aan de randen en spiegelingen.",
      "uitkomst": "Ook zonder gps kan het beeld de locatie verraden."
    },
    {
      "naam": "Winkelstraat",
      "wie": "CamerAA",
      "zin": "Vanaf hier zie ik in de ruit de huizen aan de overkant.",
      "react": "Een etalage met uitzicht naar achteren. Zoom eens in.",
      "plek": [
        [
          "de etalage",
          "In de spiegeling lees je de straatnaam en het huisnummer 26. De bewoner wil zijn adres uit beeld.",
          492,
          155,
          162,
          130
        ],
        [
          "de fiets",
          "Aan het stuur hangt een kaartje met de naam van een leerling. Ook die zie je op de foto.",
          141,
          234,
          162,
          130
        ],
        [
          "de bloembak",
          "Een plastic tulp met een echt watergeefsysteem.",
          778,
          129,
          162,
          130
        ]
      ],
      "doel": "Onderzoek de etalage",
      "soort": "meer",
      "vraag": "Welke details moeten uit de foto verdwijnen?",
      "opties": [
        "Het leesbare adres",
        "De naam aan het stuur",
        "De kleur van de bloemen"
      ],
      "goed": "01",
      "hint": "Zoek iets dat een plaats of persoon herkenbaar maakt.",
      "uitkomst": "Een spiegeling en een naamkaartje geven privégegevens prijs."
    },
    {
      "naam": "Fotostudio",
      "wie": "CamerAA",
      "zin": "De foto is verdeeld in stroken. We mogen alleen de beker laten zien.",
      "react": "Dan snijden we van twee kanten bij.",
      "plek": [
        [
          "het beeldscherm",
          "Op het snijplan staan zes stroken. In 1 en 2 zie je de fiets. De beker vult stroken 3 en 4.",
          456,
          120,
          162,
          130
        ],
        [
          "het statief",
          "Op het tweede briefje staat dat de ruit en het diploma in stroken 5 en 6 vallen.",
          161,
          139,
          162,
          130
        ],
        [
          "de softbox",
          "Deze lamp heeft twee standen. Daglicht en ondervraging.",
          731,
          72,
          162,
          130
        ]
      ],
      "doel": "Onderzoek het beeldscherm",
      "soort": "code",
      "vraag": "Welke twee stroken bewaar je van links naar rechts?",
      "opties": [],
      "goed": "34",
      "hint": "Houd alleen de twee middelste stroken over.",
      "uitkomst": "De uitsnede met de beker laat namen en adres weg."
    },
    {
      "naam": "Fotogalerij",
      "wie": "CamerAA",
      "zin": "Ik heb drie proefdrukken opgehangen. Welke mag de krant hebben?",
      "react": "Kijk ook even wat er met de fotograaf is afgesproken.",
      "plek": [
        [
          "de linker lijst",
          "Versie A is het origineel. In versie B in het midden staat alleen de beker, maar de locatie zit nog in de bestandsgegevens.",
          155,
          129,
          162,
          130
        ],
        [
          "de rechter lijst",
          "Versie C is de uitsnede zonder locatiegegevens. De fotograaf geeft alleen deze versie vrij voor de schoolkrant.",
          675,
          129,
          162,
          130
        ],
        [
          "de middelste lijst",
          "Achter de proefdruk hangt een foto van een fotograaf die een fotograaf fotografeert.",
          417,
          136,
          162,
          130
        ]
      ],
      "doel": "Onderzoek de linker lijst",
      "soort": "keus",
      "vraag": "Welke versie voldoet aan alle afspraken?",
      "opties": [
        "Versie B",
        "Versie C",
        "Versie A"
      ],
      "goed": "1",
      "hint": "Kies de goedgekeurde uitsnede zonder locatiegegevens.",
      "uitkomst": "Alleen versie C is voor de schoolkrant vrijgegeven."
    },
    {
      "naam": "Krantenkiosk",
      "wie": "CamerAA",
      "zin": "Op het laatste moment heeft de redactie de bestanden hernoemd.",
      "react": "Controleer het echte bestand dat naar de drukker gaat.",
      "plek": [
        [
          "de krantenstapel",
          "Op de proefpagina staat per ongeluk het origineel. De drukker wacht op een gecorrigeerde versie.",
          433,
          241,
          162,
          130
        ],
        [
          "de kaartenmolen",
          "De redactie vraagt om versie C te plaatsen, de nieuwe proef te controleren en dan pas akkoord te geven.",
          122,
          174,
          162,
          130
        ],
        [
          "de bel",
          "Eén keer bellen voor de krant. Twee keer voor het nieuws van morgen.",
          722,
          238,
          162,
          130
        ]
      ],
      "doel": "Onderzoek de krantenstapel",
      "soort": "rij",
      "vraag": "Hoe voorkom je dat het origineel wordt gedrukt?",
      "opties": [
        "Controleer de nieuwe proef",
        "Geef akkoord",
        "Plaats versie C"
      ],
      "goed": "201",
      "hint": "Begin met het vervangen van de verkeerde foto.",
      "uitkomst": "De gecontroleerde proef toont alleen de vrijgegeven uitsnede."
    }
  ]
};

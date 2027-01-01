const zaak={
  "kop": "Om drie uur wakker",
  "intro": "Een melding noemt een nachtelijke aanmelding van sAArtje. Zij was thuis. Heeft iemand haar werkplek gebruikt of wijst de registratie ergens anders op?",
  "bron": [
    [
      "Waarschuwingsmail",
      "03.00 • Activiteit op BALIE-02.<br>Contactpersoon • sAArtje.<br>Taaknummer • 081.<br>De melding noemt geen gebruikersnaam."
    ],
    [
      "Aanmeldlog",
      "02.59 • BACKUP-DIENST • automatisch.<br>03.00 • Taak 081 gestart.<br>03.08 • Taak voltooid.<br>08.05 • Eerste handmatige aanmelding van sAArtje."
    ],
    [
      "Taakplanner",
      "Taak 081 • Nachtkopie baliegegevens.<br>Iedere nacht om 03.00 op BALIE-02.<br>Uitvoerder • BACKUP-DIENST. Contactpersoon • sAArtje."
    ]
  ],
  "vragen": [
    [
      "Wie voerde taak 081 uit?",
      [
        "sAArtje",
        "BACKUP-DIENST",
        "Een onbekende bezoeker"
      ],
      1,
      "De contactpersoon en de uitvoerder hebben elk een eigen veld."
    ],
    [
      "Wat verklaart het tijdstip?",
      [
        "Een gewone les",
        "Een defecte klok",
        "De geplande nachtkopie"
      ],
      2,
      "Vergelijk het taaknummer en de begintijd."
    ],
    [
      "Welke conclusie past bij het bewijs?",
      [
        "De registratie past bij de geplande taak",
        "sAArtje werkte om 03.00 uur",
        "Alle aanmeldingen zijn verdacht"
      ],
      0,
      "Het log noemt om 03.00 uur geen handmatige aanmelding."
    ]
  ],
  "einde": "De nachtkopie liep volgens planning. shAArlok laat in de melding voortaan ook de uitvoerder opnemen. sAArtje draait zich nog eens om.",
  "nr": "05",
  "titel": "De nachtelijke inlog"
};
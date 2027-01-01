# Gleiswerk Klickmessung

Dashboard: https://bentropic.goatcounter.com/

| Eintrag | Bedeutung |
|---|---|
| /gleiswerk-buecher/ | Seitenbesuche |
| amazon-eisenbahntechnik | Klicks auf Eisenbahntechnik in 60 Sekunden |
| amazon-leit-und-sicherungstechnik-kompakt | Klicks auf Leit- und Sicherungstechnik kompakt |
| amazon-gleise | Klicks auf Gleise verstehen in 60 Sekunden |
| amazon-eisenbahn-verstehen | Klicks auf Eisenbahn verstehen |
| amazon-signale-stellwerke-bildband | Klicks auf Signale, Stellwerke und Zugsicherung (Bildband) |
| amazon-zuege-verstehen | Klicks auf Züge verstehen in 60 Sekunden |
| amazon-shirt-weiche | Klicks auf das Shirt „Nur über meine Weiche“ |

Die Button-Ereignisse verwenden die offizielle data-goatcounter-click-Einbindung. Keine zusätzlichen eigenen Click-Handler: dadurch keine doppelte Ereignisübertragung. Wiederholungen können von GoatCounter innerhalb einer Sitzung zusammengefasst werden; die Zahlen sind keine Rohzählung jedes einzelnen Klicks. Blockierte Skripte liefern keine Daten. Käufe bei Amazon werden nicht erfasst. Die Links funktionieren unabhängig vom Tracking weiter.

## Herkunft: TikTok oder Instagram

`quelle.js` bestimmt die Herkunft und übergibt sie einheitlich bei Besuchen und Klicks. Reihenfolge: `utm_source` im Link, Kennung der App im Browser, verweisende Seite. Ohne Hinweis bleibt der Eintrag „(unknown)“.

| Top referrers | Bedeutung |
|---|---|
| tiktok / instagram | Seitenbesuche von dort |
| tiktok klick / instagram klick | Amazon-Klicks dieser Besucher |

GoatCounter schreibt die Namen klein. Welches Produkt geklickt wurde: auf den Eintrag klicken, oder unter „Pages“ auf das Produkt.

Bis 01.01.2027 hieß Instagram „ig“, TikTok war in „(unknown)“ enthalten, und Klicks hatten keine Herkunft.

| Link | Zweck | Campaign |
|---|---|---|
| https://bentropic.github.io/gleiswerk-buecher/tt/ | TikTok-Profil | profil |
| https://bentropic.github.io/gleiswerk-buecher/shirt/ | Shirt-Werbung, springt direkt zum Shirt | shirt |

Instagram hängt `utm_source=ig` im Profil selbst an, dort ist nichts zu ändern.

Shirt-Button freischalten: Amazon-Link in `books.json` unter `shirt` eintragen. Bis dahin steht dort „Bald bei Amazon erhältlich“.

Statistik nach einem echten Besuch und Klick je Buch im Dashboard prüfen. Eigene Testbesuche können in der Statistik auftauchen.

Quellen:
https://www.goatcounter.com/help/events
https://www.goatcounter.com/help/privacy

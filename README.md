# FTWeb WhatsApp

Lichte WhatsApp-knop voor WordPress. Zonder externe scripts of cookies.
Instellingen: **Instellingen > FTWeb WhatsApp**.

## Shortcode

`[ftweb_whatsapp tekst="Vraag een offerte aan" bericht="Hallo, ik wil graag een offerte." nummer="0612345678"]`

Alle onderdelen zijn optioneel.

## Nieuwe versie uitbrengen

1. Verhoog de versie op **twee** plekken in `ftweb-whatsapp.php`: de header `Version:` en `const VERSION`.
2. Commit en push naar `main`.
3. Maak op GitHub een release met tag `vX.Y.Z` (kleine v, zelfde nummer als in de plugin), target `main`.
4. Zet de release als **Latest**.
5. De GitHub Action bouwt `ftweb-whatsapp.zip` en hangt die aan de release (ongeveer een minuut).
6. De sites zien de update binnen ongeveer 12 uur en installeren hem daarna vanzelf. Direct: Plugins > FTWeb WhatsApp > *Controleren op updates*.

Automatisch installeren uitzetten op één site, in `wp-config.php`:

`define( 'FTWEB_WHATSAPP_NO_AUTO_UPDATE', true );`

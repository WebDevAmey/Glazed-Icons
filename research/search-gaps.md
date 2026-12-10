# Search gaps: icon requests

Words from `research/search-words.txt` that no existing tile fits, found by
`npm run search:audit`. They are left unmapped on purpose: pointing them at a tile that
does not fit would teach people the wrong icon. Each line is a tile request for plan 08
(requests board) and plan 03 (coverage). When a tile ships, add its intent words to
`src/synonyms.json` and remove the line here.

## No hit at all (37 of 771 words, 4.8%)

| Word(s) | Requested tile |
| --- | --- |
| left, previous, back | arrow-left / chevron-left |
| bottom | arrow-down |
| top | arrow-up (bare, not trending) |
| collapse, minimize, shrink | minimize / arrows-minimize |
| shuffle | arrows-shuffle |
| return | arrow-back-up (return / reply arrow) |
| logout, signout | logout (arrow leaving a door) |
| offline | wifi-off / cloud-off |
| unfollow | user-minus |
| unsubscribe | bell-off |
| mute | volume-off |
| unpin | pin-off |
| dislike | thumb-down |
| sad, angry | mood-sad, mood-angry |
| radio | radio |
| qr, barcode | qrcode, barcode |
| italic, underline, align, quote | text formatting set: italic, underline, align-left, quote |
| ruler, measure | ruler |
| temperature | thermometer |
| contrast | contrast (half-filled circle) |
| bird, fish | bird, fish |
| doctor, hospital | stethoscope, building-hospital |
| gym | barbell |
| graduation | school (graduation cap) |
| microscope | microscope |

## Covered, but by a stand-in

These find something, but a dedicated tile would be clearer.

| Word | Today's first hit | Requested tile |
| --- | --- | --- |
| back | cloud-upload (label "Back up") | arrow-left |
| save | bookmark | device-floppy |
| stop | player-pause | player-stop |
| sort | filter | arrows-sort |
| news | file-text | news (newspaper) |
| bank | wallet | building-bank |
| restaurant | pizza | tools-kitchen (fork and knife) |
| exercise, fitness | bike | barbell / run |
| tv | device-desktop | device-tv |
| announcement | bell-ringing | speakerphone |

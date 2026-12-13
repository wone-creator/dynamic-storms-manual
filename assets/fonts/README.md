# Self-hosted fonts

- Michroma Regular: Google Fonts `ofl/michroma`, by Vernon Adams / The Michroma
  Project Authors. Retrieved November 29, 2026. Original TTF, weight 400.
  https://github.com/google/fonts/tree/main/ofl/michroma
- Inter Regular and SemiBold: Inter 4.1, original unmodified static TTF files.
  https://github.com/rsms/inter/releases/tag/v4.1
- IBM Plex Mono Regular: IBM Plex, original TTF used by the released manual.
  https://github.com/IBM/plex

All carry their own `OFL.txt`. Fonts are served locally without a Google Fonts
request. Body weights are 400 and 600; no synthetic Medium/Bold is used. The
stylesheet sets `font-synthesis: none` globally, including headings and captions.

Michroma's German, French, Spanish, Portuguese and Polish accented letters were
checked in this downloaded font, including German capital sharp S and French OE.
This is a character check, not a full translation review. Cyrillic and CJK are
deferred; no unused fallback font files are bundled.

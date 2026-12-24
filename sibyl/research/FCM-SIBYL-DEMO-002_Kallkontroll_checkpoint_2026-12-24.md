---
id: FCM-SIBYL-DEMO-002-checkpoint-01
date: 2026-12-24
status: partial
executor: ChatGPT (föregripande källkontroll, inte en lokal Sibyl-körning)
parent_task: queue/FCM-SIBYL-DEMO-002_Forskningsuppdrag.md
---

# Första källkontroll – demografi 2040

Lokal exekvering kunde inte bekräftas: Vildens MCP-anslutning returnerade HTTP 429. Nedan dokumenteras ett faktiskt utfört första forskningssteg i väntan på Sibyl. Källorna kontrollerades 2026-12-24.

## P0.1 – nationell åldersframskrivning: källa identifierad, uttag återstår

SCB:s tabell [BefProgOsiktDetNb](https://www.statistikdatabasen.scb.se/pxweb/sv/ssd/START__BE__BE0401__BE0401A/BefProgOsiktDetNb/) innehåller folkmängd per 31 december samt demografiska flöden efter födelseregion, kön och ålder för 2026–2120. Den är relevant för 2026-årgången. Fullständiga åldersvärden har inte hämtats. Föreslagen procedur: välj total födelseregion och båda könen (eller summera icke-överlappande kategorier), folkmängd, ålder i hela år 0 till öppet slutintervall och år 2026–2040. Validera 2040 mot 10 935 214. Hämta utfall 2025 separat ur SCB:s befolkningsstatistik. Spara tabell-ID, dimensioner, uttagsdatum och rådata. Åldersgrupperna 65+, 80+ och 85+ överlappar; summera inte dem.

## P0.2 – nettomigration: ursprung verifierat, exakt variant återstår

Världsbanken anger [UN DESA Population Division / World Population Prospects](https://data.worldbank.org/indicator/SM.POP.NETM?locations=SE) som ursprung för SM.POP.NETM. [WDI:s metodmetadata](https://databank.worldbank.org/metadataglossary/world-development-indicators/series/SM.POP.NETM) beskriver skattningar och användning av demografisk balansering när det saknas tillräcklig statistik. [UN WPP 2024:s metodrapport](https://population.un.org/wpp/assets/Files/WPP2024_Methodology.pdf#page=10) anger prognoshorisont 2024–2100 och modellbaserade antaganden om migration.

Det är därmed belagt att WDI-serien inte utan vidare bör tolkas som SCB:s registrerade årsutfall. [HYPOTHESIS / UNVERIFIED LEAD] Monitlys värde 47 079 för 2025 kan vara en WPP-framskrivning från 2024-årgången. Kontrollera exakt WPP-version, scenario och värde i ursprunglig nedladdningsfil; om värdet inte matchar måste hypotesen förkastas. Avvikelsen 35 128 personer från SCB:s registerflyttnetto 11 951 är således inte i sig ett tecken på mätfel hos SCB. Håll värdena separata. Inga nya Monitly-värden påstås.

## P0.3 – regional jämförelse: delvis verifierad

Uppsala kommuns [befolkningsprognos 2026–2035 med utblick mot 2050](https://www.uppsala.se/contentassets/1171542a6c1b49e2bf1c69a7ce4c027d/befolkningsprognos_uppsala-kommun_2026.pdf#page=23), diarienummer KSN-2026-00062, redovisar:

| År | Folkmängd | Status |
|---|---:|---|
| 2025 | 249 726 | Utfall enligt prognosrapport |
| 2030 | 258 000 | Prognos |
| 2035 | 269 000 | Prognos |
| 2040 | 280 000 | Osäkrare utblick |
| 2050 | 303 000 | Osäkrare utblick |

[BER] 2025–2040: cirka +30 274 personer (+12,1 %). Kommunen pekar dessutom ut gruppen 80+ som snabbast växande procentuellt. [Kommunens nyhet](https://www.uppsala.se/kommun-och-politik/nyheter-och-pressmeddelanden/2026/uppsala-kommuns-befolkningsprognos-20262035-med-utblick-mot-2050/).

För ett **jämförbart äldre scenario**, SCB:s regionala prognosårgång 2024 (inte kommunernas senaste egna prognoser):

| Kommun | 2023 | 2040 | Förändring, ca |
|---|---:|---:|---:|
| Uppsala | 245 300 | 285 300 | +16,3 % |
| Knivsta | 20 700 | 24 300 | +17,4 % |
| Karlskrona | 66 400 | 63 900 | -3,8 % |
| Härnösand | 24 700 | 22 500 | -8,9 % |

Källor: [SCB 2024, Uppsala län](https://www.scb.se/contentassets/8bf29ebdf4f744259ae62c97425818b3/be0401_2024i40_br_be51br2403.pdf#page=20), [Blekinge](https://www.scb.se/contentassets/8bf29ebdf4f744259ae62c97425818b3/be0401_2024i40_br_be51br2403.pdf#page=120), [Västernorrland](https://www.scb.se/contentassets/8bf29ebdf4f744259ae62c97425818b3/be0401_2024i40_br_be51br2403.pdf#page=125). Procent beräknade från avrundade folkmängder. Hämta senaste kommunala prognoser för Karlskrona och Härnösand innan aktuell jämförelse. Uppsala 2040 = 285 300 enligt SCB 2024 och 280 000 enligt kommunens 2026-utblick; modeller och årgångar skiljer sig. Differensen är inte ett uppmätt prognosfel.

## P0.4/P1 – ännu inte utfört

[HYPOTHESIS / UNVERIFIED LEAD] Kommunal kapacitetsplanering med flera prognosårgångar kan ha större praktiskt värde än en statisk nationell dashboard. Motbevis: befintliga verktyg hanterar redan prognosrevisioner, upptagningsområden och kapacitetsmått utan väsentlig manuell återberäkning. Nästa billigaste test: intervjua två lokalförsörjnings- eller verksamhetsplanerare, kartlägg ett konkret befintligt arbetsflöde, jämför en syntetisk prototyp med aktuell rutin. Ingen verifierad betalningsvilja eller effekt.

## Status och överlämning

- P0.1: tabell lokaliserad; full extraktion och kontroll återstår.
- P0.2: WDI/UN-källursprung och metod bekräftade; exakt WPP-version/variant återstår.
- P0.3: aktuell Uppsala-prognos verifierad; äldre jämförelser bevarade tydligt; aktuella jämförelsekommuners egna prognoser återstår.
- P0.4/P1: queued, ingen utfalls- eller kundvalidering ännu.
- Uppdragets lokala runtime-status förblir queued tills faktisk körning kan bekräftas.

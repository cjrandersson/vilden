# FCM-SIBYL-DEMO-002 — Demografisk verifiering och möjlighetsanalys

Datum: 2026-12-25 | Version: 0.1 | Exekvering: HOSTED_TRANSITIONAL (ChatGPT) | Status: delresultat/checkpoint.
Mandat: [köuppdrag](queue/FCM-SIBYL-DEMO-002_Forskningsuppdrag.md). Underlag: [basrapport](FCM-SIBYL-DEMO-001_Sveriges_demografiska_omstallning_2000-2040_v0.1.md). Ingen ändring av basrapporten.

## Beslut

Gå vidare med liten, reproducerbar prototyp för kommunal kapacitetsplanering med aggregerade offentliga data. Undersök interoperabilitet och självständigt boende, men bygg inte omsorgsprodukt före behovskontroll. Befolkningsförändring är inte liktydig med budget, köpkraft eller omsorgsbehov.

## P0.1 — rikets åldersstruktur (delvis verifierad)

SCB:s huvudframskrivning 2026, publicerad 16 april 2026, förutser svag ökning 2026–2030 (i genomsnitt drygt 5 000 per år) och en ändrad ålderssammansättning. Antagandet om massflyktsdirektivets upphörande 2027 påverkar kort sikt; SCB redovisar även ett alternativ med cirka 13 000 per år om gruppen inte lämnar. Detta är ett modellantagande, inte en förutsägelse av individers agerande. [D1–D2]

| Åldersklass | 2025, observerat (avrundat) | 2035, huvudframskrivning (avrundat) |
|---|---:|---:|
| 0–5 | 638 000 | 626 000 |
| 6–15 | 1 238 000 | 1 055 000 |
| 16–24 | 1 107 000 | 1 145 000 |
| 25–69 | 5 938 000 | 6 034 000 |
| 70–84 | 1 381 000 | 1 433 000 |
| 85+ | 304 000 | 483 000 |
| Summa avrundade grupper | 10 606 000 | 10 776 000 |

Källa: SCB [D2]. Grupperna är disjunkta; summorna är kontrollsummor för de visade avrundade cellerna, inte officiella exakta totaler. 85+ ökar med ungefär 59 % enligt dessa avrundade celler; 6–15 minskar ungefär 15 %. SCB anger också 817 000 personer 80+ år 2030 (7,7 %) [D1]. 80+ innefattar 85+. Blanda inte dessa åldersdefinitioner med 20–64 och 65+.

Illustration (1 block ≈ 50 000 personer; avrundat):
```text
85+ 2025  ██████       304 000 utfall
85+ 2035  ██████████   483 000 framskrivning
```

**Kvarstår:** exakt årlig tabell 2025–2040 och summakontroll mot officiell total, särskilt 20–64, 65+, 80+, 85+. Identifierat primärtabell [D3], TAB5974 (BefolkprognRevNb), 2026–2120; komplettera med utfall från BE0101. Välj totalt för inrikes/utrikes född (eller båda delgrupperna, aldrig summan plus total), båda könen (eller separat summa), enskilda åldrar inklusive högsta öppna grupp, år 2026–2040, folkmängd per 31 december. För utfall 2025 samma ålder/kön/definition. Aggregera disjunkta 0–5, 6–15, 16–19, 20–64, 65–79, 80–84, 85+; härled överlappande 65+ och 80+. Behåll uttagsmetadata och råfil. Fullständiga celler kunde inte hämtas i detta pass; inga interpolerade celler.

## P0.2 — migrationsavvikelsen (ursprung verifierat, exakt variant kvarstår)

Monitly search → inspect → get_series, serie Sweden / Net migration, WDI SM.POP.NETM, dataset 21943, dataId 400561, senaste period 2025: 55 209 (2023), 50 115 (2024), 47 079 (2025). [D4] WDI:s egen sida visar samma 47 079 med FN:s World Population Prospects som ursprung och CC BY 4.0 [D5]. SCB redovisar 89 434 invandringar, 77 483 utvandringar, netto 11 951 för 2025 [D6]. Differens 35 128 personer; inte ett statistiskt fel som får korrigeras godtyckligt.

WDI/Monitly räknas som ett ursprung (FN), separat från SCB:s folkbokföringsbaserade statistik. [D7] beskriver WPP 2024 som skattningar och framskrivningar. [HYPOTHESIS / UNVERIFIED LEAD] Värdet 47 079 är sannolikt ett projekterat FN-värde från WPP 2024, men exakt variant och tabellcell har inte bekräftats. Falsifiering: matcha WDI-metadata mot nedladdad WPP-variant, Sverige, 2025 och enhet. Tills dess använd SCB för nationellt observerat netto, WDI endast som separat modellserie. Ingen sammanvägning.

## P0.3 — kommunal jämförelse (delvis verifierad)

| Kommun, egen prognos 2026 | 2025 utfall | 2035 prognos | 2040 |
|---|---:|---:|---:|
| Uppsala | 249 726 | ca 269 000 | ca 280 000 (utblick) |
| Eksjö | 17 660 | 16 986 | ej i serien |
| Karlstad | 99 007 | ökning ca 0,6 %/år 2026–2035 | ej i serien |

Uppsala: kommunens redovisade 80+ är 13 080 (2025), 18 200 (2035) och 19 300 (2040); skolåldrar 6–15 summerar 27 346, 24 760 och 25 620. Summerat från kommunens tabell s. 24; avrundade prognosband. 2040 är en osäkrare utblick efter prognosperioden. Eksjö: 20–64 från 9 066 till 8 630; 85+ från 682 till 1 011; folkmängden krymper. Karlstad: 80+ cirka 30 % ökning på tio år, samtidigt som skolåldrarna 6–15 minskar. [D8–D10] Kommunernas egna antaganden skiljer sig, så jämförelsen avser riktning, inte identisk modell. Karlstads exakta 2035-total behöver separat tabelluttag. För jämförbarhet komplettera med SCB:s enhetliga kommunframskrivning och lokala kapacitetsdata.

## P0.4 — arbetskraft, hälsa och omsorg (delvis verifierad)

- SCB AKU 2025 (15–74 år): sysselsättningsgrad 69,0 %, arbetslöshet 8,8 %, faktiskt arbetade timmar 156,1 miljoner per vecka; 376 000 undersysselsatta. [D11] Demografisk försörjningskvot mäter inte faktisk arbetad tid eller arbetskraftsreserv.
- Eurostat HLY vid 65 (tepsr_sp320/hlth_hlye, 2005–2024): mått på förväntade år utan aktivitetsbegränsning, inte ett kliniskt omsorgsmått. Metadata verifierad; svenska celler och könsuppdelning återstår. [D12]
- Socialstyrelsen 2025: 350 000 personer 65+ hade pågående beslut om minst en socialtjänstinsats den 31 oktober; årsandel hemtjänst 11,7 % kvinnor/8,6 % män, särskilt boende 6,1 %/4,0 %. [D13] Årsandelar och punktmätning är olika mått. Kontrollera 65–79/80+ och kommunvariation i databasen; extrapolera inte resursbehov från dessa totalsiffror.
- SKR:s scenario 2023–2033 anger cirka 32 % större personalbehov inom äldreomsorg om arbetssätt och bemanning per behov är oförändrade. [D14] Inte faktisk rekryteringsprognos; förändrad hälsa, arbetstid, organisation och teknik kan flytta utfallet. Inga data om lokaler eller lokala vakanser verifierade. Befintliga alternativ är kommunens budget/prognosarbete och Socialstyrelsens jämförelser; kartlägg verktyg och dubbelregistrering före utveckling.

## P1 — prioriterade, falsifierbara hypoteser

1. **Kommunal kapacitetsplanering.** [HYPOTHESIS / UNVERIFIED LEAD] En lokal, transparent scenariomotor kan minska omställningstid för planering där barnkullar och äldregrupper utvecklas i olika riktning. Användare: kommunala planerare; alternativ: befintliga prognosblad/BI och SCB. Motargument: flaskhalsen är politiska beslut och fastigheter, inte beräkning. Falsifierare: bygg ett syntetiskt kapacitetsfall och jämför tid, reproducerbarhet och avvikelse mot ordinarie kalkyl; avstå om inget arbetsmoment förbättras. Beroende: årgångsmetadata, aggregerade lokal- och budgetdata. Föreslagen kod MIT, ej skapad; SCB-data CC0 där öppna, källangivelse enligt villkor [D15]. Ingen individdata; risk för slutsatser på små celler.
2. **Lokal-first administrativ interoperabilitet.** [HYPOTHESIS / UNVERIFIED LEAD] Öppen validering och export minskar dubbelregistrering i kommunala överlämningar. Alternativ: befintliga API:er, integrationer och standarder. Motargument: upphandling/säkerhet snarare än filformat är hindret; ny integration kan öka arbete. Falsifierare: syntetiska poster, mät handgrepp, fel och export–import utan leverantör. Beroenden: laglig åtkomst, befintliga standarder, säkerhetsgranskning. Kodlicens föreslagen MIT; schema-, standard- och dataförutsättningar ännu okända. Inga verkliga ärenden.
3. **Självständigt boende.** [HYPOTHESIS / UNVERIFIED LEAD] En öppen, lokal och frivillig checklista/överlämning kan stödja äldre och anhöriga utan molnberoende. Alternativ: trygghetslarm, kommunala insatser, analoga checklistor. Motargument: ytterligare digitalt gränssnitt kan skapa otrygghet och merarbete. Falsifierare: frivilligt, syntetiskt demoflöde med tillgänglighetstest; mät slutförande, antal hjälpsteg och återställning utan nät; stoppa om analogt alternativ är bättre. Ingen medicinsk funktion eller effektpåstående; beroende på samtycke, tillgänglighet, säkerhet. Kod föreslagen MIT; ingen extern modell eller data behövs för testet.

## Källregister

Alla åtkomstdatum 2026-12-25. Publicerings-/uppdateringsdatum angivna där verifierade. Källornas originalbenämningar bevarade; inga intervjuer utförda.

- D1 SCB, *Sveriges framtida befolkning 2026–2070*, Demografiska rapporter 2026:3, 2026-04-16: https://www.scb.se/hitta-statistik/statistik-efter-amne/befolkning-och-levnadsforhallanden/befolkningens-sammansattning-och-utveckling/befolkningsframskrivningar/produktrelaterat/rapporter/sveriges-framtida-befolkning-2026-2070/
- D2 SCB, *Antalet födda fortsätter att minska*, 2026-årgång, samma ursprung som D1: https://www.scb.se/hitta-statistik/statistik-efter-amne/befolkning-och-levnadsforhallanden/befolkningens-sammansattning-och-utveckling/befolkningsframskrivningar/pong/statistiknyhet/sveriges-framtida-befolkning-2026-2070/
- D3 SCB, *Folkmängd efter inrikes/utrikes född, ålder och kön*, TAB5974, 2026-04-16: https://www.statistikdatabasen.scb.se/pxweb/sv/ssd/START__BE__BE0401__BE0401A/BefolkprognRevNb/ ; utfall https://www.scb.se/BE0101
- D4 Monitly (åtkomstlager WDI): https://monit.ly/datasets/21943
- D5 World Bank, *Net migration*, SM.POP.NETM, senaste 2025: https://data.worldbank.org/indicator/SM.POP.NETM?locations=SE
- D6 SCB, *Befolkningen växer trots fortsatt lågt barnafödande 2025*: https://www.scb.se/hitta-statistik/statistik-efter-amne/befolkning-och-levnadsforhallanden/befolkningens-sammansattning-och-utveckling/befolkningsstatistik/pong/statistiknyhet/befolkningsstatistik-ar-2025-omgang-1/
- D7 UN Population Division, *World Population Prospects 2024*: https://population.un.org/wpp/
- D8 Uppsala kommun, *Befolkningsprognos 2026–2035 med utblick mot 2050*, 2026, tabell s. 23–24: https://www.uppsala.se/contentassets/1171542a6c1b49e2bf1c69a7ce4c027d/befolkningsprognos_uppsala-kommun_2026.pdf
- D9 Eksjö kommun, *Befolkningsprognos 2026–2035*: https://eksjo.se/kommun-och-politik/kommunfakta-och-statistik/befolkning
- D10 Karlstads kommun, *Befolkningsprognos*, uppdaterad 2026-10-09: https://karlstad.se/kommun-och-politik/kommunfakta/statistik/befolkningsprognos
- D11 SCB, AKU 2025, 2026-02-24: https://www.scb.se/hitta-statistik/statistik-efter-amne/arbetsmarknad/utbud-av-arbetskraft/arbetskraftsundersokningarna-aku/pong/statistiknyhet/arbetskraftsundersokningarna-aku-2025/
- D12 Eurostat, *Healthy life years at age 65 by sex*, uppdaterad 2026-07-17: https://ec.europa.eu/eurostat/databrowser/view/tepsr_sp320/default/table?lang=en
- D13 Socialstyrelsen, *Statistik om socialtjänstinsatser till äldre 2025*, 2026-04-21: https://www.socialstyrelsen.se/statistik-och-data/statistik/alla-statistikamnen/socialtjanstinsatser-till-aldre/
- D14 SKR, *Välfärdens kompetensförsörjning – Personalprognos 2023–2033*, s. 25: https://skr.se/download/18.14fb7b721997a8f53f2ac06/1758714323525/SKR_A4_Valfardens-kompetensforsorjning.pdf
- D15 SCB användningsvillkor: https://www.scb.se/om-scb/om-scb.se-och-anvandningsvillkor ; statistik som annan myndighet ansvarar för kan ha särskilda villkor.

## Nästa checkpoint

P0.1 delvis verifierad, P0.2 delvis verifierad, P0.3 delvis verifierad, P0.4 delvis verifierad. P1 tre hypoteser formulerade, oprövade. Ingen fullständig godkänd leverans ännu. Nästa körning: åldersuttag TAB5974, FN-variantmatchning, Karlstads exakta tabell, HLY och åldersspecifik omsorg samt lokal kapacitet. Ingen persondata, inga externa betaltjänster.

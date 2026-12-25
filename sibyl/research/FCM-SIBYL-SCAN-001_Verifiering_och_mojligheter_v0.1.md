# FCM-SIBYL-SCAN-001 — Verifiering och möjligheter 2031–2041

Datum: 2026-12-25 | Version: 0.1 | Exekvering: HOSTED_TRANSITIONAL (ChatGPT) | Status: delresultat/checkpoint.
[Köuppdrag](queue/FCM-SIBYL-SCAN-001_Forskningsuppdrag.md) · [Basbrief](FCM_Sibyl_Researchbrief_2026-12-24.md)

## Beslut

Behåll dataägande och produktinformation som första experiment. Energi och omsorg hålls på problemupptäcktsnivå. Ingen av de fyra riktningarna har verifierad marknadslucka eller betalningsvilja. Prioriteringen baseras på möjlighet att testa oberoende med syntetiska data och utan extern kostnad.

## P0.1 — källkontroll av briefen

| Påstående i brief | Kontroll |
|---|---|
| Automerge: CRDT, persistens, synk och MIT | Bekräftat i projektets repo och LICENSE [S1]; funktion är projektbeskrivning, ej oberoende säkerhetsvalidering. |
| IEA 2025: 415 TWh 2024, 945 TWh 2030, ca 1 200 TWh 2035 | Bekräftat [S5]. Globala skattningar/scenarier, ej svensk prognos. Ny rapport 2026 [S6] uppdaterar nivåer: 485 TWh 2025, cirka 950 TWh 2030; osäkerhet efter 2030. |
| PyPSA MIT | Bekräftat i LICENSE; dokumentationen CC BY 4.0 och filspecifika villkor [S7]. |
| EU DPP-registret lanserat 20 juli 2026 | Bekräftat genom EC:s daterade meddelande [S9]. |
| WHO: var sjätte person i världen 60+ år 2030 | Bekräftad projektion i faktablad 2025 [S12]. |
| WHO:s sammanfattning: vidareutbildning och kollegial träning | Bekräftad sammanfattning [S13], men 19 inkluderade artiklar av 10 475 och flertalet låg kvalitet enligt WHO. Underliggande artikel ej fulltextgranskad; inget stöd för effekt av just vår produkt. |
| SCB 2022: större andel 65+ i nästan alla kommuner 2040 | Bekräftat som äldre framskrivning [S14], ej aktuell prognos. 2026-årgången [S15] bekräftar åldrande nationellt men kommunuttag måste göras separat. |

## P0.2 — lokalt ägande (delvis verifierad)

Diggs uppdrag om sammanhållen digital infrastruktur, standardiserad data och motståndskraft [S4] styrker institutionell relevans, inte att en viss svensk förening eller kommun saknar offlinearbete. Dokumenterade svenska konkreta migreringsmisslyckanden/offlinebehov och faktisk betalningsvilja återstår. 

| Alternativ | Kodlicens, kontrollerad 2026-12-25 | Offline, export, synk och gräns |
|---|---|---|
| Automerge | MIT [S1] | Lokal persistens och merge/synk enligt repo. Bibliotek, inte komplett app; export, autentisering, nycklar, backup och synktransport är applikationens ansvar. |
| Joplin | AGPL-3.0-or-later som grundregel; särskilda underkataloger inklusive server har egna villkor; logotyp ej fri [S2] | Offline-first enligt repo; Markdown och import/export, alternativa synkmål. Verifiera fullständig export och återställning av bilagor/metadata i test. Serverlicens okänd i detta pass. |
| Syncthing | MPL 2.0 [S3] | Lokala filer förblir tillgängliga utan nät; synk när enheter samtidigt nåbara. Inget centraliserat lagringskrav enligt dokumentation; inte kollaborativ semantisk merge, behörigheter och versionshantering måste bedömas separat. |

Inga program installerade eller funktionstester körda. Kodlicenser är inte licens för användardata, modeller, protokollstandarder eller tredjepartsinnehåll. Pinning av versioner och beroendeaudit återstår. 

**Praktiskt experiment:** en mapp med syntetiska FCM-källkort i Markdown/JSON och bilagor; två enheter, avbruten synk, samtidiga ändringar, förlorad enhet, verifierad backup och full export/import till nytt verktyg. Använd först befintliga verktyg; bygg en komponent endast om ett konkret glapp kvarstår.

## P0.3 — energi (delvis verifierad)

| Källa | Upplösning | Begränsning/licens |
|---|---|---|
| Energimyndigheten/SCB kommunal och regional energistatistik [S8] | Årliga MWh per län/kommun; produktion, fjärrvärme, bränsle, slutanvändning, 2009–2024, uppdaterad 2026-03-06 | Inte effekt per timme eller kapacitet vid anslutningspunkt. SCB:s generella öppna data CC0, men annan statistikansvarig myndighets villkor kan avvika; datasetvillkor återstår. |
| Svenska kraftnät [S11] | Nationella/områdesvisa elflöden och timperioder enligt metodbeskrivning | Kontrollrummets uppgifter preliminära; förluster och mätning innehåller antaganden. Exakta exportformat, områden, API- och återanvändningsvillkor behöver verifieras. |
| IEA [S5–S6] | Globalt, årsdata och scenarier | 2025 års rapport: 415 TWh 2024, 945 TWh 2030, ca 1 200 TWh 2035. 2026 års rapport: 485 TWh 2025, 950 TWh 2030. 2026-rapport CC BY 4.0; underliggande datasetvillkor kontroll separat. |

PyPSA (MIT, dokumentation CC BY 4.0) är etablerat ramverk, inte verifierad svensk kommunmodell. [S7] Föreslå syntetiska scenarier med tre antaganden om efterfrågan, flexibilitet och överföringsbegränsning; redovisa även osäkerhetsintervall/parametrar. Årsenergi i MWh räcker inte för att avgöra anslutningskapacitet i MW. Motargument: det verkliga hindret kan vara nätanslutning, avtal och myndighetsprocesser, inte modellgränssnitt. Ingen verklig nätstyrning, värdering eller investeringsråd. Ett nyare IEA-underlag *Powering Artificial Intelligence* har identifierats [S18]; full jämförelse mot dess datatabeller återstår.

## P0.4 — digitala produktpass: batterier (delvis verifierad)

Bindande utgångspunkt: EU-förordning 2023/1542, artikel 77, bilaga XIII [S10]. Från 18 februari 2027 omfattas LMT-batterier (lätta transportmedel), industribatterier med kapacitet över 2 kWh och elfordonsbatterier som släpps ut på marknaden eller tas i bruk. Detta är inte ett krav på alla batterier eller befintliga varor. Tillgången är indelad: offentlig information, information för behöriga myndigheter/organ och viss information för aktörer med legitimt intresse, bland annat uppgifter nödvändiga för reparation, återtillverkning och återvinning. Ingen generell rätt att läsa eller återpublicera alla uppgifter. 

Kommissionens DPP-register och testmiljö öppnades enligt meddelandet 20 juli 2026 [S9]. Registret indexerar identifierare/metadata, inte all produktdata. Kommissionens DPP-tidslinje är uttryckligen indikativ; sektorsvisa ESPR-akter och deras övergångstid (i allmänhet minst 18 månader enligt EC:s översikt) är inte samma sak som batteriförordningens bindande datum. [S9] Exakta åtkomstakter och operativa behörighetskrav, övergångsbestämmelser för specifika äldre batterier, schema- och standardlicenser måste granskas före produktimplementation. Kontroll av förordningstexten är inte en fullständig juridisk bedömning.

Syntetisk prototyp: lokalt batteripass-schema, identifierare, versionshistorik, källor, separata offentliga/restriktiva fält, validering/export och synlig behörighetsmodell. Använd inga verkliga leverantörsuppgifter, anslut inte till EU-registret och påstå inte att prototypen är compliance-certifierad.

## P0.5 — omsorg (delvis verifierad)

WHO:s globala prognos och evidenssammanfattning [S12–S13] stödjer problemupptäckt, men inte effekt av ett nytt system. SCB 2026 visar fortsatt omfördelning till äldre åldrar [S15]. Socialstyrelsens rapportmeddelande 17 mars 2026 beskriver mer belastad arbetsmiljö, stora chefsgrupper (i genomsnitt 52 medarbetare i äldreomsorgen) och rekryteringssvårigheter [S16]. Sommaruppföljning beskriver utveckling av introduktionen bland redan vidtagna åtgärder [S17]. En teknisk lösning kan förvärra arbetsbelastningen. Faktiska arbetsflöden, befintliga introduktionsverktyg, lokala arbetsvillkor och underliggande WHO-artikel återstår.

Planera intervjuer (ingen kontakt nu): be personal/chef gå igenom en fiktiv introduktionssituation, kartlägg moment som redan fungerar, upprepade överlämningar och om enkla checklistor räcker. Mät antal handgrepp och tid i syntetiskt test, inte patient- eller omsorgsutfall. Inget patientdata, ingen övervakning eller medicinsk automation. 

## P0.6 — underhåll och finansiering (delvis verifierad)

Sovereign Tech Fund finansierar utveckling/underhåll av redan etablerade öppna digitala grundkomponenter; minsta kostnad enligt aktuell sida över 50 000 EUR, kräver ekosystemnytta, fri licens och historik. Nya prototyper kvalificerar sig inte där enligt villkoren. [S19] Ingen finansiering eller ansökan skapad. Alternativa modeller (hypoteser): betalt stöd/installation, gemensamt underhåll via konsortium, frivilliga bidrag, offentlig upphandling med öppna leveranser. Ingen verifierad betalningsvilja. Redovisa underhållsbudget, ansvar och exitplan före nästa investering. 

## P1 — tre prioriterade möjligheter, inga investeringsbeslut

1. **Portabel kunskapsyta för små kollektiv.** [HYPOTHESIS / UNVERIFIED LEAD] Användare kan behöva kombinationen läsbar arkivexport, offline och konfliktspårning. Befintliga Joplin/Syncthing/Automerge gör en ny helhetsapp svår att motivera. Mekanism: gemensamt källkort och portabel mapp, ingen obligatorisk molntjänst. Nytta: kontroll och återställbarhet. Mät exportens fullständighet, konfliktfall, återställningstid och antal handgrepp. Billigaste falsifierare: testa aktuella alternativ på två fiktiva enheter; avstå om de löser arbetet. Beroenden: licensgranskning och backup. Kod föreslagen MIT för nyskriven komponent; inga verkliga data/modeller, standardvillkor separat. Säkerhetsrisk: förlorad enhet och i praktiken centraliserade backupnycklar.
2. **Öppet batteripass-verktyg för mindre aktörer.** [HYPOTHESIS / UNVERIFIED LEAD] Verkstäder och tillverkare kan behöva lokal läsbar export och källkontroll utan leverantörslåsning. Alternativ: EU-registret, befintliga DPP-tjänster, kalkylblad; marknadskartläggning återstår. Mekanism: versionshanterad syntetisk import/export, validering och rättighetsseparering. Nytta: möjlighet att byta verktyg, undvika dubbelregistrering. Motargument: branschen har redan tillräckliga lösningar eller kräver certifierad integration. Falsifierare: jämför ett syntetiskt batteris export, återimport och spårbarhet med befintliga alternativ; avstå om inget gap eller åtkomsträtten blockerar. Kod föreslagen MIT, data syntetisk, modell ej nödvändig, scheman/standarder/licenser ännu inte verifierade. Risk: kommersiellt skyddade uppgifter och felaktigt compliance-påstående.
3. **Öppen energiscenarioyta.** [HYPOTHESIS / UNVERIFIED LEAD] Lokala planerare kan ha nytta av reproducerbara antaganden och lättillgänglig scenariovisualisering. Alternativ: PyPSA, BI och konsultmodeller. Motargument: detaljerad data och kompetens saknas eller existerande modeller räcker. Billigaste falsifierare: identifiera ett verkligt beslut genom framtida godkänd intervju, kontrollera datatillgång; kör en syntetisk modell och jämför reproducerbarhet och begriplighet. Stoppa om data inte räcker eller behov saknas. Kod kan bygga på MIT-ramverk, indata och solver/standardvillkor separat, inga privata nätdata. Ingen operativ styrning.

Omsorgsspåret hålls på intervjunivå, inte fjärde hypotes i P1. Oprövade funktions-, kostnads- och nyttoantaganden får inte presenteras som resultat.

## Källregister

Åtkomstdatum för alla 2026-12-25; publiceringsdatum angivet där verifierat. Projektens repo och licenser är föränderliga; versionsspecifik granskning kvarstår. Ingen dubbelräkning av rapport och sammanfattning.

- S1 Automerge repo och LICENSE, löpande: https://github.com/automerge/automerge ; https://github.com/automerge/automerge/blob/main/LICENSE
- S2 Joplin README och LICENSE (licensfil senast angiven 2025-01-01): https://github.com/laurent22/joplin/blob/dev/README.md ; https://github.com/laurent22/joplin/blob/dev/LICENSE
- S3 Syncthing FAQ och LICENSE, löpande: https://docs.syncthing.net/users/faq.html ; https://github.com/syncthing/syncthing/blob/main/LICENSE
- S4 Digg, *Vårt uppdrag*: https://www.digg.se/om-oss/vart-uppdrag
- S5 IEA, *Energy and AI*, 2025-04-10: https://www.iea.org/reports/energy-and-ai/executive-summary
- S6 IEA, *Key Questions on Energy and AI*, 2026-04-16, CC BY 4.0: https://www.iea.org/reports/key-questions-on-energy-and-ai ; https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary
- S7 PyPSA repo/LICENSE/REUSE, löpande: https://github.com/PyPSA/PyPSA ; https://github.com/PyPSA/PyPSA/blob/master/LICENSE ; https://github.com/PyPSA/PyPSA/blob/master/REUSE.toml
- S8 Energimyndigheten/SCB, *Kommunal och regional energistatistik*, tabeller uppdaterade 2026-03-06: https://www.scb.se/hitta-statistik/statistik-efter-amne/energi/energibalanser/kommunal-och-regional-energistatistik/ ; SCB villkor https://www.scb.se/om-scb/om-scb.se-och-anvandningsvillkor
- S9 EC, *The Digital Product Passport Registry is now live*, 2026-07-20: https://single-market-economy.ec.europa.eu/news/digital-product-passport-registry-now-live-2026-07-20_en ; översikt https://single-market-economy.ec.europa.eu/single-market/digital-product-passport_en ; https://single-market-economy.ec.europa.eu/single-market/digital-product-passport/dpp-registry_en
- S10 EU Regulation 2023/1542, art. 77 och Annex XIII, konsoliderad version identifierad 2026-08-13: https://eur-lex.europa.eu/eli/reg/2023/1542/ojn
- S11 Svenska kraftnät, *Beskrivning av statistiken*: https://www.svk.se/om-kraftsystemet/kraftsystemdata/elstatistik/beskrivning-av-statistiken/
- S12 WHO, *Ageing and health*, 2025-10-01: https://www.who.int/news-room/fact-sheets/detail/ageing-and-health
- S13 WHO Centre for Health Development, *New WKC publication sheds light on strategies to improve the LTC workforce*, 2025-11-25 (sammanfattning, ej oberoende replikation): https://kobe.who.int/resources/news/item/25-11-2025-new-wkc-publication-sheds-light-on-strategies-to-improve-the-ltc-workforce
- S14 SCB, *Fler äldre i alla län och kommuner 2040*, 2022-05-25: https://www.scb.se/hitta-statistik/statistik-efter-amne/befolkning-och-levnadsforhallanden/befolkningens-sammansattning-och-utveckling/befolkningsframskrivningar/pong/statistiknyhet/den-framtida-befolkningen-i-sveriges-lan-och-kommuner-2022-2040/
- S15 SCB, *Sveriges framtida befolkning 2026–2070*, 2026-04-16: https://www.scb.se/hitta-statistik/statistik-efter-amne/befolkning-och-levnadsforhallanden/befolkningens-sammansattning-och-utveckling/befolkningsframskrivningar/produktrelaterat/rapporter/sveriges-framtida-befolkning-2026-2070/
- S16 Socialstyrelsen, *Pressad arbetsmiljö och höga sjuktal en stor utmaning för äldreomsorgen*, 2026-03-17: https://www.socialstyrelsen.se/om-socialstyrelsen/pressrum/press/pressad-arbetsmiljo-och-hoga-sjuktal-en-stor-utmaning-for-aldreomsorgen/
- S17 Socialstyrelsen, *Fortsatt brist på vikarier för äldreomsorgen i sommar*, 2026: https://www.socialstyrelsen.se/om-socialstyrelsen/pressrum/press/fortsatt-brist-pa-vikarier--for-aldreomsorgen-i-sommar/
- S18 IEA, *Powering Artificial Intelligence*, ny rapport identifierad: https://www.iea.org/reports/powering-artificial-intelligence/executive-summary
- S19 Sovereign Tech Agency, *Sovereign Tech Fund*, löpande: https://www.sovereign.tech/programs/fund/

## Stoppkriterier och nästa körning

P0.1 centrala påståenden verifierade på källnivå; ny IEA-rapport och underliggande WHO-artikel kvarstår. P0.2–P0.6 delvis verifierade med konkreta återstående kontroller. P1 tre hypoteser och falsifierare formulerade; inga intervjuer eller tester genomförda. Nästa körning prioriterar dokumenterade svenska dataflyttfall, batteripassets åtkomstakt/schema, energidatans villkor samt underliggande OMSORG-review och introduktionsflöde. Detta är ett checkpoint, inte fullständig leverans. 

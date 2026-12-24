# Future Common Matter / Sibyl — researchbrief

**Datum:** 2026-12-24  
**Tidshorisont:** 2031–2041 (5–15 år)  
**Omfattning:** globala signaler, med möjliga tillämpningar i Sverige  
**Status:** utforskande underlag; möjligheter är hypoteser, inte investeringsrekommendationer.  
**Källor kontrollerade:** 2026-12-24

## Sammanfattning

1. **Lokalt ägda samarbetsverktyg:** byggstenar för att arbeta offline och synkronisera data finns redan. Möjlighet: en portabel kunskapsyta för små organisationer och lokala agentkollektiv. Tekniken bevisar inte betalningsvilja eller säkerhet.
2. **Energi och datacenter:** växande elbehov och lokala kapacitetsbegränsningar skapar ett möjligt behov av begripliga, öppna scenariomodeller. Möjlighet: beslutsstöd för kommuner och energigemenskaper, med tydliga antaganden och lokal dataförvaltning.
3. **Digitala produktpass:** EU bygger en infrastruktur för produktinformation. Möjlighet: öppna, flyttbara verktyg som hjälper mindre företag, reparatörer och återbrukare att använda informationen. Kraven är produktspecifika och utvecklas.
4. **Åldrande befolkning:** demografiska prognoser och forskning om omsorgens personalförsörjning motiverar undersökning av lättanvända samordningsverktyg. Möjlighet: stöd för kunskapsöverföring i omsorg utan att ersätta mänskliga relationer.

**Prioritering för FCM:** Börja med lokalt dataägande och produktinformation som två avgränsade prototypspår. Utforska energiplanering och omsorg genom intervjuer före produktutveckling. Detta är en strategisk bedömning, inte ett påstående om marknadsstorlek.

## Metod och läsanvisning

Fokus ligger på primärkällor: myndigheter, mellanstatliga organisationer och projektens egna kodförråd. En enskild rapport och dess sammanfattning räknas som **en** ursprungskälla. Projektsidor styrker funktioner och angiven licens, men inte effekt i produktion. Fakta, signal, tolkning och hypotes hålls åtskilda. En svag signal är här en tidig eller begränsad observation med möjlig betydelse, inte bevis för en bred trend.

Öppen källkod innebär här att den aktuella kodens licens har kontrollerats; det innebär inte automatiskt öppna data, öppna modellvikter, öppna standarddokument, oberoende drift eller en hållbar underhållsorganisation. Källornas engelska originaltitlar och innebörd bevaras i källförteckningen. Bedömningar om 2031–2041 är scenarier, inte prognoser.

## 1. Lokalt ägd samverkan och portabel kunskap

**Belagt:** Automerge beskriver ett bibliotek för lokalt lagrad data och synkronisering av samtidiga ändringar mellan användare. Projektets kodförråd anger MIT-licens. [1]

**Signal:** en öppen teknisk byggsten gör det möjligt att undersöka samarbete där användaren kan behålla en lokal kopia även vid tillfälligt nätverksavbrott. Detta visar teknisk möjlighet, inte hur utbredd användningen är. [1]

**Tolkning, 2031–2041:** organisationer kan komma att värdera möjligheten att flytta sin kunskap mellan leverantörer när molntjänster förändras, läggs ned eller blir dyrare. Det är en rimlig möjlighet, men inget i källan fastställer att efterfrågan kommer att öka.

**Möjlighet:** en lokal-först arbetsyta för projektanteckningar, källregister och samarbete mellan människor och deras agenter. Kärnfunktioner: mänskligt läsbara exporter, lokala kopior, versionshistorik och valfri synkronisering. Det passar FCM:s arkivarbete och kan ge Tellus 2 en konkret teknisk experimentyta.

**Kundhypotes:** små forskningskollektiv, föreningar och oberoende konsulter kan vilja betala för installation, utbildning och underhåll medan kärnan förblir öppen. Otestat.

**Mognad:** befintligt bibliotek; den föreslagna produkten är en konceptidé. **Osäkerheter och motargument:** synkroniseringskonflikter, återställning, behörigheter, borttappade enheter och driftsansvar kan göra en lokal lösning svårare än en etablerad molntjänst. CRDT-synkronisering är inte i sig ett fullständigt säkerhets- eller åtkomstsystem. Granska transitive beroenden, klienter och eventuell synkserver separat före ett teknikval.

**Nästa test:** intervjua fem möjliga användare om en faktisk förlust av åtkomst eller ett flyttproblem. Bygg därefter ett litet offline-test med två enheter och dokumentera export, återställning och konfliktfall.

## 2. Öppen energiplanering under ökande elbehov

**Belagt:** IEA uppskattade i sin rapport *Energy and AI* från 2025 att datacenter använde cirka 415 TWh el globalt under 2024. Rapportens basscenario anger ungefär 945 TWh år 2030 och cirka 1 200 TWh år 2035. Det är scenarioberäkningar, inte observerade framtida utfall. [2]

IEA beskriver också att påverkan kan vara geografiskt koncentrerad och att utbyggnad av nät och kritisk utrustning kan ta tid. [2] Detta är ett globalt resonemang och visar inte i sig en viss kapacitetsbrist i en svensk kommun.

**Signal:** växande diskussion om datacenters och elektrifieringens plats i lokala energisystem skapar ett möjligt behov av öppna antaganden och jämförbara scenarier. **Tolkning:** värdet kan ligga i begripligt beslutsunderlag snarare än i att hävda en exakt framtida elförbrukning.

**Öppen byggsten:** PyPSA är ett Pythonramverk för simulering och optimering av energisystem. Kodförrådet anger MIT-licens och nämner den fria optimeraren HiGHS samt kommersiella alternativ. [3] Licensen för ramverket gäller inte automatiskt indata, kartor, nätinformation eller varje tillägg. Modeller kräver kvalificerad validering.

**Möjlighet:** ett öppet gränssnitt som låter en kommun eller energigemenskap jämföra ett fåtal tydliga scenarier för elanvändning, flexibilitet och energilagring, med export av antaganden och resultat. Ingen direkt styrning av elnätet ingår i denna idé.

**Kundhypotes:** mindre aktörer saknar ibland resurser att själva sammanställa och granska scenarier. Betalningsvilja och datatillgång är inte verifierade.

**Mognad:** modelleringsramverket finns; anpassning för svenska lokala behov är obevisad. **Motargument och risker:** förenklade modeller kan ge falsk precision; känsliga eller proprietära nätdata kan saknas; professionella verktyg kan redan tillgodose behoven. Resultat är beroende av datakvalitet och antaganden, inte facit för nätbeslut.

**Nästa test:** intervjua kommunal energiplanerare och lokal nätaktör om ett konkret beslut; kartlägg tillgängliga data och skapa ett syntetiskt exempel med öppna verktyg. Redovisa osäkerhetsintervall och begränsningar.

## 3. Digitala produktpass och reparerbarhet

**Belagt:** EU-kommissionen beskriver digitala produktpass som informationsbärare för produkter, komponenter och material. Produktspecifika krav bestäms genom relevanta delegerade akter eller separat produktlagstiftning. [4] Kommissionen uppger att dess produktpassregister och testmiljö lanserades den 20 juli 2026. [5]

**Signal:** ett gemensamt informationslager håller på att etableras. Detta innebär inte att alla produktkategorier redan har samma krav eller att all produktdata kommer att vara offentligt tillgänglig. Rättigheter och tillgång kan skilja sig.

**Tolkning, 2031–2041:** om produktpass får bred användning kan kvalitet, portabilitet och tillgänglighet för reparatörer bli en egen infrastrukturfråga. Ett register bevisar inte att varor faktiskt repareras oftare.

**Möjlighet:** ett öppet verktyg för att strukturera produktinformation, kontrollera källhänvisningar och exportera uppgifter i de format som faktiskt krävs för en utvald produktgrupp. En separat reparatörsvy kan visa sådan information användaren har rätt att få tillgång till.

**Kundhypotes:** små producenter och återbruksaktörer kan behöva prisvärd hjälp med att hantera uppgifter utan leverantörsinlåsning. Detta måste testas; det är inte en fastställd marknadslucka.

**Mognad:** EU:s register är lanserat enligt kommissionen; förslaget till produkt är ett koncept. **Osäkerheter och motargument:** bindande krav varierar mellan produktgrupper, standarder och tekniska integrationer kan ändras, standarddokument kan vara avgiftsbelagda och vissa uppgifter kan vara skyddade. Öppet kodförråd ger inte automatiskt rätt att distribuera standarder eller leverantörsdata.

**Nästa test:** välj en produktkategori, läs dess aktuella rättsliga krav och tala med tre svenska tillverkare eller reparatörer. Bygg därefter endast en syntetisk import/exportprototyp och märk uttryckligen att den inte intygar regelefterlevnad.

## 4. Åldrande och kunskapsöverföring i omsorgen

**Belagt:** WHO uppskattar att en av sex människor i världen kommer att vara 60 år eller äldre 2030. [6] WHO:s sammanfattning av en evidensöversikt beskriver att fortbildning och kollegial utbildning hade positiva samband med personalens kompetens, tillfredsställelse och vård i de studier som sammanfattades. Resultatet visar inte att ett visst digitalt verktyg ger dessa effekter. [7]

**Sverige:** SCB:s regionala framskrivning från 2022 bedömde en högre andel personer 65 år och äldre 2040 än 2021 i samtliga län och i princip alla kommuner. Detta är en äldre framskrivning, inte en verifiering av den senaste prognosen. [8]

**Signal:** åldrande och behov av personalutveckling sammanfaller; kombinationen motiverar undersökning men bevisar varken lokal personalbrist eller ett specifikt produktbehov.

**Möjlighet:** ett lättanvänt, öppet verktyg för introduktion, rutiner och kollegial kunskapsöverföring, först med fiktiva exempel och utan personuppgifter. Designa tillsammans med personal och äldre; låt organisationen exportera sitt innehåll.

**Kundhypotes:** verksamheter kan vilja ha enklare och mer flyttbara utbildningsresurser. Det finns ingen verifierad betalningsvilja eller effektstorlek här.

**Mognad:** problemområde underbyggt av demografiska och forskningsbaserade källor; föreslagen lösning är obevisad. **Motargument och risker:** ytterligare ett system kan öka administrativ börda; arbetsvillkor och bemanning kan vara viktigare än programvara. Verkliga verksamhetsdata kan omfattas av sekretess, dataskydd och särskilda säkerhetskrav. Produkten ska inte fatta medicinska beslut.

**Nästa test:** samtala med omsorgspersonal och ansvariga om ett återkommande introduktionsproblem; mät tidsåtgång och upplevd nytta först i en frivillig, liten användarstudie.

## Gemensamma principer för en första prototyp

- **Ägande:** användaren ska kunna exportera sin data i dokumenterade, praktiskt användbara format.
- **Drift:** undersök självhostning och offlinefunktion där det är relevant. Dokumentera vad som faktiskt kräver en server, extern API-tjänst eller uppkoppling.
- **Öppenhet:** kontrollera licenser för kod, beroenden, data, modeller och standarder var för sig. Ange osäkerheter och versioner.
- **Bevis:** jämför med befintliga lösningar och intervjua användare före större bygge. Påstå inte effekt, efterfrågan eller betalningsvilja utan underlag.
- **Samhällsnytta:** bedöm vilka som får inflytande och vilka som riskerar att exkluderas; testa tillgänglighet och praktisk kontroll.

## Frågor för Sibyls fortsatta bevakning

1. Vilka svenska aktörer har dokumenterade problem med dataflytt och offlinearbete? Vilka fria alternativ använder de redan?
2. Vilka kommunala energidata är faktiskt öppna och tillräckligt detaljerade för scenariomodellering? Vilka begränsningar finns?
3. Vilka produktgrupper har antagna, tillämpliga krav på produktpass och vilka data kan reparatörer lagligen komma åt?
4. Vilka delar av omsorgspersonalens introduktion skulle kunna förbättras utan mer administration eller exponering av personuppgifter?
5. Hur finansieras långsiktigt underhåll av verktyg som förblir öppna och flyttbara?

## Källor och kontrollstatus

Samtliga länkar kontrollerades via webbsökning den **24 december 2026**. Projektsidor är föränderliga; versionsspecifik granskning behövs före implementation. Publiceringsdatum saknas där det inte tydligt framgår av kontrollerad sida.

1. **Automerge contributors — Automerge repository.** Löpande uppdaterat; publiceringsdatum ej angivet. Funktion och angiven MIT-licens. [GitHub](https://github.com/automerge/automerge).
2. **International Energy Agency — Energy and AI.** Publicerad 10 april 2025. En och samma rapport ligger bakom grundtal och scenarier; inga separata oberoende observationer. [Rapport](https://www.iea.org/reports/energy-and-ai/) · [sammanfattning](https://www.iea.org/reports/energy-and-ai/executive-summary). Rapportens prognoser är från 2025; nyare prognoser kan finnas.
3. **PyPSA contributors — PyPSA repository.** Löpande uppdaterat; publiceringsdatum ej angivet. Projektbeskrivning, MIT-licens och solveralternativ. [GitHub](https://github.com/PyPSA/PyPSA).
4. **European Commission — Digital Product Passport.** Löpande uppdaterad; ursprungligt publiceringsdatum ej angivet. [Kommissionens översikt](https://single-market-economy.ec.europa.eu/single-market/digital-product-passport_en).
5. **European Commission — The Digital Product Passport Registry is now live.** Publicerad 20 juli 2026. [Kommissionens nyhet](https://single-market-economy.ec.europa.eu/news/digital-product-passport-registry-now-live-2026-07-20_en).
6. **World Health Organization — Ageing and health.** Publicerad 1 oktober 2025. [Faktablad](https://www.who.int/news-room/fact-sheets/detail/ageing-and-health).
7. **WHO Centre for Health Development — New WKC publication sheds light on strategies to improve the LTC workforce.** Publicerad 25 november 2025. Sammanfattar en finansierad evidensöversikt; behandlas inte som en oberoende replikation av den översikten. [WHO](https://kobe.who.int/resources/news/item/25-11-2025-new-wkc-publication-sheds-light-on-strategies-to-improve-the-ltc-workforce).
8. **Statistiska centralbyrån — Fler äldre i alla län och kommuner 2040.** Publicerad 2022; exakt datum inte verifierat här. Regional framskrivning för 2022–2040, inte senaste säkerställda prognos. [SCB](https://www.scb.se/hitta-statistik/statistik-efter-amne/befolkning-och-levnadsforhallanden/befolkningens-sammansattning-och-utveckling/befolkningsframskrivningar/pong/statistiknyhet/den-framtida-befolkningen-i-sveriges-lan-och-kommuner-2022-2040/).

## Begränsningar

Detta är en första orientering, inte en systematisk litteraturöversikt eller en marknadsundersökning. Underlaget överrepresenterar europeiska regelverk och engelskspråkiga institutioner. Ingen intervju, användarstudie, fullständig konkurrenskartläggning eller oberoende granskning av kod och samtliga beroenden har genomförts. Teknikernas lokala användbarhet, rättsliga förutsättningar och finansiering kräver separat verifiering. Källornas prognoser och projektstatus kan ha ändrats efter åtkomstdagen.

---
id: FCM-SIBYL-DEMO-002
owner: Sibyl
priority: P0
status: in_progress
execution_mode: HOSTED_TRANSITIONAL
last_checkpoint: 2026-12-25
run_state: partial_checkpoint
created: 2026-12-24
input: ../FCM-SIBYL-DEMO-001_Sveriges_demografiska_omstallning_2000-2040_v0.1.md
---
# Uppdrag: demografi 2040 – verifiering och möjlighetsanalys

Starta vid nästa tillgängliga Sibyl-körning. Detta dokument är en arbetsorder, inte bevis på att en process redan körs. Följ Sibyls systemprompt, Exploratory Hypothesis Mode och Bilingual Source Integrity.

## Beslut
Vilka demografiskt drivna behov i Sverige 2030–2040 motiverar fortsatt forskning och små, lokala, öppna prototyper för Future Common Matter?

## P0 – verifiering innan slutsats
1. Extrahera SCB:s **2026-årgång** av huvudframskrivningen per år 2025–2040, för 0–5, 6–15, 20–64, 65+, 80+, 85+. Ange att grupperna kan överlappa, eller redovisa disjunkta band separat. Källa, tabell-ID, dimensioner, uttagsdatum och enheter är obligatoriska. Kontrollera summor mot totalen.
2. Förklara eller lämna uttryckligen olöst avvikelsen mellan WDI/Monitly (47 079) och SCB:s registerflyttnetto (11 951) år 2025. Sök ursprungsmetadata för SM.POP.NETM; räkna inte åtkomstlagret som oberoende källa.
3. Hämta senaste kommunala prognos för Uppsala och minst två jämförelsekommuner med olika befolkningsriktning. Håll prognosårgångar isär. Dokumentera otillgängliga uppgifter.
4. Motpröva slutsatserna med sysselsättning, arbetade timmar, hälsosamma levnadsår, åldersspecifik omsorgsefterfrågan, lokalkapacitet och befintliga lösningar. Koppla inte enbart ålder till behov eller köpvilja.

## P1 – möjligheter
- Pröva och rangordna högst tre hypoteser: kommunal kapacitetsplanering, lokal-first administrativ interoperabilitet, självständigt boende.
- För varje hypotes: berörd grupp, mekanism, befintliga alternativ, starkaste motargument, minsta falsifieringstest, mätbart nyttomått, beroenden, licensstatus och integritetsrisk.
- Varje obelagd hypotes märks exakt `[HYPOTHESIS / UNVERIFIED LEAD]`. Inga fabricerade marknadsstorlekar eller effektmått.

## Leverans
Svensk Markdown i `sibyl/research/`, med datum, versionsnummer och källa per påstående. Föreslaget filnamn: `FCM-SIBYL-DEMO-002_Verifiering_och_mojlighetsanalys_v0.1.md`. Bifoga reproducerbar data i tabell/CSV-text om möjligt. Särskilj observation, skattning, huvudprognos, scenario och hypotes. Ändra inte basrapporten eller modellkonfigurationen. Publicera inga personuppgifter eller arbetsgivarens interna data.

## Stoppkriterier
- P0: varje punkt får verifierad eller blockerad status med bevis/kvarstående okänd faktor.
- P1: högst tre testbara hypoteser med tydlig beslutspunkt; inga kommersiella löften.
- Om verktyg eller åtkomst saknas, dokumentera blockeraren; skriv inte om saknade källor som om de lästs.
- Markera status in_progress först när exekvering faktiskt startat och completed först efter verifierad leverans.

## Körningslogg 2026-12-25

Faktisk verktygsstödd källgranskning i ChatGPT enligt godkänt [driftbeslut](../../STATUS.md). [Delresultat och kvarstående verifiering](../FCM-SIBYL-DEMO-002_Verifiering_och_mojlighetsanalys_v0.1.md), commit `a309c268fa26453e1ad2e031de62bcd904e4b553`. Uppdraget är påbörjat och delresultatet är sparat; ingen process körs i bakgrunden. Status in_progress avser forskningsarbetets livscykel, inte en aktiv daemon. Vid återgång till den lokala runnern behöver uppdraget återköas enligt runnerns kontrakt efter avstämning. Completed först efter verifierad återstående leverans.

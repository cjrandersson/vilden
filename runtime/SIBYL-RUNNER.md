# Sibyls körmotor — första version

Sibyls uppdrag, systemprompt och underlag ligger i repot. Körmotorn skickar ett angivet köat uppdrag och dess `input` till en uttryckligen vald modelladapter. Ingen modell eller tjänst är förvald. Node.js 20 eller senare krävs; inga nya paket behöver installeras.

## Vad en körning gör

1. Läser ett Markdown-uppdrag under `sibyl/research/queue/` med `id`, `status: queued` och `input: ../fil.md` i frontmatter. Underlaget ska ligga under `sibyl/research/`.
2. Skickar hela uppdraget, hela underlaget och `sibyl/systemprompt.md` till vald modell. En hostad leverantör får därmed tillgång till hela detta innehåll. Välj tjänst och underlag därefter.
3. Sparar ett unikt körregister i `sibyl/research/runs/<uppdrags-id>/<körnings-id>/`: `status.json` och, vid svar, `draft.md`. Registret anger modell, adapter, tid, SHA-256 för indata och resultatstatus. API-nyckeln skrivs inte till fil.
4. Märker svaret `draft_unverified`. Vid anslutnings- eller modellfel anges `failed`. Uppdragets status ändras inte automatiskt och inget committas. Körningar kan startas flera gånger; välj aktivt vilken som ska granskas.

**Ingen webbsökning, källhämtning eller automatisk faktakontroll finns i versionen.** En modell kan hitta på källor även om prompten förbjuder det. Resultatet måste granskas, källor öppnas och uppdragets krav kontrolleras av en människa eller en separat verifierbar forskningsprocess innan det betecknas som verifierat eller klart. En färdig modellrespons är inte ett färdigt forskningsuppdrag.

## Hostad modell: OpenAI-kompatibelt chat completions-API

Välj själv leverantör och modell och kontrollera kostnad, datavillkor och att API:t stöder `chat/completions`, `max_tokens` och `temperature`. På Windows PowerShell, exempel med platshållare:

```powershell
$env:SIBYL_API_KEY = 'DIN_NYCKEL'
node runtime/sibyl-runner.js --task sibyl/research/queue/FCM-SIBYL-SCAN-001_Forskningsuppdrag.md --adapter openai-compatible --model DIN_MODELL --endpoint https://DIN_API_HOST/v1 --max-tokens 1500
Remove-Item Env:SIBYL_API_KEY
```

På macOS/Linux:

```sh
export SIBYL_API_KEY='DIN_NYCKEL'
node runtime/sibyl-runner.js --task sibyl/research/queue/FCM-SIBYL-SCAN-001_Forskningsuppdrag.md --adapter openai-compatible --model DIN_MODELL --endpoint https://DIN_API_HOST/v1 --max-tokens 1500
unset SIBYL_API_KEY
```

Ange bas-URL; `/chat/completions` läggs till. Använd aldrig en faktisk nyckel i kommandon som kan hamna i delad shellhistorik, dokument eller Git. Beroende på leverantör kan ett konto och betalning krävas; inget konto eller abonnemang skapas av detta verktyg. Kompatibilitet varierar och måste testas mot vald tjänst.

## Lokal modell: Ollama som ett val

```sh
node runtime/sibyl-runner.js --task sibyl/research/queue/FCM-SIBYL-SCAN-001_Forskningsuppdrag.md --adapter ollama --model sibyl --endpoint http://127.0.0.1:11434 --max-tokens 1500
```

Adaptern använder Ollamas `/api/chat`. Modellen och tjänsten måste redan finnas. HTTP är bara tillåtet mot localhost; övriga endpoints måste använda HTTPS. Temperatur är satt till 0 och svaret har ett uttryckligt tak, men det garanterar inte identiska svar. Indata är begränsad till 500 000 byte per fil; välj gränser utifrån modellens faktiska kontextfönster.

## Testa och fortsätt

```sh
node --test test/sibyl-runner.test.js
```

Tester använder en lokal simulerad modellserver och orsakar inga externa API-kostnader. Innan schemalagd eller autonom forskning behövs en tillgänglig värdmiljö, modellkonfiguration, budgetgräns, sök- och källhämtning, hantering av promptinjektion från källor, verifiering och en mekanism som granskar och publicerar resultat. Ingen sådan driftsättning eller schemaläggning ingår ännu.

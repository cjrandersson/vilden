# Sibyl — driftstatus

Beslutsdatum: 2026-12-25  
Beslut: Godkänt av CJ i ChatGPT.  
Driftläge: **HOSTED_TRANSITIONAL**  
Mandat: oförändrat; se [systemprompt](systemprompt.md) och [corpus](corpus.md).

## Exekveringskontrakt

- ChatGPT används som temporär, verktygsstödd exekveringsmiljö för Sibyls forskning. Den aktuella ChatGPT-sessionens modell utför arbetet under Sibyls mandat; ingen separat modellserver, ny API-nyckel, extern betaltjänst eller abonnemang skapas.
- GitHub är kanonisk kö, resultatarkiv och spårbar beslutslogg. Uppdrag, källregister, resultat och checkpoint dokumenteras där.
- Detta är inte en driftsatt autonom agent eller en kontinuerligt körande process. ChatGPT utför arbete när en session eller separat godkänd körning faktiskt aktiveras. Inga löften om exekvering mellan sessioner.
- Ingen förändring av [lokala runner-kontraktet](../runtime/SIBYL-RUNNER.md), inference-adaptrarna, lokala modeller eller deras konfiguration. Runner är fortfarande lokal/konfigurerad API-exekvering och är inte ansluten till ChatGPT.
- Samma krav på primärkällor, källintegritet, hypotesmärkning, verifierbarhet, licenser, individuell suveränitet och dataminimering gäller. Endast offentliga forskningsdata används.
- Återgång till lokal drift sker först efter verifierad fungerande lokal inferens och källflöde, med oförändrade mandat och köformat.

## Godkänd kö

- [FCM-SIBYL-DEMO-002](research/queue/FCM-SIBYL-DEMO-002_Forskningsuppdrag.md) — svensk demografi, P0.
- [FCM-SIBYL-SCAN-001](research/queue/FCM-SIBYL-SCAN-001_Forskningsuppdrag.md) — globala öppna möjligheter, P0.

Båda uppdragen aktiveras för källgranskning 2026-12-25 i denna session. Faktiska resultat och eventuella hinder dokumenteras i separata forskningsfiler. Kökort är auktoritativa för respektive uppdragsstatus.

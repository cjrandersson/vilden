# Sibyl & Vilden

Two local agents: Sibyl researches and verifies claims; Vilden works on creative coding, DSP and deterministic implementation.

## Layout

- [`sibyl/`](sibyl/): Sibyl's finalized prompt, reference corpus and Ollama Modelfile.
- [`vilden/`](vilden/): Vilden's system prompt, vision, principles, journal and generated Ollama Modelfile.
- [`handoffs/`](handoffs/): the Vilden handoff contract and an `active/` directory.
- [`runtime/`](runtime/): Node.js context builder, journal appender and Zod validator mock.
- [`archive/`](archive/): historical notes, not current configuration.

## Relay

Sibyl research → [`handoffs/active/*.md`](handoffs/active/) → Vilden → Zod validation.
Start from [the handoff template](handoffs/TEMPLATE.md).
The mock validates JSON actions; it does not dispatch actions, run code or connect to Max/MSP.

## Local commands

```sh
npm install
npm run test:zod
npm run journal -- "Record a decision or a test result"
npm run build:vilden
ollama create vilden -f vilden/Modelfile
ollama create sibyl -f sibyl/Modelfile
```

The journal command appends one timestamped entry; it does not run Git.
Rebuild Vilden's Modelfile after changing any context file. Use `npm run build:vilden -- --check` to check for drift.

## Sibyl runner

A model-independent runner can create traceable research drafts using an explicitly chosen hosted API or Ollama. It does not search the web or verify sources. See [Sibyls körmotor](runtime/SIBYL-RUNNER.md) for setup, limits and tests.

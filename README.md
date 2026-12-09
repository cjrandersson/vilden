# Sibyl & Vilden

One repository for two local agents: Sibyl researches and verifies claims; Vilden works on creative coding, DSP and deterministic implementation.

## Layout

- [`sibyl/`](sibyl/): Sibyl's finalized prompt, reference corpus and Ollama Modelfile.
- [`vilden/`](vilden/): Vilden's existing system prompt and a placeholder Ollama Modelfile.
- [`handoffs/`](handoffs/): the Vilden handoff contract and an `active/` directory.
- [`runtime/`](runtime/): reserved for Node.js and Zod scripts; none are checked in yet.
- [`archive/`](archive/): historical notes, not current configuration.

## Relay

Sibyl research → `handoffs/active/*.md` → Vilden → Zod validation once the runtime is present.
Use [the handoff template](handoffs/TEMPLATE.md) to record inputs, expected results, tolerances and unresolved assumptions.

## Local commands

```sh
ollama create sibyl -f sibyl/Modelfile
```

Vilden's Modelfile names the base model only; it does not load the system prompt automatically.

`npm run journal` and `npm run test:zod` are intended commands, not available in this checkout.
There is no `package.json`, `commit-journal.js` or `zod-mock.js` here yet.
`vilden/vision.md`, `vilden/principer.md` and `vilden/journal.md` are not checked in.

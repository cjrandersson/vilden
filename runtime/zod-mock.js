import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
import { z } from 'zod';

const nonBlank = z.string().refine((value) => value.trim().length > 0, 'Must not be blank');

export const SetParameterSchema = z.object({
  type: z.literal('SET_PARAMETER'),
  target: nonBlank,
  value: z.number().finite(),
  rampTimeMs: z.number().finite().min(0).max(10_000).default(50),
}).strict();

export const InjectCodeSchema = z.object({
  type: z.literal('INJECT_CODE'),
  targetEngine: z.enum(['p5', 'threejs', 'node_for_max_script']),
  codeSnippet: nonBlank,
  description: z.string().max(200),
}).strict();

export const RequestTelemetrySchema = z.object({
  type: z.literal('REQUEST_TELEMETRY'),
  metrics: z.array(z.enum(['cpu_usage', 'audio_clipping', 'active_voices'])).nonempty(),
}).strict();

export const VildenActionSchema = z.discriminatedUnion('type', [
  SetParameterSchema, InjectCodeSchema, RequestTelemetrySchema,
]);

// Validation only. No action is dispatched and no submitted code is executed.
function runSmokeTests() {
  const parameter = { type: 'SET_PARAMETER', target: 'filter.cutoff', value: 800 };
  const proposal = { type: 'INJECT_CODE', targetEngine: 'p5', codeSnippet: 'line(0, 0, 5, 5);', description: 'Sketch a line' };
  const telemetry = { type: 'REQUEST_TELEMETRY', metrics: ['cpu_usage', 'active_voices'] };
  const accepted = [
    [parameter, { ...parameter, rampTimeMs: 50 }],
    [{ ...parameter, rampTimeMs: 0 }, { ...parameter, rampTimeMs: 0 }],
    [{ ...parameter, rampTimeMs: 10_000 }, { ...parameter, rampTimeMs: 10_000 }],
    [proposal, proposal],
    [telemetry, telemetry],
  ];
  for (const [input, expected] of accepted) assert.deepEqual(VildenActionSchema.parse(input), expected);

  const rejected = [
    { ...parameter, rampTimeMs: -1 }, { ...parameter, rampTimeMs: 10_001 },
    { ...parameter, value: '800' }, { ...parameter, value: Infinity },
    { ...parameter, target: '  ' }, { ...parameter, extra: true },
    { ...proposal, targetEngine: 'shell' }, { ...proposal, codeSnippet: ' ' },
    { ...proposal, description: 'x'.repeat(201) }, { ...telemetry, metrics: [] },
    { ...telemetry, metrics: ['disk'] }, { type: 'UNKNOWN' },
  ];
  for (const input of rejected) assert.equal(VildenActionSchema.safeParse(input).success, false);
  console.log(`Zod mock: ${accepted.length} accepted, ${rejected.length} rejected. No actions executed.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runSmokeTests();

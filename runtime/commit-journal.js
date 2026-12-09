import { appendFile, stat } from 'node:fs/promises';

const journal = new URL('../vilden/journal.md', import.meta.url);
const usage = 'Usage: npm run journal -- "decision, change or test result"';

async function main(args) {
  if (args.length === 0 || (args.length === 1 && args[0] === '--help')) {
    console.log(usage);
    return;
  }
  if (args.length !== 1 || args[0].startsWith('-')) throw new Error(usage);
  const raw = args[0];
  const entry = raw.trim();
  if (!entry || entry.length > 2000 || /[\p{Cc}\u2028\u2029]/u.test(raw)) {
    throw new Error('Journal entry must be one non-empty line, at most 2,000 characters, without control characters.');
  }

  if (!(await stat(journal)).isFile()) throw new Error('Expected vilden/journal.md to be a file.');
  const timestamp = new Date().toISOString();
  await appendFile(journal, `\n- **${timestamp}.** ${entry}\n`, { encoding: 'utf8', flag: 'a' });
  console.log(`Appended to vilden/journal.md (${timestamp}).`);
}

main(process.argv.slice(2)).catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});

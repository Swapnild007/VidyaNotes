import { loadContent, releaseReport } from './model.mjs';

const report = releaseReport(await loadContent());
if (process.argv.includes('--github-output')) {
  process.stdout.write('release_ready=' + report.ready + '\n');
} else {
  console.log(JSON.stringify(report, null, 2));
}
if (!report.ready && !process.argv.includes('--github-output')) {
  console.error('Publication blocked: the entire approved curriculum must be authored, reviewed and marked published with evidence.');
  process.exitCode = 1;
}

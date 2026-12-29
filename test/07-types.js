import * as assert from 'node:assert'
import { execFileSync, execSync } from 'node:child_process'
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

describe('TypeScript declarations in the npm package', function () {
  this.timeout(15000);
  let directory;
  const files = [];

  before(function () {
    directory = mkdtempSync(join(tmpdir(), 'jasali-'));
    const archive = execSync('npm pack --silent --ignore-scripts', {
      env: { ...process.env, npm_config_pack_destination: directory },
      encoding: 'utf8'
    }).trim();

    // Unpack as a consumer would see it, without downloading dependencies.
    const target = join(directory, 'node_modules', 'jasali');
    mkdirSync(target, { recursive: true });
    execFileSync('tar', ['-xzf', join(directory, archive), '-C', target, '--strip-components=1']);

    const readme = readFileSync('README.md', 'utf8');
    const examples = [...readme.matchAll(/```javascript\r?\n([\s\S]*?)```/g)];
    assert.ok(examples.length >= 3);
    examples.forEach(([, code], index) => {
      const file = join(directory, 'example-' + (index + 1) + '.mts');
      writeFileSync(file, code);
      files.push(file);
    });

    const api = join(directory, 'api.mts');
    copyFileSync('test/types.mts', api);
    files.push(api);
  });

  after(function () {
    if (directory) rmSync(directory, { recursive: true, force: true });
  });

  for (const resolution of ['nodenext', 'bundler']) {
    for (const exact of [true, false]) {
      it('compiles the README and API with ' + resolution + ' and exactOptionalPropertyTypes=' + exact, function () {
        execFileSync(process.execPath, [
          'node_modules/typescript/bin/tsc', '--strict', '--noEmit',
          '--module', resolution === 'nodenext' ? 'nodenext' : 'esnext',
          '--moduleResolution', resolution, '--exactOptionalPropertyTypes', String(exact),
          ...files
        ], { stdio: 'inherit' });
      });
    }
  }
});

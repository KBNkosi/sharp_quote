import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { dirname, resolve } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'

const require = createRequire(import.meta.url)
const frontendRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const lintRequire = createRequire(require.resolve('typescript-eslint'))
const parser = lintRequire('@typescript-eslint/parser')
// Resolve from the actual consumer so a second, vulnerable nested copy cannot
// be hidden by a patched minimatch installed at the frontend root.
const estreeRequire = createRequire(
  lintRequire.resolve('@typescript-eslint/typescript-estree'),
)
const { minimatch } = estreeRequire('minimatch')

test('the TypeScript parser resolves the reviewed patched minimatch', () => {
  assert.equal(estreeRequire('minimatch/package.json').version, '11.0.8')
})

test('parser-style glob options preserve matching and exclusions', () => {
  const cases = [
    ['src/App.tsx', 'src/**/*.{ts,tsx}', true],
    ['src/test/setup.ts', 'src/**/*.{ts,tsx}', true],
    ['.lint-probe.ts', '*.ts', true],
    ['src/App.css', 'src/**/*.{ts,tsx}', false],
    ['other/App.tsx', 'src/**/*.{ts,tsx}', false],
  ]
  for (const [filePath, pattern, expected] of cases) {
    assert.equal(minimatch(filePath, pattern, { dot: true }), expected)
  }
})

test('project service accepts an allowed file and rejects an unmatched file', () => {
  const options = {
    tsconfigRootDir: frontendRoot,
    projectService: { allowDefaultProject: ['lint-probe-*.ts'] },
  }
  const source = 'export const value: number = 1'

  try {
    const result = parser.parseForESLint(source, {
      ...options,
      filePath: resolve(frontendRoot, 'lint-probe-allowed.ts'),
    })
    assert.equal(result.ast.type, 'Program')
    assert.ok(result.services.program)

    assert.throws(
      () => parser.parseForESLint(source, {
        ...options,
        filePath: resolve(frontendRoot, 'unmatched.ts'),
      }),
      /was not found by the project service/,
    )
  } finally {
    parser.clearCaches()
  }
})

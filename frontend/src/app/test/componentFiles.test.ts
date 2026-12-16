import { globSync, readFileSync } from 'node:fs'
import { basename, join } from 'node:path'
import ts from 'typescript'
import { expect, test } from 'vitest'

function definesComponent(value: ts.Expression | undefined, source: ts.SourceFile) {
  if (!value) return false
  if (ts.isArrowFunction(value) || ts.isFunctionExpression(value)) return true
  if (!ts.isCallExpression(value)) return false
  return /^(React\.)?(memo|forwardRef)$/.test(value.expression.getText(source))
}

// Проверяем также вложенные компоненты, пропуская ссылки вида const Icon = icons[key].
function componentNames(file: string) {
  const source = ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest)
  const names: string[] = []

  function visit(node: ts.Node) {
    if (ts.isFunctionDeclaration(node) || ts.isClassDeclaration(node)) {
      if (node.name && /^[A-Z]/.test(node.name.text)) names.push(node.name.text)
    }
    if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && /^[A-Z]/.test(node.name.text)) {
      if (definesComponent(node.initializer, source)) names.push(node.name.text)
    }
    ts.forEachChild(node, visit)
  }

  visit(source)
  return names
}

test('Каждый компонент находится в отдельном одноимённом файле', () => {
  const files = globSync('**/*.tsx', { cwd: 'src', exclude: ['**/*.test.tsx'] })
  const entrypoints = ['main.tsx', join('app', 'router.tsx')]
  for (const file of files) {
    const expected = entrypoints.includes(file) ? [] : [basename(file, '.tsx')]
    expect(componentNames(join('src', file)), file).toEqual(expected)
  }
})

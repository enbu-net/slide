import { defineShikiSetup } from '@slidev/types'

// Shiki には Rego の文法がないので、スライドに出す範囲を色分けする最小限の文法を足す
// (OPA の Rego: https://www.openpolicyagent.org/docs/policy-language)
const rego = {
  name: 'rego',
  scopeName: 'source.rego',
  patterns: [
    { include: '#comment' },
    { include: '#string' },
    { include: '#keyword' },
    { include: '#constant' },
    { include: '#rule' },
    { include: '#call' },
    { include: '#number' },
    { include: '#operator' },
  ],
  repository: {
    comment: { name: 'comment.line.number-sign.rego', match: '#.*$' },
    string: {
      patterns: [
        { name: 'string.quoted.double.rego', begin: '"', end: '"', patterns: [{ name: 'constant.character.escape.rego', match: '\\\\.' }] },
        { name: 'string.quoted.raw.rego', begin: '`', end: '`' },
      ],
    },
    keyword: { name: 'keyword.control.rego', match: '\\b(package|import|if|contains|some|every|in|not|default|else|with|as)\\b' },
    constant: { name: 'constant.language.rego', match: '\\b(true|false|null)\\b' },
    rule: { match: '^\\s*([A-Za-z_][A-Za-z0-9_]*)(?=\\s*(\\(|\\[|:=|=|\\bif\\b|\\bcontains\\b|\\{))', captures: { 1: { name: 'entity.name.function.rego' } } },
    call: { match: '\\b([A-Za-z_][A-Za-z0-9_.]*)\\s*(?=\\()', captures: { 1: { name: 'support.function.rego' } } },
    number: { name: 'constant.numeric.rego', match: '\\b\\d+(\\.\\d+)?\\b' },
    operator: { name: 'keyword.operator.rego', match: ':=|==|!=|<=|>=|[|&=<>+\\-*/]' },
  },
}

export default defineShikiSetup(() => ({
  langs: ['js', 'ts', 'sh', 'json', 'yaml', rego],
}))

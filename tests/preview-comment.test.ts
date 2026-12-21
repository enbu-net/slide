import assert from 'node:assert/strict'
import { test } from 'node:test'
import { changedDecks, changedPaths, commentBody, isDeckName, MARKER, unavailableBody } from '../scripts/preview-comment.mjs'

const site = 'https://enbu-net.github.io/slide'

test('changed decks come from files under decks/<name>/', () => {
  const files = ['decks/final-presentation/slides.md', 'README.md', 'decks/sechack/style.css', 'decks/gone/slides.md']
  assert.deepEqual(changedDecks(files, ['final-presentation', 'intro', 'sechack']), ['final-presentation', 'sechack'])
  assert.deepEqual(changedDecks(['README.md'], ['intro']), [])
})

test('only plain deck names are put into the comment', () => {
  assert.ok(isDeckName('final-presentation'))
  for (const bad of ['..', 'a b', 'x](http://evil)', 'a/b', ''])
    assert.ok(!isDeckName(bad), bad)
})

test('comment lists changed decks first, then the rest and the index', () => {
  const body = commentBody({ site, number: 8, sha: '9bb8c2078ef00ca8', decks: ['final-presentation', 'intro'], changed: ['final-presentation'] })
  assert.ok(body.startsWith(`${MARKER}\n`))
  const changedLink = body.indexOf('- [final-presentation](https://enbu-net.github.io/slide/pr/8/final-presentation/)')
  assert.ok(changedLink >= 0)
  assert.ok(changedLink < body.indexOf('ほかのデッキ:'))
  assert.ok(body.includes('- [intro](https://enbu-net.github.io/slide/pr/8/intro/)'))
  assert.ok(body.includes('この PR のデッキの一覧: https://enbu-net.github.io/slide/pr/8/'))
  assert.ok(body.includes('PR のプレビューの一覧: https://enbu-net.github.io/slide/pr/'))
  assert.ok(body.includes('`9bb8c20`'))
})

test('comment without changed decks lists every deck once', () => {
  const body = commentBody({ site, number: 3, sha: 'abcdef0123', decks: ['intro', 'sechack'], changed: [] })
  assert.ok(!body.includes('この PR で変更したデッキ'))
  assert.equal(body.match(/^- \[/gm)?.length, 2)
})

test('a file moved between decks counts for both decks', () => {
  const files = changedPaths([{ filename: 'decks/intro/a.vue', previous_filename: 'decks/sechack/a.vue' }, { filename: 'README.md' }])
  assert.deepEqual(changedDecks(files, ['intro', 'sechack', 'workflow']), ['intro', 'sechack'])
})

test('an unpublished preview drops the old URLs', () => {
  const body = unavailableBody({ site, sha: 'abcdef0123' })
  assert.ok(body.startsWith(`${MARKER}\n`))
  assert.ok(!body.includes('/pr/8'))
  assert.ok(body.includes('`abcdef0`'))
})

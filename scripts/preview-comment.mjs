// 公開したプレビューの URL を PR のコメントに出す。deploy.yml で公開が終わったあとに実行する。
//
//   GH_TOKEN=... GITHUB_REPOSITORY=enbu-net/slide PAGES_URL=... PREVIEWS="$(cat previews.json)" node scripts/preview-comment.mjs
//
// PREVIEWS は collect-previews.mjs が PREVIEWS_JSON に書いた結果(JSON の文字列)。公開できた PR にコメントし、
// 公開できなかった PR は、前に出したコメントがあれば URL を外して書き換える。
// コメントは PR ごとに 1 件で、2 回目からは同じコメントを書き換える(書き換えでは通知が飛ばない)。
// PR のコードは実行しない。デッキ名はプレビューの成果物のフォルダ名なので、安全な文字だけを通す。
import { spawnSync } from 'node:child_process'
import { pathToFileURL } from 'node:url'

export const MARKER = '<!-- enbu-slide-preview -->'
const BOT = 'github-actions[bot]'

/** URL やマークダウンに入れてよいデッキ名か */
export const isDeckName = name => /^[A-Za-z0-9_-]+$/.test(name)

/** pulls/<番号>/files の結果からパスを出す。デッキ間の移動は名前の変更になるので、移動元も数える */
export const changedPaths = files => files.flatMap(f => f.previous_filename ? [f.filename, f.previous_filename] : [f.filename])

/** PR で変更したファイルから、変更したデッキの名前を出す */
export function changedDecks(files, decks) {
  const touched = new Set(files.map(f => f.match(/^decks\/([^/]+)\//)?.[1]).filter(Boolean))
  return decks.filter(name => touched.has(name))
}

/** プレビューが公開されていないときのコメントの本文(前に出した URL が 404 にならないように書き換える) */
export function unavailableBody({ site, sha }) {
  return `${[MARKER, '### スライドのプレビュー', '',
    `\`${sha.slice(0, 7)}\` のプレビューはまだ公開されていない(ビルド中か、ビルドに失敗した)。ビルドが通って公開が終わると、このコメントに URL が出る。`, '',
    `PR のプレビューの一覧: ${site}/pr/`].join('\n')}\n`
}

/** コメントの本文 */
export function commentBody({ site, number, sha, decks, changed }) {
  const base = `${site}/pr/${number}`
  const others = decks.filter(name => !changed.includes(name))
  const line = name => `- [${name}](${base}/${name}/)`
  const lines = [MARKER, '### スライドのプレビュー', '']
  if (changed.length)
    lines.push('この PR で変更したデッキ:', '', ...changed.map(line), '')
  if (others.length)
    lines.push(changed.length ? 'ほかのデッキ:' : 'デッキ:', '', ...others.map(line), '')
  lines.push(`この PR のデッキの一覧: ${base}/`, `PR のプレビューの一覧: ${site}/pr/`, '', `\`${sha.slice(0, 7)}\` の時点のビルド。push するたびに、公開が終わるとこのコメントを書き換える。`)
  return `${lines.join('\n')}\n`
}

function main() {
  const repo = process.env.GITHUB_REPOSITORY
  const site = (process.env.PAGES_URL ?? '').replace(/\/$/, '')
  if (!repo || !site || !process.env.PREVIEWS)
    throw new Error('GITHUB_REPOSITORY, PAGES_URL, PREVIEWS が必要です')

  const gh = (args, input) => {
    const r = spawnSync('gh', args, { encoding: 'utf8', input, maxBuffer: 64 * 1024 * 1024 })
    if (r.error || r.status !== 0) throw new Error(`gh ${args.join(' ')}: ${r.error?.message ?? r.stderr}`)
    return r.stdout
  }
  // --paginate は 1 ページ目で止まることがあるので、ページを数えて読む
  const all = path => {
    const items = []
    for (let page = 1; ; page++) {
      const got = JSON.parse(gh(['api', `${path}${path.includes('?') ? '&' : '?'}per_page=100&page=${page}`]))
      items.push(...got)
      if (got.length < 100) return items
    }
  }

  const previews = JSON.parse(process.env.PREVIEWS)
  let failed = 0
  for (const pr of previews) {
    try {
      const mine = all(`repos/${repo}/issues/${pr.number}/comments`)
        .find(c => c.user?.login === BOT && c.body?.startsWith(MARKER))
      let body
      if (pr.state === 'ok') {
        const decks = (pr.decks ?? []).filter(isDeckName)
        // 公開したコミットでの変更を見る(PR の今の差分は、公開のあとで進んでいることがある)
        const files = changedPaths(JSON.parse(gh(['api', `repos/${repo}/compare/${encodeURIComponent(pr.base)}...${pr.sha}`])).files ?? [])
        body = commentBody({ site, number: pr.number, sha: pr.sha, decks, changed: changedDecks(files, decks) })
      }
      else if (mine) {
        // 公開をやり直すとプレビューは消えるので、前の URL を残さない
        body = unavailableBody({ site, sha: pr.sha })
      }
      else {
        continue // まだ一度も公開していない PR には何も書かない
      }
      if (mine?.body === body) {
        console.log(`PR #${pr.number}: 変更なし`)
        continue
      }
      const path = mine ? `repos/${repo}/issues/comments/${mine.id}` : `repos/${repo}/issues/${pr.number}/comments`
      gh(['api', '-X', mine ? 'PATCH' : 'POST', path, '--input', '-'], JSON.stringify({ body }))
      console.log(`PR #${pr.number}: ${mine ? '書き換えた' : 'コメントした'}`)
    }
    catch (e) {
      failed++
      console.error(`PR #${pr.number}: コメントできませんでした: ${e.message}`)
    }
  }
  if (failed) process.exit(1)
}

if (import.meta.url === pathToFileURL(process.argv[1]).href)
  main()

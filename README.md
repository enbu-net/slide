# enbu slides

enbu のスライド置き場。[Slidev](https://sli.dev/) で作っていて、GitHub Pages で見られる。

| デッキ | 内容 | URL |
|---|---|---|
| `decks/intro/` | enbu の紹介(biim スタイル) | https://enbu-net.github.io/slide/intro/ |
| `decks/sechack/` | SecHack365 の 10 分発表(biim スタイル、1 ページ 1 メッセージ) | https://enbu-net.github.io/slide/sechack/ |
| `decks/final-presentation/` | 最終発表の 15 分発表(biim スタイル、あかねボイスで最初から最後まで通せる) | https://enbu-net.github.io/slide/final-presentation/ |
| `decks/workflow/` | `init` / `add` / `pull` / `sync` の流れのアニメーション | https://enbu-net.github.io/slide/workflow/ |

https://enbu-net.github.io/slide/ に一覧が出る。

開いている PR のスライドは https://enbu-net.github.io/slide/pr/<PR 番号>/ で見られる(一覧は https://enbu-net.github.io/slide/pr/)。
PR ごとに `preview.yml` が読み取り権限だけでビルドし、`deploy.yml` が main と開いている PR の成果物をまとめて公開し直す(`scripts/collect-previews.mjs`)。
公開が終わると、PR にプレビューの URL がコメントされる(PR ごとに 1 件で、push のたびに書き換わる。`scripts/preview-comment.mjs`)。
閉じた PR のプレビューは次の公開で消える。フォークからの PR は載せない。

## 使い方

```sh
pnpm install
pnpm dev:intro      # 紹介スライドを開く
pnpm dev:sechack    # SecHack365 の 10 分発表を開く
pnpm dev:final      # 最終発表(15 分)を開く
pnpm dev:workflow   # workflow のスライドを開く
pnpm build          # すべてのデッキを dist/<名前>/ にビルドし、dist/index.html に一覧を作る
```

## 構成

デッキは `decks/<名前>/slides.md` に置く。Slidev は `slides.md` のあるフォルダから
`components/`、`layouts/`、`global-top.vue`、`style.css` などを読むので、デッキごとに部品と見た目が分かれている。
`decks/<名前>/` を足せば `pnpm build` が自動で拾う。ルーターは hash モードなので、リロードしても 404 にならない。

### intro / sechack(biim スタイル)

`decks/sechack/` は intro の外枠と部品をコピーしたもの。外枠を直すときは両方そろえる。

sechack は各ページの `section`（1〜9）で所属セクションを指定し、本文の上に現在位置を表示する。
表紙は `section: 0`、章の区切りは `sectionDivider: true` を指定する。
章名は `decks/sechack/composables/sections.ts` で、現在位置と目次に共通で使う。

sechack はノートをあかねボイスで読み上げられる。URL に `?voice` を付けるか `v` キーで読み上げる。`a` キー(または `?voice=auto`)はオートモードで、タイマーを動かし、読み終わると次へ進んで最後まで通す。デモのスライド(`voiceHold: true`)では `est` の時間まで待ってから進むので、動画の長さをその時間に合わせる。 `0` か `Home` キーで最初のページに戻る。
音声は `decks/sechack/public/voice/` にあり、ノートを変えたら [aoikane](https://github.com/a-kaibu/aoikane) と FFmpeg で作り直す。
各スライドの `est` も実測値(セリフ + 0.6 秒)に直し、デモに残りを割り当てて合計 10 分にそろえる。

```sh
aoikane serve --listen 127.0.0.1:18080   # 別の端末で
python3 scripts/sechack-voice.py --rate 1.25
```

読み上げ速度は既定で1.25倍。`--rate` で変更でき、声と速度ごとに音声をキャッシュする。

sechack の右側の予定表はクリック段階ごとに分かれる。ページを開いた直後が `3 - 1`、
次のクリック後が `3 - 2`。右上の現在位置も連動し、段階を進めた瞬間に予定との差を記録する。
`clickEst` は各段階を終える予定時刻（ページ開始からの秒数）で、音声生成時に実測値から更新する。
音声生成前の編集中は、ページの `est` を段階数で均等に分ける。
タイマーのクリック別記録、停止と再開、リセットは `pnpm test` で検証できる。
オート送りは予定表と同じ累計時刻を使い、読み込みなどの遅れを次の間から吸収する。
次の音声を先読みし、再生が許可されてからタイマーを開始する。音声は途中で切らない。

[yashikota/biim-slide](https://github.com/yashikota/biim-slide) の外枠をそのまま使っている。

- 各スライドの frontmatter に `est`(予定時間)を書く。右下のスプリット表に累計で出る
- セリフ欄はスライド末尾のノート(`<!-- -->`)。1 行 1 コメントで、`[click:N]` で N クリック目に出す
- タイマーは最初に先へ進んだときに自動で始まる。`s` で開始/停止、`r` でリセット(停止中のみ)
- `components/Enbu*.vue` はこのデッキの図の部品(`EnbuStage` は中身を中央に置いて拡大、`EnbuBox` は箱、`EnbuArrow` は矢印)

### final-presentation(最終発表 15 分)

`decks/final-presentation/` は sechack の外枠と部品をコピーし、読み上げを最初から ON にしたもの。

- 開いたらスペースキーで再生が始まる(再生中・一時停止中の表示は出さない)。キーボードのない端末では、始める前に字幕の吹き出しをタップしても始まる。あかねボイスの読み上げとタイマーが動き、
  予定表どおりに最後まで自動で進んで、ちょうど 15:00 で止まる。字幕は下の吹き出しに出る。
- 再生中のスペースは一時停止、もう一度押すと再開。矢印キーで前後に動くと、移動先のセリフから読む。
- `a` キーでオートモードを切り替える(オフならスペースで 1 段階ずつ進めて読む)。`v` キーで読み上げを ON / OFF。
  URL に `?voice=manual` でオートなし、`?voice=off` で読み上げなしで開く。
- デモの待ち時間はない。全ページの `est` は「セリフ + 0.6 秒の間」の切り上げで、余った秒を長いページから
  1 秒ずつ配り、合計をちょうど 900 秒にする。

- ノートは 1 行が 1 つの字幕で、1 行ごとに 1 クリック進む。`[click:N]` はその行が N クリック目だという印で、スライド側の `v-click` も同じ番号にそろえる。
- `{表示|読み}` と書くと、字幕には「表示」、読み上げには「読み」を使う(例: `{SOPS|ソップス}`)。
- Rego のコードは `setup/shiki.ts` に足した文法で色分けする(Shiki に Rego の文法がないため)。

ノートを変えたら音声を作り直す(aoikane と FFmpeg が必要)。足りない・オーバーするときは止まるので、台本を直す。
原稿は `script.md`(参考文献は `references.md`)で、`python3 scripts/final-presentation-script.py` で slides.md から作り直す。

```sh
aoikane serve --listen 127.0.0.1:18080   # 別の端末で
python3 scripts/final-presentation-voice.py --rate 1.25            # 音声と est / clickEst を更新
python3 scripts/final-presentation-voice.py --measure              # 長さを測るだけ
```

`voice-durations.json` に各セリフの実測の長さが入り、`pnpm test` が「合計 900 秒」「どの段階も音声 + 間が収まる」を確かめる。

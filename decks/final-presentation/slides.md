---
theme: seriph
title: enbu あらゆる機密を、簡単・便利・安全にやり取りする
genre: Any% 15:00
colorSchema: light
defaults:
  layout: biim
fonts:
  mono: JetBrains Mono
est: 0:17
clickEst: [8.254, 17]
section: 0
---

<div class="h-full flex items-center justify-center gap-8" style="zoom: 1.15">
  <img src="./images/enbu.png" class="w-36 dance" alt="enbu">
  <div>
    <div class="text-6xl font-bold tracking-wide">enbu</div>
    <div class="text-2xl font-bold mt-4 leading-snug">あらゆる機密を、<br>簡単・便利・安全にやり取りする</div>
    <div class="text-xl mt-6 leading-relaxed">人が頑張らなくても、<br>漏れない・消えない・すり替わらない</div>
  </div>
</div>

<style>
.dance {
  animation: dance 2.4s ease-in-out infinite;
  transform-origin: 50% 90%;
}
@keyframes dance {
  0%, 100% { transform: rotate(-6deg); }
  50% { transform: rotate(6deg) translateY(-6px); }
}
@media (prefers-reduced-motion: reduce) {
  .dance { animation: none; }
}
</style>

<!--
enbu。あらゆる機密を、簡単に、便利に、安全にやり取りするためのツールです
人が頑張らなくても、漏れない、消えない、すり替わらない。そんな共有を目指して作りました
-->

---
title: §1 困りごと
est: 0:04
clickEst: [4]
section: 1
sectionDivider: true
---

<EnbuSection :n="1" />

<!--
まず、困りごとの話です
-->

---
title: 機密は身の回りにたくさん
est: 0:17
clickEst: [11.173, 17]
section: 1
---

<EnbuStage :zoom="1.15">

<div class="lead">機密は、<span class="hl" :class="{ on: $clicks >= 1 }">開発者だけのものじゃない</span></div>

<div class="grid grid-cols-3 gap-4">
  <div class="card"><div class="big-emoji">🔑</div><div class="font-bold mt-1">API キー・.env</div></div>
  <div class="card"><div class="big-emoji">📜</div><div class="font-bold mt-1">サーバーの証明書</div></div>
  <div class="card"><div class="big-emoji">⚙️</div><div class="font-bold mt-1">設定ファイル</div></div>
  <div class="card"><div class="big-emoji">👥</div><div class="font-bold mt-1">共有アカウント</div></div>
  <div class="card"><div class="big-emoji">📶</div><div class="font-bold mt-1">Wi-Fi のパスワード</div></div>
  <div class="card"><div class="big-emoji">📄</div><div class="font-bold mt-1">契約書・名簿</div></div>
</div>

<div v-click="1" class="benefit">どれも「関係ない人には見せない。でも仲間とは共有する」</div>

</EnbuStage>

<!--
API キーや .env、証明書。サークルの共有アカウントや、会社の契約書も、知られたら困る機密です
[click:1] そしてどれも、限られた仲間とは共有しなければいけません
-->

---
title: 結局チャットに貼っている
est: 0:29
clickEst: [6.112, 20.817, 29]
section: 1
---

<EnbuStage :zoom="1.05">

<div class="lead">でも結局、<span class="hl" :class="{ on: $clicks >= 1 }">チャットに貼っている</span></div>

<div class="flex items-center justify-center gap-6">
  <div class="chat" style="width: 21rem">
    <div class="chat-head"># dev</div>
    <div class="msg"><b>Alice</b>本番のキーです<code>API_KEY=sk-live-9x2fQ7</code></div>
    <div class="msg"><b>Bob</b>ありがとうございます！</div>
  </div>
  <div v-click="1" class="stat">
    <div class="num">2,865 万件</div>
    <div>2025 年に公開 GitHub で見つかった機密(前年比 +34%)</div>
  </div>
  <div v-click="2" class="stat">
    <div class="num">約 3 割</div>
    <div>漏えい事案のうち、Slack などコードの外で起きたもの</div>
  </div>
</div>

<div class="src">出典: GitGuardian「The State of Secrets Sprawl 2026」(2026 年 3 月)</div>

</EnbuStage>

<!--
でも実際は、チャットやメールに貼って渡すことがほとんどです
[click:1] 2025 年だけで、公開された GitHub から 2,865 万件の機密が見つかりました。前の年より 34 % 増えています
[click:2] しかも漏えい事案の約 3 割は、Slack など、コードの外で起きています
-->

---
title: 漏れた鍵は何年も使える
est: 0:17
clickEst: [9.742, 17]
section: 1
---

<EnbuStage :zoom="1.2">

<div class="lead">漏れた鍵は、<span class="hl" :class="{ on: $clicks >= 1 }">回収できない</span></div>

<div class="flex items-center justify-center gap-8">
  <div class="stat" style="width: 17rem">
    <div class="num">64 %</div>
    <div>2022 年に漏れた鍵のうち、2026 年 1 月にも<b>まだ使えた</b>割合</div>
  </div>
  <div v-click="1" class="text-center">
    <div class="big-emoji">📋➡️😈</div>
    <div class="text-lg font-bold mt-2">コピーは消せない</div>
    <div class="text-base">最初から安全に渡すしかない</div>
  </div>
</div>

<div class="src">出典: GitGuardian「The State of Secrets Sprawl 2026」</div>

</EnbuStage>

<!--
しかも、2022 年に漏れた鍵の 6 割以上が、4 年後の今年も、まだ使える状態でした
[click:1] 一度コピーされたものは回収できません。最初から安全に渡すしかないんです
-->

---
title: 安全・手軽・低価格がそろわない
est: 0:26
clickEst: [9.139, 16.608, 26]
section: 1
---

<EnbuStage :zoom="1.05">

<div class="lead">今のやり方は、<span class="hl" :class="{ on: $clicks >= 2 }">どれか 1 つを諦めている</span></div>

<div class="grid grid-cols-3 gap-4">
  <div class="card text-left"><div class="font-bold text-xl mb-2">💬 チャットに貼る</div><div><span class="ok-mark">○ 手軽・無料</span></div><div><span class="ng-mark">✗ 平文が残り続ける</span></div></div>
  <div v-click="1" class="card text-left"><div class="font-bold text-xl mb-2">🧰 暗号化ツール</div><div class="text-base">SOPS、git-crypt など</div><div><span class="ok-mark">○ 安全・無料</span></div><div><span class="ng-mark">✗ 鍵とメンバーを手作業で管理</span></div></div>
  <div v-click="2" class="card text-left"><div class="font-bold text-xl mb-2">☁️ 専用サービス</div><div class="text-base">1Password、Doppler など</div><div><span class="ok-mark">○ 安全・手軽</span></div><div><span class="ng-mark">✗ 人数分の料金。ベンダーのサーバーに預ける</span></div></div>
</div>

</EnbuStage>

<!--
今の選択肢は、どれも何かを諦めています。チャットは手軽ですが、平文が残り続けます
[click:1] 暗号化ツールは安全ですが、鍵やメンバーの管理を、人が手作業で行います
[click:2] 専用サービスは便利ですが、人数分の料金がかかり、機密をベンダーのサーバーに預けることになります
-->

---
title: §2 enbu とは
est: 0:04
clickEst: [4]
section: 2
sectionDivider: true
---

<EnbuSection :n="2" />

<!--
そこで作ったのが、enbu です
-->

---
title: enbu を一言で
est: 0:16
clickEst: [5.341, 16]
section: 2
---

<EnbuStage :zoom="1.2">

<div class="lead">鍵のかかった共有フォルダ。<br><span class="hl" :class="{ on: $clicks >= 1 }">合鍵はメンバーの PC の中だけ</span></div>

<div class="flex items-center justify-center gap-6">
  <div class="text-center"><div class="big-emoji">🧑‍💻</div><div>🔑</div></div>
  <div class="text-center"><div class="big-emoji">👩‍💻</div><div>🔑</div></div>
  <EnbuBox icon="📁🔒" title="共有フォルダ" sub="中身は暗号文" tone="accent" class="w-44" />
  <div class="text-center"><div class="big-emoji">🧑‍🎓</div><div>🔑</div></div>
  <div v-click="1" class="text-center"><div class="big-emoji">🏢</div><div class="text-base">置き場所の会社<br>も私たちも<br><b class="ng-mark">開けられない</b></div></div>
</div>

</EnbuStage>

<!--
enbu を一言で言うと、鍵のかかった共有フォルダです
[click:1] 合鍵は、承認されたメンバーの PC の中にだけあります。置き場所の会社にも、私たち開発者にも開けられません
-->

---
title: 仕組みの全体
est: 0:27
clickEst: [8.183, 17.114, 27]
section: 2
---

<EnbuStage :zoom="1.1">

<div class="lead">専用のサーバーは、<span class="hl" :class="{ on: $clicks >= 2 }">どこにもない</span></div>

<div class="overview">
  <div class="overview-pc">
    <div class="font-bold text-lg">🧑‍💻 Alice の PC</div>
    <div class="overview-file">📄 .env や証明書</div>
    <div class="overview-app">💃 enbu <small>暗号化して署名</small></div>
  </div>
  <EnbuArrow label="🔒 + ㊞" flow color="#dd2e44" size="3rem" />
  <div v-click="1" class="overview-store">
    <div class="font-bold text-lg">☁️ 今ある置き場所</div>
    <div class="text-base mt-2">GitHub のパッケージ置き場<br>S3・社内のレジストリ</div>
    <div class="text-base font-bold mt-1">暗号文だけを保管</div>
  </div>
  <EnbuArrow v-click="2" label="🔒 + ㊞" flow color="#dd2e44" size="3rem" />
  <div v-click="2" class="overview-pc">
    <div class="font-bold text-lg">👩‍💻 Bob の PC</div>
    <div class="overview-app">💃 enbu <small>署名を確かめて復号</small></div>
    <div class="overview-file">📄 最新の値</div>
  </div>
</div>

</EnbuStage>

<style>
.overview { display: flex; align-items: center; justify-content: center; gap: 0.5rem; }
.overview-pc { width: 12rem; padding: 0.6rem; border: 2px solid #1f2937; border-radius: 12px; background: #fff; text-align: center; }
.overview-file { padding: 0.35rem 0; font-size: 1.05rem; }
.overview-app { padding: 0.4rem; border: 2px solid #dd2e44; border-radius: 8px; background: #fff1f2; font-weight: bold; }
.overview-app small { display: block; font-size: 1rem; font-weight: normal; }
.overview-store { padding: 0.8rem 0.6rem; border: 2px dashed #9ca3af; border-radius: 12px; background: #f9fafb; text-align: center; }
</style>

<!--
Alice が登録したファイルは、PC の中で暗号化され、書いた人の署名が付きます
[click:1] 置き場所は、GitHub のパッケージ置き場や S3 など、もう持っているもので構いません
[click:2] Bob の PC は、署名を確かめてから取り出します。専用のサーバーは、どこにもありません
-->

---
title: .env から、あらゆる機密へ
est: 0:23
clickEst: [7.263, 16.206, 23]
section: 2
---

<EnbuStage :zoom="1.1">

<div class="lead">.env の共有ツールから、<br><span class="hl" :class="{ on: $clicks >= 2 }">あらゆる機密の受け渡し基盤へ</span></div>

<div class="flex items-center justify-center gap-4">
  <div class="flex flex-col gap-2">
    <div class="card">⚙️ .env</div>
    <div v-click="1" class="card">📜 証明書・設定ファイル</div>
    <div v-click="1" class="card">📄 文書・PDF</div>
  </div>
  <EnbuArrow color="#dd2e44" size="3rem" />
  <img src="./images/enbu.png" class="w-24" alt="enbu">
  <EnbuArrow v-click="2" color="#dd2e44" size="3rem" />
  <div v-click="2" class="flex flex-col gap-2">
    <div class="card">🧑‍💻 個人・チーム</div>
    <div class="card">🎓 サークル</div>
    <div class="card">🏢 会社・社外の人</div>
  </div>
</div>

</EnbuStage>

<!--
はじめは、GitHub で .env を共有するための道具として作りました
[click:1] でも、中身はファイルを選びません。証明書も設定ファイルも文書も、同じ仕組みで渡せます
[click:2] 目指しているのは、あらゆる機密を、誰とでも安全にやり取りできる基盤です
-->

---
title: enbu の 3 つの約束
est: 0:14
clickEst: [4.545, 14]
section: 2
---

<EnbuStage :zoom="1.25">

<div class="lead">enbu の<span class="hl" :class="{ on: $clicks >= 1 }"> 3 つの約束</span></div>

<div class="grid grid-cols-3 gap-5">
  <div class="card"><div class="big-emoji">🚫🖥️</div><div class="font-bold mt-1">専用サーバーを<br>持たない</div></div>
  <div class="card"><div class="big-emoji">🙅‍♀️☁️</div><div class="font-bold mt-1">置き場所を<br>信用しない</div></div>
  <div class="card"><div class="big-emoji">🤖</div><div class="font-bold mt-1">人の注意に<br>頼らない</div></div>
</div>

</EnbuStage>

<!--
enbu には、3 つの約束があります
[click:1] 専用サーバーを持たない。置き場所を信用しない。そして、人の注意や手作業に頼らないことです
-->

---
title: どこでも同じアプリ
est: 0:21
clickEst: [11.344, 21]
section: 2
---

<EnbuStage :zoom="1.2">

<div class="lead">どの PC でも、<span class="hl" :class="{ on: $clicks >= 1 }">同じ使い心地</span></div>

<div class="grid grid-cols-3 gap-4">
  <div class="card"><div class="big-emoji">🖥️</div><div class="font-bold">デスクトップアプリ</div><div class="text-base">Windows・Mac・Linux</div></div>
  <div class="card"><div class="big-emoji">🧩</div><div class="font-bold">VS Code 拡張</div><div class="text-base">エディターの中で</div></div>
  <div class="card"><div class="big-emoji">⌨️</div><div class="font-bold">コマンド</div><div class="text-base">慣れた人や自動化に</div></div>
</div>

</EnbuStage>

<!--
enbu は、Windows、Mac、Linux のデスクトップアプリと、VS Code の拡張機能、そしてコマンドで使えます
[click:1] どれも中身は同じなので、初心者はボタンで、慣れた人はコマンドで、同じワークスペースを一緒に使えます
-->

---
title: §3 4 人の使い方
est: 0:05
clickEst: [5]
section: 3
sectionDivider: true
---

<EnbuSection :n="3" />

<!--
では、4 人の使い方を見てみます
-->

---
title: 登場する 4 人
est: 0:11
clickEst: [11]
section: 3
---

<EnbuStage :zoom="1.15">

<div class="lead">誰でも、<span class="hl on">同じアプリで</span></div>

<div class="grid grid-cols-4 gap-4">
  <div class="card"><div class="big-emoji">🔰</div><div class="font-bold mt-1">はなこさん</div><div class="text-base">Git もターミナルも知らない</div></div>
  <div class="card"><div class="big-emoji">🎓</div><div class="font-bold mt-1">大学のサークル</div><div class="text-base">毎年メンバーが入れ替わる</div></div>
  <div class="card"><div class="big-emoji">🏢</div><div class="font-bold mt-1">1000 人の会社</div><div class="text-base">自社の基盤とルールで</div></div>
  <div class="card"><div class="big-emoji">🤝</div><div class="font-bold mt-1">社外の協力者</div><div class="text-base">インターン・外注先</div></div>
</div>

</EnbuStage>

<!--
Git もターミナルも分からない初心者、毎年メンバーが入れ替わるサークル、1000 人の会社、そして社外の協力者です
-->

---
title: はなこさん：始め方
est: 0:31
clickEst: [9.531, 20.015, 31]
section: 3
---

<EnbuStage :zoom="1.05">

<div class="lead">🔰 必要なのは、<span class="hl" :class="{ on: $clicks >= 1 }">GitHub アカウントだけ</span></div>

<div class="flex items-start justify-center gap-5">
  <EnbuWindow width="27rem">
    <div class="ui-muted mb-1">チームの秘密のファイル（.env や証明書など）をエンドツーエンド暗号化で共有します。</div>
    <div class="font-bold mb-1">使い始めの流れ</div>
    <div class="ui-step" :class="$clicks >= 1 ? 'done' : 'now'"><span class="n">1</span>GitHub にサインイン</div>
    <div class="ui-step" :class="$clicks >= 2 ? 'done' : $clicks >= 1 ? 'now' : ''"><span class="n">2</span>プロジェクトのフォルダを開く</div>
    <div class="ui-step" :class="$clicks >= 2 ? 'now' : ''"><span class="n">3</span>ワークスペースを作る、または参加する</div>
    <div class="ui-step"><span class="n">4</span>承認してもらう</div>
    <div class="mt-2 text-right"><span class="ui-btn primary">はじめる</span></div>
  </EnbuWindow>
  <div class="flex flex-col gap-3" style="width: 15rem">
    <EnbuWindow v-click="1" title="GitHub にサインイン" width="15rem">
      <div class="ui-muted">github.com/login/device で次のコードを入力してください</div>
      <div class="ui-code my-1">WDJB-MJHT</div>
      <span class="ui-btn">コードをコピー</span> <span class="ui-btn primary">ブラウザで開く</span>
    </EnbuWindow>
    <EnbuWindow v-click="2" title="保存先" width="15rem">
      <div class="ui-muted">GitHub のパッケージ置き場（GHCR）を提案</div>
      <div class="mt-1 text-right"><span class="ui-btn primary">ワークスペースを作成</span></div>
    </EnbuWindow>
  </div>
</div>

</EnbuStage>

<!--
はなこさんは、ターミナルを開いたことがありません。アプリを起動すると、やることが 4 つ並んでいます
[click:1] サインインは、表示されたコードを GitHub の画面に入れるだけ。パスワードを enbu に入力することはありません
[click:2] フォルダを選んでワークスペースを作成します。保存先は、enbu が GitHub のパッケージ置き場を提案してくれます
-->

---
title: はなこさん：共有する
est: 0:17
clickEst: [7.773, 17]
section: 3
---

<EnbuStage :zoom="1.1">

<div class="lead">🔰 送るのは、<span class="hl on">ボタン 1 つ</span></div>

<div class="flex items-start justify-center gap-5">
  <EnbuWindow title="共有ファイル" width="24rem">
    <div class="ui-row"><span>📄 .env</span><span class="ui-tag">この端末で変更あり</span></div>
    <div class="ui-row"><span>📜 certs/server.pem</span><span class="ui-tag ok">この端末で変更なし</span></div>
    <div class="flex flex-wrap gap-2 mt-2"><span class="ui-btn">追跡を開始</span><span class="ui-btn primary pressed">変更を送信</span><span class="ui-btn">この端末に保存</span></div>
  </EnbuWindow>
  <EnbuWindow v-click="1" title=".env の変数を編集" width="19rem">
    <div class="ui-row"><code>DATABASE_URL</code><span>●●●●●●●● 👁</span></div>
    <div class="ui-row"><code>STRIPE_KEY</code><span>●●●●●●●● 👁</span></div>
    <div class="mt-2"><span class="ui-btn">変数を追加</span></div>
  </EnbuWindow>
</div>

</EnbuStage>

<!--
.env をアプリに登録して、変更を送信ボタンを押せば、共有は完了です
[click:1] 値は画面の上で編集できます。ふだんは伏せ字なので、画面共有の最中でも安心です
-->

---
title: はなこさん：仲間を迎える
est: 0:24
clickEst: [7.025, 15.8, 24]
section: 3
---

<EnbuStage :zoom="1.1">

<div class="lead">🔰 仲間は、<span class="hl" :class="{ on: $clicks >= 1 }">確かめてから承認</span></div>

<div class="flex items-center justify-center gap-4">
  <EnbuWindow title="新しい端末で参加しますか？" width="16rem">
    <div class="ui-muted">参加申請を管理者に送ります</div>
    <div class="mt-1"><span class="ui-btn primary">参加申請を作成</span></div>
    <div class="mt-2 ui-muted">比較コード</div>
    <div class="ui-code">482 913</div>
  </EnbuWindow>
  <div v-click="1" class="text-center"><div class="big-emoji">📞</div><div class="text-base font-bold">端末 ID を<br>電話や対面で確認</div></div>
  <EnbuWindow v-click="1" title="チームの端末を追加" width="16rem">
    <div class="ui-muted">別の経路で確認した端末 ID</div>
    <div class="ui-row"><code>sha384:7f2c…e91a</code></div>
    <div class="mt-2 text-right"><span class="ui-btn primary">この端末を承認</span></div>
  </EnbuWindow>
</div>

<div v-click="2" class="benefit">コマンドは 1 回も打っていない。なりすましの端末は入れない</div>

</EnbuStage>

<!--
仲間が参加するときは、アプリで参加申請を作って、管理者に送ります
[click:1] 管理者は、電話や対面で相手の端末 ID を確かめてから、承認ボタンを押します
[click:2] これで、なりすました人の端末は入れません。ここまで、コマンドは一度も打っていません
-->

---
title: サークル
est: 0:29
clickEst: [7.301, 18.793, 29]
section: 3
---

<EnbuStage :zoom="1.1">

<div class="lead">🎓 サークル：<span class="hl" :class="{ on: $clicks >= 1 }">毎年の引き継ぎを、アプリに任せる</span></div>

<div class="grid grid-cols-2 gap-4">
  <div class="card text-left">
    <div class="font-bold mb-2">😰 今</div>
    <div>📱 部の SNS のパスワードを、トークで回す</div>
    <div>🎓 卒業した先輩も、ずっと知ったまま</div>
  </div>
  <div v-click="1" class="card text-left" style="border-color: #16a34a; background: #f0fdf4">
    <div class="font-bold mb-2">💃 enbu</div>
    <div>🙋 新入生は、承認するだけ</div>
    <div>🔁 卒業生を外すと、新しい鍵で暗号化し直す</div>
    <div v-click="2">🆓 enbu の利用料はかからない</div>
  </div>
</div>

</EnbuStage>

<!--
サークルでは、共有アカウントのパスワードが、毎年トークで引き継がれていきます
[click:1] enbu なら、新入生は承認するだけ。卒業した人を外すと、新しい鍵で今の値を暗号化し直します
[click:2] 覚えている古い値は消せないので、パスワード自体は変えてもらいます。enbu の利用料は、かかりません
-->

---
title: 1000 人の会社
est: 0:22
clickEst: [7.566, 14.958, 22]
section: 3
---

<EnbuStage :zoom="1.1">

<div class="lead">🏢 1000 人の会社：<span class="hl" :class="{ on: $clicks >= 1 }">自社の基盤とルールで</span></div>

<div class="flex flex-col gap-3 items-center">
  <div class="card text-left" style="width: 36rem">📦 置き場所は、社内のコンテナレジストリや S3 互換ストレージにできる</div>
  <div v-click="1" class="card text-left" style="width: 36rem">📜 誰が見て、誰が変えられるかを、標準のルール言語 <b>Rego</b> で判定<div class="text-base text-gray-600">管理者 / メンバー / 見るだけ / 見る・変える</div></div>
  <div v-click="2" class="card text-left" style="width: 36rem">📈 1000 人のワークスペースの性能を、毎晩の自動テストで測定</div>
</div>

</EnbuStage>

<!--
会社では、置き場所を、社内のレジストリや S3 互換のストレージにできます
[click:1] 誰が見られて、誰が変えられるかは、Rego という標準のルール言語で判定します
[click:2] 1000 人のワークスペースは、毎晩の自動テストで性能を測っています
-->

---
title: 人が増えても軽い
est: 0:28
clickEst: [7.923, 16.284, 28]
section: 3
---

<EnbuStage :zoom="1.1">

<div class="lead">人が増えても、<span class="hl" :class="{ on: $clicks >= 2 }">鍵の配り直しは軽く</span><span class="plan-tag">設計中</span></div>

<div class="flex items-end justify-center gap-10">
  <div class="text-center">
    <div class="text-lg font-bold mb-2">全員に 1 通ずつ</div>
    <div class="text-3xl leading-tight">🔑🔑🔑🔑🔑🔑🔑🔑<br>🔑🔑🔑🔑🔑🔑🔑🔑<br>🔑🔑🔑 … ×1000</div>
    <div class="stat mt-3 mx-auto" style="width: 12rem"><div class="num">326 MB</div><div class="text-base">1 人外すたびに書く量</div></div>
  </div>
  <div v-click="1" class="text-center">
    <div class="text-lg font-bold mb-2">16 本ずつの木に束ねる</div>
    <div class="text-3xl leading-tight">🌳<br>🔑 🔑 🔑<br>🔑🔑🔑🔑🔑🔑</div>
    <div v-click="2" class="stat mt-3 mx-auto" style="width: 12rem; border-color: #16a34a"><div class="num" style="color: #15803d">1.5 MB</div><div class="text-base">変わる枝の分だけ</div></div>
  </div>
</div>

<div class="src">1000 人のとき。実測した鍵と署名の大きさからの試算で、次世代プロトコル案の単純な配り方との比較</div>

</EnbuStage>

<!--
人数が増えると、1 人外すたびに、全員分の鍵を配り直すことになります
[click:1] そこで今、鍵を 16 本ずつの木の形に束ねる方式を設計しています
[click:2] 1000 人から 1 人を外すときの書き込みは、試算で 326 メガバイトから、1.5 メガバイトに減ります
-->

---
title: 社外の協力者
est: 0:26
clickEst: [8.204, 15.6, 26]
section: 3
---

<EnbuStage :zoom="1.1">

<div class="lead">🤝 社外の人とも、<span class="hl" :class="{ on: $clicks >= 1 }">席を買わずに</span></div>

<div class="flex flex-col gap-3 items-center">
  <div class="card text-left" style="width: 36rem">📅 インターンや外注先は、期間中だけ端末を承認し、終わったら外す</div>
  <div v-click="1" class="card text-left" style="width: 36rem">💸 共有のために、高価なサービスの席を人数分買い足さなくていい</div>
  <div v-click="2" class="card text-left" style="width: 36rem">👤 Google アカウントなどで相手を指定して招待<span class="plan-tag">構想</span></div>
</div>

</EnbuStage>

<!--
外部の協力者やインターン生には、期間中だけ端末を承認して、終わったら外します
[click:1] 共有のためだけに、高価なサービスの席を、人数分買い足す必要はありません
[click:2] 今は GitHub アカウントが前提ですが、Google アカウントなどで相手を指定して招待できるようにする構想もあります
-->

---
title: §4 実際の場面
est: 0:05
clickEst: [5]
section: 4
sectionDivider: true
---

<EnbuSection :n="4" />

<!--
では、実際の場面でどう変わるかです
-->

---
title: 入社初日
est: 0:29
clickEst: [9.866, 16.393, 29]
section: 4
---

<EnbuStage :zoom="1.05">

<div class="lead">入社初日：<span class="hl" :class="{ on: $clicks >= 1 }">承認された瞬間に、最新の値</span></div>

<div class="flex items-center justify-center gap-5">
  <div class="card text-left" style="width: 17rem">
    <div class="font-bold mb-1">😰 今まで</div>
    <div>先輩に DM で .env をもらう</div>
    <div class="ng-mark">→ 古い値で動かない</div>
  </div>
  <div v-click="1" class="card text-left" style="width: 17rem; border-color: #16a34a">
    <div class="font-bold mb-1">💃 enbu</div>
    <div>承認されたら「この端末に保存」</div>
    <div class="ok-mark">→ いつも最新の値</div>
  </div>
</div>

<div v-click="2" class="term mx-auto mt-4" style="width: 35rem">
  <div><span class="ps">$</span> enbu run -- npm start</div>
  <div class="cm"># .env をファイルに書かず、環境変数として渡して起動</div>
  <div class="cm"># 渡す変数は初回に確認。ログに出た値は伏せる</div>
</div>

</EnbuStage>

<!--
入社初日。今までは先輩に .env を送ってもらい、古い値で動かないこともありました
[click:1] enbu なら、承認された瞬間に、最新の値が届きます
[click:2] enbu run を使えば、値をファイルに書かずに、環境変数としてアプリに渡して起動できます。ログに値が出ても、自動で伏せ字にします
-->

---
title: 同時に書き換えても消えない
est: 0:19
clickEst: [6.861, 19]
section: 4
---

<EnbuStage :zoom="1.15">

<div class="lead">2 人が同時に変えても、<span class="hl" :class="{ on: $clicks >= 1 }">消えない</span></div>

<div class="flex items-center justify-center gap-4">
  <div class="flex flex-col gap-2">
    <div class="card text-left">🧑‍💻 Alice：<code>DB_URL</code> を変更</div>
    <div class="card text-left">👩‍💻 Bob：<code>MAIL_KEY</code> を追加</div>
  </div>
  <EnbuArrow v-click="1" label="変数ごとに統合" color="#16a34a" size="4rem" />
  <div v-click="1" class="card text-left" style="border-color: #16a34a">
    <div><code>DB_URL</code>=新しい値 ✅</div>
    <div><code>MAIL_KEY</code>=追加された値 ✅</div>
    <div class="text-base mt-1">同じ変数どうしは、両方残して選ぶ</div>
  </div>
</div>

</EnbuStage>

<!--
Alice と Bob が、同じ .env を同時に書き換えました
[click:1] enbu は、変数ごとに自動で統合します。同じ変数がぶつかったときは、黙って上書きせず、両方を残して選んでもらいます
-->

---
title: 消しても戻せる、なくしても追い出せる
est: 0:20
clickEst: [6.104, 20]
section: 4
---

<EnbuStage :zoom="1.15">

<div class="lead">消しても戻せる。<span class="hl" :class="{ on: $clicks >= 1 }">なくしても、追い出せる</span></div>

<div class="grid grid-cols-2 gap-5">
  <div class="card"><div class="big-emoji">🗑️</div><div class="font-bold">.env を消した</div><div>→ バージョン履歴から取り出す</div></div>
  <div v-click="1" class="card"><div class="big-emoji">💻💨</div><div class="font-bold">PC をなくした</div><div>→ その端末を外す。<br>それ以降の値は読めない</div></div>
</div>

</EnbuStage>

<!--
うっかり .env を消しても、バージョン履歴から取り出せます
[click:1] PC をなくしたら、その端末を外します。外した後に書いた値は、その PC では読めません。この性質は数学的にも証明しています
-->

---
title: §5 裏側は標準技術
est: 0:06
clickEst: [6]
section: 5
sectionDivider: true
---

<EnbuSection :n="5" />

<!--
裏側は、オレオレではなく、標準技術の組み合わせです
-->

---
title: 標準技術の組み合わせ
est: 0:17
clickEst: [4.846, 17]
section: 5
---

<EnbuStage :zoom="1.05">

<div class="lead">独自の暗号は、<span class="hl" :class="{ on: $clicks >= 1 }">発明しない</span></div>

<div class="grid grid-cols-4 gap-3">
  <div class="card"><div class="font-bold">🔒 暗号化</div><div class="text-base">age<br>ML-KEM + X25519</div></div>
  <div class="card"><div class="font-bold">㊞ 署名</div><div class="text-base">ML-DSA + Ed25519</div></div>
  <div class="card"><div class="font-bold">🔑 鍵の保管</div><div class="text-base">TPM 2.0<br>Secure Enclave</div></div>
  <div class="card"><div class="font-bold">📜 権限</div><div class="text-base">OPA / Rego</div></div>
  <div v-click="1" class="card"><div class="font-bold">📦 置き場所</div><div class="text-base">OCI / S3</div></div>
  <div v-click="1" class="card"><div class="font-bold">👤 ログイン</div><div class="text-base">GitHub OAuth</div></div>
  <div v-click="1" class="card"><div class="font-bold">🚚 配布</div><div class="text-base">Sigstore 署名<br>SBOM</div></div>
  <div v-click="1" class="card"><div class="font-bold">🧪 検証</div><div class="text-base">Quint / Tamarin</div></div>
</div>

</EnbuStage>

<!--
enbu は、独自の暗号を発明していません
[click:1] 暗号化、署名、鍵の保管、権限、置き場所。どれも、広く使われて検証されてきた標準の部品を組み合わせています
-->

---
title: 公開鍵暗号
est: 0:18
clickEst: [9.836, 18]
section: 5
---

<EnbuStage :zoom="1.2">

<div class="lead">南京錠は配る。<span class="hl" :class="{ on: $clicks >= 1 }">鍵は本人だけ</span><span class="sub">公開鍵暗号</span></div>

<div class="flex items-center justify-center gap-8">
  <EnbuBox icon="🔓" title="公開鍵" sub="配ってよい南京錠" class="w-44" />
  <EnbuBox icon="🔑" title="秘密鍵" sub="本人の PC から出ない" tone="accent" class="w-44" />
  <EnbuBox v-click="1" icon="📦🔒" title="置き場所から見ると" sub="ただのデータの塊" tone="muted" class="w-44" />
</div>

</EnbuStage>

<!--
暗号化には公開鍵暗号を使います。南京錠は配ってよく、開ける鍵は本人だけが持つ仕組みです
[click:1] ファイルはメンバーの南京錠で閉じるので、置き場所の会社から見ても、ただのデータの塊です
-->

---
title: 署名で自動チェック
est: 0:16
clickEst: [6.705, 16]
section: 5
---

<EnbuStage :zoom="1.15">

<div class="lead">すべての変更に署名。<span class="hl" :class="{ on: $clicks >= 1 }">すり替えに自動で気付く</span></div>

<div class="flex items-center justify-center gap-2">
  <div class="ver">v1<div class="who">🧑‍💻 Alice ㊞</div></div><div class="link" />
  <div class="ver">v2<div class="who">👩‍💻 Bob ㊞</div></div><div class="link" />
  <div class="ver">v3<div class="who">🧑‍💻 Alice ㊞</div></div>
</div>

<div v-click="1" class="grid grid-cols-2 gap-4 mt-6">
  <div class="card">😈 偽のメンバー表 → <b>無視する</b></div>
  <div class="card">⏪ 古い版に巻き戻し → <b>気付いて止まる</b></div>
</div>

</EnbuStage>

<style>
.ver { padding: 0.5rem 1rem; border: 2px solid #1f2937; border-radius: 8px; background: #fff; font-weight: bold; text-align: center; }
.who { font-size: 1.1rem; font-weight: normal; color: #b91c1c; }
.link { width: 2rem; height: 3px; background: #1f2937; }
</style>

<!--
メンバー表の変更にも、ファイルの更新にも、書いた人の署名が付きます
[click:1] 偽のメンバー表は無視し、古い版に巻き戻されたら気付いて止まります。人が見比べる必要はありません
-->

---
title: 鍵はチップから出ない
est: 0:16
clickEst: [7.359, 16]
section: 5
---

<EnbuStage :zoom="1.15">

<div class="lead">秘密鍵は、<span class="hl" :class="{ on: $clicks >= 1 }">PC のセキュリティチップから出ない</span></div>

<div class="grid grid-cols-3 gap-4">
  <div class="card"><div class="font-bold">🪟 Windows / 🐧 Linux</div><div>TPM 2.0</div></div>
  <div class="card"><div class="font-bold">🍎 Mac</div><div>Secure Enclave</div></div>
  <div class="card"><div class="font-bold">🐧 WSL</div><div>Windows の TPM を使う</div></div>
</div>

<div v-click="1" class="benefit">鍵ファイルごと盗まれても、ほかの PC では使えない</div>

<div class="src">チップがない PC では、OS の鍵保管庫(キーチェーンなど)を使う</div>

</EnbuStage>

<!--
秘密鍵は、PC に入っているセキュリティチップ、TPM の中で作ります
[click:1] 鍵はチップの外に取り出せないので、データを丸ごと盗まれても、ほかの PC では使えません
-->

---
title: 量子コンピュータにも備える
est: 0:29
clickEst: [7.024, 18.037, 29]
section: 5
---

<EnbuStage :zoom="1.1">

<div class="lead">量子コンピュータにも、<span class="hl" :class="{ on: $clicks >= 2 }">今から備える</span></div>

<div class="flex items-center justify-center gap-5">
  <div class="card" style="width: 15rem"><div class="big-emoji">📥⏳⚛️</div><div class="font-bold">今盗んで、将来解く</div><div class="text-base">保存された暗号文が狙われる</div></div>
  <div v-click="1" class="stat" style="width: 15rem"><div class="num">2030 / 2035</div><div>米 NIST：今の公開鍵暗号を 2030 年に非推奨、2035 年に廃止する方針</div></div>
  <div v-click="2" class="card" style="width: 15rem; border-color: #16a34a"><div class="big-emoji">🔒🔒</div><div class="font-bold">enbu は必ず二重</div><div class="text-base">従来の暗号 + 耐量子暗号<br>(FIPS 203 / 204)</div></div>
</div>

<div class="src">NIST IR 8547「Transition to Post-Quantum Cryptography Standards」</div>

</EnbuStage>

<!--
今日盗まれた暗号文が、将来、量子コンピュータで解かれるおそれがあります
[click:1] アメリカの NIST は、今の公開鍵暗号を 2030 年に非推奨、2035 年に廃止する方針です
[click:2] enbu は、従来の暗号と耐量子暗号を、必ず二重にかけています。片方が破られても、中身は読めません
-->

---
title: ルールも置き場所も標準
est: 0:21
clickEst: [9.636, 21]
section: 5
---

<EnbuStage :zoom="1.05">

<div class="lead">ルールも置き場所も、<span class="hl" :class="{ on: $clicks >= 1 }">標準に乗る</span></div>

<div class="flex items-start justify-center gap-5">
  <div class="term" style="width: 24rem">
    <div class="cm"># 権限のルール(Rego)</div>
    <div>readers(env) := members</div>
    <div>&nbsp;&nbsp;| env_role("viewer", env.id)</div>
    <div>&nbsp;&nbsp;| env_role("editor", env.id)</div>
    <div class="cm mt-1"># 全員の PC で同じ判定になる</div>
  </div>
  <div v-click="1" class="flex flex-col gap-2" style="width: 17rem">
    <div class="card text-left">📦 <b>OCI</b>：コンテナの標準形式<div class="text-base">GitHub・社内レジストリ</div></div>
    <div class="card text-left">🪣 <b>S3 互換</b><div class="text-base">AWS・MinIO など</div></div>
    <div class="benefit">どこのインフラにも導入できる</div>
  </div>
</div>

</EnbuStage>

<!--
権限のルールは、Kubernetes などでも使われる Rego で書かれていて、全員の PC で同じ判定になります
[click:1] 置き場所は、コンテナの標準形式である OCI と、S3 互換ストレージ。どこのクラウドでも、社内でも導入できます
-->

---
title: §6 壊れにくく作る
est: 0:05
clickEst: [5]
section: 6
sectionDivider: true
---

<EnbuSection :n="6" />

<!--
次は、壊れにくくするための工夫です
-->

---
title: サーバーがない＝分散システム
est: 0:19
clickEst: [9.739, 19]
section: 6
---

<EnbuStage :zoom="1.15">

<div class="lead">サーバーがない ＝ <span class="hl" :class="{ on: $clicks >= 1 }">分散システム</span></div>

<div class="flex items-center justify-center gap-6">
  <div class="card"><div class="big-emoji">🧑‍💻</div>同時に書く</div>
  <div class="card"><div class="big-emoji">👩‍💻</div>通信が切れる</div>
  <div class="card"><div class="big-emoji">🧑‍🎓</div>順番が入れ替わる</div>
  <div class="card" style="border-style: dashed"><div class="big-emoji">📦</div>置くだけ</div>
</div>

<div v-click="1" class="benefit" style="border-color: #b91c1c; background: #fef2f2; color: #7f1d1d">まれな順番のときだけ起きるバグは、手で試しても見つからない</div>

</EnbuStage>

<!--
enbu には、順番を決めるサーバーがありません。各 PC が、ばらばらに書き込む分散システムです
[click:1] 通信が切れた瞬間や同時の書き込みなど、まれな順番のときだけ起きるバグは、とても見つけにくいのです
-->

---
title: DST
est: 0:29
clickEst: [6.333, 15.254, 29]
section: 6
---

<EnbuStage :zoom="1.1">

<div class="lead"><span class="hl on">決定的シミュレーションテスト</span>（DST）</div>

<div class="flex items-center justify-center gap-4">
  <EnbuBox icon="🎲" title="乱数の種 42" class="w-36" />
  <EnbuArrow color="#6b7280" size="3rem" />
  <EnbuBox v-click="1" icon="💻💻💻" title="本物のアプリ" sub="通信断・クラッシュを注入" class="w-44" />
  <EnbuArrow v-click="2" color="#6b7280" size="3rem" />
  <EnbuBox v-click="2" icon="🔁" title="毎回同じ順番" sub="失敗をそのまま再現" tone="good" class="w-44" />
</div>

<div v-click="2" class="text-center mt-5 text-lg">毎晩 <b>32 × 32 通り</b>の乱数で、何百手も動かす</div>

</EnbuStage>

<!--
そこで、決定的シミュレーションテスト、DST を入れています
[click:1] 本物のアプリを、決まった順番で動かす仕組みの上で走らせ、通信断やクラッシュを乱数で起こします
[click:2] 乱数の種が同じなら、毎回まったく同じ順番になるので、見つけた失敗を何度でも再現できます。これを毎晩、千通り以上回しています
-->

---
title: DST が見つけたバグ
est: 0:19
clickEst: [10.707, 19]
section: 6
---

<EnbuStage :zoom="1.15">

<div class="lead">DST が見つけた、<span class="hl" :class="{ on: $clicks >= 1 }">人では気付けないバグ</span></div>

<div class="flex items-center justify-center gap-5">
  <div class="card text-left" style="width: 22rem">
    <div class="font-bold mb-1">🐛 実際にあった例</div>
    <div>編集がぶつかっている最中にメンバーを外すと、<b class="ng-mark">外したはずの端末の鍵が残っていた</b></div>
  </div>
  <div v-click="1" class="stat" style="width: 13rem; border-color: #16a34a"><div class="num" style="color: #15803d">修正済み</div><div>同じ乱数の種で、何度でも再現して直した</div></div>
</div>

</EnbuStage>

<!--
例えば、編集がぶつかっている最中にメンバーを外すと、外したはずの端末の鍵が残るバグを、DST が見つけました
[click:1] 手で試すテストでは、まず出会わない順番です。再現できるので、確実に直せました
-->

---
title: 形式検証
est: 0:26
clickEst: [6.947, 16.561, 26]
section: 6
---

<EnbuStage :zoom="1.1">

<div class="lead">大事な性質は、<span class="hl on">数学的に確かめる</span><span class="sub">形式検証</span></div>

<div class="grid grid-cols-2 gap-4">
  <div v-click="1" class="card text-left"><div class="font-bold">🔍 Quint + Apalache</div><div class="text-base">メンバー管理の設計を、決まった手数まで全パターン検査。一部は手数に関係なく証明</div></div>
  <div v-click="1" class="card text-left"><div class="font-bold">🔐 Tamarin</div><div class="text-base">置き場所を攻撃者として、暗号の約束事を証明</div></div>
</div>

<div v-click="2" class="benefit">外された端末の鍵が全部漏れても、外した後に書いた値は読めない</div>

</EnbuStage>

<!--
設計の中心部分は、形式検証で、数学的に確かめています
[click:1] Quint で、メンバー管理の設計を網羅的に検査し、Tamarin で、暗号の約束事を証明しています
[click:2] 例えば、外された端末の鍵がすべて漏れても、外した後に書いた値は読めないことを証明しました
-->

---
title: テストそのものも疑う
est: 0:28
clickEst: [8.72, 17.746, 28]
section: 6
---

<EnbuStage :zoom="1.15">

<div class="lead">テストそのものも、<span class="hl" :class="{ on: $clicks >= 1 }">疑う</span></div>

<div class="flex items-center justify-center gap-5">
  <div class="card" style="width: 15rem"><div class="big-emoji">🐛➡️✅</div><div class="font-bold">わざとバグを入れる</div><div class="text-base">テストが失敗するかを確かめる</div></div>
  <div v-click="1" class="stat" style="width: 14rem"><div class="num">2 万通り</div><div>のランダムテストを、すり抜けたバグがあった</div></div>
  <div v-click="2" class="stat" style="width: 14rem; border-color: #16a34a"><div class="num" style="color: #15803d">数秒</div><div>別の見張り役を足したら、すぐに検出</div></div>
</div>

<div class="src">次世代プロトコルの設計モデルで起きた例</div>

</EnbuStage>

<!--
テストそのものも疑っています。わざとバグを入れて、テストがちゃんと失敗するかを確かめます
[click:1] 実際、メンバーを外した記録が残らないバグが、2 万通りのランダムテストを、すり抜けていました
[click:2] テストとは別の見張り役を用意したところ、数秒で見つかりました。次世代プロトコルの設計で起きた話です
-->

---
title: AI ネイティブに、守って作る
est: 0:26
clickEst: [12.6, 26]
section: 6
---

<EnbuStage :zoom="1.1">

<div class="lead">AI と一緒に、<span class="hl" :class="{ on: $clicks >= 1 }">速く、でも守って作る</span></div>

<div class="grid grid-cols-3 gap-4">
  <div class="stat mx-auto"><div class="num">465</div><div>コミット(2026 年 6 月から。自動更新を除く)</div></div>
  <div class="stat mx-auto"><div class="num">約半分</div><div>AI と共同で書いたコミット</div></div>
  <div class="stat mx-auto"><div class="num">1,100+</div><div>自動テスト(Go と画面)</div></div>
</div>

<div v-click="1" class="benefit">DST・形式検証・CI での AI レビュー。配布物は署名つきで、誰でも同じものを再ビルドして確かめられる</div>

</EnbuStage>

<!--
開発は AI ネイティブです。6 月からの半年で 465 コミット、その約半分は AI と一緒に書きました
[click:1] AI が書いたコードこそ、DST や形式検証で確かめます。配布物には署名が付き、誰でも同じものを再ビルドして確かめられます
-->

---
title: §7 ほかとの違い
est: 0:04
clickEst: [4]
section: 7
sectionDivider: true
---

<EnbuSection :n="7" />

<!--
ほかのツールと比べてみます
-->

---
title: 比較
est: 0:26
clickEst: [10.21, 26]
section: 7
---

<EnbuStage :zoom="1">

<div class="lead">全部に丸が付くのは、<span class="hl" :class="{ on: $clicks >= 1 }">enbu だけ</span></div>

<table class="cmp">
  <thead><tr><th scope="col"></th><th scope="col">専用サーバー<br>不要</th><th scope="col">サービス側も<br>中身を読めない</th><th scope="col">署名で巻き戻し<br>を検出</th><th scope="col">保存データまで<br>耐量子</th><th scope="col">初心者向け<br>の画面</th></tr></thead>
  <tbody>
    <tr><th scope="row">SOPS / git-crypt</th><td>○</td><td>○</td><td>✗</td><td>△ 一部プラグイン</td><td>✗</td></tr>
    <tr><th scope="row">1Password</th><td>✗</td><td>○</td><td>△ メンバー記録のみ</td><td>✗ 通信路のみ</td><td>○</td></tr>
    <tr><th scope="row">Doppler / Infisical</th><td>✗</td><td>✗</td><td>✗</td><td>✗</td><td>○</td></tr>
    <tr><th scope="row">AWS Secrets Manager</th><td>✗</td><td>✗</td><td>✗</td><td>✗ 通信路のみ</td><td>△</td></tr>
    <tr v-if="$clicks >= 1" class="enbu-choice"><th scope="row">💃 enbu</th><td>○</td><td>○</td><td>○</td><td>○</td><td>○</td></tr>
  </tbody>
</table>
<div class="src">2026 年 12 月 19 日、各社の公式資料で確認。Infisical はセルフホストでもサーバーが復号する方式</div>

</EnbuStage>

<style>
.cmp { width: 100%; border-collapse: collapse; background: #fff; font-size: 1rem; line-height: 1.3; }
.cmp th, .cmp td { padding: 0.45rem 0.5rem; text-align: center; border-bottom: 1px solid #d1d5db; }
.cmp tbody th { text-align: left; }
.cmp thead { color: #4b5563; background: #f3f4f6; font-size: 0.9rem; }
.cmp .enbu-choice { color: #166534; background: #f0fdf4; font-weight: bold; font-size: 1.15rem; }
</style>

<!--
代表的なツールと並べると、こうなります。サーバーが要らないもの、中身を読まれないもの、それぞれはあります
[click:1] 署名付きのメンバー記録は、1Password も今年始めました。でも enbu は、運営のサーバーにさえ頼りません。この表で全部に丸が付くのは、enbu だけでした
-->

---
title: この組み合わせは唯一
est: 0:26
clickEst: [12.469, 26]
section: 7
---

<EnbuStage :zoom="1.2">

<div class="lead">この組み合わせは、<span class="hl" :class="{ on: $clicks >= 1 }">ほかに見当たらない</span></div>

<div class="flex flex-col items-center gap-2 text-xl">
  <div>🚫🖥️ 専用サーバーなしで、今ある置き場所に</div>
  <div>⚛️ 量子コンピュータの時代まで見据えて守り</div>
  <div>🔰 ターミナルを知らない人が、ボタンで使える</div>
</div>

</EnbuStage>

<!--
専用サーバーなしで、今ある置き場所を使い、量子コンピュータの時代まで見据えて守る。それを、ターミナルを知らない人がボタンで使える
[click:1] この組み合わせを持つ製品は、私たちが調べた限り、ほかに見当たりませんでした。enbu は、機密の共有で一線を画す存在を目指しています
-->

---
title: §8 これから
est: 0:04
clickEst: [4]
section: 8
sectionDivider: true
---

<EnbuSection :n="8" />

<!--
最後に、これからの話です
-->

---
title: ロードマップ
est: 0:21
clickEst: [12.504, 21]
section: 8
---

<EnbuStage :zoom="1.1">

<div class="lead">次は、<span class="hl on">1000 人でも軽い enbu</span></div>

<div class="flex flex-col gap-3 items-center">
  <div class="card text-left" style="width: 36rem">🌳 鍵の木構造で、人数が増えても配り直しを軽く<span class="plan-tag">設計中</span></div>
  <div class="card text-left" style="width: 36rem">🧭 次世代プロトコル：実装の前に、仕様と形式モデルから<span class="plan-tag">検証中</span></div>
  <div v-click="1" class="card text-left" style="width: 36rem">👤 Google アカウントなどでの招待<span class="plan-tag">構想</span></div>
  <div v-click="1" class="card text-left" style="width: 36rem">🎚️ 承認するときに役割を選ぶ<span class="plan-tag">開発中</span></div>
</div>

</EnbuStage>

<!--
次は、1000 人規模でも軽い鍵の木構造と、それを載せる次世代プロトコルです。実装の前に、仕様と形式モデルから作っています
[click:1] あわせて、Google アカウントでの招待や、承認するときに役割を選べる機能も準備しています
-->

---
title: 届けたい相手
est: 0:16
clickEst: [8.435, 16]
section: 8
---

<EnbuStage :zoom="1.15">

<div class="lead">個人から企業まで、<span class="hl" :class="{ on: $clicks >= 1 }">同じ仕組みで広がる</span></div>

<div class="flex items-end justify-center gap-3">
  <div class="card" style="height: 6rem"><div class="font-bold">🧑‍💻 個人開発</div><div class="text-base">無料・すぐ使える</div></div>
  <div class="card" style="height: 8rem"><div class="font-bold">🎓 学生・サークル</div><div class="text-base">引き継ぎが楽</div></div>
  <div class="card" style="height: 10rem"><div class="font-bold">🚀 スタートアップ</div><div class="text-base">席を買わずに<br>チームで</div></div>
  <div v-click="1" class="card" style="height: 12rem; border-color: #7c3aed"><div class="font-bold">🏢 企業・社外連携</div><div class="text-base">自社の基盤<br>ルール・監査</div></div>
</div>

</EnbuStage>

<!--
個人開発から、学生、スタートアップまでは、今の enbu のまま、無料で使えます
[click:1] その先の企業には、自社の基盤とルールに加えて、監査の仕組みが必要になります
-->

---
title: enbu クラウド
est: 0:29
clickEst: [9.403, 17.86, 29]
section: 8
---

<EnbuStage :zoom="1.1">

<div class="lead">ソフトは無料のまま。<span class="hl" :class="{ on: $clicks >= 1 }">企業の安心はサービスで</span><span class="plan-tag">構想</span></div>

<div class="flex items-stretch justify-center gap-5">
  <div class="card text-left" style="width: 17rem">
    <div class="font-bold text-xl mb-2">💃 enbu（OSS）</div>
    <div>🆓 無料</div>
    <div>📦 自分の置き場所</div>
    <div class="ng-mark">✗ 誰がいつ取り出したかの記録はない</div>
  </div>
  <div v-click="1" class="card text-left" style="width: 17rem; border-color: #7c3aed; background: #f5f3ff">
    <div class="font-bold text-xl mb-2">☁️ enbu クラウド</div>
    <div>📦 置き場所の提供</div>
    <div>📝 監査ログ・追跡</div>
    <div>🏢 シングルサインオン・サポート</div>
  </div>
</div>

<div v-click="2" class="benefit">中身は暗号文のまま。運営側も読めない</div>

</EnbuStage>

<!--
enbu だけでは、誰がいつ値を取り出したかの記録が残りません。企業にとっては、ここが課題です
[click:1] そこで、置き場所と監査ログ、シングルサインオンをまとめた、enbu クラウドを構想しています
[click:2] 中身は暗号文のままなので、運営側も読めません。ソフトは無料のまま、企業の安心をサービスとして届けます
-->

---
title: まとめ
est: 0:18
clickEst: [8.317, 18]
section: 8
---

<EnbuStage :zoom="1.2">

<div class="lead">あらゆる機密を、<span class="hl" :class="{ on: $clicks >= 1 }">簡単・便利・安全に</span></div>

<div class="grid grid-cols-3 gap-4">
  <div class="card"><div class="big-emoji">🔰</div><div class="font-bold">簡単</div><div class="text-base">GitHub アカウントとボタンだけ</div></div>
  <div class="card"><div class="big-emoji">📦</div><div class="font-bold">便利</div><div class="text-base">今ある置き場所で、どんなファイルも</div></div>
  <div class="card"><div class="big-emoji">🛡️</div><div class="font-bold">安全</div><div class="text-base">標準技術・耐量子・TPM・検証</div></div>
</div>

</EnbuStage>

<!--
enbu は、あらゆる機密を、簡単に、便利に、安全にやり取りするためのツールです
[click:1] 人が頑張らなくても漏れない共有を、標準技術と検証で支えています。ご清聴ありがとうございました
-->

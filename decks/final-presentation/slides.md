---
theme: seriph
title: enbu：機密情報を、安全に、手間なく共有する
genre: Any% 15:00
colorSchema: light
defaults:
  layout: biim
fonts:
  mono: JetBrains Mono
est: 0:15
clickEst: [7.176, 15]
section: 0
---

<div class="cover">
  <img src="./images/enbu.png" class="cover-img dance" alt="enbu">
  <div>
    <div class="cover-name">enbu</div>
    <div class="cover-sub">機密情報を、<br>安全に、手間なく共有する</div>
  </div>
</div>

<style>
.cover { height: 100%; display: flex; align-items: center; justify-content: center; gap: 3rem; }
.cover-img { width: 15rem; }
.cover-name { font-size: 7rem; font-weight: 800; line-height: 1; letter-spacing: 0.02em; }
.cover-sub { margin-top: 1.2rem; font-size: 2.4rem; font-weight: bold; line-height: 1.4; }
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
enbuは、機密情報を、安全に、手間をかけずに共有するためのツールです。
今日は、機密情報の共有で起きている困りごとと、enbuでの解決のしかたをお話しします。
-->
---
title: §1：機密情報はどこにでもある
est: 0:05
clickEst: [5]
section: 1
sectionDivider: true
---

<EnbuSection :n="1" />

<!--
まず、機密情報の話から始めます。
-->
---
title: 身の回りの機密情報
est: 0:27
clickEst: [4.94, 11.817, 17.362, 21.915, 27]
section: 1
---

<div class="pg">
<div class="pg-title">知られたら困る情報は、<span class="em">誰の身の回りにもある</span></div>
<div class="pg-body">
  <div class="tiles grid-cols-4">
    <div class="tile"><div class="ic">📶</div><div class="nm">家のWi-Fiの<br>パスワード</div></div>
    <div class="tile"><div class="ic">📺</div><div class="nm">動画サービスの<br>アカウント</div></div>
    <div class="tile"><div class="ic">🏭</div><div class="nm">会社の<br>営業秘密</div></div>
    <div class="tile"><div class="ic">📇</div><div class="nm">取引先の<br>名簿</div></div>
  </div>
  <div class="say">見せたくない。でも、仲間とは共有したい</div>
</div>
</div>

<!--
知られたら困る情報を、機密情報と呼びます。
たとえば、家のWi-Fiのパスワードや、家族で使う動画サービスのアカウントです。
会社なら、営業秘密や、取引先の名簿もそうです。
どれも、関係のない人には見せたくありません。
でも、家族や同僚とは共有する必要があります。
-->
---
title: どうやって共有しているか
est: 0:45
clickEst: [6.339, 15.81, 21.147, 28.363, 36.18, 45]
section: 1
---

<div class="pg">
<div class="pg-title">共有のしかたは、<span class="em">人まかせ</span></div>
<div class="pg-body">
  <div class="nums grid-cols-3">
    <div class="nb"><div class="n">13<small>%</small></div><div class="l">パスワード管理ツールで<br>共有している人</div><div class="s">Bitwarden、6か国2,300人超の調査（2025年）</div></div>
    <div class="nb"><div class="n">35.5<small>%</small></div><div class="l">営業秘密の漏えいを<br>認識した企業</div><div class="s">過去5年、疑いを含む。IPA「企業における営業秘密管理に関する実態調査2024」</div></div>
    <div class="nb"><div class="n">32.6<small>%</small></div><div class="l">漏えいの経路：<br>ルールが守られていない</div><div class="s">同調査。1位は外部からの攻撃（36.6%）</div></div>
  </div>
</div>
</div>

<!--
では、こうした情報を、みなさんはどうやって共有しているでしょうか。
Bitwardenの2025年の調査では、パスワード管理ツールで共有している人は、13%だけでした。
会社でも、共有のしかたは人まかせになりがちです。
IPAは2024年に、企業の営業秘密の管理を調べました。
過去5年に、漏えいやその疑いを認識した企業は、35.5%でした。
漏えいの経路で2番めに多いのは、社内のルールが守られていないことで、32.6%です。
-->
---
title: 開発の現場の機密情報
est: 0:36
clickEst: [7.563, 14.218, 22.715, 30.131, 36]
section: 1
---

<div class="pg">
<div class="pg-title">開発では、<span class="em">いろいろな機密情報</span>を扱う</div>
<div class="pg-body">
  <div class="tiles grid-cols-3 dev">
    <div class="tile"><div class="ic">🔑</div><div class="nm">APIキー</div></div>
    <div class="tile"><div class="ic">🗄️</div><div class="nm">データベースの<br>パスワード</div></div>
    <div class="tile"><div class="ic">📜</div><div class="nm">証明書と秘密鍵</div></div>
    <div class="tile"><div class="ic">🖥️</div><div class="nm">SSHの鍵</div></div>
    <div class="tile"><div class="ic">☁️</div><div class="nm">クラウドの<br>認証情報</div></div>
    <div class="tile"><div class="ic">⚙️</div><div class="nm">設定ファイル</div><div class="ds">.envなど</div></div>
  </div>
  <div class="say">形はばらばら。でも、必要な人はみんな持つ</div>
</div>
</div>

<style>
.dev { gap: 0.8rem; }
.dev .tile { padding: 0.7rem 0.5rem; }
.dev .tile .ic { font-size: 2.6rem; }
</style>

<!--
なかでもソフトウェア開発の現場では、多くの人と機密情報を共有します。
APIキーは、外部のサービスを使うための、パスワードのようなものです。
データベースのパスワードや、サーバーの証明書と秘密鍵、ログインに使うSSHの鍵もあります。
クラウドの認証情報や、値をまとめた.envのような設定ファイルもそうです。
チームの必要な人は、みんなこれを持っている必要があります。
-->
---
title: §2：今の共有のしかた
est: 0:08
clickEst: [8]
section: 2
sectionDivider: true
---

<EnbuSection :n="2" />

<!--
次に、こうした機密情報を、今どう共有しているかを、5つの場面で見ていきます。
-->
---
title: 場面1：チャットに貼る
est: 0:42
clickEst: [10.924, 15.488, 23.569, 29.804, 37.236, 42]
section: 2
---

<div class="pg">
<div class="pg-title">場面1：<span class="em">チャットに貼る</span></div>
<div class="pg-body">
  <div class="scene big-mock">
    <div class="chat">
      <div class="chat-head"># dev-team</div>
      <div class="msg"><b>先輩</b>本番サーバーの鍵と、決済のAPIキーです<span class="file">🔑 deploy_key</span><code>STRIPE_KEY=sk_live_9x2f…</code></div>
      <div class="msg"><b>新人</b>ありがとうございます！</div>
    </div>
    <div class="pc">
      <div class="pc-i plus"><div class="mk">＋</div><div><div class="t">すぐ送れて、無料</div></div></div>
      <div class="pc-i minus"><div class="mk">−</div><div><div class="t">メッセージがずっと残る</div><div class="d">有料プランの標準の設定</div></div></div>
      <div class="pc-i minus"><div class="mk">−</div><div><div class="t">入られたら読まれる</div><div class="d">2024年、ディズニーのSlackから約1.1TB</div></div></div>
    </div>
  </div>
</div>
<div class="pg-foot">画面はイメージ。出典：Slackヘルプセンター「メッセージとファイルの保存期間」、米国司法省の発表（2025年5月1日）</div>
</div>

<!--
1つめは、チャットに貼る方法です。新しく入った人に、先輩がSlackで鍵やAPIキーを送ります。
すぐに送れて、追加の費用もかかりません。
ただし、Slackの有料プランは、標準の設定では、メッセージを消さずに残し続けます。
残っている限り、あとから不正にログインされたときに読まれてしまいます。
2024年には、盗まれたログイン情報で、ディズニーのSlackに入られました。
約1.1TBのデータが持ち出されています。
-->
---
title: 場面2：Gitに入れる
est: 0:42
clickEst: [7.815, 14.587, 21.732, 33.54, 42]
section: 2
---

<div class="pg">
<div class="pg-title">場面2：ソースコードと一緒に<span class="em">Gitに入れる</span></div>
<div class="pg-body">
  <div class="scene">
    <AppWindow title="Add config" icon="🐙">
      <div class="diff add">+ config/secrets.yml</div>
      <div class="diff add">+ deploy/id_ed25519</div>
      <div class="diff add">+ .env</div>
    </AppWindow>
    <div class="flex flex-col gap-5">
      <div class="nb"><div class="n">2,865<small>万件</small></div><div class="l">GitHubの公開コードで見つかった機密情報</div><div class="s">2025年、前年比34%増。GitGuardian「The State of Secrets Sprawl 2026」</div></div>
      <div class="nb"><div class="n">約5<small>年間</small></div><div class="l">トヨタのアクセスキーが公開状態</div><div class="s">約30万件のメールアドレスなどが漏れた可能性。トヨタ自動車の発表（2022年10月7日）</div></div>
    </div>
  </div>
</div>
</div>

<style>
.diff { font-family: var(--slidev-code-font-family, monospace); font-size: 1.35rem; line-height: 1.7; white-space: nowrap; }
.diff.add { color: #166534; background: #f0fdf4; }
</style>

<!--
2つめは、ソースコードと一緒に、鍵や設定ファイルをGitに入れて共有する方法です。
Gitは、ソースコードの変更を記録して、チームで共有する仕組みです。
セキュリティ企業のGitGuardianが、GitHubで公開されているコードを調べました。
2025年に新しく見つかった機密情報は、2,865万件でした。前の年より34%多い数です。
日本でも、トヨタのサービスのアクセスキーが、GitHubで約5年間、誰でも見られる状態でした。
-->
---
title: 漏れたあとも使える
est: 0:31
clickEst: [6.763, 17.4, 27.298, 31]
section: 2
---

<div class="pg">
<div class="pg-title">漏れた機密情報の多くは、<span class="em">漏れたあとも使える</span></div>
<div class="pg-body">
  <div class="nums grid-cols-2" style="gap: 3rem">
    <div class="nb"><div class="n" style="font-size: 6rem">64<small>%</small></div><div class="l">2022年に見つかり、<br>2026年もまだ使える機密情報</div><div class="s">GitGuardian「The State of Secrets Sprawl 2026」</div></div>
    <div class="nb"><div class="n" style="font-size: 6rem">22<small>%</small></div><div class="l">不正侵入のきっかけ1位：<br>ログイン情報などの悪用</div><div class="s">Verizon「2025 Data Breach Investigations Report」</div></div>
  </div>
</div>
</div>

<!--
問題は、漏れた機密情報の多くが、漏れたあとも使えるということです。
2022年に使えると確かめられた機密情報のうち、64%は、2026年1月にもまだ使えました。
Verizonの2025年の報告によると、不正侵入のきっかけで最も多いのは、ログイン情報などの悪用です。
その割合は22%です。
-->
---
title: 場面3：暗号化してGitに置く
est: 0:32
clickEst: [5.49, 11.076, 15.338, 19.937, 27.16, 32]
section: 2
---

<div class="pg">
<div class="pg-title">場面3：<span class="em">暗号化してから</span>Gitに置く</div>
<div class="pg-body">
  <div class="scene big-mock">
    <div class="term">
      <div><span class="ps">$</span> sops --encrypt secrets.yaml</div>
      <div class="out">&nbsp;&nbsp;&gt; secrets.enc.yaml</div>
      <div><span class="ps">$</span> git add secrets.enc.yaml</div>
      <div class="cm"># 新しい人を足すたびに</div>
      <div><span class="ps">$</span> sops updatekeys …</div>
    </div>
    <div class="pc">
      <div class="pc-i plus"><div class="mk">＋</div><div><div class="t">無料、サーバー不要</div></div></div>
      <div class="pc-i minus"><div class="mk">−</div><div><div class="t">合鍵を配るのも、<br>外すのも手作業</div></div></div>
      <div class="pc-i minus"><div class="mk">−</div><div><div class="t">エンジニア向け</div><div class="d">コマンドで操作する</div></div></div>
    </div>
  </div>
</div>
<div class="pg-foot">画面はイメージ。SOPS（getsops.io）、git-crypt</div>
</div>

<!--
3つめは、ファイルを暗号化してからGitに置く方法です。
暗号化は、合鍵を持つ人にしか読めない形に変えることです。
{SOPS|ソップス}や{git-crypt|ギットクリプト}といったツールがあります。
無料で使えて、専用のサーバーも要りません。
ただし、合鍵を配るのも、抜けた人を外して暗号化し直すのも、手作業です。
また、コマンドを使えるエンジニア向けの方法です。
-->
---
title: 場面4：パスワード管理ツール
est: 0:30
clickEst: [7.324, 12.141, 16.642, 22.871, 30]
section: 2
---

<div class="pg">
<div class="pg-title">場面4：<span class="em">パスワード管理ツール</span>で共有する</div>
<div class="pg-body">
  <div class="scene">
    <AppWindow title="共有の設定" icon="🔐">
      <div class="ui-row"><span>🔑 本番のAPIキー</span></div>
      <div class="ui-row"><span>📜 サーバーの証明書</span></div>
      <div class="ui-muted mt-2">共有する相手</div>
      <div class="ui-row"><span>👩 社員12人</span><span class="ui-tag ok">契約済み</span></div>
      <div class="ui-row"><span>🧑‍🎓 インターン3人</span><span class="ui-tag">追加の契約</span></div>
    </AppWindow>
    <div class="pc">
      <div class="pc-i plus"><div class="mk">＋</div><div><div class="t">誰でも使える画面</div></div></div>
      <div class="pc-i minus"><div class="mk">−</div><div><div class="t">1人ごとの月額料金</div><div class="d">1Passwordのビジネス向けは、1人あたり月8.99ドル</div></div></div>
    </div>
  </div>
</div>
<div class="pg-foot">画面はイメージ。料金は1Passwordの公式サイト（2026年12月21日に確認、年払い）</div>
</div>

<!--
4つめは、1PasswordやBitwardenなどのパスワード管理ツールで共有する方法です。
画面が分かりやすく、エンジニアでなくても使えます。
ただし、多くは1人ごとの月額料金です。
1Passwordのビジネス向けプランは、1人あたり月8.99ドルです。
社外の協力者に長く渡し続けるなら、その人の分の契約が要ることが多いです。
-->
---
title: 場面5：機密情報の管理サービス
est: 0:33
clickEst: [6.118, 9.116, 15.259, 19.264, 25.874, 33]
section: 2
---

<div class="pg">
<div class="pg-title">場面5：<span class="em">機密情報の管理サービス</span>を使う</div>
<div class="pg-body">
  <div class="scene">
    <AppWindow title="production" icon="☁️">
      <div class="ui-row"><code>DATABASE_URL</code><span>●●●●●●</span></div>
      <div class="ui-row"><code>STRIPE_KEY</code><span>●●●●●●</span></div>
      <div class="ui-row"><code>MAIL_API_KEY</code><span>●●●●●●</span></div>
      <div class="ui-muted mt-2">☁️ 運営会社のサーバーに保管</div>
    </AppWindow>
    <div class="pc">
      <div class="pc-i plus"><div class="mk">＋</div><div><div class="t">権限や記録の機能が充実</div></div></div>
      <div class="pc-i minus"><div class="mk">−</div><div><div class="t">月額の費用</div><div class="d">Dopplerのチーム向けは、1人あたり月21ドル</div></div></div>
      <div class="pc-i minus"><div class="mk">−</div><div><div class="t">運営会社を信頼する前提</div></div></div>
    </div>
  </div>
</div>
<div class="pg-foot">画面はイメージ。料金はDopplerの公式サイト（2026年12月21日に確認）</div>
</div>

<!--
5つめは、機密情報を管理するクラウドサービスを使う方法です。
Dopplerなどがあります。
権限の管理や、操作の記録など、機能が充実しています。
ただし、月額の費用がかかります。
たとえばDopplerのチーム向けプランは、1人あたり月21ドルです。
また、中身が守られるかどうかは、運営会社を信頼できるかにかかっています。
-->
---
title: 5つの方法を比べる
est: 0:33
clickEst: [4.806, 13.358, 20.037, 25.73, 33]
section: 2
---

<div class="pg">
<div class="pg-title">どの方法も、<span class="em">どこかをあきらめている</span></div>
<div class="pg-body">
<table class="cmp">
  <thead><tr><th scope="col"></th><th scope="col">誰でも<br>使える画面</th><th scope="col">1人ごとの<br>月額なし</th><th scope="col">運営会社にも<br>中身が見えない</th><th scope="col">抜けた人に<br>新しい値が届かない</th></tr></thead>
  <tbody>
    <tr><th scope="row">チャットに貼る</th><td class="y">○</td><td class="y">○</td><td class="x">✗</td><td class="x">✗</td></tr>
    <tr><th scope="row">Gitに入れる</th><td class="x">✗</td><td class="y">○</td><td class="x">✗</td><td class="x">✗</td></tr>
    <tr><th scope="row">SOPS</th><td class="x">✗</td><td class="y">○</td><td class="y">○</td><td class="m">△ 手作業</td></tr>
    <tr><th scope="row">1Password</th><td class="y">○</td><td class="x">✗</td><td class="y">○</td><td class="y">○</td></tr>
    <tr><th scope="row">Doppler</th><td class="y">○</td><td class="x">✗</td><td class="x">✗</td><td class="y">○</td></tr>
    <tr v-if="$clicks >= 3" class="enbu-choice"><th scope="row">💃 enbu</th><td>○</td><td>○</td><td>○</td><td>○</td></tr>
  </tbody>
</table>
</div>
<div class="pg-foot">2026年12月19日〜21日に、各社の公式資料で確認</div>
</div>

<style>
.cmp { width: 100%; border-collapse: collapse; font-size: 1.45rem; line-height: 1.3; }
.cmp th, .cmp td { padding: 0.45rem 0.6rem; text-align: center; border-bottom: 1px solid #e5e7eb; }
.cmp tbody th { text-align: left; font-weight: bold; }
.cmp thead th { color: #374151; font-size: 1.1rem; font-weight: bold; vertical-align: bottom; }
.cmp td.y { color: #15803d; font-weight: bold; }
.cmp td.x { color: #9ca3af; }
.cmp td.m { color: #b45309; font-size: 1.15rem; }
.cmp .enbu-choice { color: #fff; background: #dd2e44; font-weight: bold; }
.cmp .enbu-choice th, .cmp .enbu-choice td { border-bottom: none; }
</style>

<!--
この5つの方法を、表の項目で比べます。
画面は手軽さ、月額は費用、残りの2つは安全さに関わる項目です。
どの方法も、手軽さ、費用、安全さのどれかをあきらめています。
enbuは、表の4つの項目をすべて満たすように作りました。
調べた範囲では、4つすべてを満たす製品は、enbuのほかに見つかりませんでした。
-->
---
title: §3：enbu
est: 0:04
clickEst: [4]
section: 3
sectionDivider: true
---

<EnbuSection :n="3" />

<!--
ここからは、enbuの話です。
-->
---
title: enbuを一言で
est: 0:18
clickEst: [5.231, 10.934, 18]
section: 3
---

<div class="pg">
<div class="pg-title">鍵のかかった共有フォルダ。<br><span class="em">合鍵はメンバーのPCの中だけ</span></div>
<div class="pg-body">
  <div class="flow" style="justify-content: center; gap: 1.6rem">
    <div class="node"><div class="ic">🧑‍💻</div><div class="nm">🔑</div></div>
    <div class="node"><div class="ic">👩‍💻</div><div class="nm">🔑</div></div>
    <div class="node hot" style="padding: 1.2rem 2rem"><div class="ic" style="font-size: 4rem">📁🔒</div><div class="nm">共有フォルダ</div><div class="ds">中身は暗号文</div></div>
    <div class="node"><div class="ic">🧑‍🎓</div><div class="nm">🔑</div></div>
    <div class="node dash"><div class="ic">🏢</div><div class="nm">預ける会社も<br>私たちも</div><div class="ds">中身は見えない</div></div>
  </div>
</div>
</div>

<!--
enbuを一言で言うと、鍵のかかった共有フォルダです。
合鍵は、承認されたメンバーのPCの中にだけあります。
ファイルを預ける会社にも、enbuを作っている私たちにも、中身は見えません。
-->
---
title: 仕組みの全体
est: 0:37
clickEst: [4.6, 12.575, 18.0, 26.675, 30.9, 37]
section: 3
---

<div class="pg">
<div class="pg-title">enbu専用のサーバーは、<span class="em">どこにもない</span></div>
<div class="pg-body">
  <div class="flow">
    <div class="node" style="flex: 1"><div class="ic">🧑‍💻</div><div class="nm">AliceさんのPC</div><div class="ds">暗号化して<br>電子署名</div></div>
    <div class="arw hot">→</div>
    <div class="node dash" style="flex: 1.2"><div class="ic">☁️</div><div class="nm">今ある置き場所</div><div class="ds">GitHubのパッケージ置き場<br>S3・社内の置き場所</div><div class="ds" style="font-weight: bold; color: #b91c1c">暗号文だけ</div></div>
    <div class="arw hot">→</div>
    <div class="node" style="flex: 1"><div class="ic">👩‍💻</div><div class="nm">BobさんのPC</div><div class="ds">署名を確かめて<br>取り出す</div></div>
  </div>
</div>
</div>

<!--
enbu専用のサーバーは、どこにもありません。
Aliceさんが共有したファイルは、AliceさんのPCの中で暗号化され、電子署名が付きます。
電子署名は、誰が書いたかを示すハンコのようなものです。
置き場所は、GitHubのパッケージ置き場やAmazonの{S3|エススリー}など、すでに使っているもので構いません。
置き場所には、暗号文しか置きません。
BobさんのPCは、署名を確かめてから中身を取り出します。
-->
---
title: 使う人
est: 0:30
clickEst: [4.381, 9.721, 15.726, 21.731, 30]
section: 3
---

<div class="pg">
<div class="pg-title">エンジニアから、<span class="em">1,000人の会社まで</span></div>
<div class="pg-body">
  <div class="tiles grid-cols-4">
    <div class="tile"><div class="ic">🔰</div><div class="nm">はじめての人</div><div class="ds">GitHubの<br>アカウントだけ</div></div>
    <div class="tile"><div class="ic">🎓</div><div class="nm">大学の<br>サークル</div><div class="ds">代替わりしても<br>引き継げる</div></div>
    <div class="tile"><div class="ic">🏢</div><div class="nm">1,000人の<br>会社</div><div class="ds">部署ごとに<br>範囲を分ける</div></div>
    <div class="tile ok"><div class="ic">🤝</div><div class="nm">社外の<br>協力者</div><div class="ds">必要な値だけ<br>渡す</div></div>
  </div>
</div>
</div>

<!--
enbuは、エンジニアだけのものではありません。
GitHubのアカウントがあれば、はじめての人でも使えます。
大学のサークルなら、代替わりしても、次の代に引き継げます。
1,000人規模の会社なら、部署ごとに、見せる範囲を分けられます。
インターンや社外の協力者にも、その人の分の契約を買わずに、必要な値だけを渡せます。
-->
---
title: はなこさんの始め方
est: 0:34
clickEst: [5.521, 10.147, 16.298, 22.158, 28.019, 34]
section: 3
---

<div class="pg">
<div class="pg-title">🔰 必要なのは、<span class="em">GitHubのアカウントだけ</span></div>
<div class="pg-body">
  <div class="grid gap-5" style="grid-template-columns: 1.25fr 1fr; align-items: start">
    <EnbuWindow>
      <div class="font-bold mb-1">使い始めの流れ</div>
      <div class="ui-step done"><span class="n">1</span>GitHub にサインイン</div>
      <div class="ui-step done"><span class="n">2</span>プロジェクトのフォルダを開く</div>
      <div class="ui-step now"><span class="n">3</span>ワークスペースを作る</div>
      <div class="ui-step"><span class="n">4</span>承認してもらう</div>
    </EnbuWindow>
    <div class="flex flex-col gap-4">
      <EnbuWindow title="GitHub にサインイン">
        <div class="ui-code my-1">WDJB-MJHT</div>
        <div class="text-right"><span class="ui-btn primary">ブラウザで開く</span></div>
      </EnbuWindow>
      <EnbuWindow title="保存先">
        <div>GitHub のパッケージ置き場</div>
        <div class="mt-1 text-right"><span class="ui-btn primary">ワークスペースを作成</span></div>
      </EnbuWindow>
    </div>
  </div>
</div>
</div>

<!--
ここからは、コマンドを打ったことがない、はなこさんの例です。
アプリを開くと、やることが4つ並んでいます。
サインインは、表示されたコードをGitHubの画面に入れるだけです。
次に、プロジェクトのフォルダを開いて、ワークスペースを作ります。
ワークスペースは、さきほどの鍵のかかった共有フォルダのことです。
置き場所は、enbuがGitHubのパッケージ置き場を提案します。
-->
---
title: はなこさんが共有する
est: 0:22
clickEst: [7.35, 16.406, 22]
section: 3
---

<div class="pg">
<div class="pg-title">🔰 送るのは、<span class="em">ボタン1つ</span></div>
<div class="pg-body">
  <div class="grid gap-5" style="grid-template-columns: 1.3fr 1fr; align-items: start">
    <EnbuWindow title="共有ファイル">
      <div class="ui-row"><span>📄 .env</span><span class="ui-tag">変更あり</span></div>
      <div class="ui-row"><span>📜 certs/server.pem</span><span class="ui-tag ok">変更なし</span></div>
      <div class="ui-row"><span>🔑 deploy/id_ed25519</span><span class="ui-tag ok">変更なし</span></div>
      <div class="mt-3 text-right"><span class="ui-btn primary pressed">変更を送信</span></div>
    </EnbuWindow>
    <EnbuWindow title=".env の変数を編集">
      <div class="ui-row"><code>DATABASE_URL</code><span>●●●● 👁</span></div>
      <div class="ui-row"><code>STRIPE_KEY</code><span>●●●● 👁</span></div>
      <div class="mt-3"><span class="ui-btn">変数を追加</span></div>
    </EnbuWindow>
  </div>
</div>
</div>

<!--
鍵でも証明書でも、共有するファイルを選んで「変更を送信」を押すだけです。
.envのような設定ファイルは、名前と値の組、つまり変数を、アプリの画面で編集できます。
ふだんは伏せ字なので、画面共有の最中でも安心です。
-->
---
title: 仲間を迎える
est: 0:23
clickEst: [7.423, 15.675, 23]
section: 3
---

<div class="pg">
<div class="pg-title">🔰 仲間は、<span class="em">確かめてから承認</span></div>
<div class="pg-body">
  <div class="flow">
    <div style="flex: 1">
      <EnbuWindow title="新しい端末で参加">
        <div class="ui-muted">端末 ID</div>
        <div><code>sha384:7f2c…e91a</code></div>
        <div class="mt-2 text-right"><span class="ui-btn primary">参加申請を作成</span></div>
      </EnbuWindow>
    </div>
    <div class="node" style="background: none"><div class="ic">📞</div><div class="lbl">IDを電話や<br>対面で確認</div></div>
    <div style="flex: 1">
      <EnbuWindow title="チームの端末を追加">
        <div class="ui-muted">確認した端末 ID</div>
        <div><code>sha384:7f2c…e91a</code></div>
        <div class="mt-2 text-right"><span class="ui-btn primary">この端末を承認</span></div>
      </EnbuWindow>
    </div>
  </div>
  <div class="say ok">コマンドなし。なりすましを防ぐ</div>
</div>
</div>

<!--
仲間が加わるときは、アプリで参加申請を作って、管理者のはなこさんに送ります。
はなこさんは、相手のPCに出ているIDを電話や対面で確かめてから、承認します。
これで、なりすましを防げます。ここまで、コマンドは1回も打っていません。
-->
---
title: 開発の流れに組み込む
est: 0:31
clickEst: [5.025, 13.619, 20.1, 25.756, 31]
section: 3
---

<div class="pg">
<div class="pg-title">エンジニアは、<span class="em">ファイルを書かずに使える</span></div>
<div class="pg-body">
  <div class="term mock-full" style="font-size: 1.55rem; padding: 1rem 1.4rem">
    <div><span class="ps">$</span> enbu run -- npm start</div>
    <div class="cm"># 値をファイルに書かず、アプリに直接渡す</div>
  </div>
  <div class="tiles grid-cols-2">
    <div class="tile"><div class="ic">🚫📄</div><div class="nm">Gitに入れてしまわない</div></div>
    <div class="tile"><div class="ic">🤖</div><div class="nm">AIには許可した値だけ</div><div class="ds">やり取りに出たら伏せ字</div></div>
  </div>
</div>
</div>

<!--
エンジニアは、ふだんの開発の流れにも組み込めます。
たとえばenbu runを使うと、.envの値をファイルに書かずに、アプリに直接渡して起動できます。
ファイルに書かないので、場面2のように、Gitに入れてしまうこともありません。
AIに作業を任せるときは、許可した変数だけを渡します。
AIとのやり取りに値が出ても、自動で伏せ字にします。
-->
---
title: 同時に書き換えても消えない
est: 0:25
clickEst: [6.545, 17.077, 25]
section: 3
---

<div class="pg">
<div class="pg-title">2人が同時に変えても、<span class="em">消えない</span></div>
<div class="pg-body">
  <div class="flow merge">
    <div class="flex flex-col gap-3" style="flex: 1">
      <div class="node" style="align-items: flex-start"><div class="nm">🧑‍💻 Alice：<code>DB_URL</code>を変更</div></div>
      <div class="node" style="align-items: flex-start"><div class="nm">👩‍💻 Bob：<code>MAIL_KEY</code>を追加</div></div>
    </div>
    <div class="flex flex-col items-center"><div class="arw hot">→</div><div class="lbl">変数・行ごとに<br>まとめる</div></div>
    <div class="node ok" style="flex: 1; align-items: flex-start">
      <div class="nm"><code>DB_URL</code> 新しい値 ✅</div>
      <div class="nm"><code>MAIL_KEY</code> 追加した値 ✅</div>
      <div class="ds">ぶつかったら、両方残して選ぶ</div>
    </div>
  </div>
</div>
</div>

<!--
AliceさんとBobさんが、同じ設定ファイルを同時に書き換えたとします。
enbuは、.envなら変数ごと、ほかの文字のファイルなら行ごとに、自動でまとめます。どちらの変更も消えません。
同じところがぶつかったときは、上書きせずに両方を残して、どちらにするかを選んでもらいます。
-->
---
title: 1,000人でも動く
est: 0:31
clickEst: [5.077, 14.45, 19.747, 26.143, 31]
section: 3
---

<div class="pg">
<div class="pg-title">1,000人のチームでも、<span class="em">動く</span></div>
<div class="pg-body">
  <div class="nums grid-cols-3">
    <div class="nb ok"><div class="n">毎晩</div><div class="l">1,000人で自動テスト</div><div class="s">主な操作が、それぞれ1分以内に終わるかを確かめる</div></div>
    <div class="nb ok"><div class="n">0.3<small>秒</small></div><div class="l">値の読み出し</div><div class="s">通信量は約20KB。10人でも2,000人でも同じ</div></div>
    <div class="nb ok"><div class="n">1.4<small>秒</small></div><div class="l">メンバーの追加</div><div class="s">1,000人のチームに1人を加える</div></div>
  </div>
</div>
<div class="pg-foot">手元のPC（4コア）で、メモリ上の置き場所を使って測定。ネットワークの遅れは含まない（2026年12月21日、enbu ca9c356）</div>
</div>

<!--
人数が増えても使えるかどうかも、確かめています。
毎晩の自動テストで、1,000人のチームを作り、主な操作がそれぞれ1分以内に終わることを確かめています。
1,000人のチームでも、値の読み出しは0.3秒です。
通信量は約20KBで、10人でも2,000人でも変わりません。
メンバーの追加も、1.4秒ほどで終わります。
-->
---
title: §4：裏側の仕組み
est: 0:06
clickEst: [6]
section: 4
sectionDivider: true
---

<EnbuSection :n="4" />

<!--
ここからは、enbuが裏でどう動いているかを説明します。
-->
---
title: 公開鍵暗号のおさらい
est: 0:34
clickEst: [4.119, 11.967, 19.206, 25.689, 34]
section: 4
---

<div class="pg">
<div class="pg-title">土台は、<span class="em">公開鍵暗号</span></div>
<div class="pg-body">
  <div class="pk">
    <div class="pk-h">暗号化</div>
    <div class="flow">
      <div class="node" style="flex: 1"><div class="ic">🔓</div><div class="nm">公開鍵で閉じる</div><div class="ds">誰でもできる。配ってよい</div></div>
      <div class="arw hot">→</div>
      <div class="node hot" style="flex: 0.6"><div class="ic">📦🔒</div></div>
      <div class="arw hot">→</div>
      <div class="node" style="flex: 1"><div class="ic">🔑</div><div class="nm">秘密鍵で開ける</div><div class="ds">持ち主だけ</div></div>
    </div>
    <div class="pk-h">電子署名</div>
    <div class="flow">
      <div class="node" style="flex: 1"><div class="ic">🔑</div><div class="nm">秘密鍵で署名する</div><div class="ds">持ち主だけ</div></div>
      <div class="arw hot">→</div>
      <div class="node hot" style="flex: 0.6"><div class="ic">📄㊞</div></div>
      <div class="arw hot">→</div>
      <div class="node" style="flex: 1"><div class="ic">🔓</div><div class="nm">公開鍵で確かめる</div><div class="ds">誰でもできる</div></div>
    </div>
  </div>
</div>
</div>

<style>
.pk { display: grid; grid-template-columns: 7rem 1fr; gap: 0.8rem 1rem; align-items: center; }
.pk-h { font-size: 1.45rem; font-weight: bold; color: #4b5563; }
.pk .node { padding: 0.5rem 0.8rem; }
.pk .node .ic { font-size: 2.4rem; }
</style>

<!--
enbuの土台は、公開鍵暗号です。
公開鍵暗号では、公開鍵と秘密鍵という、2つで1組の鍵を使います。
公開鍵は、誰でも閉じられる南京錠のようなもので、人に配っても構いません。
公開鍵で閉じたものは、対になる秘密鍵を持つ本人にしか開けられません。
逆に、秘密鍵で付けた電子署名は、公開鍵を使えば、誰でも本物か確かめられます。
-->
---
title: 鍵はチップの中で作る
est: 0:35
clickEst: [6.931, 17.537, 27.285, 35]
section: 4
---

<div class="pg">
<div class="pg-title">秘密鍵は、<span class="em">PCのチップの中で作る</span></div>
<div class="pg-body">
  <div class="grid gap-5" style="grid-template-columns: 1fr 1fr 1.3fr">
    <div class="tile"><div class="ic">🪟🐧</div><div class="nm">TPM</div><div class="ds">Windows・Linux</div></div>
    <div class="tile"><div class="ic">🍎</div><div class="nm">Secure Enclave</div><div class="ds">Mac</div></div>
    <div class="tile hot"><div class="ic">🔑🚫</div><div class="nm">チップの外に<br>取り出せない</div><div class="ds">ファイルを盗まれても<br>使えない</div></div>
  </div>
  <div class="say ok">端末ID ＝ 公開鍵から計算した値（SHA-384）</div>
</div>
<div class="pg-foot">チップのないPCでは、OSの鍵の保管庫を使う。鍵は今の暗号と耐量子暗号（ML-KEM・ML-DSA）を組み合わせたもの。Microsoft「Trusted Platform Module Technology Overview」、Apple「プラットフォームセキュリティガイド」</div>
</div>

<!--
enbuでは、メンバーのPCが、それぞれ自分の鍵の組を作ります。
秘密鍵は、PCのセキュリティチップの中で作ります。WindowsやLinuxではTPM、Macでは{Secure Enclave|セキュアエンクレーブ}です。
チップの中で作った秘密鍵は、外に取り出せません。PCからファイルを盗まれても、秘密鍵は使えません。
参加のときに電話で確かめた端末IDは、この公開鍵から計算した値です。
-->
---
title: 共通の鍵を1台ずつ包む
est: 0:32
clickEst: [6.972, 14.93, 22.696, 32]
section: 4
---

<div class="pg">
<div class="pg-title">共通の鍵を、<span class="em">1台ずつの公開鍵で包む</span></div>
<div class="pg-body">
  <div class="flow">
    <div class="node" style="flex: 1"><div class="ic">📄📄</div><div class="nm">共有するファイル</div></div>
    <div class="flex flex-col items-center"><div class="lbl">🗝️ 共通の鍵で</div><div class="arw hot">→</div></div>
    <div class="node hot" style="flex: 1"><div class="ic">🔒</div><div class="nm">暗号文</div></div>
  </div>
  <div class="flow">
    <div class="node" style="flex: 1"><div class="ic">🗝️</div><div class="nm">共通の鍵</div></div>
    <div class="flex flex-col items-center"><div class="lbl">🔓 各PCの公開鍵で</div><div class="arw hot">→</div></div>
    <div class="wraps" style="flex: 1">
      <div class="node hot"><div class="ic">📦</div><div class="ds">Alice</div></div>
      <div class="node hot"><div class="ic">📦</div><div class="ds">Bob</div></div>
      <div class="node hot"><div class="ic">📦</div><div class="ds">Carol</div></div>
    </div>
  </div>
  <div class="say">置き場所にあるのは、暗号文と包んだ鍵だけ</div>
</div>
<div class="pg-foot">暗号化の形式には、広く使われているageを使う。この方式はエンベロープ暗号化とも呼ばれる</div>
</div>

<!--
共有するファイルは、共有する範囲ごとに作る、共通の鍵で暗号化します。
そして、この共通の鍵を、メンバーのPCそれぞれの公開鍵で、1台ずつ包みます。
メンバーは、自分の秘密鍵で包みを開けて共通の鍵を取り出し、ファイルを読みます。
置き場所にあるのは、暗号文と、包んだ鍵だけです。そのため、置き場所の運営会社には読めません。
-->
---
title: 変更には署名、ルールで確かめる
est: 0:35
clickEst: [8.396, 16.841, 27.043, 35]
section: 4
---

<div class="pg">
<div class="pg-title">すべての変更に署名し、<span class="em">ルールで確かめる</span></div>
<div class="pg-body">
  <div class="grid gap-5" style="grid-template-columns: 1fr 1.15fr; align-items: center">
    <div class="flex flex-col gap-3">
      <div class="node" style="align-items: flex-start"><div class="nm">📄㊞ 変更と電子署名</div></div>
      <div class="node" style="align-items: flex-start"><div class="nm">① 署名は本物？</div></div>
      <div class="node" style="align-items: flex-start"><div class="nm">② ルールで許されている？</div></div>
      <div class="node ok" style="align-items: flex-start"><div class="nm">両方そろえば受け入れる</div></div>
    </div>
<div class="rego">

```rego
package enbu

# 見られる人：メンバーと、その環境の担当者
readers(env) := members
    | env_role("viewer", env.id)
    | env_role("editor", env.id)
    if not restricted(env)

reads(device, env) if device in readers(env)
```

</div>
</div>
</div>
<div class="pg-foot">enbuに最初から入っているルール（pkg/policy/default.rego）から抜粋。RegoはOPAの言語で、OPAは2021年にCNCFの卒業プロジェクトになった</div>
</div>

<style>
.rego .slidev-code { font-size: 1.05rem !important; line-height: 1.55 !important; white-space: pre; padding: 0.9rem 1.1rem !important; }
</style>

<!--
ファイルの変更にも、メンバーの追加にも、必ずPCの秘密鍵で電子署名を付けます。
受け取ったPCは、署名が本物かどうかと、その変更がルールで許されているかを確かめます。
誰に何を許すかは、Regoという言語で書いたルールで決めます。Regoは、権限の管理で広く使われている言語です。
どちらかを満たさない変更は、受け入れません。置き場所で書き換えられても、気づけます。
-->
---
title: 外すときは鍵を作り直す
est: 0:37
clickEst: [6.782, 15.508, 20.744, 28.249, 37]
section: 4
---

<div class="pg">
<div class="pg-title">PCを外すときは、<span class="em">共通の鍵を作り直す</span></div>
<div class="pg-body">
  <div class="flow">
    <div class="node" style="flex: 1"><div class="nm">🗝️ 今の鍵</div><div class="wraps" style="width: 100%; margin-top: 0.4rem"><div class="node hot"><div class="ic">📦</div><div class="ds">Alice</div></div><div class="node hot"><div class="ic">📦</div><div class="ds">Bob</div></div><div class="node hot"><div class="ic">📦</div><div class="ds">Carol</div></div></div></div>
    <div class="flex flex-col items-center"><div class="lbl">Carolの<br>PCを外す</div><div class="arw hot">→</div></div>
    <div class="node ok" style="flex: 1"><div class="nm">🗝️ 新しい鍵</div><div class="wraps" style="width: 100%; margin-top: 0.4rem"><div class="node hot"><div class="ic">📦</div><div class="ds">Alice</div></div><div class="node hot"><div class="ic">📦</div><div class="ds">Bob</div></div><div class="node" style="background: none"><div class="ic" style="opacity: 0.25">📦</div><div class="ds">なし</div></div></div></div>
  </div>
  <div class="tiles grid-cols-2">
    <div class="tile ok" style="padding: 0.7rem"><div class="nm">今のファイルも暗号化し直す</div></div>
    <div class="tile" style="padding: 0.7rem"><div class="nm">外す前に見た値は残る</div><div class="ds">大事な値は変えておく</div></div>
  </div>
</div>
</div>

<!--
メンバーが抜けたときや、PCをなくしたときは、そのPCを外します。
このとき、enbuは共通の鍵を新しく作り、残ったPCの公開鍵だけで包み直します。
今あるファイルも、新しい鍵で暗号化し直します。
外したPCは新しい鍵を開けられないので、そのあとに変えた値は読めません。
ただし、外す前に見られた値は相手の手元に残るので、大事な値は変えておくと安全です。
-->
---
title: 壊れにくく作る
est: 0:31
clickEst: [8.208, 15.121, 23.965, 31]
section: 4
---

<div class="pg">
<div class="pg-title">PCがばらばらに動いても、<span class="em">壊れにくく作る</span></div>
<div class="pg-body">
  <div class="tiles grid-cols-3">
    <div class="tile"><div class="ic">📐</div><div class="nm">形式検証</div><div class="ds">起こりうる場合を<br>数学的に調べる</div></div>
    <div class="tile"><div class="ic">🎲</div><div class="nm">決定的シミュ<br>レーションテスト</div><div class="ds">毎晩1,024通り</div></div>
    <div class="tile ok"><div class="ic">🐛</div><div class="nm">見つけて直した</div><div class="ds">外したPCの鍵が<br>残るバグ</div></div>
  </div>
</div>
<div class="pg-foot">Newcombeら「How Amazon Web Services Uses Formal Methods」（CACM 2015）、FoundationDB「Simulation and Testing」</div>
</div>

<!--
専用のサーバーがないので、PCがばらばらに動いても、データが壊れないようにする必要があります。
そこで、起こりうる場合を数学的に調べる、形式検証を使っています。
さらに、通信の遅れや順番の入れ替わりをわざと起こすテストを、毎晩1,024通り回しています。
このテストで、外したPCの鍵が残ってしまうバグを見つけて、直しました。
-->
---
title: §5：これから
est: 0:04
clickEst: [4]
section: 5
sectionDivider: true
---

<EnbuSection :n="5" />

<!--
最後に、これからの話です。
-->
---
title: これから
est: 0:25
clickEst: [7.461, 15.631, 25]
section: 5
---

<div class="pg">
<div class="pg-title">会社で使うための機能を、<span class="em">足していく</span></div>
<div class="pg-body">
  <div class="tiles grid-cols-2">
    <div class="tile"><div class="ic">⚡</div><div class="nm">出入りが重なっても<br>速いままの新しい方式</div><div><span class="plan-tag">検証中</span></div></div>
    <div class="tile"><div class="ic">☁️</div><div class="nm">操作の記録と監査<br>「enbuクラウド」</div><div><span class="plan-tag">構想</span></div></div>
  </div>
</div>
</div>

<!--
今のenbuでは、メンバーの出入りが重なるほど、手元の計算が少しずつ増えます。
そこで、出入りが何度も重なっても速いままにする新しい方式を、今検証しています。
また、会社で使うときに必要な、操作の記録や監査の仕組みを備えた、enbuクラウドも考えています。
-->
---
title: まとめ
est: 0:27
clickEst: [2.158, 8.289, 15.646, 23.567, 27]
section: 5
---

<div class="pg">
<div class="pg-title">enbu：機密情報を、<span class="em">安全に、手間なく</span>共有する</div>
<div class="pg-body">
  <div class="sum">
    <div class="sum-i"><span class="sum-ic">📶</span>機密情報は、誰の身の回りにもある</div>
    <div class="sum-i"><span class="sum-ic">⚖️</span>今の方法は、手軽さ・費用・安全さのどれかをあきらめている</div>
    <div class="sum-i hot"><span class="sum-ic">💃</span>enbuは、標準の技術を組み合わせて、3つを同時に満たす</div>
  </div>
</div>
</div>

<style>
.sum { display: flex; flex-direction: column; gap: 0.9rem; }
.sum-i { display: flex; align-items: center; gap: 1rem; padding: 0.9rem 1.2rem; border-radius: 18px; background: #f3f4f6; font-size: 1.6rem; font-weight: bold; line-height: 1.35; }
.sum-i.hot { background: #dd2e44; color: #fff; }
.sum-ic { font-size: 2.2rem; }
</style>

<!--
まとめです。
機密情報は、開発者だけでなく、誰の身の回りにもあります。
今の共有の方法は、手軽さ、費用、安全さのどれかをあきらめています。
enbuは、広く使われている標準の技術を組み合わせて、この3つを同時に満たします。
ご清聴ありがとうございました。
-->

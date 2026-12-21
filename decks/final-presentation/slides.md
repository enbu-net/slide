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

<div class="h-full flex items-center justify-center gap-8" style="zoom: 1.15">
  <img src="./images/enbu.png" class="w-36 dance" alt="enbu">
  <div>
    <div class="text-6xl font-bold tracking-wide">enbu</div>
    <div class="text-2xl font-bold mt-4 leading-snug">機密情報を、<br>安全に、手間なく共有する</div>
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
est: 0:32
clickEst: [4.995, 9.695, 16.649, 22.256, 26.858, 32]
section: 1
---

<EnbuStage :zoom="1.15">

<div class="lead">知られたら困る情報は、<span class="hl" :class="{ on: $clicks >= 4 }">誰の身の回りにもある</span></div>

<div class="grid grid-cols-4 gap-4">
  <div class="card"><div class="big-emoji">📶</div><div class="font-bold mt-1">家のWi-Fiの<br>パスワード</div></div>
  <div class="card"><div class="big-emoji">📺</div><div class="font-bold mt-1">動画サービスの<br>アカウント</div></div>
  <div class="card"><div class="big-emoji">🏭</div><div class="font-bold mt-1">会社の<br>営業秘密</div></div>
  <div class="card"><div class="big-emoji">📇</div><div class="font-bold mt-1">取引先の<br>名簿</div></div>
</div>

<div v-click="4" class="benefit">関係のない人には見せない。でも、家族や同僚とは共有する</div>

</EnbuStage>

<!--
知られたら困る情報を、機密情報と呼びます。
機密情報は、身の回りにもたくさんあります。
たとえば、家のWi-Fiのパスワードや、家族で使う動画サービスのアカウントです。
会社なら、営業秘密や、取引先の名簿もそうです。
[click:4] どれも、関係のない人には見せたくありません。
でも、家族や同僚とは共有する必要があります。
-->
---
title: どうやって共有しているか
est: 0:51
clickEst: [6.27, 15.637, 20.915, 28.052, 35.784, 43.442, 51]
section: 1
---

<EnbuStage :zoom="1.1">

<div class="lead">共有のしかたは、<span class="hl" :class="{ on: $clicks >= 2 }">人まかせ</span></div>

<div class="flex items-stretch justify-center gap-5">
  <div v-click="1" class="stat" style="width: 17rem">
    <div class="num">13%</div>
    <div>パスワード管理ツールで共有している人の割合</div>
    <div class="src">Bitwarden、6か国2,300人超の調査（2025年）。若い世代はメッセージで25%、スクリーンショットで19%</div>
  </div>
  <div v-click="2" class="stat" style="width: 17rem">
    <div class="num">35.5%</div>
    <div>過去5年に、営業秘密の漏えい（疑いを含む）を認識した企業の割合</div>
    <div class="src">IPA「企業における営業秘密管理に関する実態調査2024」</div>
  </div>
</div>

<div v-click="2" class="benefit" style="border-color: #b91c1c; background: #fef2f2; color: #991b1b">漏えいの経路の上位：外部からの攻撃36.6%、社内のルールが守られていない32.6%</div>

</EnbuStage>

<!--
では、こうした情報を、みなさんはどうやって共有しているでしょうか。
[click:1] Bitwardenの2025年の調査では、パスワード管理ツールで共有している人は、13%だけでした。
[click:2] 会社でも、共有のしかたは人まかせになりがちです。
IPAは2024年に、企業の営業秘密の管理を調べました。
過去5年に、漏えいやその疑いを認識した企業は、35.5%でした。
漏えいの経路で最も多いのは、外部からの攻撃で、36.6%です。
次に多いのは、社内のルールが守られていないことで、32.6%です。
-->
---
title: 開発の現場の機密情報
est: 0:45
clickEst: [7.726, 16.229, 23.027, 30.025, 39.281, 45]
section: 1
---

<EnbuStage :zoom="1.1">

<div class="lead">開発では、機密情報を<span class="hl" :class="{ on: $clicks >= 3 }">設定ファイルにまとめる</span></div>

<div class="flex items-center justify-center gap-6">
  <div class="flex flex-col gap-2" style="width: 15rem">
    <div class="card text-left">🔑 APIキー<div class="text-base">外部のサービスを使うためのパスワード</div></div>
    <div class="card text-left">🗄️ データベースのパスワード</div>
    <div class="card text-left">📜 サーバーの証明書の鍵</div>
  </div>
  <div v-click="3">
    <AppWindow title=".env" icon="📄" width="22rem">
      <div class="env"><span class="k">DATABASE_URL</span>=postgres://app:<b>p4ss…</b>@db</div>
      <div class="env"><span class="k">STRIPE_KEY</span>=<b>sk_live_9x2f…</b></div>
      <div class="env"><span class="k">MAIL_API_KEY</span>=<b>mk_7Qa1…</b></div>
    </AppWindow>
    <div class="text-base text-center mt-2">1行が1つの変数。アプリを動かすには、チームの全員がこのファイルを持つ</div>
  </div>
</div>

</EnbuStage>

<style>
.env { font-family: var(--slidev-code-font-family, monospace); font-size: 1rem; white-space: nowrap; }
.env .k { color: #1d4ed8; }
.env b { color: #b91c1c; }
</style>

<!--
なかでもソフトウェア開発の現場では、多くの人と機密情報を共有します。
開発では、APIキーや、データベースのパスワード、サーバーの証明書の鍵を扱います。
APIキーは、外部のサービスを使うための、パスワードのようなものです。
[click:3] これらは、.envと呼ばれる設定ファイルにまとめて書くことがよくあります。
.envには、名前と値の組が1行ずつ並びます。この1行を、変数と呼びます。
チームの全員が、このファイルを持っている必要があります。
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
次に、開発の現場での.envの共有のしかたを、5つの場面で見ていきます。
-->
---
title: 場面1：チャットに貼る
est: 0:42
clickEst: [10.794, 15.377, 23.492, 29.753, 37.216, 42]
section: 2
---

<EnbuStage :zoom="1.05">

<div class="lead">場面1：チャットに貼る</div>

<div class="flex items-center justify-center gap-5">
  <div class="chat" style="width: 21rem">
    <div class="chat-head"># dev-team</div>
    <div class="msg"><b>先輩</b>新しい.envです。これで動くはず<code>STRIPE_KEY=sk_live_9x2f…</code></div>
    <div class="msg"><b>新人</b>ありがとうございます！</div>
  </div>
  <div class="flex flex-col gap-3" style="width: 17rem">
    <div v-click="1" class="card text-left" style="border-color: #16a34a"><span class="ok-mark">良い点</span><div>すぐ送れて、追加の費用がない</div></div>
    <div v-click="2" class="card text-left" style="border-color: #dc2626"><span class="ng-mark">悪い点</span><div>有料プランは、標準の設定でメッセージを残し続ける</div><div class="text-base">残っている限り、不正にログインされたら読まれる。2024年、盗まれたログイン情報でディズニーのSlackに入られ、約1.1TBが持ち出された</div></div>
  </div>
</div>

<div class="src">画面はイメージ。出典：Slackヘルプセンター「メッセージとファイルの保存期間」、米国司法省の発表（2025年5月1日）</div>

</EnbuStage>

<!--
1つめは、チャットに貼る方法です。新しく入った人に、先輩がSlackで.envの中身を送ります。
[click:1] すぐに送れて、追加の費用もかかりません。
[click:2] ただし、Slackの有料プランは、標準の設定では、メッセージを消さずに残し続けます。
残っている限り、あとから不正にログインされたときに読まれてしまいます。
2024年には、盗まれたログイン情報で、ディズニーのSlackに入られました。
約1.1TBのデータが持ち出されています。
-->
---
title: 場面2：Gitに入れる
est: 0:46
clickEst: [7.315, 14.085, 18.598, 25.74, 37.544, 46]
section: 2
---

<EnbuStage :zoom="1.05">

<div class="lead">場面2：ソースコードと一緒にGitに入れる</div>

<div class="flex items-center justify-center gap-5">
  <AppWindow title="Add config" icon="🐙" width="19rem">
    <div class="diff add">+ .env</div>
    <div class="diff add">+ STRIPE_KEY=sk_live_9x2f…</div>
    <div class="diff add">+ MAIL_API_KEY=mk_7Qa1…</div>
  </AppWindow>
  <div class="flex flex-col gap-3">
    <div v-click="3" class="stat" style="width: 18rem">
      <div class="num">2,865万件</div>
      <div>2025年に、GitHubの公開コードで新しく見つかった機密情報（前年比34%増）</div>
      <div class="src">GitGuardian「The State of Secrets Sprawl 2026」</div>
    </div>
    <div v-click="5" class="stat" style="width: 18rem">
      <div class="num">約5年間</div>
      <div>トヨタのサービスのアクセスキーが、GitHubで誰でも見られる状態だった。約30万件のメールアドレスなどが漏れた可能性</div>
      <div class="src">トヨタ自動車の発表（2022年10月7日）</div>
    </div>
  </div>
</div>

</EnbuStage>

<style>
.diff { font-family: var(--slidev-code-font-family, monospace); font-size: 1rem; white-space: nowrap; }
.diff.add { color: #166534; background: #f0fdf4; }
</style>

<!--
2つめは、ソースコードと一緒に、.envをGitに入れて共有する方法です。
Gitは、ソースコードの変更を記録して、チームで共有する仕組みです。
GitHubは、その代表的な置き場所です。
[click:3] セキュリティ企業のGitGuardianが、GitHubで公開されているコードを調べました。
2025年に新しく見つかった機密情報は、2,865万件でした。前の年より34%多い数です。
[click:5] 日本でも、トヨタのサービスのアクセスキーが、GitHubで約5年間、誰でも見られる状態でした。
-->
---
title: 漏れたあとも使える
est: 0:36
clickEst: [6.742, 17.348, 27.215, 30.906, 36]
section: 2
---

<EnbuStage :zoom="1.15">

<div class="lead">漏れた機密情報の多くは、<span class="hl" :class="{ on: $clicks >= 1 }">漏れたあとも使える</span></div>

<div class="flex items-stretch justify-center gap-5">
  <div v-click="1" class="stat" style="width: 17rem">
    <div class="num">64%</div>
    <div>2022年に使えると確かめられた機密情報のうち、2026年1月にもまだ使えたもの</div>
    <div class="src">GitGuardian「The State of Secrets Sprawl 2026」</div>
  </div>
  <div v-click="2" class="stat" style="width: 17rem">
    <div class="num">22%</div>
    <div>不正侵入のきっかけで最も多い「ログイン情報などの悪用」の割合</div>
    <div class="src">Verizon「2025 Data Breach Investigations Report」</div>
  </div>
</div>

</EnbuStage>

<!--
問題は、漏れた機密情報の多くが、漏れたあとも使えるということです。
[click:1] 2022年に使えると確かめられた機密情報のうち、64%は、2026年1月にもまだ使えました。
[click:2] Verizonの2025年の報告によると、不正侵入のきっかけで最も多いのは、ログイン情報などの悪用です。
その割合は22%です。
漏れた機密情報は、侵入の入口になりえます。
-->
---
title: 場面3：暗号化してGitに置く
est: 0:32
clickEst: [5.49, 11.076, 15.338, 19.937, 27.16, 32]
section: 2
---

<EnbuStage :zoom="1.05">

<div class="lead">場面3：暗号化してからGitに置く</div>

<div class="flex items-center justify-center gap-5">
  <div class="term" style="width: 21rem">
    <div><span class="ps">$</span> sops --encrypt .env &gt; .env.enc</div>
    <div><span class="ps">$</span> git add .env.enc</div>
    <div class="cm"># 新しい人を設定に足して</div>
    <div class="cm"># ファイルを暗号化し直す</div>
    <div><span class="ps">$</span> sops updatekeys .env.enc</div>
  </div>
  <div class="flex flex-col gap-3" style="width: 17rem">
    <div v-click="3" class="card text-left" style="border-color: #16a34a"><span class="ok-mark">良い点</span><div>無料で、専用のサーバーが要らない</div></div>
    <div v-click="4" class="card text-left" style="border-color: #dc2626"><span class="ng-mark">悪い点</span><div>合鍵を配るのも、抜けた人を外すのも手作業</div><div class="text-base">コマンドを使えるエンジニア向け</div></div>
  </div>
</div>

<div class="src">画面はイメージ。SOPS（getsops.io）、git-crypt</div>

</EnbuStage>

<!--
3つめは、ファイルを暗号化してからGitに置く方法です。
暗号化は、合鍵を持つ人にしか読めない形に変えることです。
{SOPS|ソップス}や{git-crypt|ギットクリプト}といったツールがあります。
[click:3] 無料で使えて、専用のサーバーも要りません。
[click:4] ただし、合鍵を配るのも、抜けた人を外して暗号化し直すのも、手作業です。
また、コマンドを使えるエンジニア向けの方法です。
-->
---
title: 場面4：パスワード管理ツール
est: 0:30
clickEst: [7.324, 12.141, 16.642, 22.871, 30]
section: 2
---

<EnbuStage :zoom="1.05">

<div class="lead">場面4：パスワード管理ツールで共有する</div>

<div class="flex items-center justify-center gap-5">
  <AppWindow title="共有の設定" icon="🔐" width="19rem">
    <div class="ui-row"><span>📄 開発用の.env</span></div>
    <div class="ui-muted mt-1">共有する相手</div>
    <div class="ui-row"><span>👩 社員12人</span><span class="ui-tag ok">契約済み</span></div>
    <div class="ui-row"><span>🧑‍🎓 インターン3人</span><span class="ui-tag">追加の契約が要ることも</span></div>
  </AppWindow>
  <div class="flex flex-col gap-3" style="width: 17rem">
    <div v-click="1" class="card text-left" style="border-color: #16a34a"><span class="ok-mark">良い点</span><div>画面が分かりやすく、エンジニアでなくても使える</div></div>
    <div v-click="2" class="card text-left" style="border-color: #dc2626"><span class="ng-mark">悪い点</span><div>1人ごとの月額料金</div><div class="text-base">1Passwordのビジネス向けは、1人あたり月8.99ドル</div></div>
  </div>
</div>

<div class="src">画面はイメージ。料金は1Passwordの公式サイト（2026年12月21日に確認、年払い）</div>

</EnbuStage>

<!--
4つめは、1PasswordやBitwardenなどのパスワード管理ツールで共有する方法です。
[click:1] 画面が分かりやすく、エンジニアでなくても使えます。
[click:2] ただし、多くは1人ごとの月額料金です。
1Passwordのビジネス向けプランは、1人あたり月8.99ドルです。
社外の協力者に長く渡し続けるなら、その人の分の契約が要ることが多いです。
-->
---
title: 場面5：機密情報の管理サービス
est: 0:35
clickEst: [6.086, 11.243, 17.353, 21.337, 27.912, 35]
section: 2
---

<EnbuStage :zoom="1.05">

<div class="lead">場面5：機密情報の管理サービスを使う</div>

<div class="flex items-center justify-center gap-5">
  <AppWindow title="production" icon="☁️" width="19rem">
    <div class="ui-row"><code>DATABASE_URL</code><span>●●●●●●</span></div>
    <div class="ui-row"><code>STRIPE_KEY</code><span>●●●●●●</span></div>
    <div class="ui-muted mt-1">値はサービスの運営会社のサーバーに保管</div>
  </AppWindow>
  <div class="flex flex-col gap-3" style="width: 17rem">
    <div v-click="2" class="card text-left" style="border-color: #16a34a"><span class="ok-mark">良い点</span><div>権限の管理や操作の記録など、機能が充実</div></div>
    <div v-click="3" class="card text-left" style="border-color: #dc2626"><span class="ng-mark">悪い点</span><div>月額の費用がかかり、運営会社を信頼する前提</div><div class="text-base">Dopplerのチーム向けは、1人あたり月21ドル</div></div>
  </div>
</div>

<div class="src">画面はイメージ。料金はDopplerの公式サイト（2026年12月21日に確認）</div>

</EnbuStage>

<!--
5つめは、機密情報を管理するクラウドサービスを使う方法です。
Dopplerや{AWS Secrets Manager|エーダブリューエス・シークレッツマネージャー}などがあります。
[click:2] 権限の管理や、操作の記録など、機能が充実しています。
[click:3] ただし、月額の費用がかかります。
たとえばDopplerのチーム向けプランは、1人あたり月21ドルです。
また、中身が守られるかどうかは、運営会社を信頼できるかにかかっています。
-->
---
title: 5つの方法を比べる
est: 0:33
clickEst: [4.813, 13.378, 20.067, 25.743, 33]
section: 2
---

<EnbuStage :zoom="1">

<div class="lead">どの方法も、<span class="hl" :class="{ on: $clicks >= 2 }">どこかをあきらめている</span></div>

<table class="cmp">
  <thead><tr><th scope="col"></th><th scope="col">誰でも<br>使える画面</th><th scope="col">1人ごとの<br>月額なし</th><th scope="col">運営会社にも<br>中身が見えない</th><th scope="col">抜けた人に<br>新しい値が届かない</th><th scope="col">量子コンピューター<br>への備え</th></tr></thead>
  <tbody>
    <tr><th scope="row">チャットに貼る</th><td>○</td><td>○</td><td>✗</td><td>✗</td><td>✗</td></tr>
    <tr><th scope="row">Gitに入れる</th><td>✗</td><td>○</td><td>✗</td><td>✗</td><td>✗</td></tr>
    <tr><th scope="row">SOPS</th><td>✗</td><td>○</td><td>○</td><td>△ 手作業</td><td>△ 一部のみ</td></tr>
    <tr><th scope="row">1Password</th><td>○</td><td>✗</td><td>○</td><td>○</td><td>△ 通信のみ</td></tr>
    <tr><th scope="row">Doppler</th><td>○</td><td>✗</td><td>✗</td><td>○</td><td>✗</td></tr>
    <tr v-if="$clicks >= 3" class="enbu-choice"><th scope="row">💃 enbu</th><td>○</td><td>○</td><td>○</td><td>○</td><td>○</td></tr>
  </tbody>
</table>
<div class="src">2026年12月19日〜21日に、各社の公式資料で確認。SOPSの耐量子は一部の暗号方式だけ、1Passwordは通信の暗号化だけが対応</div>

</EnbuStage>

<style>
.cmp { width: 100%; border-collapse: collapse; background: #fff; font-size: 1rem; line-height: 1.3; }
.cmp th, .cmp td { padding: 0.4rem 0.5rem; text-align: center; border-bottom: 1px solid #d1d5db; }
.cmp tbody th { text-align: left; }
.cmp thead { color: #4b5563; background: #f3f4f6; font-size: 0.9rem; }
.cmp .enbu-choice { color: #166534; background: #f0fdf4; font-weight: bold; font-size: 1.15rem; }
</style>

<!--
この5つの方法を、表の項目で比べます。
画面は手軽さ、月額は費用、残りの3つは安全さに関わる項目です。
[click:2] どの方法も、手軽さ、費用、安全さのどれかをあきらめています。
[click:3] enbuは、表の5つの項目をすべて満たすように作りました。
調べた範囲では、5つすべてを満たす製品は、enbuのほかに見つかりませんでした。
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

<EnbuStage :zoom="1.2">

<div class="lead">鍵のかかった共有フォルダ。<br><span class="hl" :class="{ on: $clicks >= 1 }">合鍵はメンバーのPCの中だけ</span></div>

<div class="flex items-center justify-center gap-6">
  <div class="text-center"><div class="big-emoji">🧑‍💻</div><div>🔑</div></div>
  <div class="text-center"><div class="big-emoji">👩‍💻</div><div>🔑</div></div>
  <EnbuBox icon="📁🔒" title="共有フォルダ" sub="中身は暗号文" tone="accent" class="w-44" />
  <div class="text-center"><div class="big-emoji">🧑‍🎓</div><div>🔑</div></div>
  <div v-click="1" class="text-center"><div class="big-emoji">🏢</div><div class="text-base">預ける会社も<br>enbuを作る私たちも<br><b class="ng-mark">中身は見えない</b></div></div>
</div>

</EnbuStage>

<!--
enbuを一言で言うと、鍵のかかった共有フォルダです。
[click:1] 合鍵は、承認されたメンバーのPCの中にだけあります。
ファイルを預ける会社にも、enbuを作っている私たちにも、中身は見えません。
-->
---
title: 仕組みの全体
est: 0:36
clickEst: [4.476, 12.235, 17.514, 25.954, 30.065, 36]
section: 3
---

<EnbuStage :zoom="1.1">

<div class="lead">enbu専用のサーバーは、<span class="hl on">どこにもない</span></div>

<div class="overview">
  <div class="overview-pc">
    <div class="font-bold text-lg">🧑‍💻 AliceさんのPC</div>
    <div class="overview-file">📄 .envや証明書</div>
    <div class="overview-app">💃 enbu <small>暗号化して電子署名</small></div>
  </div>
  <EnbuArrow label="🔒 + ㊞" flow color="#dd2e44" size="3rem" />
  <div v-click="3" class="overview-store">
    <div class="font-bold text-lg">☁️ 今ある置き場所</div>
    <div class="text-base mt-2">GitHubのパッケージ置き場<br>S3・社内の置き場所</div>
    <div class="text-base font-bold mt-1">暗号文だけを保管</div>
  </div>
  <EnbuArrow v-click="5" label="🔒 + ㊞" flow color="#dd2e44" size="3rem" />
  <div v-click="5" class="overview-pc">
    <div class="font-bold text-lg">👩‍💻 BobさんのPC</div>
    <div class="overview-app">💃 enbu <small>署名を確かめて取り出す</small></div>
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
enbu専用のサーバーは、どこにもありません。
Aliceさんが共有したファイルは、AliceさんのPCの中で暗号化され、電子署名が付きます。
電子署名は、誰が書いたかを示すハンコのようなものです。
[click:3] 置き場所は、GitHubのパッケージ置き場やAmazonの{S3|エススリー}など、すでに使っているもので構いません。
置き場所には、暗号文しか置きません。
[click:5] BobさんのPCは、署名を確かめてから中身を取り出します。
-->
---
title: 使う人
est: 0:30
clickEst: [4.381, 9.721, 15.726, 21.731, 30]
section: 3
---

<EnbuStage :zoom="1.1">

<div class="lead">エンジニアから、<span class="hl" :class="{ on: $clicks >= 4 }">1,000人の会社まで</span></div>

<div class="grid grid-cols-4 gap-3">
  <div class="card"><div class="big-emoji">🔰</div><div class="font-bold">はじめての人</div><div class="text-base">GitHubのアカウントだけ</div></div>
  <div class="card"><div class="big-emoji">🎓</div><div class="font-bold">大学のサークル</div><div class="text-base">代替わりしても引き継げる</div></div>
  <div class="card"><div class="big-emoji">🏢</div><div class="font-bold">1,000人の会社</div><div class="text-base">部署ごとに見せる範囲を分ける</div></div>
  <div v-click="4" class="card" style="border-color: #16a34a"><div class="big-emoji">🤝</div><div class="font-bold">社外の協力者</div><div class="text-base">必要な値だけを渡す</div></div>
</div>

</EnbuStage>

<!--
enbuは、エンジニアだけのものではありません。
GitHubのアカウントがあれば、はじめての人でも使えます。
大学のサークルなら、代替わりしても、次の代に引き継げます。
1,000人規模の会社なら、部署ごとに、見せる範囲を分けられます。
[click:4] インターンや社外の協力者にも、その人の分の契約を買わずに、必要な値だけを渡せます。
-->
---
title: はなこさんの始め方
est: 0:34
clickEst: [5.521, 10.147, 16.298, 22.158, 28.019, 34]
section: 3
---

<EnbuStage :zoom="1.05">

<div class="lead">🔰 必要なのは、<span class="hl" :class="{ on: $clicks >= 2 }">GitHubのアカウントだけ</span></div>

<div class="flex items-start justify-center gap-5">
  <EnbuWindow width="27rem">
    <div class="ui-muted mb-1">チームの秘密のファイル（.env や証明書など）をエンドツーエンド暗号化で共有します。</div>
    <div class="font-bold mb-1">使い始めの流れ</div>
    <div class="ui-step" :class="$clicks >= 2 ? 'done' : 'now'"><span class="n">1</span>GitHub にサインイン</div>
    <div class="ui-step" :class="$clicks >= 3 ? 'done' : $clicks >= 2 ? 'now' : ''"><span class="n">2</span>プロジェクトのフォルダを開く</div>
    <div class="ui-step" :class="$clicks >= 3 ? 'now' : ''"><span class="n">3</span>ワークスペースを作る、または参加する</div>
    <div class="ui-step"><span class="n">4</span>承認してもらう</div>
    <div class="mt-2 text-right"><span class="ui-btn primary">はじめる</span></div>
  </EnbuWindow>
  <div class="flex flex-col gap-3" style="width: 15rem">
    <EnbuWindow v-click="2" title="GitHub にサインイン" width="15rem">
      <div class="ui-muted">github.com/login/device で次のコードを入力してください</div>
      <div class="ui-code my-1">WDJB-MJHT</div>
      <span class="ui-btn">コードをコピー</span> <span class="ui-btn primary">ブラウザで開く</span>
    </EnbuWindow>
    <EnbuWindow v-click="3" title="保存先" width="15rem">
      <div class="ui-muted">GitHub のパッケージ置き場（GHCR）を提案</div>
      <div class="mt-1 text-right"><span class="ui-btn primary">ワークスペースを作成</span></div>
    </EnbuWindow>
  </div>
</div>

</EnbuStage>

<!--
ここからは、コマンドを打ったことがない、はなこさんの例です。
アプリを開くと、やることが4つ並んでいます。
[click:2] サインインは、表示されたコードをGitHubの画面に入れるだけです。
[click:3] 次に、プロジェクトのフォルダを開いて、ワークスペースを作ります。
ワークスペースは、さきほどの鍵のかかった共有フォルダのことです。
置き場所は、enbuがGitHubのパッケージ置き場を提案します。
-->
---
title: はなこさんが共有する
est: 0:16
clickEst: [6.737, 16]
section: 3
---

<EnbuStage :zoom="1.1">

<div class="lead">🔰 送るのは、<span class="hl on">ボタン1つ</span></div>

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
共有するファイルを選んで、「変更を送信」を押せば、共有は終わりです。
[click:1] 値は、アプリの画面で編集できます。ふだんは伏せ字なので、画面共有の最中でも安心です。
-->
---
title: 仲間を迎える
est: 0:23
clickEst: [7.423, 15.675, 23]
section: 3
---

<EnbuStage :zoom="1.1">

<div class="lead">🔰 仲間は、<span class="hl" :class="{ on: $clicks >= 1 }">確かめてから承認</span></div>

<div class="flex items-center justify-center gap-4">
  <EnbuWindow title="新しい端末で参加しますか？" width="16rem">
    <div class="ui-muted">参加申請を管理者に送ります</div>
    <div class="mt-1"><span class="ui-btn primary">参加申請を作成</span></div>
      </EnbuWindow>
  <div v-click="1" class="text-center"><div class="big-emoji">📞</div><div class="text-base font-bold">相手のPCのIDを<br>電話や対面で確認</div></div>
  <EnbuWindow v-click="1" title="チームの端末を追加" width="16rem">
    <div class="ui-muted">別の経路で確認した端末 ID</div>
    <div class="ui-row"><code>sha384:7f2c…e91a</code></div>
    <div class="mt-2 text-right"><span class="ui-btn primary">この端末を承認</span></div>
  </EnbuWindow>
</div>

<div v-click="2" class="benefit">コマンドは1回も打っていない。なりすましを防げる</div>

</EnbuStage>

<!--
仲間が加わるときは、アプリで参加申請を作って、管理者のはなこさんに送ります。
[click:1] はなこさんは、相手のPCに出ているIDを電話や対面で確かめてから、承認します。
[click:2] これで、なりすましを防げます。ここまで、コマンドは1回も打っていません。
-->
---
title: 開発の流れに組み込む
est: 0:30
clickEst: [5.061, 12.494, 19.022, 24.719, 30]
section: 3
---

<EnbuStage :zoom="1.1">

<div class="lead">エンジニアは、<span class="hl" :class="{ on: $clicks >= 1 }">ファイルを書かずに使える</span></div>

<div class="flex flex-col items-center gap-4">
  <div v-click="1" class="term" style="width: 35rem">
    <div><span class="ps">$</span> enbu run -- npm start</div>
    <div class="cm"># 値をファイルに書かず、アプリに直接渡して起動する</div>
  </div>
  <div v-click="3" class="card text-left" style="width: 35rem; border-color: #16a34a">🤖 AIに作業を任せるときも、許可した変数だけを渡す<div class="text-base">AIとのやり取りに値が出ても、自動で伏せ字にする</div></div>
</div>

</EnbuStage>

<!--
エンジニアは、ふだんの開発の流れにも組み込めます。
[click:1] enbu runを使うと、値をファイルに書かずに、アプリに直接渡して起動できます。
ファイルに書かないので、場面2のように、Gitに入れてしまうこともありません。
[click:3] AIに作業を任せるときは、許可した変数だけを渡します。
AIとのやり取りに値が出ても、自動で伏せ字にします。
-->
---
title: 同時に書き換えても消えない
est: 0:22
clickEst: [6.457, 13.841, 22]
section: 3
---

<EnbuStage :zoom="1.15">

<div class="lead">2人が同時に変えても、<span class="hl" :class="{ on: $clicks >= 1 }">消えない</span></div>

<div class="flex items-center justify-center gap-4">
  <div class="flex flex-col gap-2">
    <div class="card text-left">🧑‍💻 Aliceさん：<code>DB_URL</code>を変更</div>
    <div class="card text-left">👩‍💻 Bobさん：<code>MAIL_KEY</code>を追加</div>
  </div>
  <EnbuArrow v-click="1" label="変数ごとにまとめる" color="#16a34a" size="4rem" />
  <div v-click="1" class="card text-left" style="border-color: #16a34a">
    <div><code>DB_URL</code>=新しい値 ✅</div>
    <div><code>MAIL_KEY</code>=追加した値 ✅</div>
    <div class="text-base mt-1">同じ変数がぶつかったら、両方を残して選ぶ</div>
  </div>
</div>

</EnbuStage>

<!--
AliceさんとBobさんが、同じ.envを同時に書き換えたとします。
[click:1] enbuは、変数ごとに自動でまとめます。どちらの変更も消えません。
同じ変数がぶつかったときは、上書きせずに両方を残して、どちらにするかを選んでもらいます。
-->
---
title: 抜けた人には届かない
est: 0:26
clickEst: [7.522, 17.511, 26]
section: 3
---

<EnbuStage :zoom="1.15">

<div class="lead">外したPCには、<span class="hl" :class="{ on: $clicks >= 1 }">新しい値が届かない</span></div>

<div class="flex items-center justify-center gap-5">
  <div class="card" style="width: 15rem"><div class="big-emoji">👋💻</div><div class="font-bold">メンバーが抜けた<br>PCをなくした</div></div>
  <EnbuArrow v-click="1" label="PCを外す" color="#dc2626" size="4rem" />
  <div v-click="1" class="card text-left" style="width: 17rem; border-color: #16a34a">🔑 合鍵を新しくして暗号化し直す<div class="text-base">外したあとに変えた値は、そのPCでは読めない。外す前に見られた値は変えておく</div></div>
</div>

</EnbuStage>

<!--
メンバーが抜けたときや、PCをなくしたときは、そのPCをワークスペースから外します。
[click:1] enbuは合鍵を新しくして、暗号化し直します。外したあとに変えた値は、そのPCでは読めません。
ただし、外す前に見られた値は相手の手元に残るので、大事な値は変えておくと安全です。
-->
---
title: 1,000人でも動く
est: 0:36
clickEst: [5.108, 14.538, 24.679, 31.113, 36]
section: 3
---

<EnbuStage :zoom="1.1">

<div class="lead">1,000人のチームでも、<span class="hl" :class="{ on: $clicks >= 1 }">動く</span></div>

<div class="flex items-stretch justify-center gap-4">
  <div v-click="1" class="stat" style="width: 15rem">
    <div class="num">毎晩</div>
    <div>1,000人のチームを作って、主な操作がそれぞれ1分以内に終わるかを自動テストで確認</div>
  </div>
  <div v-click="2" class="stat" style="width: 15rem">
    <div class="num">0.3秒</div>
    <div>1,000人のチームで値を読み出す時間。通信量は約20KBで、10人でも2,000人でも同じ</div>
  </div>
  <div v-click="2" class="stat" style="width: 15rem">
    <div class="num">1.4秒</div>
    <div>1,000人のチームで、メンバーを1人追加する時間</div>
  </div>
</div>

<div class="src">手元のPC（4コア）で、メモリ上の置き場所を使って測定。ネットワークの遅れは含まない（2026年12月21日、enbu ca9c356）</div>

</EnbuStage>

<!--
人数が増えても使えるかどうかも、確かめています。
[click:1] 毎晩の自動テストで、1,000人のチームを作り、主な操作がそれぞれ1分以内に終わることを確かめています。
[click:2] 手元のPCで、ネットワークの時間を除いて測りました。1,000人のチームでも、値の読み出しは0.3秒です。
通信量は約20KBで、10人でも2,000人でも変わりません。
メンバーの追加も、1.4秒ほどで終わります。
-->
---
title: §4：安全を支える技術
est: 0:09
clickEst: [9]
section: 4
sectionDivider: true
---

<EnbuSection :n="4" />

<!--
次に、enbuの安全を支える技術です。多くは、広く使われている標準の技術です。
-->
---
title: 鍵はチップから出ない
est: 0:28
clickEst: [5.087, 11.965, 22.042, 28]
section: 4
---

<EnbuStage :zoom="1.1">

<div class="lead">合鍵は、<span class="hl" :class="{ on: $clicks >= 2 }">PCのセキュリティチップで守る</span></div>

<div class="flex items-center justify-center gap-5">
  <div class="card" style="width: 14rem"><div class="big-emoji">🪟🐧</div><div class="font-bold">TPM</div><div class="text-base">WindowsやLinuxのPC</div></div>
  <div class="card" style="width: 14rem"><div class="big-emoji">🍎</div><div class="font-bold">Secure Enclave</div><div class="text-base">Mac</div></div>
  <div v-click="2" class="card text-left" style="width: 16rem; border-color: #16a34a">🔑 合鍵を開けるPCごとの鍵は、チップの外に出ない<div class="text-base">PCからファイルを盗まれても、合鍵は使えない</div></div>
</div>

<div class="src">Microsoft「Trusted Platform Module Technology Overview」、Apple「プラットフォームセキュリティガイド」</div>

</EnbuStage>

<!--
合鍵は、PCの中のセキュリティチップで守ります。
WindowsやLinuxではTPM、Macでは{Secure Enclave|セキュアエンクレーブ}というチップです。
[click:2] 正確には、合鍵を開けるための、PCごとの鍵をチップで守ります。この鍵は、チップの外に取り出せません。
そのため、PCからファイルを盗まれても、合鍵は使えません。
-->
---
title: 量子コンピューターに備える
est: 0:43
clickEst: [9.617, 20.561, 26.972, 32.983, 43]
section: 4
---

<EnbuStage :zoom="1.1">

<div class="lead">量子コンピューターにも、<span class="hl" :class="{ on: $clicks >= 3 }">今から備える</span></div>

<div class="flex items-center justify-center gap-5">
  <div class="card" style="width: 15rem"><div class="big-emoji">📥⏳⚛️</div><div class="font-bold">今集めて、将来解読する</div><div class="text-base">保存された暗号文が狙われる</div></div>
  <div v-click="1" class="stat" style="width: 15rem"><div class="num">2035年</div><div>米国NISTが示した、今の主な暗号を切り替える期限（一部は2030年から非推奨）</div></div>
  <div v-click="3" class="card" style="width: 15rem; border-color: #16a34a"><div class="big-emoji">🔒🔒</div><div class="font-bold">enbuは二重にかける</div><div class="text-base">今の暗号と、新しい耐量子暗号（FIPS 203・204）</div></div>
</div>

<div class="src">NIST IR 8547「Transition to Post-Quantum Cryptography Standards」（2026年10月）</div>

</EnbuStage>

<!--
暗号には、今のうちに暗号文を集めておき、将来、量子コンピューターで解読されるという心配があります。
[click:1] アメリカで標準を決める機関、NISTは、今の主な暗号を、2035年までに新しい暗号へ切り替える方針です。
一部の暗号は、2030年から使わないよう求めています。
[click:3] 耐量子暗号は、量子コンピューターでも解けないとされる暗号です。
enbuは、NISTが2024年に定めた耐量子暗号と、今の暗号を、必ず組み合わせて使っています。
-->
---
title: ルールも置き場所も標準
est: 0:30
clickEst: [6.733, 13.045, 18.688, 23.391, 30]
section: 4
---

<EnbuStage :zoom="1.05">

<div class="lead">ルールも置き場所も、<span class="hl" :class="{ on: $clicks >= 3 }">広く使われている標準に合わせる</span></div>

<div class="flex items-start justify-center gap-5">
  <div class="rego" style="width: 30rem">

```rego
package enbu

# 見られる人：メンバーと、この環境（本番用など）の担当者
readers(env) := members | env_role("viewer", env.id) | env_role("editor", env.id) if not restricted(env)

reads(device, env) if device in readers(env)
```

  </div>
  <div v-click="3" class="flex flex-col gap-2" style="width: 15rem">
    <div class="card text-left">📦 <b>OCI</b><div class="text-base">ソフトウェアを配る置き場所の標準</div></div>
    <div class="card text-left">🪣 <b>S3</b><div class="text-base">AWSなどのファイル置き場</div></div>
  </div>
</div>

<div class="src">enbuに最初から入っているルール（pkg/policy/default.rego）から抜粋。RegoはOPAの言語で、OPAは2021年にCNCFの卒業プロジェクトになった</div>

</EnbuStage>

<style>
.rego .slidev-code { font-size: 0.85rem !important; line-height: 1.5 !important; white-space: pre-wrap; }
</style>

<!--
誰が見られて、誰が変えられるかは、Regoという言語で書いたルールで決めます。
Regoは、大きなシステムの権限管理で広く使われている言語です。
サーバーがなくても、全員のPCで判定がそろいます。
[click:3] 置き場所とのやり取りも、標準に合わせています。
ソフトウェアを配る置き場所の標準である{OCI|オーシーアイ}と、{S3|エススリー}の方式です。
-->
---
title: 壊れにくく作る
est: 0:49
clickEst: [8.244, 16.562, 23.923, 32.806, 39.75, 49]
section: 4
---

<EnbuStage :zoom="1.1">

<div class="lead">たくさんのPCがばらばらに動いても、<span class="hl" :class="{ on: $clicks >= 5 }">壊れにくい</span></div>

<div class="flex items-stretch justify-center gap-4">
  <div v-click="1" class="card text-left" style="width: 16rem">📐 <b>形式検証</b><div class="text-base">起こりうる場合を、数学的に調べる</div><div class="text-base">AWSも自社のデータベースのバグを見つけた方法</div></div>
  <div v-click="3" class="card text-left" style="width: 16rem">🎲 <b>決定的シミュレーションテスト</b><div class="text-base">通信の遅れや順番の入れ替わりを、毎晩1,024通り試す</div><div class="text-base">FoundationDBなどで使われてきた方法</div></div>
  <div v-click="5" class="card text-left" style="width: 16rem; border-color: #16a34a">🐛 <b>見つけて直したバグ</b><div class="text-base">同時に書き換えたとき、外したPCの鍵が残ってしまう</div></div>
</div>

<div class="src">Newcombeら「How Amazon Web Services Uses Formal Methods」（CACM 2015）、FoundationDB「Simulation and Testing」</div>

</EnbuStage>

<!--
専用のサーバーがないので、PCがばらばらに動いても、データが壊れないようにする必要があります。
[click:1] そこで、設計の段階で、起こりうる場合を数学的に調べる形式検証を使っています。
AWSも、この方法で、自社のデータベースの重大なバグを見つけています。
[click:3] さらに、通信の遅れや順番の入れ替わりをわざと起こすテストを、毎晩1,024通り回しています。
決定的シミュレーションテストという方法で、FoundationDBなどで使われてきました。
[click:5] 実際に、同時に書き換えたときに、外したPCの鍵が残ってしまうバグを、このテストで見つけて直しました。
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

<EnbuStage :zoom="1.15">

<div class="lead">会社で使うための機能を、<span class="hl" :class="{ on: $clicks >= 2 }">足していく</span></div>

<div class="flex flex-col items-center gap-3" style="font-size: 1.2rem">
  <div v-click="1" class="card text-left" style="width: 34rem">⚡ メンバーの出入りが重なっても、速いままにする新しい方式<span class="plan-tag">検証中</span></div>
  <div v-click="2" class="card text-left" style="width: 34rem">☁️ 操作の記録と監査を備えた「enbuクラウド」（使うかは選べる）<span class="plan-tag">構想</span></div>
</div>

</EnbuStage>

<!--
今のenbuでは、メンバーの出入りが重なるほど、手元の計算が少しずつ増えます。
[click:1] そこで、出入りが何度も重なっても速いままにする新しい方式を、今検証しています。
[click:2] また、会社で使うときに必要な、操作の記録や監査の仕組みを備えた、enbuクラウドも考えています。
-->
---
title: まとめ
est: 0:27
clickEst: [2.158, 8.289, 15.646, 23.567, 27]
section: 5
---

<EnbuStage :zoom="1.2">

<div class="lead">enbu：機密情報を、安全に、手間なく共有する</div>

<div class="flex flex-col items-center gap-2 text-xl">
  <div v-click="1">📶 機密情報は、誰の身の回りにもある</div>
  <div v-click="2">⚖️ 今の方法は、手軽さ・費用・安全さのどれかをあきらめている</div>
  <div v-click="3" class="font-bold">💃 enbuは、標準の技術を組み合わせて、3つを同時に満たす</div>
  <div v-click="3" class="text-lg">合鍵はPCの中だけ・専用のサーバーなし・コマンドなしでも使える・1,000人で動く</div>
</div>

</EnbuStage>

<!--
まとめです。
[click:1] 機密情報は、開発者だけでなく、誰の身の回りにもあります。
[click:2] 今の共有の方法は、手軽さ、費用、安全さのどれかをあきらめています。
[click:3] enbuは、広く使われている標準の技術を組み合わせて、この3つを同時に満たします。
ご清聴ありがとうございました。
-->

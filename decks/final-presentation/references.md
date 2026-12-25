## 参考文献

数字と料金は、2026年12月19日〜21日に各ページで確かめた。

### 機密情報はどこにでもある
- 経済産業省「営業秘密管理指針」（2025年3月31日改訂） https://www.meti.go.jp/policy/economy/chizai/chiteki/guideline/r7ts.pdf
- IPA「企業における営業秘密管理に関する実態調査2024」（2025年8月29日公開） https://www.ipa.go.jp/pressrelease/2025/press20250829.html
- 総務省「自宅Wi-Fiのセキュリティ」 https://www.soumu.go.jp/main_sosiki/cybersecurity/wi-fi/index.html
- Bitwarden「World Password Day survey 2025」 https://bitwarden.com/resources/world-password-day.md

### 今の共有のしかた
- GitGuardian「The State of Secrets Sprawl 2026」（2026年3月17日） https://blog.gitguardian.com/the-state-of-secrets-sprawl-2026/
- Verizon「2025 Data Breach Investigations Report」（2025年4月23日） https://www.verizon.com/about/news/2025-data-breach-investigations-report
- トヨタ自動車の発表（2022年10月7日、T-Connectのお客様情報の漏えいの可能性） https://global.toyota/jp/newsroom/corporate/38095972.html
- 米国司法省 カリフォルニア州中部地区連邦検事局の発表（2025年5月1日、ディズニーのSlackへの不正アクセス） https://www.justice.gov/usao-cdca/pr/santa-clarita-man-agrees-plead-guilty-hacking-disney-employees-computer-downloading
- Slackヘルプセンター「メッセージとファイルの保存期間」 https://slack.com/help/articles/203457187
- SOPS https://getsops.io/docs/
- 1Password 料金 https://1password.com/business/pricing
- Doppler 料金 https://doppler.com/pricing

### 安全を支える技術
- Microsoft「Trusted Platform Module Technology Overview」 https://learn.microsoft.com/en-us/windows/security/hardware-security/tpm/trusted-platform-module-overview
- Apple「プラットフォームセキュリティガイド：Secure Enclave」 https://support.apple.com/guide/security/sec59b0b31ff
- NIST「FIPS 203・204・205 の承認」（2024年8月13日） https://csrc.nist.gov/news/2024/postquantum-cryptography-fips-approved
- NIST IR 8547「Transition to Post-Quantum Cryptography Standards」（2026年10月27日） https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf
- CNCF「Open Policy Agent の卒業」（2021年2月4日） https://cncf.io/announcements/2021/02/04/cloud-native-computing-foundation-announces-open-policy-agent-graduation/
- OCI「Image and Distribution Specs v1.1」（2024年） https://opencontainers.org/posts/blog/2024-03-13-image-and-distribution-1-1/
- Newcombe ほか「How Amazon Web Services Uses Formal Methods」（Communications of the ACM、2015年4月） https://cacm.acm.org/magazines/2015/4/184701-how-amazon-web-services-uses-formal-methods/fulltext
- FoundationDB「Simulation and Testing」 https://apple.github.io/foundationdb/testing.html

### enbu の数字
- 1,000人の自動テスト: enbu の test/perf/scale_test.go（CI で毎晩 1,000 人、操作ごとに 1 分以内）
- 読み出し 0.3 秒・通信約 20KB・追加 1.4 秒: enbu ca9c356 で TestWorkspaceAtScale を 4 コアの PC で実行（メモリ上の置き場所、ネットワークの遅れは含まない、2026年12月21日）
- 決定的シミュレーションテストで見つけたバグ: enbu-net/enbu#896

### 話の組み立て
- Simon Peyton Jones「How to give a great research talk」（動機に約2割、残りを中心の考えと例に使う。関連研究は話の流れの中で触れる） https://www2.cs.ucy.ac.cy/courses/EPL670/docs/GivingATalk.pdf

# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary**: X（`@Hina_nachi`）や REALITY のプロフィール・配信経由で訪れる初見さん・気になっている人。スマートフォン中心で軽く覗き、「どんな人なのか」「いつどこで配信しているのか」を短時間でつかみ、REALITY 配信や YouTube へ足を運ぶかどうかを判断する。
- **Secondary — 既存リスナー**: 次の配信予定（カレンダー）、最新のお知らせ、イベント実績、ブログ（17記事〜）、ファンアート・配信スクショのギャラリーを追う拠点として訪れる。
- **Secondary — コラボを検討するライバー**: `/collab/` で参加可能な企画ジャンル（雑談・ゲーム・歌・体を張る企画）や依頼時に伝えるべき項目を確認する。
- **Secondary — 本人・配信企画の参加者**: パスワード保護された `/plans/` で配信企画書を確認し、`/tools/roulette/`・`/tools/dice/` を配信中の演出ツールとして、`/tools/schedule/` を配信予定 JSON（`src/data/streams.json`）の作成ツールとして使う。

## Product Purpose

REALITY を中心に活動する配信者「ひなーち 🐥⸒⸒（hina-chi）」の公式個人サイト（`https://www.hina-chi.jp`）。初見の来訪者に人柄・活動の雰囲気・確かな実績をわかりやすく伝え、REALITY の配信（毎日 21:00 定例）や YouTube・X へ自然につなぐことを主目的とする。あわせて、リスナー向けの情報拠点、コラボ窓口、配信用ユーティリティを一つのサイトに集約している。

## Positioning

「爽やか系お兄さん…？」に見える銀髪アバターの佇まいと、「REALITY１不憫な男『ひなーち』🐥⸒⸒」として低周波・筋トレ・早口言葉など体を張る親しみやすさ、さらに「活動1周年」「月間500万スコア達成・オリジナル推しT追加決定」「CHARGESPOT サイネージ広告掲載イベント 第5位」「REALITY CON 2026 IN 幕張メッセ 入口案内アナウンス出演」「渋谷トレインジャック」といった確かな活動実績が同居していること。テンプレート的なタレント宣材サイトではなく、等身大の親しみやすさと積み上げた実績の両方が実物データとして伝わる個人拠点。

## Operating Context

- Astro 7 製の静的サイトとしてビルドされ、`main` への push で GitHub Actions により GitHub Pages（`www.hina-chi.jp`）へ自動公開される。
- コンテンツは `src/data/*.js`、`src/data/streams.json`、`src/content/blog/*.md` の編集および `/tools/schedule/` の書き出し JSON 差し替えによって本人が運用・更新する。
- 配信の主戦場はスマートフォンアプリの REALITY、告知は X（`@Hina_nachi`）、アーカイブは YouTube（`@Hina-chi-vv`）。配信中の画面共有・操作で `/tools/roulette/` や `/tools/dice/` が使われる。

## Capabilities and Constraints

- **維持すべき全ルート・機能**:
  - `/`（トップ: 自己紹介、Gallery プレビュー、次の配信・月間カレンダー、News 最新4件、Events 最新3件、Works、Links、YouTube ライブ状態通知バナー）
  - `/gallery/`（ファンアート・配信スクショ一覧と種別/キャプション表示）
  - `/news/`（お知らせ全件一覧）
  - `/events/`（イベント実績全件一覧）
  - `/blog/`・`/blog/p/<slug>/`（ブログ一覧・検索/タグ等の絞り込み・個別記事）
  - `/collab/`（コラボ可能ジャンル・注意事項・依頼時テンプレート案内）
  - `/plans/`・`/plans/[slug]/`（クライアント側ハッシュ照合によるパスワードゲート付き企画書＋罰ゲームルーレット連携）
  - `/tools/roulette/`・`/tools/roulette/[slug]/`（配信用ルーレット）
  - `/tools/dice/`（配信用サイコロ）
  - `/tools/schedule/`（配信予定・イベント入力および `streams.json` 書き出しツール）
- **維持すべきデータ形式と運用導線**: `src/data/*.js`、`src/data/streams.json`、`src/content/blog/*.md` のデータ構造と既存 URL パスを壊さない。
- **リデザイン対象範囲**: 公開ページだけでなく `/plans/` や `/tools/*` も含め、サイト全体を一貫したトーンでリデザインする。
- **言語**: 日本語（`lang="ja"`）。

## Brand Commitments

- **名前・表記**: `ひなーち 🐥⸒⸒` / `hina-chi`
- **ハッシュタグ**: `#ひなちぇっく`
- **キャッチコピー・人称**: 「みんなの応援、温めて孵化（ふか）させるね！」「毎日をみんなと楽しく過ごす！」「REALITY１不憫な男『ひなーち』」「爽やか系お兄さん…?」
- **既存ブランドアセット**:
  - メインアバター: `public/image/IMG_2771.png`（銀髪・黒×イエローのジャケット・指ハートポーズの透過立ち絵）
  - サブアバター: `public/image/hinachi_001.png`（銀髪・ベレー帽・モノトーンカーディガンの立ち絵）
  - アイコン・OGP: `public/image/favicon-32.png`, `public/image/apple-touch-icon.png`, `public/image/hinachi_ogp.png`（`scripts/make_ogp_image.py`, `scripts/make_favicon.py` で再生成可能）
- **トーン**: 気取らず親しみやすい語り口と、実績や案内を誠実に伝えるわかりやすさの両立。

## Evidence on Hand

- **アバター・ギャラリー実物**: `public/image/hinachi_001.png`、ファンアート3点（`public/image/gallery/fanart/`、作者クレジット・X リンク付き）、配信スクショ4点（`public/image/gallery/screenshots/`）
- **実績データ**: `src/data/events.js`（2026年2月〜11月の8件: 月間500万スコア達成・オリジナル推しT追加決定、CHARGESPOT 第5位、活動1周年、渋谷トレインジャック、REALITY CON 幕張メッセ アナウンス出演など）
- **お知らせ・配信予定**: `src/data/news.js`（20件）、`src/data/schedule.js`（毎日 21:00 定例＋コラボ履歴）、`src/data/streams.json`
- **ブログ記事**: `src/content/blog/`（2026年7月〜12月の17記事）
- **コラボ・企画データ**: `src/data/collab.js`、`src/data/plans.js`（電流ビリビリ！低周波筋トレ）
- **外部リンク**: REALITY（`https://reality.app/profile/33ce85a0`）、YouTube（`https://www.youtube.com/@Hina-chi-vv`）、X（`https://x.com/Hina_nachi`）
- **捏造しないこと**: 未記載のフォロワー数・視聴者数・スポンサー・架空の実績や証言は追加しない。

## Product Principles

1. **初見さんが迷わず「人柄」と「次の配信」にたどり着けること**: 最初の体験で「誰なのか・どんな雰囲気か・いつどこで見られるか」を明確に伝え、REALITY 配信へ自然につなぐ。
2. **ギャップ（爽やかさ × 不憫な親しみやすさ）と確かな実績を両立させること**: かわいさやゆるさだけに偏らせず、1年間で積み上げた実績と誠実な案内が自然に伝わる設計にする。
3. **公開ページから配信ツールまで一つの世界観でつなぐこと**: トップ・ブログ・コラボ案内だけでなく、企画書やルーレット・サイコロ・スケジュール入力まで同じ体験の一部として心地よく使えるようにする。
4. **既存データと日常更新のしやすさを壊さないこと**: 見た目を変えても、Astro の静的構成・既存 URL・データファイルの更新フローは維持する。

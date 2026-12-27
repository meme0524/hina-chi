---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: ["src/layouts/BaseLayout.astro","src/components/Header.astro","src/components/Footer.astro"]
---

# Surface Brief: hina-chi Top Page & Site Shell

- **Target**: `src/pages/index.astro` (plus shared shell `src/layouts/BaseLayout.astro`, `src/components/Header.astro`, `src/components/Footer.astro`; design system propagates across all public pages, `/plans/`, and `/tools/*`)
- **Mode**: Persuade
- **Audience**: X や REALITY から訪れる初見さん（最優先）、既存リスナー、コラボ検討ライバー、配信企画参加者
- **Job**: 数秒で「爽やか系お兄さん…？→REALITY１不憫な男」のギャップと毎日 21:00 の REALITY 配信、1周年・500万スコア・CHARGESPOT 第5位などの確かな実績を伝え、REALITY 配信へ誘導する。
- **Constraints**: Astro 7 静的ビルド・既存 URL・データ構造（`src/data/*.js`, `src/data/streams.json`, `src/content/blog/*.md`）・全機能維持。日本語（`lang="ja"`）。企業宣材的な堅苦しさとスマホでの配信導線埋没を禁止。

## Direction contract

- **THESIS:** 銀髪アバターの爽やかさと「REALITY１不憫な男」の等身大のギャップ、そして毎日 21:00 の定例配信と確かな実績を、日本の2色刷りコミック誌の巻頭キャラクター特集スプレッドとして一画面で伝え切る。白×オレンジの無難な個人テンプレートや堅苦しいVTuber事務所風宣材を拒否する。
- **OWN-WORLD:** 上質コミック紙（`#f6f3eb`）を地とし、濃い墨インク（`#1b1d22`）の太罫線コマ枠と網点トーン、2色刷り特色（たまご黄 `#f2c12e`・印刷ブルー `#2f5d9f`）で画面全体を構築。コンテンツを伏せても「2色刷りマンガ特集誌の紙面・目次・付録ツール」と識別できるナビ・バッジ・索引・コマ枠文法で全ページを統一する。
- **STORY:** 初見の来訪者が「見た目は爽やかなのに不憫で親しみやすい人だ」「毎日 21:00 に REALITY で配信している」「1周年・500万スコア・広告入賞など実績もしっかりある」と数秒で理解・信頼し、「REALITYで配信を見る」または配信予定・ギャラリー・ブログへ進む。
- **FIRST VIEWPORT:** スリムな編集部ヘッダー（左に `hina-chi` ロゴ、中央に整理されたナビ、右端に `毎日 21:00 ON AIR` の黄色いステータス帯）の下、ファーストビューに銀髪アバター（`hinachi_001.png`）を主役として据え、「爽やか系お兄さん…？ → REALITY１不憫な男」のツッコミ注釈、大見出し「ひなーち」、キャッチコピー「みんなの応援、温めて孵化させるね！」、最優先CTA「REALITYで配信を見る」と副導線「配信予定を見る」を配置し、直下に「NEXT STREAM 毎日 21:00 REALITY」帯と 2026.11 実績索引の始まりを見せる（最終構図は3案コンプ承認で固定）。
- **FORM:** 2色刷りコミック特集（ordered list position 4, `seed:f70c9dc51fed8136`）。
- **FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

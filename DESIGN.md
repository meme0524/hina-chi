---
name: hina-chi
description: Two-color Japanese comic magazine character feature design system for the REALITY streamer website hina-chi.
colors:
  comic-paper: "#f6f3eb"
  comic-paper-alt: "#efeade"
  comic-paper-bright: "#fcfbf7"
  pure-white: "#ffffff"
  sumi-ink: "#1b1d22"
  sumi-body: "#2b2e36"
  sumi-muted: "#555966"
  stage-surface: "#262932"
  stage-control: "#303440"
  egg-yolk-yellow: "#f2c12e"
  egg-yolk-yellow-hover: "#e5b219"
  egg-yolk-soft: "#fbf0c4"
  print-steel-blue: "#2f5d9f"
  print-steel-blue-dark: "#214579"
  print-steel-blue-soft: "#e3ecf8"
  broadcast-live-red: "#c93b2b"
  broadcast-live-soft: "#fdece9"
typography:
  display:
    fontFamily: "Zen Kaku Gothic New, system-ui, sans-serif"
    fontSize: "4.75rem"
    fontWeight: 900
    lineHeight: 1.06
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Barlow, Zen Kaku Gothic New, sans-serif"
    fontSize: "2rem"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Zen Kaku Gothic New, system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 900
    lineHeight: 1.4
    letterSpacing: "0em"
  body:
    fontFamily: "Zen Kaku Gothic New, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.75
    letterSpacing: "0em"
  label:
    fontFamily: "Barlow, Zen Kaku Gothic New, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "0.04em"
rounded:
  sm: "4px"
  md: "8px"
  pill: "999px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "48px"
components:
  button-primary:
    backgroundColor: "{colors.egg-yolk-yellow}"
    textColor: "{colors.sumi-ink}"
    rounded: "{rounded.md}"
    padding: "14px 26px"
  button-primary-hover:
    backgroundColor: "{colors.egg-yolk-yellow-hover}"
    textColor: "{colors.sumi-ink}"
  button-outline:
    backgroundColor: "{colors.comic-paper-bright}"
    textColor: "{colors.sumi-ink}"
    rounded: "{rounded.md}"
    padding: "14px 26px"
  button-outline-hover:
    backgroundColor: "{colors.sumi-ink}"
    textColor: "{colors.comic-paper-bright}"
  onair-pill:
    backgroundColor: "{colors.egg-yolk-yellow}"
    textColor: "{colors.sumi-ink}"
    rounded: "{rounded.pill}"
    padding: "6px 14px"
  callout-bubble:
    backgroundColor: "{colors.print-steel-blue}"
    textColor: "#ffffff"
    rounded: "{rounded.md}"
    padding: "11px 16px"
  stream-band:
    backgroundColor: "{colors.comic-paper-bright}"
    textColor: "{colors.sumi-ink}"
    padding: "16px 22px"
---

# Design System: hina-chi

## Overview

**Creative North Star: "Two-Color Comic Feature Spread（2色刷りコミック特集）"**

日本の少年・青年コミック誌の巻頭キャラクター紹介と企画特集ページの文法を、REALITY 配信者「ひなーち」の個人公式サイトへ翻訳したデザインシステム。上質コミック紙の温かな紙地と濃い墨インクの罫線・網点トーンをベースに、メイン立ち絵（`IMG_2771.png`）の黒×イエロー衣装と響き合う「たまご黄」と、ツッコミ吹き出し・日付・索引を担う「印刷ブルー」の2色刷りで全ページを統一する。

企業・大手事務所の宣材サイトのような堅苦しさや、白×オレンジの無難な個人テンプレートを明確に拒否し、初見のスマホ来訪者にも「爽やか系お兄さん…？ → REALITY１不憫な男」という親しみやすいギャップと「毎日 21:00 REALITY 定例配信」の明確な導線、そして1年間で積み上げた確かな実績がひと目で伝わる設計を目指す。

**Key Characteristics:**
- 上質コミック紙（`#f6f3eb`）＋濃い墨インク（`#1b1d22`）＋たまご黄（`#f2c12e`）＋印刷ブルー（`#2f5d9f`）の厳格な2色刷り配色
- PC は非対称2カラムの巻頭見開き、スマホ（`<= 860px`）は横並びを潰さない専用の縦1カラム表紙レイアウトへ自動切替
- ファーストビュー直下のフルワイド「NEXT STREAM」帯でリアルタイム配信状態を明示し、実績（Events）は独立セクションで誠実に提示
- 配信用ツール（ルーレット・サイコロ）は同じ墨黒×たまご黄の高コントラストな放送用ダークステージで統一

## Colors

上質コミック紙の地、濃い墨インクの構造、たまご黄と印刷ブルーの2色特色で構成する明快なパレット。

### Primary
- **Egg-Yolk Yellow** (`#f2c12e`): 主CTAボタン、ヘッダーの ON AIR バッジ、NEXT STREAM 帯の左見出し、アクティブフィルター、ルーレットのハイライト面に使用。上の文字は必ず Sumi Ink（`#1b1d22`）を載せる。
- **Egg-Yolk Yellow Hover** (`#e5b219`): 主CTA・ON AIR バッジのホバー状態。
- **Egg-Yolk Soft** (`#fbf0c4`): カレンダーの当日ハイライト、コラボ連絡先ボックス、ホバー時の柔らかな紙面強調。

### Secondary
- **Print Steel Blue** (`#2f5d9f`): ヒーローのツッコミ吹き出し、テキストリンク、日付・年月インデックス、タグバッジ、フォーカスリングに使用。面として使う場合の文字は必ず純白（`#ffffff`）。
- **Print Steel Blue Dark** (`#214579`): リンクのホバー状態、カレンダー予定ラベルの文字色。
- **Print Steel Blue Soft** (`#e3ecf8`): カレンダー予定チップ、補助アクションのホバー面。

### Neutral
- **Comic Paper** (`#f6f3eb`): サイト全体の基本背景（極薄の網点ドットテクスチャ付き）。
- **Comic Paper Alt** (`#efeade`): 交互セクション（`.section-alt`）および下層ページヒーローの背景。
- **Comic Paper Bright** (`#fcfbf7`): カード、リスト枠、カレンダー、入力フォームの明るい紙面。
- **Sumi Ink** (`#1b1d22`): 主見出し、2px〜2.5px のコマ枠・罫線、ボタン枠、フッターおよび配信ツールステージの背景。
- **Sumi Body** (`#2b2e36`): 本文コピーの基本文字色。
- **Sumi Muted** (`#555966`): 補足注記、サブコピー、アイコンの通常状態。

### Semantic
- **Broadcast Live Red** (`#c93b2b`): 配信中（LIVE）インジケータ、日曜日の日付、入力エラー、削除アクション。

### Named Rules
- **The High-Ink Contrast Rule.** 黄色面（`#f2c12e`）の上には必ず墨黒（`#1b1d22`）、ブルー面（`#2f5d9f`）の上には必ず純白（`#ffffff`）を載せ、グレー文字を色面に乗せない。
- **The Two-Color Discipline Rule.** 装飾のために第3の派手な色を増やさず、たまご黄（行動・ライブ状態）と印刷ブルー（注釈・日付・索引）の役割分担を守る。

## Typography

**Display & Body Font:** `Zen Kaku Gothic New`（400 / 500 / 700 / 900）を日本語の主書体とし、英字ロゴ・時刻・日付・数値ラベルには `Barlow`（600 / 700 / 800）と `font-variant-numeric: tabular-nums` を組み合わせる。

### Hierarchy
- **Display**（900, `clamp(2.85rem, 6.2vw, 4.75rem)`, line-height `1.06`, tracking `-0.03em`）: トップページの「ひなーち」大見出し。黄色オフセット影で2色刷りの版表現を持たせる。
- **Headline**（800〜900, `clamp(1.5rem, 3.2vw, 2rem)`, line-height `1.15`）: セクション見出しおよび下層ページタイトル。
- **Title**（900, `1.0625rem`〜`1.1875rem`, line-height `1.4`）: カード・実績・ブログ記事タイトル。
- **Body**（400〜500, `1rem`, line-height `1.75`, measure `65ch`〜`72ch`）: 紹介文・記事本文・説明コピー。
- **Label**（800, `0.75rem`〜`0.875rem`, tabular-nums）: 日付、時刻、プラットフォームバッジ、ナビ項目。

## Layout

- **Container**: 最大幅 `1080px`（左右余白 `1.25rem`、モバイル `<= 860px` では左右 `0.875rem`）。
- **Desktop Opening Spread**（`> 860px`）: 左 `47%`（マンガコマ枠アバター＋吹き出し）× 右 `53%`（見出し・コピー・CTA）の非対称2カラム。直下にフルワイド3列の NEXT STREAM 帯。
- **Dedicated Mobile Opening**（`<= 860px`）: 1カラム縦積みへ専用切替。コンパクトヘッダー（`hina-chi` ＋ `毎日 21:00` ＋ ハンバーガー）→ 全幅1コマ立ち絵＋右上吹き出し → 中央揃え見出し・コピー → 全幅ボタン2本 → 縦積み NEXT STREAM 帯。
- **Breakpoints**: `900px`（ヘッダーのモバイルメニュー切替）、`860px`（ヒーロー＆ストリーム帯のモバイル専用レイアウト切替）、`720px`（About・カレンダーのコンパクト化）、`600px`（リスト・フッターの1列化）。

## Elevation & Depth

過度なドロップシャドウやガラス表現は使わず、**墨インクの2px〜2.5px実線枠**と**控えめな印刷浮き影**で階層を表す。

- **Print Surface Shadow**: `0 3px 0 rgba(27, 29, 34, 0.16), 0 8px 20px rgba(27, 29, 34, 0.06)`（カード、コマ枠、カレンダー、リスト枠の標準立体感）
- **Print Lift Shadow**: `0 5px 0 rgba(27, 29, 34, 0.2), 0 12px 26px rgba(27, 29, 34, 0.1)`（インタラクティブカード・主ボタンのホバー時）

## Shapes

- **枠線**: コマ枠・主要コンテナは角丸なし（`0px`）＋ `2px`〜`2.5px solid #1b1d22` でマンガ誌面のキレを維持。
- **操作部品**: ボタンは `8px` 角丸（`--radius-md`）、フィルター・小ボタン・入力欄は `4px` 角丸（`--radius-sm`）、ON AIR ステータス帯はカプセル型（`999px`）で「読む紙面」と「押す操作部品」を形で見分ける。

## Components

- **Primary Button（`.btn-primary`）**: 行動を促す主ボタン。`#f2c12e` 地、`#1b1d22` 太字、`2px solid #1b1d22` 枠、`8px` 角丸。ホバーで `-2px` 浮き上がり `#e5b219` へ変化、フォーカス時は `#2f5d9f` 3px アウトライン。
- **Outline Button（`.btn-outline`）**: 補助導線ボタン。`#fcfbf7` 地、`#1b1d22` 枠・文字。ホバーで墨黒反転（`#1b1d22` 地＋`#fcfbf7` 文字）。
- **Comic Portrait Panel（`.hero-panel`）**: 集中線＋極細網点トーンを持つ `2.5px` 墨枠コマ。新立ち絵（`IMG_2771.png`）を収め、印刷ブルーの吹き出し（`.hero-callout`）を重ねるシグネチャー部品。
- **NEXT STREAM Band（`.stream-band`）**: 左にたまご黄の定例時刻ブロック、中央に動的ステータス（`#next-stream-text`）、右にカレンダー導線を並べたフルワイド帯。配信中（`.next-stream-live`）は左ブロックが `#c93b2b` に切り替わる。
- **Broadcast Stage Tools（`.tool-body` / `.stage`）**: ルーレット・サイコロ用の高視認性ダークステージ（`#1b1d22` 地、`#f2c12e` 円盤・結果表示、`#2f5d9f` 補助セグメント）。

## Do's and Don'ts

### Do:
- **Do** 黄色（`#f2c12e`）は行動喚起（CTA）と配信時間・アクティブ状態に集中させ、墨黒（`#1b1d22`）文字を合わせる。
- **Do** 日付・時刻・数値ラベルには `font-variant-numeric: tabular-nums` を指定し、一覧の縦ラインを揃える。
- **Do** モバイル幅（`<= 860px`）では横並びを無理に縮小せず、1カラム縦積みの専用レイアウトを保つ。
- **Do** UI アイコンには絵文字ではなく統一ストロークのインライン SVG を使う（ブランド名の `ひなーち 🐥⸒⸒` 自体はコンテンツとして保持）。

### Don't:
- **Don't** 見出しの上に英語キッカー／アイブロウラベルを置かない（見出し `<h1>`・`<h2>` から直接始める）。
- **Don't** 旧パレットのオレンジ系変数（`--orange-*`）や無難な白×淡グレーのみの企業宣材風レイアウトへ戻さない。
- **Don't** ファーストビュー直下に実績一覧を詰め込まず、実績は独立した Events セクションで見せる。
- **Don't** 配信ツール（ルーレット・サイコロ）に過度な装飾を加えて画面共有時の視認性を損なわない。

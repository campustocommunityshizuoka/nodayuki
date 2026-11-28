# 開発日誌の書き方

サイト：https://noda.omusubi-machi.com/diary/
（このファイルはサイトには出ません）

## しくみ

- `_posts` フォルダに Markdown ファイルを **1つ足すと、1件の日誌** になります。
- GitHub Pages（Jekyll）が自動でページを作ります。ビルドの準備はいりません。
- 一覧（/diary/）は新しい順。タグで絞りこめます（例：/diary/?tag=シミュレーション）。
- RSS：/diary/feed.xml

## 投稿の手順（GitHub の画面だけでできる）

1. `_posts/2026-11-28-first-log.md` をコピーして、新しいファイルを作る。
   - ファイル名は **`年-月-日-英数字の名前.md`**（例：`2026-12-05-path-test.md`）。
   - 日付がそのまま日誌の日付になります。未来の日付は出ません（その日が来ても自動では出ず、その日以降に何か保存したときに出ます）。
2. 頭書き（`---` と `---` の間）を埋める：
   - `title`：題名
   - `summary`：一覧に出る1〜2文
   - `tags`：`[シミュレーション]`、`[ものづくり]`、`[シミュレーション, AI]` など
   - 上に出す動画・写真（どれか1つ）：`youtube` / `video` / `cover`
3. 本文を書く（ふつうの Markdown）。
   - 自分用のメモは `{% comment %} … {% endcomment %}` で囲む。`<!-- -->` はページの中身に残り、誰でも見られる。
4. 写真・動画は `diary/media/年-月-日/` に置く（GitHub の「Add file → Upload files」）。
5. `published: false` の行があれば消す → 保存（commit）。1〜2分でサイトに出ます。

## タグ（いまの案）

| タグ | 使うとき |
|---|---|
| シミュレーション | シミュレーターでの試し・結果 |
| ものづくり | 装置・部品・機体の製作 |
| AI | 学習・モデル・認識まわり |
| 実験 | 水の中での試験（場所・お客さんは伏せる） |

タグは自由に足せます。一覧の絞りこみボタンは自動で増えます。

## 動画は重いので

| 方法 | 向いているもの | 書き方 |
|---|---|---|
| **YouTube（おすすめ）** | 長いシミュレーション動画 | 頭書き `youtube: 動画ID`、本文 `{% include youtube.html id="動画ID" %}` |
| 短い MP4 をサイトに置く | 10〜20秒のループ。5MB くらいまで | 頭書き `video: /diary/media/…/x.mp4` |
| 写真（WebP） | 装置づくり | 頭書き `cover:`、本文 `![説明](/diary/media/…/x.webp)` |

- 一覧のサムネイルは `cover` の写真。YouTube だけの投稿でも、`cover` に1枚置くと一覧に絵が出ます。

- YouTube は「公開」か「限定公開」にする。埋め込みは `youtube-nocookie.com`（クッキーが少ない形）。
- GIF は重いので使わない。短い MP4 にする。
- 変換の例（ffmpeg）：
  - 動画：`ffmpeg -i in.mov -t 15 -vf "scale=1280:-2" -map_metadata -1 -c:v libx264 -crf 28 -preset slow -an -movflags +faststart out.mp4`
  - 静止画（ポスター）：`ffmpeg -i out.mp4 -frames:v 1 -vf "scale=1280:-2" -map_metadata -1 poster.webp`
  - 写真：`ffmpeg -i in.jpg -vf "scale=1600:-2" -map_metadata -1 out.webp`（`-map_metadata -1` で位置情報などを消す）

## 公開前チェック（毎回）

> **注意：このリポジトリは公開（public）です。** `published: false` はサイトに出さないだけで、
> GitHub 上ではファイルの中身も写真も誰でも見られます。
> お客さんの情報・生簀の映像など、出せないものは **commit（保存）しない**。下書きは手元か Notion で。
> 一度 commit したものは、あとで消しても履歴に残って見られます。

- [ ] お客さんの名前・場所・生簀や魚の映像が入っていない（動画の利用権を書面で決めるまで）
- [ ] 写真・動画の位置情報（GPS）を消した（上の ffmpeg の `-map_metadata -1`）。スマホの元の JPEG・MOV はそのまま置かない
- [ ] 画面の録画に、パスワード・APIキー・ほかの人の名前が映っていない
- [ ] 推測は「推測」と書いた
- [ ] 1ファイル 5MB くらいまで（大きい動画は YouTube）

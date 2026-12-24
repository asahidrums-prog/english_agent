# TOEIC弱点ノート

TOEIC Part 5の間違いを記録し、弱点に合わせた類題と単語の復習につなげるアプリです。

- `index.html`: アプリ本体。Claudeのアーティファクトとして公開して使います。
- `tests/flow.js`: 保存とAIを模擬した通し確認(Playwrightが必要)。`node tests/flow.js`
- `tests/photos.js`: 複数枚の写真読み取りの確認。`node tests/photos.js`
- `tests/unsure.js`: 正解した問題を初期状態で記録しないことの確認。`node tests/unsure.js`
- `tests/unread.js`: 自分の答えが読めなかった時の入力の確認。`node tests/unread.js`
- `tests/results.js`: アプリの解答一覧との突き合わせの確認。`node tests/results.js`

写真の読み取り・出題には `sample`(images)、保存には `db` と `user` を使うため、このファイルを単体で開いても画面が表示されるだけです。
問題集の写真と問題文は保存しません。学習記録もこのリポジトリには入りません。

## 今後
1. 長文読解(Part 7)と読む速さの記録
2. Part 6、模試、スコアの推移

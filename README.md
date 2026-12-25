# RomLogger のサイト

https://romlogger-project.github.io/ のソースです。[Utteran のサイト](https://github.com/zawa356/Utteran/tree/main/site)と同じく、Astro と Starlight（ドキュメントサイト用のテーマ）で作っています。

## 編集

- 文章は `src/content/docs/`（日本語）と `src/content/docs/en/`（英語）の MDX です。1ページ1ファイルで、両方を同時に直します。
- メニューの並びは `astro.config.mjs` の `sidebar` です。
- 画像は `src/assets/` に置き、相対パスで参照します。表示用の大きさへの変換は Astro が行います。
- 画面の部品は Starlight 標準のもの（splash、Hero、Card、LinkCard、Aside、検索、言語・テーマの切替）を使い、独自の CSS や JavaScript は足しません。

```sh
npm ci
npm run dev     # 手元で表示
npm run build   # 生成と、日英の対応・サイト内リンクの検査
```

## 公開

`main` に入ると `.github/workflows/site.yml` が GitHub Pages へ公開します。初回だけ、Settings → Pages → Build and deployment の Source で「GitHub Actions」を選びます。

## 書くときの注意

- 公開済みの版でできることだけを書き、未公開の機能はそう明記します。
- 画面は合成データで撮り、架空のデータであることをページに書きます。Android は `RomLogger_AndroidApp` の `MeterPictureTest` と `SettingsPictureTest`、Web Console は合成データを入れたローカルの Server、Windows は模擬 ECU で撮れます。ECU ID も架空の値に変えます。
- 実車の識別情報、位置履歴、本番 Server のホスト名、認証情報は載せません。

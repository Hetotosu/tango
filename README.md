# 単語帳

フォルダ分け・セルフレビューテスト・継続復習（忘却曲線）ができる、自分用の単語帳アプリです。

## Androidアプリ（おすすめ）
スマホで次のリンクを開いて `tango.apk` をダウンロードし、開いてインストールします。

https://github.com/Hetotosu/tango/releases/latest/download/tango.apk

新しい版も同じリンクから入れ直せば、単語データはそのまま残ります。

## ブラウザ版
https://hetotosu.github.io/tango/

## データ
- 単語データはスマホのアプリの中に保存されます。機種変更やアプリ削除の前は、メニューの「バックアップ出力」でCSVを保存してください。
- CSVの列：`Path,FrontText,BackText,Comment,FrontTextLanguage,BackTextLanguage`（Pathは「ドイツ語 / Part1」のようなフォルダの場所）

## 構成
- ルートのファイル：アプリ本体（Web）
- `native/`：Android版の設定（Capacitor）。`main` に push すると GitHub Actions がAPKを作って Releases に置きます。

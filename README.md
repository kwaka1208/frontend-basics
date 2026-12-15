# frontend-basics

本「作ってわかる HTML/CSS/JavaScript」の教材リポジトリです。

読書記録アプリ「ほんだな」を作りながら、HTML だけでできること、CSS でできること、JavaScript でできることを順番に学びます。最後はフレームワークを使わずに、データの変化に合わせて画面が変わる Web アプリを完成させ、React や Vue などのフレームワークが何を助けてくれるのかを理解するところまで進みます。

本はこちら：https://books.crssrds.jp/frontend-basics/

## 使い方

### GitHub Codespaces で使う（インストール不要）

1. このページの「Use this template」→「Create a new repository」で自分用のリポジトリを作ります
2. 作ったリポジトリで「Code」→「Codespaces」→「Create codespace on main」を押します
3. しばらくすると教材サーバーが自動で起動し、ブラウザで教材のトップページが開きます

### 自分のパソコンで使う

Node.js（バージョン 18 以上）が入っていれば、次のコマンドで教材サーバーが起動します。

```bash
npm start
```

ブラウザで http://localhost:8080/ を開いてください。追加のパッケージのインストールは不要です。

## フォルダの中身

| フォルダ | 中身 |
|---|---|
| `work/` | あなたの作業場所。ここに「ほんだな」を作っていきます |
| `steps/` | 各章の完成見本。うまくいかないときに見比べます |
| `examples/` | 技術解説の章で使う、小さなサンプル |
| `tools/server.js` | 教材用のかんたんな Web サーバー |

## 本の構成と見本の対応

| 章 | 内容 | 見本 |
|---|---|---|
| 3 | HTMLでページの骨組みを作る | `steps/03-html-skeleton` |
| 4 | HTMLだけで動くパーツを足す | `steps/04-html-form` |
| 5 | 解説：HTMLとは何か | `examples/html-only.html` |
| 6 | CSSで見た目を整える | `steps/06-css-basics` |
| 7 | レイアウトとレスポンシブ | `steps/07-css-layout` |
| 8 | CSSだけでつける動き | `steps/08-css-motion` |
| 9 | 解説：CSSのしくみ | `examples/cascade.html` |
| 10 | 解説：JavaScriptの基本 | `examples/js-basics.html` |
| 11 | クラスを切り替えて見た目を変える | `steps/11-js-class` |
| 12 | フォームの入力を受け取る | `steps/12-js-form` |
| 13 | 要素の追加・削除と属性の操作 | `steps/13-js-elements` |
| 14 | タイマーと、あとから動く処理 | `steps/14-js-timer` |
| 15 | 解説：DOMとイベント | `examples/event-bubbling.html` ほか |
| 16 | 解説：モダンなJavaScriptの書き方 | `examples/modern-js.html` |
| 17 | 配列からリストを作る | `steps/17-array-render` |
| 18 | データを読み込んで、保存する | `steps/18-fetch-storage` |
| 19 | 関数で部品を作る | `steps/19-components` |
| 20 | データと画面を同期させる | `steps/20-state-render` |
| 21 | 条件で表示を切り替える（完成） | `steps/21-conditional` |
| 22 | 解説：命令的なUIと宣言的なUI | `examples/imperative-vs-declarative.html` ほか |
| 23 | 解説：フレームワークは何をしてくれるのか | `examples/frameworks/` |

## 本のデータについて

サンプルの本は、著作権の切れた青空文庫の作品を使っています。`examples/fetch-api.html` は、株式会社アイビスの「zipcloud 郵便番号検索API」を利用しています。

## ライセンス

[MIT ライセンス](LICENSE)です。教材のコードは、自由にコピー・改変して使えます。

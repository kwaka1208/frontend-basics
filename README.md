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
| `steps/` | 各節の完成見本。うまくいかないときに見比べます |
| `examples/` | 技術解説の節で使う、小さなサンプル |
| `tools/server.js` | 教材用のかんたんな Web サーバー |

## 本の構成と見本の対応

| 節 | 内容 | 見本 |
|---|---|---|
| 1-1 | HTMLでページの骨組みを作る | `steps/1-1-html-skeleton` |
| 1-2 | HTMLだけで動くパーツを足す | `steps/1-2-html-form` |
| 1-3 | 解説：HTMLとは何か | `examples/html-only.html` |
| 2-1 | CSSで見た目を整える | `steps/2-1-css-basics` |
| 2-2 | レイアウトとレスポンシブ | `steps/2-2-css-layout` |
| 2-3 | CSSだけでつける動き | `steps/2-3-css-motion` |
| 2-4 | 解説：CSSのしくみ | `examples/cascade.html` |
| 3-1 | 解説：JavaScriptの基本 | `examples/js-basics.html` |
| 3-2 | クラスを切り替えて見た目を変える | `steps/3-2-js-class` |
| 3-3 | フォームの入力を受け取る | `steps/3-3-js-form` |
| 3-4 | 要素の追加・削除と属性の操作 | `steps/3-4-js-elements` |
| 3-5 | タイマーと、あとから動く処理 | `steps/3-5-js-timer` |
| 3-6 | 解説：DOMとイベント | `examples/event-bubbling.html` ほか |
| 4-1 | 解説：モダンなJavaScriptの書き方 | `examples/modern-js.html` |
| 4-2 | 配列からリストを作る | `steps/4-2-array-render` |
| 4-3 | データを読み込んで、保存する | `steps/4-3-fetch-storage` |
| 4-4 | 関数で部品を作る | `steps/4-4-components` |
| 4-5 | データと画面を同期させる | `steps/4-5-state-render` |
| 4-6 | 条件で表示を切り替える（完成） | `steps/4-6-conditional` |
| 5-1 | 解説：命令的なUIと宣言的なUI | `examples/imperative-vs-declarative.html` ほか |
| 5-2 | 解説：フレームワークは何をしてくれるのか | `examples/frameworks/` |

## 本のデータについて

サンプルの本は、著作権の切れた青空文庫の作品を使っています。`examples/fetch-api.html` は、株式会社アイビスの「zipcloud 郵便番号検索API」を利用しています。

## ライセンス

[MIT ライセンス](LICENSE)です。教材のコードは、自由にコピー・改変して使えます。

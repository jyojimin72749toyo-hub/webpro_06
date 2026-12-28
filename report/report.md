# データ管理アプリ 仕様書

- 学籍番号：
- 氏名：
- ソースコード：<https://github.com/jyojimin72749toyo-hub/webpro_06/tree/main/report>

美味しかったご飯屋さん，美味しかったスイーツ屋さん，アクション映画の3つのデータを管理するWebアプリケーションである．

## 1. 利用者向け仕様書

3つのアプリは操作方法が同じなので，代表として「美味しかったご飯屋さん」について説明する．

### 1.1 できること

美味しかったご飯屋さんの店名，場所，一言を記録し，あとから見返すことができる．

#### 1.2 起動画面

Webブラウザで <http://localhost:8080/> を開くと，トップページに3つのアプリの名前が表示される．「美味しかったご飯屋さん」を押すと，一覧に移動する．

![トップページ](images/top.png)

#### 1.3 一覧を見る

登録されているお店の店名と場所が，表で表示される．

![一覧画面](images/list.png)

#### 1.4 詳細を見る

一覧で店名を押すと，そのお店の店名，場所，一言が表示される．「一覧に戻る」を押すと，一覧に戻る．

![詳細画面](images/detail.png)

#### 1.5 お店を追加する

1. 一覧で「追加」を押す
1. 店名，場所，一言を入力する（すべて入力が必要）
1. 「登録」を押すと，一覧に追加される

![追加画面](images/new.png)

#### 1.6 内容を編集する

1. 詳細で「編集」を押す
1. 内容を書き直す
1. 「更新」を押すと，書き直した内容が一覧に反映される

![編集画面](images/edit.png)

#### 1.7 お店を削除する

1. 詳細で「削除」を押す
1. お店が削除され，一覧に戻る

#### 1.8 注意

- 「削除」を押すと，確認なしですぐに削除され，元に戻せない．
- アプリを再起動すると，データは最初の状態に戻る．


## 2. 管理者向け仕様書

### 2.1 必要なもの

Node.js，npm，Git

### 2.2 インストール

```
git clone https://github.com/jyojimin72749toyo-hub/webpro_06
cd webpro_06
npm install
npm install express ejs
```

### 2.3 起動方法

`webpro_06` ディレクトリで以下を実行する．

```
node report/report.js
```

「http://localhost:8080/ で待ち受け中」と表示されれば起動している．


#### 2.4 終了方法

起動したターミナルで Ctrl + C を押す．

### 2.4 起動できないとき

| 症状 | 対処 |
|---|---|
| `EADDRINUSE` と表示される | 8080番ポートを使っている他のプログラムを終了する |
| `Cannot find module` と表示される | `npm install express ejs` を実行する |

### 2.5 データの保存

データはプログラムの変数の中だけに記録する．サーバを終了すると，追加や変更の内容は失われる．

#### 2.7 分かっている不具合

- 削除すると，それより後ろのデータの番号が変わる．そのため，古い画面を開いたまま操作すると，別のデータを編集または削除することがある．一覧を開き直してから操作すること．
- 削除の確認画面がないため，押し間違えてもすぐに削除される．


## 3. 開発者向け仕様書（美味しかったご飯屋さん）

### 3.1 ファイル構成

| ファイル | 役割 |
|---|---|
| `report/report.js` | サーバのプログラム（3つのアプリで共通） |
| `report/public/index.html` | トップページ（3つのアプリで共通） |
| `report/public/gohan_new.html` | 新規登録画面 |
| `report/views/gohan.ejs` | 一覧 |
| `report/views/gohan_detail.ejs` | 詳細 |
| `report/views/gohan_edit.ejs` | 編集画面 |

### 3.2 データ構造

変数 `gohans` に，以下の項目を持つオブジェクトの配列として記録する．データは配列の番号（0から始まる）で区別する．

| 項目名 | 型 | 内容 |
|---|---|---|
| `name` | 文字列 | 店名 |
| `place` | 文字列 | 場所 |
| `comment` | 文字列 | 一言 |

### 3.3 HTTPメソッドとリソース名

| 機能 | メソッド | リソース名 | 処理後に表示する内容 |
|---|---|---|---|
| 一覧 | GET | `/gohan` | 一覧 |
| 新規登録画面 | GET | `/gohan/create` | `/public/gohan_new.html` にリダイレクト |
| 新規登録 | POST | `/gohan` | 一覧にリダイレクト |
| 詳細 | GET | `/gohan/:number` | 詳細 |
| 編集画面 | GET | `/gohan/edit/:number` | 編集画面 |
| 更新 | POST | `/gohan/update/:number` | 一覧にリダイレクト |
| 削除 | GET | `/gohan/delete/:number` | 一覧にリダイレクト |

### 3.4 ページ遷移

```mermaid
stateDiagram-v2
    [*] --> top
    top : /public/index.html トップページ
    list : /gohan 一覧
    new : /public/gohan_new.html 新規登録画面
    detail : /gohan/番号 詳細
    edit : /gohan/edit/番号 編集画面
    top --> list:アプリ名を押す
    list --> new:追加
    new --> list:登録
    list --> detail:店名を押す
    detail --> edit:編集
    edit --> list:更新
    detail --> list:削除
```

### 3.5 リソースごとの機能の詳細

- **一覧**：`gohans` の全データを表にし，店名と場所を表示する．店名は詳細へのリンクである．

- **新規登録画面**：入力欄は変化しないので，静的ファイルとして用意した．

- **新規登録**：`req.body` で受け取った内容を，`push` で配列の最後に追加する．

- **詳細**：`req.params.number` で受け取った番号のデータを表示する．

- **編集画面**：指定した番号のデータを，入力欄に入れた状態で表示する．

- **更新**：指定した番号のデータを，`req.body` で受け取った内容に書き換える．

- **削除**：指定した番号のデータを，`splice` で1件取り除く．これより後ろのデータの番号は1つずつ小さくなる．

- **データがない場合**：詳細，編集画面，更新，削除で，指定した番号のデータがなければ，ステータスコード404と「データが見つかりません」を返す．

## 4. 開発者向け仕様書（美味しかったスイーツ屋さん）

### 4.1 ファイル構成

| ファイル | 役割 |
|---|---|
| `report/report.js` | サーバのプログラム（3つのアプリで共通） |
| `report/public/index.html` | トップページ（3つのアプリで共通） |
| `report/public/sweets_new.html` | 新規登録画面 |
| `report/views/sweets.ejs` | 一覧 |
| `report/views/sweets_detail.ejs` | 詳細 |
| `report/views/sweets_edit.ejs` | 編集画面 |

### 4.2 データ構造

変数 `sweetsShops` に，以下の項目を持つオブジェクトの配列として記録する．データは配列の番号（0から始まる）で区別する．

| 項目名 | 型 | 内容 |
|---|---|---|
| `name` | 文字列 | 店名 |
| `place` | 文字列 | 場所 |
| `comment` | 文字列 | 一言 |

### 4.3 HTTPメソッドとリソース名

| 機能 | メソッド | リソース名 | 処理後に表示する内容 |
|---|---|---|---|
| 一覧 | GET | `/sweets` | 一覧 |
| 新規登録画面 | GET | `/sweets/create` | `/public/sweets_new.html` にリダイレクト |
| 新規登録 | POST | `/sweets` | 一覧にリダイレクト |
| 詳細 | GET | `/sweets/:number` | 詳細 |
| 編集画面 | GET | `/sweets/edit/:number` | 編集画面 |
| 更新 | POST | `/sweets/update/:number` | 一覧にリダイレクト |
| 削除 | GET | `/sweets/delete/:number` | 一覧にリダイレクト |

### 4.4 ページ遷移

```mermaid
stateDiagram-v2
    [*] --> top
    top : /public/index.html トップページ
    list : /sweets 一覧
    new : /public/sweets_new.html 新規登録画面
    detail : /sweets/番号 詳細
    edit : /sweets/edit/番号 編集画面
    top --> list:アプリ名を押す
    list --> new:追加
    new --> list:登録
    list --> detail:店名を押す
    detail --> edit:編集
    edit --> list:更新
    detail --> list:削除
```

### 4.5 リソースごとの機能の詳細

- **一覧**：`sweetsShops` の全データを表にし，店名と場所を表示する．店名は詳細へのリンクである．

- **新規登録画面**：入力欄は変化しないので，静的ファイルとして用意した．

- **新規登録**：`req.body` で受け取った内容を，`push` で配列の最後に追加する．

- **詳細**：`req.params.number` で受け取った番号のデータを表示する．

- **編集画面**：指定した番号のデータを，入力欄に入れた状態で表示する．

- **更新**：指定した番号のデータを，`req.body` で受け取った内容に書き換える．

- **削除**：指定した番号のデータを，`splice` で1件取り除く．これより後ろのデータの番号は1つずつ小さくなる．

- **データがない場合**：詳細，編集画面，更新，削除で，指定した番号のデータがなければ，ステータスコード404と「データが見つかりません」を返す．

## 5. 開発者向け仕様書（アクション映画）

### 5.1 ファイル構成

| ファイル | 役割 |
|---|---|
| `report/report.js` | サーバのプログラム（3つのアプリで共通） |
| `report/public/index.html` | トップページ（3つのアプリで共通） |
| `report/public/action_new.html` | 新規登録画面 |
| `report/views/action.ejs` | 一覧 |
| `report/views/action_detail.ejs` | 詳細 |
| `report/views/action_edit.ejs` | 編集画面 |

### 5.2 データ構造

変数 `actions` に，以下の項目を持つオブジェクトの配列として記録する．データは配列の番号（0から始まる）で区別する．

| 項目名 | 型 | 内容 |
|---|---|---|
| `title` | 文字列 | 題名 |
| `cast` | 文字列 | メインキャスト |
| `year` | 文字列 | 公開年 |
| `scene` | 文字列 | 好きなシーン |

### 5.3 HTTPメソッドとリソース名

| 機能 | メソッド | リソース名 | 処理後に表示する内容 |
|---|---|---|---|
| 一覧 | GET | `/action` | 一覧 |
| 新規登録画面 | GET | `/action/create` | `/public/action_new.html` にリダイレクト |
| 新規登録 | POST | `/action` | 一覧にリダイレクト |
| 詳細 | GET | `/action/:number` | 詳細 |
| 編集画面 | GET | `/action/edit/:number` | 編集画面 |
| 更新 | POST | `/action/update/:number` | 一覧にリダイレクト |
| 削除 | GET | `/action/delete/:number` | 一覧にリダイレクト |

### 5.4 ページ遷移

```mermaid
stateDiagram-v2
    [*] --> top
    top : /public/index.html トップページ
    list : /action 一覧
    new : /public/action_new.html 新規登録画面
    detail : /action/番号 詳細
    edit : /action/edit/番号 編集画面
    top --> list:アプリ名を押す
    list --> new:追加
    new --> list:登録
    list --> detail:題名を押す
    detail --> edit:編集
    edit --> list:更新
    detail --> list:削除
```

### 5.5 リソースごとの機能の詳細

- **一覧**：`actions` の全データを表にし，題名とメインキャストを表示する．題名は詳細へのリンクである．

- **新規登録画面**：入力欄は変化しないので，静的ファイルとして用意した．

- **新規登録**：`req.body` で受け取った内容を，`push` で配列の最後に追加する．

- **詳細**：`req.params.number` で受け取った番号のデータを表示する．

- **編集画面**：指定した番号のデータを，入力欄に入れた状態で表示する．

- **更新**：指定した番号のデータを，`req.body` で受け取った内容に書き換える．

- **削除**：指定した番号のデータを，`splice` で1件取り除く．これより後ろのデータの番号は1つずつ小さくなる．

- **データがない場合**：詳細，編集画面，更新，削除で，指定した番号のデータがなければ，ステータスコード404と「データが見つかりません」を返す．

## 6. 補足

- 3つのアプリは，リソース名とページ遷移を統一している．

## 6.1 授業で説明していない技術

| 技術 | 概要 | 採用理由 |
|---|---|---|
| `app.set("views", ...)` | テンプレートを置くディレクトリを指定する | `report` ディレクトリ内の `views` を使用するため |

# 京葉線データベースアプリ（keiyo2）

## リソース名と機能

| 機能 | 表示・フォーム（method / リソース名） | 実際の処理（method / リソース名） |
|------|------|------|
| 一覧表示 | GET `/keiyo2` | — |
| 新規登録 | GET `/keiyo2/create` → `/public/keiyo2_new.html` | POST `/keiyo2` |
| 詳細表示 | GET `/keiyo2/:number` | — |
| 編集・更新 | GET `/keiyo2/edit/:number` | POST `/keiyo2/update/:number` |
| 削除 | （詳細表示ページの「削除」リンク） | GET `/keiyo2/delete/:number` |

`:number` は配列 `station2` の何番目のデータか（0から数える）を表す．

## ページ遷移図

![ページ遷移図](keiyo2_transition.png)

Mermaid版（GitHub上で表示される）：

角丸の四角は画面（ページ），六角形は画面を持たない処理を表す．
処理の後は一覧（`/keiyo2`）に戻る．

```mermaid
flowchart LR
    list(["一覧表示<br>GET /keiyo2"])
    detail(["詳細表示<br>GET /keiyo2/:number"])
    create(["新規登録フォーム<br>GET /keiyo2/create<br>（/public/keiyo2_new.html）"])
    edit(["編集フォーム<br>GET /keiyo2/edit/:number"])
    insert{{"新規登録処理<br>POST /keiyo2"}}
    update{{"更新処理<br>POST /keiyo2/update/:number"}}
    del{{"削除処理<br>GET /keiyo2/delete/:number"}}

    list -- "駅名をクリック" --> detail
    list -- "追加" --> create
    create -- "登録" --> insert
    insert -- "一覧を表示" --> list
    create -- "駅一覧に戻る" --> list
    detail -- "編集" --> edit
    edit -- "更新" --> update
    update -- "一覧に戻る" --> list
    edit -- "駅一覧に戻る" --> list
    detail -- "削除" --> del
    del -- "一覧に戻る" --> list
    detail -- "駅一覧に戻る" --> list
```

削除は，消すデータの内容を確認してから実行できるように，詳細表示ページに「削除」リンクを置いた．

## データ構造（スキーマ）

| 項目 | 変数名 | 型 | 例 |
|------|------|------|------|
| ID | id | 数値 | 1 |
| 駅コード | code | 文字列 | JE01 |
| 駅名 | name | 文字列 | 東京駅 |
| 乗り換え線 | change | 文字列 | 総武本線，中央線 |
| 乗降客数 | passengers | 数値 | 403831 |
| 東京駅からの距離 | distance | 数値（km） | 0 |

"use strict";
const express = require("express");
const path = require("path");
const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname + "/views"));
app.use("/public", express.static(path.join(__dirname + "/public")));
app.use(express.urlencoded({ extended: true }));

// トップページ
app.get("/", (req, res) => {
  res.redirect("/public/index.html");
});

// ========== 美味しかったご飯屋さん ==========
let gohans = [
  { name: "麺屋33", place: "御茶ノ水駅から徒歩15分くらい", comment: "高校生の頃からお世話になっているラーメン屋さん．夏限定のすだちラーメンがめっちゃ美味しい．鴨肉を使ったラーメンや，蛤のラーメンもあってとてもおすすめ．" },
  { name: "福すい", place: "御茶ノ水駅から徒歩15分くらい", comment: "昔ながらの醤油ラーメンが食べれる中華料理屋さん．全メニュー美味しいが，中華丼が個人的には中華丼が一番美味しかった．" },
  { name: "元祖寿司 亀戸駅前店", place: "亀戸駅から徒歩5分", comment: "チェーン店だけど，大将が握ってくれるお寿司がとても美味しい．秋ごろには季節のお魚でフグが出るので，ふぐ好きにはとてもおすすめ" },
  { name: "餃子の王さま", place: "", comment: "" },
  { name: "つる二郎", place: "", comment: "" },
  { name: "檸檬と牛タン", place: "", comment: "" },
  { name: "", place: "", comment: "" },
];

// 一覧
app.get("/gohan", (req, res) => {
  res.render("gohan", { data: gohans });
});

// Create（入力画面） ※/gohan/:number より上に書く
app.get("/gohan/create", (req, res) => {
  res.redirect("/public/gohan_new.html");
});

// Read（詳細）
app.get("/gohan/:number", (req, res) => {
  const number = req.params.number;
  if (!gohans[number]) return res.status(404).send("データが見つかりません");
  res.render("gohan_detail", { id: number, data: gohans[number] });
});

// Delete（削除）
app.get("/gohan/delete/:number", (req, res) => {
  const number = req.params.number;
  if (!gohans[number]) return res.status(404).send("データが見つかりません");
  gohans.splice(number, 1);
  res.redirect("/gohan");
});

// Create（登録）
app.post("/gohan", (req, res) => {
  const name = req.body.name;
  const place = req.body.place;
  const comment = req.body.comment;
  gohans.push({ name: name, place: place, comment: comment });
  res.redirect("/gohan");
});

// Edit（編集画面）
app.get("/gohan/edit/:number", (req, res) => {
  const number = req.params.number;
  if (!gohans[number]) return res.status(404).send("データが見つかりません");
  res.render("gohan_edit", { id: number, data: gohans[number] });
});

// Update（更新）
app.post("/gohan/update/:number", (req, res) => {
  const number = req.params.number;
  if (!gohans[number]) return res.status(404).send("データが見つかりません");
  gohans[number].name = req.body.name;
  gohans[number].place = req.body.place;
  gohans[number].comment = req.body.comment;
  res.redirect("/gohan");
});

// ========== 美味しかったスイーツ屋さん ==========
let sweetsShops = [
  { name: "カヌレ・ド・キャンティ", place: "日本橋駅近くコレド室町テラス", comment: "新潟県からやってきたカヌレ屋さんで，色々な味のカヌレが食べれてとても美味しい！個人的には一緒についてくる生クリームがとても美味しかった．" },
  { name: "浅草きびだんごあづま", place: "雷門近く", comment: "今まで食べたきびだんごの中で一番美味しい．浅草にきたら絶対に行くお店．一緒に頼める冷たい抹茶がとても美味しいい．" },
  { name: "green bean to bar CHOCOLATE", place: "日本橋", comment: "" }
];

// 一覧
app.get("/sweets", (req, res) => {
  res.render("sweets", { data: sweetsShops });
});

// Create（入力画面） ※/sweets/:number より上に書く
app.get("/sweets/create", (req, res) => {
  res.redirect("/public/sweets_new.html");
});

// Read（詳細）
app.get("/sweets/:number", (req, res) => {
  const number = req.params.number;
  if (!sweetsShops[number]) return res.status(404).send("データが見つかりません");
  res.render("sweets_detail", { id: number, data: sweetsShops[number] });
});

// Delete（削除）
app.get("/sweets/delete/:number", (req, res) => {
  const number = req.params.number;
  if (!sweetsShops[number]) return res.status(404).send("データが見つかりません");
  sweetsShops.splice(number, 1);
  res.redirect("/sweets");
});

// Create（登録）
app.post("/sweets", (req, res) => {
  const name = req.body.name;
  const place = req.body.place;
  const comment = req.body.comment;
  sweetsShops.push({ name: name, place: place, comment: comment });
  res.redirect("/sweets");
});

// Edit（編集画面）
app.get("/sweets/edit/:number", (req, res) => {
  const number = req.params.number;
  if (!sweetsShops[number]) return res.status(404).send("データが見つかりません");
  res.render("sweets_edit", { id: number, data: sweetsShops[number] });
});

// Update（更新）
app.post("/sweets/update/:number", (req, res) => {
  const number = req.params.number;
  if (!sweetsShops[number]) return res.status(404).send("データが見つかりません");
  sweetsShops[number].name = req.body.name;
  sweetsShops[number].place = req.body.place;
  sweetsShops[number].comment = req.body.comment;
  res.redirect("/sweets");
});

// ========== アクション映画 ==========
let actions = [
  { title: "エルフ〜サンタの国からやってきた〜", cast: "ウィル・フェレル", year: "2003", scene: "主演のエルフであるバディが血のつながりのない弟，マイケルのためにいじめっ子と雪合戦絵推して，ボコボコにするシーンが個人出来には好き．アクション映画というよりも面白おかしい映画と言った方があっている" },
  { title: "ワイルド・スピード ICE BRAKE", cast: "ビン・ディーゼル，ドウェイン・ジョンソン，ジェイソン・ステイサム", year: "2017", scene: "極寒の上で繰り広げられるアクションに目が離せなくて，上映中ずっと目が離せなかった．全シーン好き．" },
  { title: "トップガン マーヴェリック", cast: "トム・クルーズ、マイルズ・テラー", year: "2022", scene: "かつての相棒の息子と打ち解けていくシーンがとても良かった．" },
  { title: "", cast: "", year: "", scene: "" },
];

// 一覧
app.get("/action", (req, res) => {
  res.render("action", { data: actions });
});

// Create（入力画面） ※/action/:number より上に書く
app.get("/action/create", (req, res) => {
  res.redirect("/public/action_new.html");
});

// Read（詳細）
app.get("/action/:number", (req, res) => {
  const number = req.params.number;
  if (!actions[number]) return res.status(404).send("データが見つかりません");
  res.render("action_detail", { id: number, data: actions[number] });
});

// Delete（削除）
app.get("/action/delete/:number", (req, res) => {
  const number = req.params.number;
  if (!actions[number]) return res.status(404).send("データが見つかりません");
  actions.splice(number, 1);
  res.redirect("/action");
});

// Create（登録）
app.post("/action", (req, res) => {
  const title = req.body.title;
  const cast = req.body.cast;
  const year = req.body.year;
  const scene = req.body.scene;
  actions.push({ title: title, cast: cast, year: year, scene: scene });
  res.redirect("/action");
});

// Edit（編集画面）
app.get("/action/edit/:number", (req, res) => {
  const number = req.params.number;
  if (!actions[number]) return res.status(404).send("データが見つかりません");
  res.render("action_edit", { id: number, data: actions[number] });
});

// Update（更新）
app.post("/action/update/:number", (req, res) => {
  const number = req.params.number;
  if (!actions[number]) return res.status(404).send("データが見つかりません");
  actions[number].title = req.body.title;
  actions[number].cast = req.body.cast;
  actions[number].year = req.body.year;
  actions[number].scene = req.body.scene;
  res.redirect("/action");
});

// どのURLにも合わなかったとき
app.use(function(req, res, next) {
  res.status(404).send("ページが見つかりません");
});

app.listen(8080, () => console.log("http://localhost:8080/ で待ち受け中"));

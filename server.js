// server.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/leaderboard");


const Player = mongoose.model("Player", new mongoose.Schema({
  name: String,
  score: Number
}));

app.get("/players", async (req, res) => {
  const players = await Player.find().sort({ score: -1 });
  res.json(players);
});

app.post("/players", async (req, res) => {
  const player = new Player(req.body);
  await player.save();
  res.json(player);
});

app.listen(5000, () => console.log("Server running on http://localhost:5000"));

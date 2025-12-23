const express = require("express");
const fetch = require("node-fetch");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Proxy endpoint for movement
app.post("/move", async (req, res) => {
  const { ip, l, r } = req.body;
  try {
    const url = `http://${ip}:8080/api/move?l=${l}&r=${r}`;
    await fetch(url);
    res.json({ ok: true });
  } catch (e) {
    res.json({ ok: false, error: "Vector unreachable" });
  }
});

// Proxy endpoint for speech
app.post("/say", async (req, res) => {
  const { ip, text } = req.body;
  try {
    const url = `http://${ip}:8080/api/say?text=${encodeURIComponent(text)}`;
    await fetch(url);
    res.json({ ok: true });
  } catch (e) {
    res.json({ ok: false, error: "Vector unreachable" });
  }
});

// Proxy endpoint for animations
app.post("/anim", async (req, res) => {
  const { ip, name } = req.body;
  try {
    const url = `http://${ip}:8080/api/anim?name=${encodeURIComponent(name)}`;
    await fetch(url);
    res.json({ ok: true });
  } catch (e) {
    res.json({ ok: false, error: "Vector unreachable" });
  }
});

// Proxy endpoint for camera
app.get("/camera", async (req, res) => {
  const { ip } = req.query;
  try {
    const url = `http://${ip}:8080/camera`;
    const response = await fetch(url);
    response.body.pipe(res);
  } catch (e) {
    res.status(500).send("Camera error");
  }
});

app.listen(3000, () => console.log("Proxy running on port 3000"));

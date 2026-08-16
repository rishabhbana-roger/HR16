const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
require("dotenv").config();

const { getReply } = require("./chatHandler");

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body || {};
    if (!message) return res.status(400).json({ error: "message required" });
    const reply = await getReply(message, history || []);
    return res.json({ reply });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "server error" });
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`PeopleHub backend listening on http://localhost:${PORT}`);
});

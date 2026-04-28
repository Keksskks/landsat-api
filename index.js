const express = require("express");

const app = express();

class LandsatAPI {
  constructor() {
    this.BASE_URL = "https://science.nasa.gov/specials/your-name-in-landsat/images/";

    this.ALPHABET_DATA = {
      A: ["0","1","2","3","4"], B: ["0","1"], C: ["0","1","2"],
      D: ["0","1"], E: ["0","1","2","3"], F: ["0","1"],
      G: ["0"], H: ["0","1"], I: ["0","1","2","3","4"],
      J: ["0","1","2"], K: ["0","1"], L: ["0","1","2","3"],
      M: ["0","1","2"], N: ["0","1","2"], O: ["0","1"],
      P: ["0","1"], Q: ["0","1"], R: ["0","1","2","3"],
      S: ["0","1","2"], T: ["0","1"], U: ["0","1"],
      V: ["0","1","2","3"], W: ["0","1"], X: ["0","1","2"],
      Y: ["0","1"], Z: ["0"]
    };
  }

  getImageUrl(char) {
    char = char.toUpperCase();

    if (!this.ALPHABET_DATA[char]) return null;

    const list = this.ALPHABET_DATA[char];
    const idx = list[Math.floor(Math.random() * list.length)];

    return `${this.BASE_URL}${char.toLowerCase()}_${idx}.jpg`;
  }

  searchName(name) {
    const urls = [];

    for (const char of name) {
      if (char === " ") continue;

      const url = this.getImageUrl(char);
      if (url) urls.push(url);
    }

    return urls;
  }
}

const landsat = new LandsatAPI();

app.get("/search", (req, res) => {
  const name = req.query.name;

  if (!name) {
    return res.status(400).json({ error: "Thiếu tham số name" });
  }

  const images = landsat.searchName(name);

  res.json({
    name: name,
    count: images.length,
    images: images
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server chạy tại cổng " + PORT);
});
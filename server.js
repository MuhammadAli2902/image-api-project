const express = require('express');
const app = express();
const PORT = 3000;

// Serve frontend
app.use(express.static('public'));

// Data
const images = [
  { name: "Charizard", type: "fire", url: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/6.png" },
  { name: "Vulpix", type: "fire", url: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/37.png" },
  { name: "Squirtle", type: "water", url: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/7.png" }
];

// API route
app.get('/api/pokemon', (req, res) => {
  const type = req.query.type;

  if (!type) {
    return res.json(images);
  }

  const filtered = images.filter(p => p.type === type.toLowerCase());

  if (filtered.length === 0) {
    return res.status(404).json({ error: "No results found" });
  }

  res.json(filtered);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
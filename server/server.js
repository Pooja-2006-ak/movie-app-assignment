const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();

// Load movies data once at startup
const moviesFile = path.join(__dirname, "movies_metadata.json");
const movies = JSON.parse(fs.readFileSync(moviesFile, "utf-8"));

// A test route
app.get("/api/ping", (req, res) => {
  console.log("❇️ Received GET request to /api/ping");
  res.send("pong!");
});

// List all movies
app.get("/api/movies", (req, res) => {
  console.log("❇️ Received GET request to /api/movies");
  res.json(movies);
});

// Get single movie by ID
app.get("/api/movies/:id", (req, res) => {
  console.log("❇️ Received GET request to /api/movies/:id");
  const movieId = req.params.id;
  const movie = movies.find(m => String(m.id) === movieId);
  if (movie) {
    res.json(movie);
  } else {
    res.status(404).json({ error: "Movie not found" });
  }
});

// Express port-switching logic
let port;
console.log("❇️ NODE_ENV is", process.env.NODE_ENV);
if (process.env.NODE_ENV === "production") {
  port = process.env.PORT || 3000;
  app.use(express.static(path.join(__dirname, "../build")));
  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "../build", "index.html"));
  });
} else {
  port = 3001;
  console.log("⚠️ Not seeing your changes as you develop?");
  console.log("⚠️ Do you need to set 'start': 'npm run development' in package.json?");
}

// Start the listener!
const listener = app.listen(port, () => {
  console.log("❇️ Express server is running on port", listener.address().port);
});

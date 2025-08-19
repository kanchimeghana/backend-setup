//app.js 
import express from "express";

const app = express();
const PORT = 5000;

;
app.get("/", (req, res) => {
    res.send("Welcome to express ES6 Setup");
});

/**
 * 2. Example GET route with plain response
 */
app.get("/meghana", (req, res) => {
    res.json({ message: "this is a GET route example" });
});

//Start server
app.listen(PORT, () => {
  console.log(` Server running at http://localhost:${PORT}`);
});

const express = require("express");
const app = express();
app.get('/', (req, res) => {
    const name = req.query.name || "guest"
    res.send(`<script>alert("Hello, ${name}")</script>`)
})
app.listen(3000, () => {
  console.log("http://localhost:3000");
})
const express = require("express");
const app = express();
const PORT = 3000;
const url = `http://localhost:${PORT}/ttech`;

app.use("/", require("./routes"));

app.listen(PORT, () => {
  console.log(`Testing out server is running on ${url}`);
});

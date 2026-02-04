const express = require("express");
const app = express();
const PORT = 3000;

app.use("/ttech", require("./routes"));
app.use("/ttechtwo", require("./routestwo"));

app.listen(PORT, () => {
  console.log(`Testing out server is running on http://localhost:${PORT}`);
});

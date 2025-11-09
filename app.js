// app.js
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

require("./db");

const formRoutes = require("./routes/formRoute");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public")); // serve HTML and JS

app.use("/", formRoutes);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

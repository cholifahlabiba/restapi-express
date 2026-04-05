const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const { xss } = require("express-xss-sanitizer");
require("dotenv").config();

const app = express();

// middleware
app.use(cors());
app.use(express.json());
app.use(helmet());
app.use(xss());

const productRoutes = require("./routes/productRoutes");
app.use("/api", productRoutes);

app.get("/", (req, res) => {
  res.send("API Running...");
});

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});

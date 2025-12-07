const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const routes = require("./routes");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan ? morgan("dev") : (req, res, next) => next());

// Mount routes under both `/api` (namespaced) and `/` (legacy compatibility)
app.use("/api", routes);
app.use("/", routes);

app.get("/", (req, res) =>
  res.json({ ok: true, msg: "Gestion backend running" })
);

module.exports = app;

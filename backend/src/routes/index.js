const express = require("express");
const router = express.Router();
const auth = require("./auth.routes");
const users = require("./users.routes");
const demands = require("./demands.routes");

router.use("/auth", auth);
router.use("/comments", users);
router.use("/demandc", demands);

module.exports = router;

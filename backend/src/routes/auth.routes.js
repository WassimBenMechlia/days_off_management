const express = require("express");
const router = express.Router();
const {
  login,
  forgotPassword,
  resetPassword,
} = require("../controllers/auth.controller");

router.post("/login", login);
router.post("/forgot", forgotPassword);
router.post("/reset", resetPassword);

module.exports = router;

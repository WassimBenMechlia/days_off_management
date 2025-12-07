const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/users.controller");
const auth = require("../middleware/auth.middleware");

// keep path `/comments` to match front-end
router.get("/", auth.optional, ctrl.listUsers);
router.post("/", ctrl.createUser);
router.get("/:id", auth.optional, ctrl.getUser);
router.put("/:id", ctrl.updateUser);
router.delete("/:id", ctrl.deleteUser);

module.exports = router;

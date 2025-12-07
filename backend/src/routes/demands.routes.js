const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/demands.controller");
const auth = require("../middleware/auth.middleware");

// keep path `/demandc` to match front-end
router.get("/", auth.optional, ctrl.listDemands);
router.post("/", auth.optional, ctrl.createDemand);
router.get("/:id", auth.optional, ctrl.getDemand);
router.put("/:id", auth.optional, ctrl.updateDemand);
router.patch("/:id", auth.optional, ctrl.patchDemand);
router.delete("/:id", auth.optional, ctrl.deleteDemand);

module.exports = router;

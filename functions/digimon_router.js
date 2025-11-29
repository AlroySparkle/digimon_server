const fs = require("fs");
const express = require("express");
const digimon_controller = require("./controller/digimon_controller");
const router = express.Router();

router.get("/digimons", digimon_controller.get_digimons);
router.use("/:id", digimon_controller.get_digimon_by_id);

module.exports = router;

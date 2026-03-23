const router = require("express").Router();
const usaageController = require("../controller/usage.controller");

router.post("/usage", usaageController.recordUsage);
router.get("/users/:id/current-usage", usaageController.getCurrentUsage);
router.get("/users/:id/billing-summary", usaageController.getBillingSummary);
router.get("/users/get-data", usaageController.getdata);

module.exports = router;
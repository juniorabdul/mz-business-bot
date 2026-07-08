const express = require("express");

const router = express.Router();

const controller = require("../controllers/orderController");

router.get("/", controller.index);

router.post("/", controller.create);

router.get("/finish/:id", controller.finish);

router.get("/delete/:id", controller.destroy);

module.exports = router;

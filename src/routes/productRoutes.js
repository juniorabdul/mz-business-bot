const express = require("express");

const router = express.Router();

const controller = require("../controllers/productController");

router.get("/", controller.index);

router.post("/", controller.create);

router.get("/edit/:id", controller.edit);

router.post("/update/:id", controller.update);

router.get("/delete/:id", controller.destroy);

module.exports = router;

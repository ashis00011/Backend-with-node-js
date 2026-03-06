const express = require("express");
const productController = require("../controllers/productController");

const router = express.Router();

router.post("/create-product", productController.createproduct);
router.post("/get-product", productController.getProduct);




module.exports = router;
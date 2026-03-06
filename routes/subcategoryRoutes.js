const express = require("express");
const subcategoryController = require("../controllers/sub-categoryController");

const router = express.Router();

router.post("/create-sub", subcategoryController.createSubCategory);
router.post("/get-sub", subcategoryController.getSubCategory);




module.exports = router;
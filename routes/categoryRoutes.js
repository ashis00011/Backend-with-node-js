const express = require("express");
const categoryController = require("../controllers/categoryController");

const router = express.Router();

router.post("/create", categoryController.createCategory);
router.post("/get", categoryController.getCategory);




module.exports = router;
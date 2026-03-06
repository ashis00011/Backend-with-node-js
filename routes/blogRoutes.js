const express = require("express");
const blogController = require("../controllers/blogController");
const { middleware } = require("../Middleware/Middleware");
const router = express.Router();

router.post("/create-blog", blogController.createBlog);
router.get("/get-blog", blogController.getBlog);
router.get("/get-detail-blog/:id", blogController.getDetailBlog);
router.delete("/delete-blog/:id", blogController.deleteBlog);
router.put("/update-blog/:id", blogController.updateBlog);


module.exports = router;
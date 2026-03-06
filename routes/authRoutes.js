const express = require("express");
const authController = require("../controllers/authController");

const router = express.Router();

router.post("/sign-up", authController.signUp);
router.post("/login", authController.login);
router.post("/forgot-password", authController.forgetPassword);
router.post("/verify-otp", authController.verifyOtp);
router.post("/reset-password", authController.resetPassword);




module.exports = router;
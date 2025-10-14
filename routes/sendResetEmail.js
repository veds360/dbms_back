const express = require("express");
const router = express.Router();
const { forgotPassword ,resetPassword } = require("../controllers/reset_pss");

router.post("/forgot-password", forgotPassword);
router.post('/reset',resetPassword);


module.exports = router;

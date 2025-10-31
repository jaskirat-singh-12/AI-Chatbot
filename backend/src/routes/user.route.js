const express = require("express");
const userModel = require("../models/user.model");
const { userRegister, userLogin } = require("../controllers/user.controller");
const router = express.Router();

router.post("/register", userRegister );
router.post("/login", userLogin );

module.exports = router;

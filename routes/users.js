const express = require("express");
const { handleSignUpUser, handleUserLogin } = require("../controllers/user");
const router = express.Router();

router.post("/", handleSignUpUser);
router.post("/login", handleUserLogin);

module.exports = router;
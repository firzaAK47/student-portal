// const express = require("express");
// const { signup, login } = require("../controller/User/userController");

// const router = express.Router();
// router.post("/signup", signup);

// module.exports = router;
const express = require("express");
const { signup, login } = require("../controllers/User/userController");

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);

module.exports = router;
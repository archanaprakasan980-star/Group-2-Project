const express = require("express");
const { getUsers, toggleBlockUser } = require("../controllers/adminController");
const { getAdminRents } = require("../controllers/rentController");

const router = express.Router();

router.get("/users", getUsers);
router.put("/block/:id", toggleBlockUser);
router.get("/rents", getAdminRents);

module.exports = router;

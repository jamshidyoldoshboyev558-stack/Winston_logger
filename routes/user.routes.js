const router = require("express").Router();
const auth = require("../middlewares/auth");
const { me, updateMe, deleteMe } = require("../controller/user.controller");

router.get("/me", auth, me);
router.put("/me", auth, updateMe);
router.delete("/me", auth, deleteMe);

module.exports = router;

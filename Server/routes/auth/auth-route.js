const express = require("express");
const {
  registeredUser,
  loginUser,
  logoutUser,
  authMiddleWare,
} = require("../../Controllers/auth/auth-contoller");

const router = express.Router();

router.post("/register", registeredUser);
router.post("/login", loginUser);
router.post("/logout", logoutUser);
router.get("/check-auth", authMiddleWare, (req, res) => {
  const user = req.user;
  res.status(200).json({
    success: true,
    message: "Authenticated User",
    user,
  });
});
module.exports = router;

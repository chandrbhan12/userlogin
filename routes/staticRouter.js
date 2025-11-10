const express = require("express");
const URL = require("../models/url");
const { deleteUser } = require("../service/auth");

const router = express.Router();

router.get("/", async (req, res) => {
  if (!req.user) return res.redirect("/login");
  const allurls = await URL.find({ createdBy: req.user._id });
  return res.render("home", {
    urls: allurls,
    user: req.user,
  });
});

router.get("/signup", (req, res) => {
  return res.render("signup");
});

router.get("/login", (req, res) => {
  return res.render("login");
});

// Logout route: clears cookie and deletes session mapping
router.get("/logout", (req, res) => {
  const userUid = req.cookies?.uid;
  if (userUid) {
    deleteUser(userUid);
  }
  res.clearCookie("uid");
  return res.redirect("/login");
});

module.exports = router;

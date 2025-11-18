const loginModel = require("../model/loginModel");
const express = require("express");
const router = express.Router();

// ✅ This is the missing POST route your frontend is calling
router.post("/login", async (req, res) => {
  const { loginId, password } = req.body;

  try {
    // Find user with matching loginId
    const user = await loginModel.findOne({ email: loginId });

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    // Match password (assuming plain text — no hashing here)
    if (user.password !== password) {
      return res.status(401).json({ message: "Invalid password" });
    }

    // ✅ Successful login
    return res.status(200).json({ message: "Login successful", user });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Internal server error" });
  }
});

router.get("/login", async (req, res) => {
  let data = await loginModel();
  console.log(data);
  res.send(data);
});

router.get("/login/:_id", async (req, res) => {
  let data = await loginModel.find(req.params);
  res.send(data);
});

module.exports = router;

const express = require("express");
const User = require("../models/User");
const Order = require("../models/Orders");
const router = express.Router();
const { body, validationResult } = require("express-validator");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const axios = require("axios");
const fetch = require("../middleware/fetchdetails");

const jwtSecret = "HaHa";

// ---------------------------------------------------------
// CREATE USER
// ---------------------------------------------------------
router.post(
  "/createuser",
  [
    body("email").isEmail(),
    body("password").isLength({ min: 5 }),
    body("name").isLength({ min: 3 }),
  ],
  async (req, res) => {
    let success = false;

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success, errors: errors.array() });
    }

    try {
      const salt = await bcrypt.genSalt(10);
      let securePass = await bcrypt.hash(req.body.password, salt);

      const user = await User.create({
        name: req.body.name,
        password: securePass,
        email: req.body.email,
        location: req.body.location,
      });

      const data = { user: { id: user.id } };
      const authToken = jwt.sign(data, jwtSecret);

      success = true;
      res.json({ success, authToken });
    } catch (err) {
      console.log(err);
      res.status(400).json({ error: "Email already exists" });
    }
  }
);

// ---------------------------------------------------------
// LOGIN USER
// ---------------------------------------------------------
router.post(
  "/login",
  [
    body("email", "Enter a Valid Email").isEmail(),
    body("password", "Password cannot be blank").exists(),
  ],
  async (req, res) => {
    let success = false;

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;

    try {
      const user = await User.findOne({ email });
      if (!user) {
        return res
          .status(400)
          .json({ success, error: "Incorrect credentials" });
      }

      const pwdCompare = await bcrypt.compare(password, user.password);
      if (!pwdCompare) {
        return res
          .status(400)
          .json({ success, error: "Incorrect credentials" });
      }

      const data = { user: { id: user.id } };
      const authToken = jwt.sign(data, jwtSecret);

      success = true;
      res.json({ success, authToken });
    } catch (err) {
      console.error(err.message);
      res.status(500).send("Server Error");
    }
  }
);

// ---------------------------------------------------------
// GET USER DETAILS (Protected)
// ---------------------------------------------------------
router.post("/getuser", fetch, async (req, res) => {
  try {
    const userId = req.user.id;
    const user = await User.findById(userId).select("-password");
    res.send(user);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
});

// ---------------------------------------------------------
// FOOD DATA API
// ---------------------------------------------------------
router.post("/foodData", async (req, res) => {
  try {
    if (!global.foodData || !global.foodCategory) {
      return res.status(500).json({
        success: false,
        message: "Food data not loaded",
      });
    }

    res.status(200).json([
      global.foodData,
      global.foodCategory,
    ]);
  } catch (error) {
    console.error("FoodData Error:", error.message);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
});


// ---------------------------------------------------------
// ORDER DATA
// ---------------------------------------------------------
router.post("/orderData", async (req, res) => {
  try {
    let data = req.body.order_data;
    data.unshift({ Order_date: req.body.order_date });

    let eId = await Order.findOne({ email: req.body.email });

    if (!eId) {
      await Order.create({
        email: req.body.email,
        order_data: [data],
      });

      return res.json({ success: true });
    } else {
      await Order.findOneAndUpdate(
        { email: req.body.email },
        { $push: { order_data: data } }
      );

      return res.json({ success: true });
    }
  } catch (err) {
    console.log(err.message);
    res.status(500).send("Server Error");
  }
});

// ---------------------------------------------------------
// GET ORDER HISTORY
// ---------------------------------------------------------
router.post("/myOrderData", async (req, res) => {
  try {
    let eId = await Order.findOne({ email: req.body.email });
    res.json({ orderData: eId });
  } catch (err) {
    res.status(500).send("Server Error");
  }
});

module.exports = router;

// routes/formRoute.js
const express = require("express");
const router = express.Router();
const FormData = require("../models/FormData");

// Submit form data
router.post("/submit", async (req, res) => {
  try {
    const newForm = new FormData(req.body);
    await newForm.save();
    res.status(200).json({ message: "Form submitted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to submit form" });
  }
});

// Fetch data with filters
router.get("/data", async (req, res) => {
  const { country, state, gender, minAge, maxAge, employed } = req.query;

  const query = {};
  if (country) query.country = country;
  if (state) query.state = state;
  if (gender) query.gender = gender;
  if (employed) query.employed = employed;
  if (minAge || maxAge) {
    query.age = {};
    if (minAge) query.age.$gte = parseInt(minAge);
    if (maxAge) query.age.$lte = parseInt(maxAge);
  }

  try {
    const data = await FormData.find(query);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch data" });
  }
});

module.exports = router;

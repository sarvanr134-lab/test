// models/FormData.js
const mongoose = require("mongoose");

const formDataSchema = new mongoose.Schema({
  fullName: String,
  email: String,
  age: Number,
  gender: String,
  hobbies: [String],
  country: String,
  state: String,
  companyName: String,
  employed: String,
  experience: Number,
  bio: String,
});

module.exports = mongoose.model("FormData", formDataSchema);

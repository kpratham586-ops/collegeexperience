const mongoose = require("mongoose");

const ReviewSchema = new mongoose.Schema({

    name: String,
    college: String,
    branch: String,
    year: String,
    rating: Number,
    experience: String

});

module.exports = mongoose.model("Review", ReviewSchema);
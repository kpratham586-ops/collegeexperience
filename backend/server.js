const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

/* MIDDLEWARE */

app.use(cors());
app.use(express.json());

/* CONNECT MONGODB */

mongoose.connect("mongodb://127.0.0.1:27017/collegeReviews", {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

/* REVIEW SCHEMA */

const ReviewSchema = new mongoose.Schema({

    name: String,
    college: String,
    branch: String,
    year: String,
    rating: Number,
    experience: String

});

const Review = mongoose.model("Review", ReviewSchema);


/* TEST ROUTE */

app.get("/", (req, res) => {
    res.send("CollegeExperience Backend Running 🚀");
});


/* ADD REVIEW API */

app.post("/add-review", async (req, res) => {

    try {

        const newReview = new Review(req.body);

        await newReview.save();

        res.json({
            message: "Review added successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: "Error saving review"
        });

    }

});


/* GET ALL REVIEWS */

app.get("/reviews", async (req, res) => {

    try {

        const reviews = await Review.find();

        res.json(reviews);

    } catch (error) {

        res.status(500).json({
            message: "Error fetching reviews"
        });

    }

});


/* START SERVER */

const PORT = 5000;

app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});
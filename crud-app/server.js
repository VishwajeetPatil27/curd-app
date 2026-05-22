const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

mongoose.connect("mongodb://127.0.0.1:27017/collegeDB")
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));

const studentRoutes = require("./routes/studentRoutes");

app.use(express.static(path.join(__dirname, "..")));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "..", "index.html"));
});

app.use("/students", studentRoutes);

app.listen(3000, () => {
    console.log("Server Running");
});





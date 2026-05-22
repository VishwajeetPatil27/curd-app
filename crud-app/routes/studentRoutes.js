const express = require("express");
const router = express.Router();

const Student = require("../models/Student");


// CREATE
router.post("/add", async (req, res) => {

    try {

        const student = new Student(req.body);

        await student.save();

        res.status(201).json(student);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

});


// READ
router.get("/", async (req, res) => {

    try {

        const students = await Student.find();

        res.json(students);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

});


// UPDATE
router.put("/update/:id", async (req, res) => {

    try {

        const updatedStudent =
        await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json(updatedStudent);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

});


// DELETE
router.delete("/delete/:id", async (req, res) => {

    try {

        await Student.findByIdAndDelete(req.params.id);

        res.json({
            message: "Deleted Successfully"
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

});

module.exports = router;
const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();


// MIDDLEWARE
app.use(cors());
app.use(express.json());
app.use(express.static("public"));


// DATABASE CONNECTION
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Nana4043@@@",
    database: "online_exam"
});


// CONNECT DATABASE
db.connect((err) => {

    if (err) {

        console.log("Database connection failed");
        console.log(err.message);

    } else {

        console.log("Database connected successfully");

    }

});


// HOME PAGE
app.get("/", (req, res) => {

    res.sendFile(__dirname + "/public/login.html");

});


// ================================
// STUDENT REGISTRATION
// ================================

app.post("/register", (req, res) => {

    const { name, email, password } = req.body;

    console.log("Registration data:", name, email, password);


    const sql = `
        INSERT INTO students
        (name, email, password)
        VALUES (?, ?, ?)
    `;


    db.query(
        sql,
        [name, email, password],
        (err, result) => {

            if (err) {

                console.log("DATABASE ERROR:", err.message);

                return res.status(500).json({
                    message: "Registration failed: " + err.message
                });

            }


            console.log("INSERT RESULT:", result);

            console.log(
                "Student registered successfully"
            );


            res.json({
                message: "Registration successful!"
            });

        }
    );

});


// ================================
// STUDENT LOGIN
// ================================

app.post("/login", (req, res) => {

    const { email, password } = req.body;


    const sql = `
        SELECT id, name, email
        FROM students
        WHERE email = ?
        AND password = ?
    `;


    db.query(
        sql,
        [email, password],
        (err, result) => {

            if (err) {

                console.log(
                    "LOGIN DATABASE ERROR:",
                    err.message
                );

                return res.status(500).json({
                    message: "Database error"
                });

            }


            if (result.length > 0) {

                console.log(
                    "Login successful:",
                    result[0]
                );


                res.json({
                    message: "Login successful!",
                    student: result[0]
                });

            } else {

                res.status(401).json({
                    message: "Invalid email or password"
                });

            }

        }
    );

});


// ================================
// GET QUESTIONS
// ================================

app.get("/questions", (req, res) => {

    const sql = `
        SELECT *
        FROM questions
        WHERE exam_id = 1
        ORDER BY RAND()
        LIMIT 10
    `;

    db.query(sql, (err, results) => {

        if (err) {

            console.log(err);

            return res.status(500).json({
                message: "Unable to load questions"
            });

        }

        res.json(results);

    });

});
// ================================
// SAVE EXAM RESULT
// ================================

app.post("/result", (req, res) => {

    const {
        student_id,
        exam_id,
        score,
        total_questions
    } = req.body;


    console.log(
        "Result data:",
        student_id,
        exam_id,
        score,
        total_questions
    );


    const sql = `
        INSERT INTO results
        (student_id, exam_id, score, total_questions)
        VALUES (?, ?, ?, ?)
    `;


    db.query(
        sql,
        [
            student_id,
            exam_id,
            score,
            total_questions
        ],
        (err, result) => {

            if (err) {

                console.log(
                    "RESULT DATABASE ERROR:",
                    err.message
                );

                return res.status(500).json({
                    message:
                        "Result save failed: " +
                        err.message
                });

            }


            console.log(
                "Result saved successfully:",
                result.insertId
            );


            res.json({
                message: "Result saved successfully!"
            });

        }
    );

});


// ================================
// START SERVER
// ================================
app.get("/my-result/:studentId", (req, res) => {

    const studentId = req.params.studentId;

    const sql = `
        SELECT
            students.name,
            exams.title,
            results.score,
            results.total_questions,
            results.exam_date
        FROM results
        JOIN students
            ON results.student_id = students.id
        JOIN exams
            ON results.exam_id = exams.id
        WHERE results.student_id = ?
        ORDER BY results.id DESC
        LIMIT 1
    `;

    db.query(sql, [studentId], (err, result) => {

        if (err) {

            console.log("Result Error:", err.message);

            return res.status(500).json({
                message: "Failed to load result"
            });

        }

        if (result.length === 0) {

            return res.status(404).json({
                message: "Result not found"
            });

        }

        res.json(result[0]);

    });

});


app.get("/admin/students", (req, res) => {

    const sql = "SELECT id, name, email FROM students";

    db.query(sql, (err, result) => {

        if (err) {

            console.log("Students Error:", err.message);

            return res.status(500).json({
                message: "Students error"
            });

        }

        console.log("Students:", result);

        res.json(result);

    });

});


app.get("/admin/questions", (req, res) => {

    const sql = `
        SELECT
            id,
            question,
            correct_answer
        FROM questions
    `;

    db.query(sql, (err, result) => {

        if (err) {

            console.log("Questions Error:", err.message);

            return res.status(500).json({
                message: "Questions error"
            });

        }

        console.log("Questions:", result);

        res.json(result);

    });

});


app.get("/admin/results", (req, res) => {

    const sql = `
        SELECT
            students.name,
            exams.title,
            results.score,
            results.total_questions
        FROM results
        JOIN students
            ON results.student_id = students.id
        JOIN exams
            ON results.exam_id = exams.id
        ORDER BY results.id DESC
    `;

    db.query(sql, (err, result) => {

        if (err) {

            console.log("Results Error:", err.message);

            return res.status(500).json({
                message: "Results error"
            });

        }

        console.log("Results:", result);

        res.json(result);

    });

});

app.post("/admin/questions", (req, res) => {

    const {
        exam_id,
        question,
        option_a,
        option_b,
        option_c,
        option_d,
        correct_answer
    } = req.body;


    const sql = `
        INSERT INTO questions
        (
            exam_id,
            question,
            option_a,
            option_b,
            option_c,
            option_d,
            correct_answer
        )
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `;


    db.query(
        sql,
        [
            exam_id,
            question,
            option_a,
            option_b,
            option_c,
            option_d,
            correct_answer
        ],
        (err, result) => {

            if (err) {

                console.log(
                    "Add Question Error:",
                    err.message
                );

                return res.status(500).json({
                    message: "Failed to add question"
                });

            }


            res.json({
                message: "Question added successfully!"
            });

        }
    );

});

app.delete("/admin/questions/:id", (req, res) => {

    const id = req.params.id;

    const sql = "DELETE FROM questions WHERE id = ?";

    db.query(sql, [id], (err, result) => {

        if (err) {

            console.log(
                "Delete Question Error:",
                err.message
            );

            return res.status(500).json({
                message: "Failed to delete question"
            });

        }

        res.json({
            message: "Question deleted successfully!"
        });

    });

});

app.put("/admin/questions/:id", (req, res) => {

    const id = req.params.id;

    const {
        question,
        correct_answer
    } = req.body;

    const sql = `
        UPDATE questions
        SET question = ?,
            correct_answer = ?
        WHERE id = ?
    `;

    db.query(
        sql,
        [question, correct_answer, id],
        (err, result) => {

            if (err) {

                console.log(
                    "Update Error:",
                    err.message
                );

                return res.status(500).json({
                    message: "Update failed"
                });

            }

            res.json({
                message: "Question updated successfully!"
            });

        }
    );

});

app.post("/admin-login", (req, res) => {

    const {
        username,
        password
    } = req.body;


    if (
        username === "admin" &&
        password === "admin123"
    ) {

        res.json({
            success: true,
            message: "Admin login successful"
        });

    } else {

        res.json({
            success: false,
            message: "Invalid admin username or password"
        });

    }

});

app.listen(3000, () => {

    console.log(
        "Server running on port 3000"
    );

});
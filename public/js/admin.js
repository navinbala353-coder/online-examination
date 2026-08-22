function loadStudents() {

    fetch("/admin/students")

        .then(response => response.json())

        .then(data => {

            let html = `
                <table>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                    </tr>
            `;

            data.forEach(student => {

                html += `
                    <tr>
                        <td>${student.id}</td>
                        <td>${student.name}</td>
                        <td>${student.email}</td>
                    </tr>
                `;

            });

            html += "</table>";

            document.getElementById("students").innerHTML = html;

        })

        .catch(error => {

            console.log(error);

            document.getElementById("students").innerText =
                "Unable to load students";

        });

}


function loadQuestions() {

    fetch("/admin/questions")

        .then(response => response.json())

        .then(data => {

            let html = `
                <table>

                    <tr>
                        <th>ID</th>
                        <th>Question</th>
                        <th>Correct Answer</th>
                        <th>Action</th>
                    </tr>
            `;

            data.forEach(question => {

                html += `
                    <tr>

                        <td>${question.id}</td>

                        <td>${question.question}</td>

                        <td>${question.correct_answer}</td>

                        <td>

                            <button
                                type="button"
                                onclick="editQuestion(${question.id})">
                                Edit
                            </button>

                            <button
                                type="button"
                                onclick="deleteQuestion(${question.id})">
                                Delete
                            </button>

                        </td>

                    </tr>
                `;

            });

            html += "</table>";

            document.getElementById("questions").innerHTML = html;

        })

        .catch(error => {

            console.log(error);

            document.getElementById("questions").innerText =
                "Unable to load questions";

        });

}


function addQuestion() {

    const question =
        document.getElementById("question").value;

    const optionA =
        document.getElementById("optionA").value;

    const optionB =
        document.getElementById("optionB").value;

    const optionC =
        document.getElementById("optionC").value;

    const optionD =
        document.getElementById("optionD").value;

    const correctAnswer =
        document.getElementById("correctAnswer").value;


    fetch("/admin/questions", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({

            exam_id: 1,

            question: question,

            option_a: optionA,

            option_b: optionB,

            option_c: optionC,

            option_d: optionD,

            correct_answer: correctAnswer

        })

    })

    .then(response => response.json())

    .then(data => {

        alert(data.message);

        document.getElementById("question").value = "";

        document.getElementById("optionA").value = "";

        document.getElementById("optionB").value = "";

        document.getElementById("optionC").value = "";

        document.getElementById("optionD").value = "";

        document.getElementById("correctAnswer").value = "";

        loadQuestions();

    })

    .catch(error => {

        console.log(error);

        alert("Failed to add question");

    });

}


function editQuestion(id) {

    const newQuestion =
        prompt("Enter new question:");

    if (!newQuestion) {

        return;

    }


    const newCorrectAnswer =
        prompt("Enter correct answer (a/b/c/d):");

    if (!newCorrectAnswer) {

        return;

    }


    fetch("/admin/questions/" + id, {

        method: "PUT",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({

            question: newQuestion,

            correct_answer: newCorrectAnswer

        })

    })

    .then(response => response.json())

    .then(data => {

        alert(data.message);

        loadQuestions();

    })

    .catch(error => {

        console.log(error);

        alert("Update failed");

    });

}


function deleteQuestion(id) {

    const confirmDelete =
        confirm("Are you sure you want to delete this question?");

    if (!confirmDelete) {

        return;

    }


    fetch("/admin/questions/" + id, {

        method: "DELETE"

    })

    .then(response => response.json())

    .then(data => {

        alert(data.message);

        loadQuestions();

    })

    .catch(error => {

        console.log(error);

        alert("Delete failed");

    });

}


function loadResults() {

    fetch("/admin/results")

        .then(response => response.json())

        .then(data => {

            let html = `
                <table>

                    <tr>
                        <th>Student</th>
                        <th>Exam</th>
                        <th>Score</th>
                        <th>Total</th>
                    </tr>
            `;

            data.forEach(result => {

                html += `
                    <tr>
                        <td>${result.name}</td>
                        <td>${result.title}</td>
                        <td>${result.score}</td>
                        <td>${result.total_questions}</td>
                    </tr>
                `;

            });

            html += "</table>";

            document.getElementById("results").innerHTML = html;

        })

        .catch(error => {

            console.log(error);

            document.getElementById("results").innerText =
                "Unable to load results";

        });

}


function logout() {

    localStorage.removeItem("adminLoggedIn");

    window.location.href =
        "admin-login.html";

}
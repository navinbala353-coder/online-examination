document.getElementById("loginForm").addEventListener("submit", async function(event) {

    event.preventDefault();

    const email =
        document.getElementById("email").value;

    const password =
        document.getElementById("password").value;


    try {

        const response = await fetch("/login", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                email: email,
                password: password
            })

        });


        const data = await response.json();


        document.getElementById("message")
            .innerText = data.message;


        if (response.ok) {

            localStorage.setItem(
                "studentId",
                data.student.id
            );

            localStorage.setItem(
                "studentName",
                data.student.name
            );

            localStorage.setItem(
                "studentEmail",
                data.student.email
            );


            window.location.href =
                "dashboard.html";

        }

    } catch (error) {

        console.log(error);

        document.getElementById("message")
            .innerText =
            "Something went wrong";

    }

});
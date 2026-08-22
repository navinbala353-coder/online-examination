document.getElementById("registerForm").addEventListener("submit", async function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {

        const response = await fetch("/register", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name: name,
                email: email,
                password: password
            })
        });

        const data = await response.json();

        document.getElementById("message").innerText = data.message;


        // Registration successful
        if (response.ok) {

            document.getElementById("registerForm").reset();

            alert("Registration successful!");

            // Go to login page
            window.location.href = "login.html";

        }

    } catch (error) {

        console.log(error);

        document.getElementById("message").innerText =
            "Something went wrong";

    }

});
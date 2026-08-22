document.getElementById("adminLoginForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const username =
            document.getElementById("username").value;

        const password =
            document.getElementById("password").value;


        fetch("/admin-login", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                username: username,
                password: password
            })

        })

        .then(response => response.json())

        .then(data => {

            if (data.success) {

                localStorage.setItem(
                    "adminLoggedIn",
                    "true"
                );

                window.location.href =
                    "admin.html";

            } else {

                document.getElementById("message")
                    .innerText = data.message;

            }

        })

        .catch(error => {

            console.log(error);

            document.getElementById("message")
                .innerText =
                "Server connection failed";

        });

    });
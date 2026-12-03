const api = "http://localhost:3006/users";

document.getElementById("registerForm").addEventListener("submit", async function (e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();

    let message = document.getElementById("message");

    try {
        let response = await axios.get(api, {
            params: { email: email }
        });

        if (response.data.length > 0) {
            message.innerText = "Email already registered.";
            return;
        }

        await axios.post(api, {
            name: name,
            email: email
        });

        message.innerText = "Registration Successful!";
        document.getElementById("registerForm").reset();

    } catch (error) {
        message.innerText = "Registration failed.";
    }
});
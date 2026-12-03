$(document).ready(function () {
    let registeredEmails = [];

    $("#registrationForm").submit(function (event) {
        event.preventDefault();

        let name = $("#name").val().trim();
        let email = $("#email").val().trim();
        let password = $("#password").val();

        let valid = true;

        $("input").removeClass("error");
        $("#errorMessage").text("");
        $("#success").text("");

        if (name === "") {
            $("#name").addClass("error");
            valid = false;
        }

        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email) || registeredEmails.includes(email.toLowerCase())) {
            $("#email").addClass("error");
            valid = false;
        }

        if (password.length < 8) {
            $("#password").addClass("error");
            valid = false;
        }

        if (valid) {
            registeredEmails.push(email.toLowerCase());
            $("#success").text("Registration Successful!");
            $("#registrationForm")[0].reset();
        } else {
            $("#errorMessage").text("Please enter valid details. Email must be unique.");
        }
    });
});
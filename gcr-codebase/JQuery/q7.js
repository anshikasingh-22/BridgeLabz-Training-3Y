$(document).ready(function () {
    $("#search").keyup(function () {
        let value = $(this).val().toLowerCase();
        let count = 0;

        $(".course").each(function () {
            let text = $(this).text().toLowerCase();

            if (text.includes(value)) {
                $(this).show();
                $(this).addClass("match");
                count++;
            } else {
                $(this).hide();
                $(this).removeClass("match");
            }

            $(this).css("font-weight", text.includes(value) && value !== "" ? "bold" : "normal");
        });

        $("#count").text(`Matching Courses: ${count}`);
    });

    $("#clear").click(function () {
        $("#search").val("");
        $(".course").show().removeClass("match").css("font-weight", "normal");
        $("#count").text("Matching Courses: 5");
    });

    $("#count").text("Matching Courses: 5");
});
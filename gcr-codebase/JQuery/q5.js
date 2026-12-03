$(document).ready(function () {
    $(".manager").click(function (event) {
        if ($(event.target).closest(".manager > h3").length) {
            $(this).children(".reports").children(".employee").addClass("highlight");
        }
    });

    $(".employee").hover(
        function () {
            $(this).children(".contact").show();
        },
        function () {
            $(this).children(".contact").hide();
        }
    );

    $(".dept").click(function () {
        $(this).next(".manager").children().css("background", "lightyellow");
    });

    $("#random").click(function () {
        let employees = $(".reports > .employee");
        let randomIndex = Math.floor(Math.random() * employees.length);
        let selected = employees.eq(randomIndex);

        selected.siblings().addClass("highlight");
    });

    $("#collapse").click(function () {
        $("#team").find(".reports").hide();
    });

    $("#expand").click(function () {
        $("#team").find(".reports").show();
    });
});
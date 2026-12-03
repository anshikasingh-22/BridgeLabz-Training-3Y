$(document).ready(function () {
    $(".question").click(function () {
        $(this).next(".answer").slideToggle();
    });

    $(".question").hover(
        function () {
            $(this).css("color", "blue");
        },
        function () {
            $(this).css("color", "black");
        }
    );

    $(".question").dblclick(function () {
        $(".answer").slideUp();
    });

    $("#answerInput").focus(function () {
        $(this).prevAll("article").first().find(".question").addClass("focused");
    });

    $("#answerInput").blur(function () {
        $(".question").removeClass("focused");
        $(this).css("background-color", "white");
    });
});
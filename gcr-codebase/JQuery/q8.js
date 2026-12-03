$(document).ready(function () {
    $("#add").click(function () {
        let title = $("#postTitle").val();

        if (title.trim() !== "") {
            $("#posts").append(`<article class="post">${title}</article>`);
            $("#postTitle").val("");
        }
    });

    $("#featured").click(function () {
        $("#posts").prepend('<article class="post">Featured Post</article>');
    });

    $("#remove").click(function () {
        $("#posts").children(".post").last().remove();
    });

    $("#tag").click(function () {
        $(".post").each(function () {
            $(this).before("<span>Blog Tag: </span>");
            $(this).after("<span> | Published</span>");
        });
    });

    $(document).on("mouseenter", ".post", function () {
        let text = $(this).text().toLowerCase();

        if (text.includes("javascript") || text.includes("web")) {
            $(this).addClass("highlight");
        }
    });

    $(document).on("mouseleave", ".post", function () {
        $(this).removeClass("highlight");
    });
});
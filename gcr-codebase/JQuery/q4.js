$(document).ready(function () {
    let banners = $(".banner");

    $("#hide").click(function () {
        banners.first().hide();
    });

    $("#show").click(function () {
        banners.show();
    });

    $("#up").click(function () {
        banners.slideUp();
    });

    $("#down").click(function () {
        banners.slideDown();
    });

    $("#fadeIn").click(function () {
        banners.fadeIn();
    });

    $("#fadeOut").click(function () {
        banners.fadeOut();
    });

    let index = 0;

    banners.hide().first().show();

    setInterval(function () {
        banners.eq(index).fadeOut(500, function () {
            index = (index + 1) % banners.length;
            banners.eq(index).fadeIn(500);
        });
    }, 5000);
});
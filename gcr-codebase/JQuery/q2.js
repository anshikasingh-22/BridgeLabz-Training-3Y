$(document).ready(function () {
    $(".product").click(function () {
        $(this).toggleClass("highlight");
    });

    $(".product").hover(
        function () {
            $(this).find(".details").show();
        },
        function () {
            $(this).find(".details").hide();
        }
    );

    $(".details").hide();

    $(".favorite").click(function (event) {
        event.stopPropagation();
        $(this).toggleClass("selected");
        $(this).text(
            $(this).hasClass("selected") ? "♥ Favorite" : "♡ Favorite"
        );
    });

    $(".product[data-discount='yes']").css("color", "green");

    $(".product[data-stock='no']").click(function () {
        alert("Sorry, this product is out of stock!");
    });
});
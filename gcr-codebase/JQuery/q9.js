jq1(document).ready(function () {
    let widgets = jq1(".widget");
    let index = 0;

    function rotateWidgets() {
        widgets.removeClass("active");
        widgets.eq(index).addClass("active");
        index = (index + 1) % widgets.length;
    }

    rotateWidgets();
    setInterval(rotateWidgets, 2000);

    widgets.click(function () {
        widgets.removeClass("active");
        jq1(this).addClass("active");
    });
});

jq2(document).ready(function () {
    jq2("#notify").click(function () {
        jq2("#modal").fadeIn();
    });

    jq2("#close").click(function () {
        jq2("#modal").fadeOut();
    });

    jq2(".tip").hover(
        function () {
            jq2(this).append(
                `<span class="tooltip"> - ${jq2(this).attr("title")}</span>`
            );
        },
        function () {
            jq2(this).find(".tooltip").remove();
        }
    );
});
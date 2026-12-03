$(document).ready(function () {
    function showMessage(message) {
        $("#message").text(message);
    }

    function subscribeEvent() {
        $(".topic").off("click").on("click", function () {
            showMessage("Subscribed to " + $(this).text());
        });
    }

    $("#subscribe").click(function () {
        subscribeEvent();
        showMessage("Notifications Enabled");
    });

    $("#unsubscribe").click(function () {
        $(".topic").off("click");
        showMessage("Notifications Disabled");
    });

    $("#add").click(function () {
        let topic = $("#newTopic").val().trim();

        if (topic !== "") {
            $("#topics").append(`<button class="topic">${topic}</button>`);
            subscribeEvent();
            $("#newTopic").val("");
        }
    });

    $("#remove").click(function () {
        $(".topic").off("click");
        $(".topic").first().remove();
        subscribeEvent();
        showMessage("Selected subscription removed");
    });
});
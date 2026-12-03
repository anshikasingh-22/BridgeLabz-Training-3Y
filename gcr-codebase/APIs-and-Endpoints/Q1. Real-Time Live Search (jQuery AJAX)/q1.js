$(document).ready(function () {
    $("#search").on("input", function () {
        let value = $(this).val();

        $("#loading").text("Loading...");
        $("#results").html("");

        if (value.trim() === "") {
            $("#loading").text("");
            return;
        }

        $.ajax({
            url: "http://localhost:3001/products",
            method: "GET",
            data: { q: value },

            success: function (products) {
                $("#loading").text("");

                if (products.length === 0) {
                    $("#results").text("No products found");
                    return;
                }

                products.forEach(function (product) {
                    $("#results").append(`
                        <div>
                            <img src="${product.image}" width="100">
                            <h3>${product.name}</h3>
                            <p>Price: ₹${product.price}</p>
                        </div>
                    `);
                });
            },

            error: function () {
                $("#loading").text("Error loading products");
            }
        });
    });
});
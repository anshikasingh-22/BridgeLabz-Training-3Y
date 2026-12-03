const base = "http://localhost:3004";

async function loadDashboard() {
    let warning = false;

    const requests = ["/users", "/orders", "/products"];

    try {
        const results = await Promise.all(
            requests.map(endpoint =>
                fetch(base + endpoint)
                    .then(response => {
                        if (!response.ok) throw new Error();
                        return response.json();
                    })
                    .catch(() => {
                        warning = true;
                        return [];
                    })
            )
        );

        document.getElementById("users").innerText = results[0].length;
        document.getElementById("orders").innerText = results[1].length;
        document.getElementById("products").innerText = results[2].length;

        if (warning) {
            document.getElementById("warning").innerText =
                "Some data could not be loaded.";
        }

    } finally {
        document.getElementById("loading").innerText = "";
    }
}

loadDashboard();